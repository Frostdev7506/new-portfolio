import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { extractPost, parseQueueLine, slugify } from "./pipeline.mjs";
import { scorePost } from "./checks.mjs";

const POSTS = ["caching-basics", "rate-limits"];

const goodPost = `---
title: "How a KV cache speeds up text generation"
description: "KV cache avoids recomputing past tokens, so the decode step stays fast as output grows."
date: "2026-12-21"
category: "Practical AI"
tags: ["KV Cache", "Inference", "Performance"]
cover: "/illustrations/articles/kv-cache-speed.png"
coverAlt: "A cache stores token keys beside an inference machine."
seoTitle: "How a KV cache speeds up text generation"
seoDescription: "KV cache avoids recomputing past tokens, so decode stays fast. See how it works and when it helps."
takeaway: "A KV cache trades memory for speed by reusing past attention keys and values."
draft: true
---
A KV cache stores the keys and values from earlier tokens so the model does not recompute them for each new token.

## What does the cache store?

Each layer keeps keys and values per token. See the [official guide](https://example.com/docs) and [notes](https://example.org/notes) for details.

| Step | Cost | Note |
| --- | --- | --- |
| Prefill | High | Reads the prompt |

## Why does it help?

The decode step reuses cached tensors. See [paper](https://example.net/paper) for numbers.

- Faster decode
- More memory

## When does it fail?

Memory grows with sequence length.

\`\`\`diagram
{"title":"Cache flow","caption":"Read once, reuse many times.","layout":"flow","steps":[{"label":"Prefill","detail":"Store keys"},{"label":"Decode","detail":"Reuse keys"}]}
\`\`\`

## How does it compare?

${Array.from({ length: 40 }, (_, i) => `Step ${i + 1} caches keys per layer per token and reuses them on every decode pass.`).join(" ")}

Read [caching basics](/blog/caching-basics) for the wider picture.
`;

test("a complete post passes the gate with 90 or more", () => {
  const result = scorePost(goodPost, "kv-cache-speed.md", { knownSlugs: new Set(POSTS) });
  assert.equal(result.passed, true, JSON.stringify(result.issues));
  assert.ok(result.score >= 90, `score ${result.score}`);
  assert.equal(result.issues.filter((issue) => issue.level === "P0").length, 0);
});

test("broken frontmatter, h1, external cover and bad diagrams are blocking P0 issues", () => {
  const cases = [
    [goodPost.replace(/^takeaway:.*\n/m, ""), /missing or empty frontmatter: takeaway/],
    [goodPost.replace("date: \"2026-12-21\"", "date: \"2026-02-30\""), /invalid date/],
    [goodPost.replace("cover: \"/illustrations/articles/kv-cache-speed.png\"", "cover: \"https://example.com/a.png\""), /local \/illustrations\/ path/],
    [`${goodPost}\n# Heading one\n`, /h1 heading/],
    [goodPost.replace('"layout":"flow"', '"layout":"grid"'), /invalid diagram/],
    [`${goodPost}\nTODO: add benchmarks\n`, /leftover placeholder/],
  ];
  for (const [source, pattern] of cases) {
    const result = scorePost(source, "kv-cache-speed.md", { knownSlugs: new Set(POSTS) });
    assert.equal(result.passed, false, String(pattern));
    assert.match(result.issues.filter((i) => i.level === "P0").map((i) => i.message).join("\n"), pattern);
  }
});

test("missing cover file is P1 and costs points, not a P0 block", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "blog-public-"));
  const result = scorePost(goodPost, "kv-cache-speed.md", {
    knownSlugs: new Set(POSTS),
    publicDir: dir,
  });
  assert.equal(result.issues.some((i) => i.level === "P1" && /cover file not found/.test(i.message)), true);
  assert.equal(result.issues.some((i) => i.level === "P0"), false);
  assert.equal(result.passed, true, "a missing cover file warns but does not block");
  fs.rmSync(dir, { recursive: true, force: true });
});

test("thin posts lose points for length, sources and structure", () => {
  const thin = `---
title: "Short"
description: "Too short."
date: "2026-12-21"
category: "Practical AI"
tags: ["A"]
cover: "/illustrations/a.png"
coverAlt: "x"
takeaway: "y"
---
Just one sentence without headings, sources or lists.

In conclusion, that is all.
`;
  const result = scorePost(thin, "short.md", { knownSlugs: new Set() });
  assert.equal(result.passed, false);
  assert.ok(result.score < 40, `score ${result.score}`);
  assert.ok(result.issues.some((i) => /short post/.test(i.message)));
  assert.ok(result.issues.some((i) => /no external sources/.test(i.message)));
  assert.ok(result.issues.some((i) => /recap/.test(i.message)));
});

test("slugify makes URL-safe slugs", () => {
  assert.equal(slugify("What is a KV Cache?"), "what-is-a-kv-cache");
  assert.equal(slugify("  RAG vs. agents: 2026  "), "rag-vs-agents-2026");
});

test("extractPost accepts bare files, fenced blocks and leading prose", () => {
  assert.equal(extractPost("---\ntitle: x\n---\nBody"), "---\ntitle: x\n---\nBody");
  assert.equal(extractPost("Here:\n```markdown\n---\ntitle: x\n---\nBody\n```\nDone"), "---\ntitle: x\n---\nBody");
  assert.equal(extractPost("Here you go:\n\n---\ntitle: x\n---\nBody"), "---\ntitle: x\n---\nBody");
  assert.equal(extractPost("no markdown here"), null);
});

test("queue lines parse write and rewrite items and skip comments", () => {
  assert.equal(parseQueueLine("# comment"), null);
  assert.equal(parseQueueLine("   "), null);
  assert.deepEqual(parseQueueLine("write what is rag"), {
    type: "write",
    slug: "what-is-rag",
    topic: "what is rag",
    line: 0,
  });
  assert.deepEqual(parseQueueLine("write custom-slug | Prompt caching in depth"), {
    type: "write",
    slug: "custom-slug",
    topic: "Prompt caching in depth",
    line: 0,
  });
  assert.deepEqual(parseQueueLine("rewrite blog/posts/old-post.md"), {
    type: "rewrite",
    file: "blog/posts/old-post.md",
    line: 0,
  });
});
