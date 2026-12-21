# Blog pipeline

A small, model-agnostic version of the [claude-blog](https://github.com/AgriciDaniel/claude-blog) workflow for this notebook. It writes, repairs and audits posts in `blog/posts/` against the rules in [`blog/writing-articles.md`](../writing-articles.md).

No Python, no Claude Code, no vendor lock-in. You need Node.js.

There are two ways to use it:

1. **As MCP tools (no API key).** Any agent that supports MCP calls the checker itself. The agent is the model: it reads the rules, writes or fixes the post, calls `blog_score` until the post passes, then calls `blog_save`. No model adapter and no key.
2. **As a CLI with a model.** For unattended runs (`write`, `rewrite`, `loop`), the pipeline calls a logged-in CLI or an API. See [Configure a model](#configure-a-model-cli-only).

## Use it as tools (MCP)

Start the server with `npm run blog:mcp`. It speaks MCP over stdio and uses the repo's `blog/posts/` and `blog/writing-articles.md` directly.

Add it to your agent. Claude Code:

```sh
claude mcp add blog -- node "$PWD/blog/pipeline/mcp.mjs"
```

Any MCP client with a JSON config (opencode, Cursor, Codex, ...):

```json
{
  "mcpServers": {
    "blog": {
      "command": "node",
      "args": ["blog/pipeline/mcp.mjs"]
    }
  }
}
```

Tools:

| Tool | What it does |
| --- | --- |
| `blog_rules` | Returns the writing rules and scoring rubric. Pass `skill` (`write`, `review`, `rewrite`, `research`, `audit`) to include a workflow skill. |
| `blog_list` | Lists slugs in `blog/posts/` and marks drafts. |
| `blog_read` | Reads one post by slug. |
| `blog_score` | Scores markdown (or an existing slug) from 0 to 100 and lists issues with P0/P1/P2 levels. |
| `blog_audit` | Scores every post and lists the posts below the gate. |
| `blog_save` | Writes `blog/posts/<slug>.md` only if the post passes at 90+ with no P0 issues. Needs `force: true` to overwrite. |

A typical agent loop:

```text
blog_rules(skill: "write")  -> read the rules and the skill
blog_list                   -> see posts you can link to
blog_score(markdown)        -> check the draft
... fix issues, score again ...
blog_save(slug, markdown)   -> write to blog/posts/ only when it passes
```

An agent that can run shell commands can also use the CLI directly (`npm run blog -- score ...`, `audit`). The MCP tools give the same checks as structured calls.

## Parts

| Part | What it does |
| --- | --- |
| `blog.mjs` | CLI: `score`, `audit`, `write`, `rewrite`, `loop` |
| `mcp.mjs` | MCP server over stdio: `blog_rules`, `blog_list`, `blog_read`, `blog_score`, `blog_audit`, `blog_save` |
| `lib/checks.mjs` | Deterministic 100-point checker and format gate (P0 blocks) |
| `lib/mcp.mjs` | MCP protocol handler and tool implementations |
| `lib/model.mjs` | Model adapters: any CLI command or any OpenAI-compatible API |
| `lib/pipeline.mjs` | Runs research, writing, scoring and repair, up to 3 drafts per post |
| `skills/*.md` | Plain-markdown instructions any agent or model can follow by hand |

## Configure a model (CLI only)

Skip this for MCP tools. The `write`, `rewrite` and `loop` CLI commands call a model themselves, so they need one of the options below. Pick one way and put it in `.env.local` or your shell. No API key is needed if a CLI is already logged in.

**Option A: a logged-in CLI.** Built-in adapters for coding-agent CLIs:

```sh
BLOG_MODEL_CLI=opencode   # uses OpenCode with its current model (free model works)
BLOG_MODEL_CLI=agy        # uses the Gemini CLI (Antigravity), --print mode
BLOG_MODEL_CLI=codex      # uses `codex exec` (needs a working Codex login)
```

`opencode` runs the prompt in a temp folder and reads the answer from its JSON output. `agy` passes the prompt with `--print`. `codex` reads the prompt on stdin.

Notes: `opencode` free models have a small usage limit; when it answers "Free usage limit reached", switch to `BLOG_MODEL_CLI=agy` or another model. `agy` uses the Gemini CLI quota. `freebuff` has no non-interactive print mode, so it is not a preset.

**Option B: any CLI command (works with local or hosted models).** The command reads the whole prompt on stdin and prints the answer on stdout.

```sh
BLOG_MODEL_COMMAND="ollama run llama3.1"
# or any of these:
# BLOG_MODEL_COMMAND="llm -m gpt-4o-mini"
# BLOG_MODEL_COMMAND="claude -p"
# BLOG_MODEL_COMMAND="python my_model.py"
```

**Option C: any OpenAI-compatible API** (OpenRouter, OpenAI, Groq, Together, LM Studio, Ollama `/v1`, ...):

```sh
BLOG_API_URL="https://openrouter.ai/api/v1"
BLOG_API_KEY="sk-or-..."
BLOG_MODEL="openai/gpt-4o-mini"
```

**Optional search for research** (the query goes to stdin, results to stdout):

```sh
BLOG_SEARCH_COMMAND="python scripts/search.py"
```

Without a search command the research skill still runs, but the post uses only sources the model is confident exist. The checker does not prove a citation is real; run the `factcheck` step in `skills/audit.md` or open the links yourself before publishing.

## Use it

```sh
npm run blog -- score blog/posts/choosing-an-llm.md
npm run blog -- audit
npm run blog -- audit --json
npm run blog -- write "How prompt caching works" --category "Practical AI"
npm run blog -- write "How prompt caching works" --slug prompt-caching-depth --force
npm run blog -- rewrite blog/posts/choosing-an-llm.md
npm run blog -- loop blog/pipeline/queue.txt
```

## How a post ships

1. **Research** (`skills/research.md`): sourced facts with URLs and dates.
2. **Write** (`skills/write.md`): a full post with frontmatter, `draft: true`, sources, internal links and a diagram or code example.
3. **Score**: `lib/checks.mjs` gives 100 points in five groups and lists issues as P0, P1 or P2.
   - P0 (blocking): missing frontmatter, invalid date or slug, external cover, `h1`, invalid diagram JSON, leftover placeholders.
   - Gate: 90/100 and zero P0 issues.
4. **Repair** (`skills/review.md`): if the draft fails, the model gets the issue list and returns a full repaired file. Up to 3 drafts by default (`--max-runs`).
5. **Write to disk** only when it passes. A rejected draft stays in `blog/pipeline/runs/` with its report. Nothing half-checked lands in `blog/posts/`.

`rewrite` works the same way on an existing post and keeps its slug and `date`.

## Long unattended runs

Put topics and posts in a queue file, one per line:

```text
# new posts
write How KV cache works
write custom-slug | A topic with a chosen slug
# existing posts
rewrite choosing-an-llm
```

Then run `npm run blog -- loop blog/pipeline/queue.txt`. The loop works through every line one post at a time. A failed post is logged and the loop continues. Progress is appended to `blog/pipeline/runs/<timestamp>-queue/results.jsonl`.

Run it in the background and check the log:

```sh
npm run blog -- loop blog/pipeline/queue.txt > blog/pipeline/runs/loop.log 2>&1 &
tail -f blog/pipeline/runs/loop.log
```

Limits to know: each post uses 1 to 4 model calls plus one research call, so hours of work means many model calls and real cost on paid APIs. A no-P0, 90+ score is a quality floor, not proof that facts are right. Read the post and check links before you set `draft: false`.

## Use the skills with an agent by hand

Open any file in `skills/` and paste it into your agent, filling the `{{PLACEHOLDER}}` fields. There are no vendor-specific tool names: `audit.md` explains the manual loop. The agent needs only file read/write and, if available, web search. With the MCP server the agent can also call `blog_rules(skill)` to read the same files itself.

## Artifacts

`blog/pipeline/runs/` holds research notes, drafts, review rounds, score JSON and reports. It is ignored by git.
