#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { scorePostFile, scoreDirectory, formatReport, PASS_SCORE } from "./lib/checks.mjs";
import { createModel, createSearch } from "./lib/model.mjs";
import {
  ROOT,
  POSTS_DIR,
  writePost,
  rewritePost,
  runQueue,
} from "./lib/pipeline.mjs";

const HELP = `Blog pipeline - write, repair and score posts with any model.

MCP tools (no API key, the agent is the model): npm run blog:mcp

Usage:
  npm run blog -- score <file>                      Score one post (0-100)
  npm run blog -- audit [postsDir] [--json]        Score every post
  npm run blog -- write "<topic>" [options]        Research, write and gate a new draft
  npm run blog -- rewrite <file> [options]         Repair an existing post
  npm run blog -- loop <queueFile> [options]       Work through a queue unattended

Options:
  --slug <slug>       Slug for write (default: made from the topic)
  --category <name>   Suggested category for write
  --force             Overwrite an existing post on write
  --max-runs <n>      Draft + repair runs per post (default 3)
  --threshold <n>     Pass score (default ${PASS_SCORE})
  --json              JSON output for score and audit

Model (one of these in .env.local or your shell):
  BLOG_MODEL_COMMAND  Any CLI that reads the prompt on stdin and prints text
                      e.g. "ollama run llama3.1" or "codex exec -"
  BLOG_API_URL        OpenAI-compatible base URL, e.g. https://openrouter.ai/api/v1
  BLOG_API_KEY        Key for that API (leave empty for a local server)
  BLOG_MODEL          Model name for that API
  BLOG_SEARCH_COMMAND Optional CLI for research search (query on stdin, results on stdout)
`;

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const next = argv[index + 1];
      if (key === "json" || key === "force" || key === "help") {
        flags[key] = true;
      } else if (["slug", "category", "max-runs", "threshold"].includes(key)) {
        if (next === undefined || next.startsWith("--"))
          throw new Error(`--${key} needs a value`);
        flags[key] = next;
        index += 1;
      } else {
        throw new Error(`Unknown option: ${arg}`);
      }
    } else {
      positional.push(arg);
    }
  }
  return { positional, flags };
}

function loadEnvFile() {
  if (typeof process.loadEnvFile !== "function") return;
  const file = path.join(ROOT, ".env.local");
  if (fs.existsSync(file)) {
    try {
      process.loadEnvFile(file);
    } catch {
      // Keep going with the current environment.
    }
  }
}

function resolvePostPath(value) {
  if (fs.existsSync(value)) return value;
  const inPosts = path.join(POSTS_DIR, value.endsWith(".md") ? value : `${value}.md`);
  if (fs.existsSync(inPosts)) return inPosts;
  throw new Error(`Post not found: ${value}`);
}

function printScore(result) {
  console.log(formatReport(result));
}

async function main() {
  loadEnvFile();
  const { positional, flags } = parseArgs(process.argv.slice(2));
  const command = positional[0];

  if (!command || command === "help" || flags.help) {
    console.log(HELP);
    return 0;
  }

  const threshold = flags.threshold ? Number(flags.threshold) : PASS_SCORE;
  const maxRuns = flags["max-runs"] ? Number(flags["max-runs"]) : 3;
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100)
    throw new Error("--threshold must be 0-100");
  if (!Number.isInteger(maxRuns) || maxRuns < 1)
    throw new Error("--max-runs must be a positive integer");

  if (command === "score") {
    const file = resolvePostPath(positional[1] ?? "");
    const result = scorePostFile(file, { threshold });
    if (flags.json) console.log(JSON.stringify(result, null, 2));
    else printScore(result);
    return result.passed ? 0 : 1;
  }

  if (command === "audit") {
    const dir = positional[1]
      ? path.resolve(positional[1])
      : POSTS_DIR;
    if (!fs.existsSync(dir)) throw new Error(`Directory not found: ${dir}`);
    const results = scoreDirectory(dir, { threshold });
    const failing = results.filter((result) => !result.passed);
    if (flags.json) {
      console.log(JSON.stringify({ threshold, total: results.length, passed: results.length - failing.length, results }, null, 2));
    } else {
      for (const result of results) printScore(result);
      console.log(
        `\n${results.length - failing.length}/${results.length} posts pass at ${threshold}+ with no P0 issues.`,
      );
      if (failing.length)
        console.log(`Below the gate: ${failing.map((result) => `${result.slug} (${result.score})`).join(", ")}`);
    }
    return 0;
  }

  if (command === "write") {
    const topic = positional.slice(1).join(" ").trim();
    if (!topic) throw new Error('write needs a topic: npm run blog -- write "your topic"');
    const model = createModel();
    const search = createSearch();
    const outcome = await writePost({
      topic,
      slug: flags.slug,
      category: flags.category,
      model,
      search,
      force: Boolean(flags.force),
      maxRuns,
      threshold,
    });
    if (flags.json) console.log(JSON.stringify(outcome.result, null, 2));
    else printScore(outcome.result);
    return outcome.result.passed ? 0 : 1;
  }

  if (command === "rewrite") {
    if (!positional[1]) throw new Error("rewrite needs a post file or slug");
    const file = resolvePostPath(positional[1]);
    const model = createModel();
    const search = createSearch();
    const outcome = await rewritePost({
      file,
      model,
      search,
      maxRuns,
      threshold,
    });
    if (flags.json) console.log(JSON.stringify(outcome.result, null, 2));
    else printScore(outcome.result);
    return outcome.result.passed ? 0 : 1;
  }

  if (command === "loop") {
    if (!positional[1]) throw new Error("loop needs a queue file");
    const model = createModel();
    const search = createSearch();
    const { results } = await runQueue({
      queueFile: positional[1],
      model,
      search,
      maxRuns,
      threshold,
      force: Boolean(flags.force),
    });
    return results.every((entry) => entry.passed) ? 0 : 1;
  }

  throw new Error(`Unknown command: ${command}\n\n${HELP}`);
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
