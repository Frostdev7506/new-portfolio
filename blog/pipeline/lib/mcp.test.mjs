import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { handleMessage, callTool, TOOLS } from "./mcp.mjs";
import { POSTS_DIR } from "./pipeline.mjs";

const EXISTING = "choosing-an-llm";

test("initialize and tools/list expose the blog tools", () => {
  const init = handleMessage({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: "2025-06-18", capabilities: {} },
  });
  assert.equal(init.result.protocolVersion, "2025-06-18");
  assert.ok(init.result.capabilities.tools);
  assert.equal(handleMessage({ jsonrpc: "2.0", method: "notifications/initialized" }), null);

  const list = handleMessage({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  assert.deepEqual(
    list.result.tools.map((tool) => tool.name),
    TOOLS.map((tool) => tool.name),
  );
  for (const name of ["blog_rules", "blog_score", "blog_save"]) {
    assert.ok(TOOLS.some((tool) => tool.name === name), name);
  }
});

test("blog_score reads an existing post and a markdown draft the same way", () => {
  const source = fs.readFileSync(path.join(POSTS_DIR, `${EXISTING}.md`), "utf8");
  const fromFile = callTool("blog_score", { slug: EXISTING }).text;
  const fromMarkdown = callTool("blog_score", { markdown: source, slug: EXISTING }).text;
  assert.equal(fromMarkdown, fromFile);
  assert.match(fromFile, /choosing-an-llm\.md\s+\d+\/100/);
});

test("blog_score accepts a post inside one outer fence with inner code fences", () => {
  const source = fs.readFileSync(path.join(POSTS_DIR, `${EXISTING}.md`), "utf8");
  const fenced = `\`\`\`markdown\n${source.trim()}\n\`\`\``;
  const fromFence = callTool("blog_score", { markdown: fenced, slug: EXISTING }).text;
  const fromBare = callTool("blog_score", { markdown: source, slug: EXISTING }).text;
  assert.equal(fromFence, fromBare);
});

test("blog_save refuses a post below the gate and writes nothing", () => {
  const slug = "mcp-save-reject-test";
  const file = path.join(POSTS_DIR, `${slug}.md`);
  const outcome = callTool("blog_save", {
    slug,
    markdown: "---\ntitle: x\n---\nToo short.",
  });
  assert.equal(outcome.isError, true);
  assert.match(outcome.text, /NOT SAVED/);
  assert.equal(fs.existsSync(file), false);
});

test("blog_save refuses to overwrite an existing post without force", () => {
  const source = fs.readFileSync(path.join(POSTS_DIR, `${EXISTING}.md`), "utf8");
  assert.throws(
    () => callTool("blog_save", { slug: EXISTING, markdown: source }),
    /already exists/,
  );
});

test("bad slugs and unknown tools are rejected", () => {
  assert.throws(() => callTool("blog_read", { slug: "../package" }), /lowercase letters/);
  const response = handleMessage({
    jsonrpc: "2.0",
    id: 9,
    method: "tools/call",
    params: { name: "nope", arguments: {} },
  });
  assert.equal(response.error.code, -32602);
  const failed = handleMessage({
    jsonrpc: "2.0",
    id: 10,
    method: "tools/call",
    params: { name: "blog_read", arguments: { slug: "missing-post-xyz" } },
  });
  assert.equal(failed.result.isError, true);
  assert.match(failed.result.content[0].text, /Post not found/);
});
