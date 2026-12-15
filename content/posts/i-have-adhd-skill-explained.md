---
title: 'i-have-adhd: The Skill That Stops Verbose AI Answers'
seoTitle: 'i-have-adhd Skill Explained: Action-First AI Output'
description: >-
  See how the ayghri/i-have-adhd skill replaces AI preamble, tangents, and
  polite closers with 10 action-first formatting rules for coding agents.
seoDescription: >-
  Explore the ayghri/i-have-adhd agent skill: its 10 formatting rules, Claude
  Code and skills.sh installation, and when strict brevity helps or hurts.
date: '2026-12-15'
category: Practical AI
tags:
  - Agent Skills
  - Claude Code
  - Developer Productivity
  - Prompt Engineering
  - i-have-adhd
cover: /illustrations/articles/i-have-adhd-skill-explained.png
coverAlt: >-
  Editorial comparison showing a standard AI response padded with preamble and
  recap alongside an i-have-adhd response leading with numbered actions and one
  next step.
coverWidth: 1200
coverHeight: 630
takeaway: >-
  Use i-have-adhd to enforce action-first, bounded replies when executing
  tasks—and toggle it off for open-ended design or brainstorming.
draft: false
---
When you ask a coding agent or assistant like ChatGPT or Claude why a test failed, the answer often opens with redundant warm-up prose like: *"Great question! Let's take a look at what's happening in your test suite..."* Three paragraphs later, it has summarized your own repository back to you, floated an unrelated refactor, and signed off with *"Hope this helps! Let me know if you want to explore anything else."*

Meanwhile, the information you actually needed—which file to edit or which command to run—is sitting in the middle of a wall of prose.

[`ayghri/i-have-adhd`](https://github.com/ayghri/i-have-adhd) is an open-source agent skill built to fix that exact issue. It wraps a set of strict response-formatting rules in a `SKILL.md` file so coding agents like Claude Code, Codex, and Cursor lead immediately with concrete actions instead of redundant conversational padding.

## Why the skill exists

Default LLM responses optimize for sounding polite and conversational, not fast to act on. That gets in the way when you just want a one-line answer, the root cause of a bug, or a plain explanation of a code change.

For a developer constantly context-switching between tasks, a padded explanation of what a diff does quickly becomes unreadable—one reason so many PR summaries get skimmed instead of carefully reviewed.

According to the project's [README](https://github.com/ayghri/i-have-adhd/blob/main/README.md), the skill adapts communication principles loosely inspired by J. Russell Ramsay and Anthony L. Rostain's *The Adult ADHD Tool Kit*, designed around how an LLM should format output rather than how a person manages daily schedules.

```diagram
{
  "title": "Same bug, two reply formats",
  "caption": "Both paths solve the same middleware bug; only how the answer is packaged changes.",
  "layout": "comparison",
  "input": {
    "label": "Same prompt",
    "detail": "Expired JWTs are still reaching protected routes. Find and fix the bug."
  },
  "steps": [
    {
      "label": "Default assistant",
      "detail": "Starts with reasoning, adds secondary caveats, and ends with multiple open options."
    },
    {
      "label": "With i-have-adhd",
      "detail": "Line 1 is the exact edit, steps are numbered with a ~2 min estimate, and it ends with one command."
    }
  ]
}
```

## The 10 formatting rules inside `SKILL.md`

Defined in [`skills/i-have-adhd/SKILL.md`](https://github.com/ayghri/i-have-adhd/blob/main/skills/i-have-adhd/SKILL.md):

| Rule | Behavior | Payoff |
| --- | --- | --- |
| 1. Lead with action | Command or edit on line 1 | Zero scanning |
| 2. Number multi-step tasks | Explicit numbered steps | No steps buried in prose |
| 3. One next step | End with one `<2 min` action | Clear handoff |
| 4. Suppress tangents | Drop unrequested context and refactors | Keeps focus |
| 5. Restate state | Name active file or step each turn | Anchors working memory |
| 6. Specific time estimates | Concrete minutes (`~2 min`), never *"soon"* | Predictable scope |
| 7. Show completed work | State what works or passes now | Visible progress |
| 8. Matter-of-fact errors | Report failures neutrally | No drama or apologies |
| 9. Cap lists at 5 | Max 5 items per list | Prevents overload |
| 10. No filler | Cut preamble, recaps, and closers | High-signal only |

## Before and after: one bug fix, two real runs

I ran the same prompt against two fresh agent sessions—first with a standard helpful assistant prompt, then with the 10 `i-have-adhd` rules added. Both agents received this buggy Express middleware snippet:

```ts
// src/middleware/auth.ts
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Missing token" });

  const payload = decodeJwtPayload(token);
  const nowSec = Math.floor(Date.now() / 1000);

  if (payload.exp && payload.exp < nowSec) {
    res.status(401).json({ error: "Token expired" });
  }

  req.user = { id: payload.sub };
  next();
}
```

Prompted both agents: *"Users are reporting that protected route handlers still execute even when an expired JWT is sent to this Express middleware. Find the bug, explain what's wrong, and tell me how to fix and verify it."*

**Before (standard assistant prompt, verbatim output):**

````text
### Rationale
Adding an early `return` on the expiration branch stops execution before `req.user` assignment and `next()`, preventing downstream protected handlers from running after a `401` response is sent.

### The Bug & What's Wrong
In `requireAuth`:
```ts
if (payload.exp && payload.exp < nowSec) {
  res.status(401).json({ error: "Token expired" });
}

req.user = { id: payload.sub };
next();
```
The expiration `if` block sends the `401` JSON response **without returning**. Execution falls through, sets `req.user`, and calls `next()`, so:
1. The protected route handler still runs with `req.user` populated from the expired token.
2. When the protected handler attempts to send its own response, Node/Express will throw `Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client`.

*(Secondary issues visible in the snippet: `decodeJwtPayload(token)` appears to decode without verifying the JWT signature or catching malformed tokens; `payload.exp && ...` skips validation if `exp` is missing or `0`, and RFC 7519 treats `nowSec >= exp` as expired; `replace("Bearer ", "")` does not enforce the `Bearer ` prefix.)*

### The Fix
Return immediately after sending the `401` response (and reject tokens missing a valid `exp`, checking `<= nowSec`):

```ts
// src/middleware/auth.ts
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing token" });
  }

  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    return res.status(401).json({ error: "Missing token" });
  }

  // Note: Ensure the JWT signature is also cryptographically verified (e.g. via verifyJwt), not merely decoded.
  const payload = decodeJwtPayload(token);
  const nowSec = Math.floor(Date.now() / 1000);

  if (typeof payload.exp !== "number" || payload.exp <= nowSec) {
    return res.status(401).json({ error: "Token expired" });
  }

  req.user = { id: payload.sub };
  return next();
}
```

### How to Verify
1. **Unit test (mocking `req`, `res`, `next`)**:
   - Call `requireAuth` with an `Authorization: Bearer <expired-jwt>` header where `exp < Math.floor(Date.now() / 1000)`.
   - Assert `res.status` was called with `401` and `res.json` with `{ error: "Token expired" }`.
   - Assert `next` was **not** called (`expect(next).not.toHaveBeenCalled()`) and `req.user` is `undefined`.
   - Repeat with a non-expired token (`exp > nowSec`) and assert `next` is called once with no arguments.
2. **HTTP / integration check (e.g., Supertest or `curl` against a protected route)**:
   - Send a request with an expired JWT to a route guarded by `requireAuth`.
   - Confirm the response is `401` `{ "error": "Token expired" }`, any side effect or log inside the protected handler does **not** execute, and server logs show no `ERR_HTTP_HEADERS_SENT` error.
````

**After (`i-have-adhd` rules active, verbatim output):**

````text
`src/middleware/auth.ts` — add `return` before `res.status(401).json({ error: "Token expired" });`.

State: Expired JWTs trigger `401` and fall through to `next()`, executing protected route handlers.

1. *Rationale:* Returning immediately inside the expiration branch (and fixing the falsy `exp: 0` and `<=` boundary checks) halts middleware execution before `req.user` assignment and `next()`.
2. *The Code:*
```ts
// src/middleware/auth.ts
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Missing token" });

  const payload = decodeJwtPayload(token);
  const nowSec = Math.floor(Date.now() / 1000);

  if (typeof payload.exp === "number" && payload.exp <= nowSec) {
    return res.status(401).json({ error: "Token expired" });
  }

  req.user = { id: payload.sub };
  next();
}
```

Bug breakdown:
1. **Missing `return` (root cause):** `res.status(401).json({ error: "Token expired" });` does not exit `requireAuth`, so execution continues to `req.user = { id: payload.sub };` and `next()`, running the route handler and risking `ERR_HTTP_HEADERS_SENT`.
2. **Falsy/boundary `exp` check:** `payload.exp && payload.exp < nowSec` skips validation when `exp === 0` and still accepts a token when `payload.exp === nowSec`.
3. **Unverified decode & header parsing:** `decodeJwtPayload(token)` only decodes without verifying the JWT signature or handling malformed tokens, and `.replace("Bearer ", "")` accepts headers lacking a `"Bearer "` prefix (switch to signature verification inside a `try/catch` and require `startsWith("Bearer ")`).

Fix and verify (~2 min):
1. Update the expiration check in `src/middleware/auth.ts` to use `typeof payload.exp === "number" && payload.exp <= nowSec` and `return res.status(401).json({ error: "Token expired" });`.
2. Send an expired JWT to a protected route: `curl -i -H "Authorization: Bearer <EXPIRED_JWT>" http://localhost:<PORT>/<PROTECTED_ROUTE>`.
3. Confirm status `401` (`{"error":"Token expired"}`), zero downstream handler side effects, and no `ERR_HTTP_HEADERS_SENT` in server logs.

Next step (~1 min): Add `return` to the `401` expired-token branch in `src/middleware/auth.ts` and test one expired token with `curl -i`.
````

**What happened.** The standard reply opened with reasoning and buried the fix down the page. The `i-have-adhd` reply led with the exact edit in `src/middleware/auth.ts` and ended with one next command to run.

## How to install and customize it

Because `i-have-adhd` is plain Markdown instructions rather than compiled runtime code, you can install it through an agent marketplace or drop `SKILL.md` directly into your skill directory.

### Option 1: Claude Code plugin marketplace

In Claude Code, register the marketplace repository and install the plugin:

```bash
claude plugin marketplace add ayghri/i-have-adhd
claude plugin install i-have-adhd@i-have-adhd
```

Once installed, invoke `/i-have-adhd` inside a session when you want strict formatting active.

### Option 2: Universal Skills CLI (`skills.sh`)

If you manage skills across multiple coding agents (Claude Code, Cursor, Codex, or Gemini CLI) with the [skills.sh](https://skills.sh) CLI:

```bash
npx skills add ayghri/i-have-adhd --skill i-have-adhd
```

You can target specific agents with flags like `-a claude-code`, `-a cursor`, or `-a codex`.

### Option 3: Fork and tune the rules

If a rule feels too rigid—for example, if you prefer longer lists during codebase audits or don't want time estimates on every turn—fork the repository, edit `skills/i-have-adhd/SKILL.md`, and install from your own fork or copy `SKILL.md` straight into `~/.claude/skills/i-have-adhd/` (or your agent's equivalent skills folder).

## Where it falls short

`i-have-adhd` solves a presentation problem, not a reasoning problem. Keep four boundaries in mind before leaving it on permanently:

- It won't stop hallucinations or missed edge cases—you still need tests.
- It is a response-style prompt, not medical advice or treatment.
- Cutting context and tangents might hurt when brainstorming architecture or learning "why" something works.
- Helpful for quick fixes, too cramped for full security or migration checklists.

Treat this skill like a focus mode rather than an always-on default: turn it on when you already know the goal and want to debug fast, and turn it off when you want room to think out loud.
