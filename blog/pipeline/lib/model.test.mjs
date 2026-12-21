import test from "node:test";
import assert from "node:assert/strict";
import { parseOpencodeJson } from "./model.mjs";

test("parseOpencodeJson joins text parts and skips other events", () => {
  const out = [
    JSON.stringify({ type: "step_start", part: {} }),
    JSON.stringify({ type: "text", part: { type: "text", text: "Hello " } }),
    "some log line",
    JSON.stringify({ type: "text", part: { type: "text", text: "world" } }),
    JSON.stringify({ type: "step_finish", part: {} }),
  ].join("\n");
  assert.equal(parseOpencodeJson(out), "Hello world");
});

test("parseOpencodeJson throws when there is no text", () => {
  assert.throws(() => parseOpencodeJson("nothing here"), /no text/);
});
