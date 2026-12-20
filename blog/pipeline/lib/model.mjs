import { spawn } from "node:child_process";
import { tmpdir } from "node:os";

function runShell(command, input, env, timeoutMs) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, {
      shell: true,
      env,
      stdio: ["pipe", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    let timer;
    if (timeoutMs > 0) {
      timer = setTimeout(() => {
        child.kill("SIGTERM");
        reject(new Error(`command timed out after ${timeoutMs}ms: ${command}`));
      }, timeoutMs);
    }
    child.stdout.on("data", (chunk) => (stdout += chunk));
    child.stderr.on("data", (chunk) => (stderr += chunk));
    child.on("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(stdout);
      else
        reject(
          new Error(
            `command exited with ${code}: ${command}\n${stderr.slice(-2000)}`,
          ),
        );
    });
    child.stdin.end(input ?? "");
  });
}

/**
 * Run a binary without a shell. The prompt is sent as stdin when it fits, or
 * as the last argument for CLIs that take the prompt as a flag value.
 */
function runCli(bin, args, input, timeoutMs, label) {
  return new Promise((resolve, reject) => {
    let child;
    try {
      child = spawn(bin, args, {
        cwd: tmpdir(),
        stdio: ["pipe", "pipe", "pipe"],
      });
    } catch (error) {
      reject(error);
      return;
    }
    let stdout = "";
    let stderr = "";
    let timer;
    if (timeoutMs > 0) {
      timer = setTimeout(() => {
        child.kill("SIGTERM");
        reject(new Error(`CLI timed out after ${timeoutMs}ms: ${label}`));
      }, timeoutMs);
    }
    child.stdout.on("data", (chunk) => (stdout += chunk));
    child.stderr.on("data", (chunk) => (stderr += chunk));
    child.on("error", (error) => {
      clearTimeout(timer);
      if (error.code === "ENOENT") {
        reject(new Error(`CLI not found on PATH: ${bin} (needed for ${label})`));
      } else reject(error);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(stdout);
      else
        reject(
          new Error(
            `CLI exited with ${code}: ${label}\n${stderr.slice(-2000)}`,
          ),
        );
    });
    child.stdin.end(input ?? "");
  });
}

function commandAdapter(env) {
  const timeoutMs = Number(env.BLOG_MODEL_TIMEOUT_MS ?? 600000);
  return {
    name: `command:${env.BLOG_MODEL_COMMAND}`,
    async complete({ system, user }) {
      const prompt = system ? `${system}\n\n${user}` : user;
      const output = await runShell(env.BLOG_MODEL_COMMAND, prompt, process.env, timeoutMs);
      const text = output.trim();
      if (!text) throw new Error("model command returned empty output");
      return text;
    },
  };
}

/** OpenCode prints JSON Lines when asked; keep only the answer text parts. */
export function parseOpencodeJson(stdout) {
  const chunks = [];
  for (const line of stdout.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("{")) continue;
    let event;
    try {
      event = JSON.parse(trimmed);
    } catch {
      continue;
    }
    if (event?.type === "text" && typeof event.part?.text === "string") {
      chunks.push(event.part.text);
    }
  }
  const text = chunks.join("");
  if (!text.trim()) {
    const errorEvent = stdout
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("{"))
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch {
          return null;
        }
      })
      .find((event) => event?.type === "error");
    const detail = errorEvent?.error?.message ?? stdout.slice(-500);
    throw new Error(`opencode returned no text: ${detail}`);
  }
  return text.trim();
}

/**
 * Built-in adapters for coding-agent CLIs that are already logged in. No API
 * key is needed. Each CLI has a different way to take a prompt and print text.
 */
function cliAdapter(env) {
  const name = env.BLOG_MODEL_CLI.toLowerCase();
  const timeoutMs = Number(env.BLOG_MODEL_TIMEOUT_MS ?? 900000);
  const preset = CLI_PRESETS[name];
  if (!preset) {
    throw new Error(
      `Unknown BLOG_MODEL_CLI "${env.BLOG_MODEL_CLI}". Use one of: ${Object.keys(CLI_PRESETS).join(", ")}`,
    );
  }
  return {
    name: `cli:${name}`,
    async complete({ system, user }) {
      const prompt = system ? `${system}\n\n${user}` : user;
      const output = await preset.run(prompt, timeoutMs);
      const text = output.trim();
      if (!text) throw new Error(`${name} CLI returned empty output`);
      return text;
    },
  };
}

const CLI_PRESETS = {
  opencode: {
    run: async (prompt, timeoutMs) =>
      parseOpencodeJson(
        await runCli("opencode", ["run", "--format", "json"], prompt, timeoutMs, "opencode"),
      ),
  },
  agy: {
    run: async (prompt, timeoutMs) =>
      await runCli("agy", ["--print", prompt], "", timeoutMs, "agy"),
  },
  codex: {
    run: async (prompt, timeoutMs) =>
      await runCli(
        "codex",
        ["exec", "--skip-git-repo-check", "-"],
        prompt,
        timeoutMs,
        "codex",
      ),
  },
};

function openaiAdapter(env) {
  const url = env.BLOG_API_URL.replace(/\/$/, "");
  const timeoutMs = Number(env.BLOG_MODEL_TIMEOUT_MS ?? 600000);
  const headers = { "content-type": "application/json" };
  if (env.BLOG_API_KEY) headers.authorization = `Bearer ${env.BLOG_API_KEY}`;
  return {
    name: `${env.BLOG_MODEL} @ ${url}`,
    async complete({ system, user }) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(`${url}/chat/completions`, {
          method: "POST",
          headers,
          signal: controller.signal,
          body: JSON.stringify({
            model: env.BLOG_MODEL,
            messages: [
              ...(system ? [{ role: "system", content: system }] : []),
              { role: "user", content: user },
            ],
          }),
        });
        const body = await response.text();
        if (!response.ok) {
          throw new Error(`model API error ${response.status}: ${body.slice(0, 1000)}`);
        }
        const json = JSON.parse(body);
        const text = json?.choices?.[0]?.message?.content;
        if (typeof text !== "string" || !text.trim()) {
          throw new Error(`model API returned no text: ${body.slice(0, 500)}`);
        }
        return text.trim();
      } finally {
        clearTimeout(timer);
      }
    },
  };
}

/**
 * Pick a model adapter from environment variables. Nothing here is tied to a
 * vendor: a logged-in CLI, any CLI command, or any OpenAI-compatible endpoint.
 */
export function createModel(env = process.env) {
  if (env.BLOG_MODEL_CLI) return cliAdapter(env);
  if (env.BLOG_MODEL_COMMAND) return commandAdapter(env);
  if (env.BLOG_API_URL && env.BLOG_MODEL) return openaiAdapter(env);
  throw new Error(
    [
      "No model configured. Set one of these in .env.local or your shell:",
      "  1. BLOG_MODEL_CLI      - use a logged-in CLI: opencode, agy (Gemini), codex",
      "     example: BLOG_MODEL_CLI=opencode",
      "  2. BLOG_MODEL_COMMAND  - any CLI that reads the prompt on stdin and prints the answer",
      "     example: BLOG_MODEL_COMMAND=\"ollama run llama3.1\"",
      "  3. BLOG_API_URL + BLOG_MODEL (+ BLOG_API_KEY for hosted services)",
      "     example: BLOG_API_URL=\"https://openrouter.ai/api/v1\" BLOG_MODEL=\"openai/gpt-4o-mini\"",
      "See blog/pipeline/README.md.",
    ].join("\n"),
  );
}

export function createSearch(env = process.env) {
  const command = env.BLOG_SEARCH_COMMAND;
  if (!command) return null;
  const timeoutMs = Number(env.BLOG_SEARCH_TIMEOUT_MS ?? 120000);
  return {
    async search(query) {
      const output = await runShell(command, query, process.env, timeoutMs);
      return output.trim();
    },
  };
}
