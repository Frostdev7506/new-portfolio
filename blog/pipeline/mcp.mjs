#!/usr/bin/env node
// MCP server (stdio, newline-delimited JSON-RPC) that exposes the blog checker
// as tools. The agent is the model: no API key and no model adapter are used.
import readline from "node:readline";
import { handleMessage } from "./lib/mcp.mjs";

function send(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  const text = line.trim();
  if (!text) return;
  let message;
  try {
    message = JSON.parse(text);
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }
  const response = handleMessage(message);
  if (response) send(response);
});

process.on("uncaughtException", (error) => {
  process.stderr.write(`blog mcp error: ${error.stack ?? error.message}\n`);
});
