# Blog pipeline

A small, model-agnostic version of the [claude-blog](https://github.com/AgriciDaniel/claude-blog) workflow for this notebook. It writes, repairs and audits posts in `blog/posts/` against the rules in [`blog/writing-articles.md`](../writing-articles.md).

No Python, no Claude Code, no vendor lock-in. You need Node.js and one model.

## Parts

| Part | What it does |
| --- | --- |
| `blog.mjs` | CLI: `score`, `audit`, `write`, `rewrite`, `loop` |
| `lib/checks.mjs` | Deterministic 100-point checker and format gate (P0 blocks) |
| `lib/model.mjs` | Model adapters: any CLI command or any OpenAI-compatible API |
| `lib/pipeline.mjs` | Runs research, writing, scoring and repair, up to 3 drafts per post |
| `skills/*.md` | Plain-markdown instructions any agent or model can follow by hand |

## Configure a model

Pick one way and put it in `.env.local` or your shell. No API key is needed if a CLI is already logged in.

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

Open any file in `skills/` and paste it into your agent, filling the `{{PLACEHOLDER}}` fields. There are no vendor-specific tool names: `audit.md` explains the manual loop. The agent needs only file read/write and, if available, web search.

## Artifacts

`blog/pipeline/runs/` holds research notes, drafts, review rounds, score JSON and reports. It is ignored by git.
