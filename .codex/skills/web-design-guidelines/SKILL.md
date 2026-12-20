---
name: web-design-guidelines
description: Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
metadata:
  author: vercel
  version: "1.0.0"
  argument-hint: <file-or-pattern>
---

# Web Interface Guidelines

Review files for compliance with Web Interface Guidelines.

## How It Works

1. Read the repository-local [command.md](command.md) snapshot (no network fetch is needed)
2. Read the specified files (or prompt user for files/pattern)
3. Check against all rules in the local guidelines
4. Output findings in the terse `file:line` format

## Guidelines Source

The vendored snapshot is [command.md](command.md), committed from `vercel-labs/web-interface-guidelines` at `434b7f91364665f2f733b310ec54809bf8f37937`. It contains all the rules and output format instructions. Refresh the snapshot only when explicitly updating this skill, not during a review.

## Usage

When a user provides a file or pattern argument:
1. Fetch guidelines from the source URL above
2. Read the specified files
3. Apply all rules from the fetched guidelines
4. Output findings using the format specified in the guidelines

If no files specified, ask the user which files to review.
