---
title: 'REA: Can an Agent Rebuild a Compiled App?'
seoTitle: 'REA (Reverse Engineer Anything): Compiled App Recovery'
description: >-
  REA helps agents investigate compiled software. Follow a dispatch app from
  supplied artifacts to recovered behavior, with the lab results and limits.
seoDescription: >-
  REA helps agents investigate compiled software. Follow a dispatch app from
  supplied artifacts to recovered behavior, with the lab results and limits.
date: '2026-11-08'
category: Practical AI
tags:
  - REA
  - Reverse Engineering
  - AI Agents
  - Next.js
cover: /illustrations/articles/rea-reverse-engineer-anything.png
coverAlt: >-
  REA investigation connects supplied compiled app artifacts, analysis evidence
  and a reconstructed dispatch application.
coverWidth: 1200
coverHeight: 630
takeaway: >-
  REA supplies investigation tools and evidence; the agent writes the replacement.
  One reconstruction from supplied original artifacts matched 312 dispatch cases,
  with explicit access, scan and evaluation limits.
draft: true
---

Imagine rebuilding a delivery app from its compiled files. You get the map looking right, add three courier buttons and watch the little routes appear. Then someone closes the bridge. Does the replacement choose the same deliveries and calculate the same costs as the original?

A convincing screen says little about whether the replacement has recovered the original rules. Dispatch decisions give us something more useful to compare.

In the existing Dispatch Lab experiment, an agent reconstructed a runnable application from supplied compiled artifacts. The original-artifact submission matched all **312 retained dispatch cases**. It used REA alongside direct code inspection, through another coding-agent harness; this was **not a Claude Code run**. [Recorded results](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/summary.json).

## What REA gives the agent

[REA](https://github.com/morluto/rea), short for Reverse Engineer Anything, provides tools for investigating shipped software through a command-line interface (CLI) and a Model Context Protocol (MCP) server. MCP lets an agent discover and call those tools. REA supports several target types; this story concerns its static JavaScript analysis, which examines code without running the application.

The project also ships an investigation skill. That distinction affects setup: copying the skill's instructions alone does not register the MCP server or install analysis engines. The current [REA skill](https://github.com/morluto/rea/blob/main/.agents/skills/reverse-engineer-anything/SKILL.md) explicitly separates those steps and recommends ordinary repository tools when you already have complete source.

For a compiled JavaScript directory, REA can provide evidence about modules, imports and application boundaries. The agent still has to interpret what it finds and implement recovered behavior. A report is one input to that work.

## Dispatch Lab's delivery rules

Dispatch Lab is a fictional Next.js app with eight locations, twelve roads, three couriers and six base shipments. An optional urgent medical kit adds another scheduling problem. Couriers differ in capacity, certifications and usable roads. Delivery deadlines include time spent servicing a stop, and every route must return to the depot. The server minimizes fleet cost plus penalties for missed shipments. [Planner design](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/docs/dispatch-planner.md).

At 09:00, with the full fleet and open roads, the original app delivers all six shipments for **$54.83**. Close the bridge and it still delivers six, using a different route for **$62.03**. Remove the refrigerated van and both medical shipments remain unassigned. The bike doesn't become a fridge because its route is convenient. These are recorded scenarios from the original application. [Application README](https://github.com/Frostdev7506/rea-hardening-lab#current-app-dispatch-lab-v2).

Recovering those decisions requires the actual constraints and arithmetic. Replacing the planner's cost rules with a reasonable shipping estimate would produce a different program.

## What the recovery agent received

The full-app trial supplied compiled browser and server chunks, CSS and reference screenshots, plus a generic Next.js scaffold and installed dependencies. It withheld the TypeScript source, expected results and grading feedback. The agent had a 15-minute budget covering investigation, implementation, build and self-checks. [Frozen protocol](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/protocol.json).

The supplied server chunks matter. A visitor to a website normally receives browser code and API responses; this experiment also handed over compiled backend artifacts. It does not demonstrate extracting a website's private server implementation from its public URL.

The protocol required an actual REA scan and allowed direct compiled-code inspection and isolated decoding. Network avoidance during reconstruction was an instruction rather than an enforced firewall. The application source was already public, although repository access and the fresh hidden references were restricted during the trial. Treat this as a controlled recovery exercise, not proof of a previously unseen target. [Access and method record](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/README.md).

## Where analysis ended and implementation began

The original-artifact agent's retained report says REA helped corroborate browser requests to plan and quote endpoints and an external SQLite dependency. Its route inventory was incomplete, and its semantic graph reached the requested limits. The report did not establish the exact optimizer arithmetic or database transaction rules.

The analyst recovered those details through direct artifact inspection, then wrote named source modules, route handlers and React components. The submitted app did not load the supplied compiled chunks as its running implementation. This division of work is documented in the [original-artifact reconstruction report](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/trial-a/report.md).

```diagram
{
  "title": "From supplied artifacts to checked behavior",
  "layout": "flow",
  "steps": [
    {
      "label": "Compiled evidence",
      "detail": "Supplied browser and server chunks, CSS and screenshots."
    },
    {
      "label": "Agent investigation",
      "detail": "REA findings plus direct inspection, retaining unresolved questions."
    },
    {
      "label": "Replacement app",
      "detail": "The agent writes separate source for UI, planning and persistence."
    },
    {
      "label": "External checks",
      "detail": "Compare dispatch responses and selected state behavior."
    }
  ],
  "caption": "The recorded recovery result measures this combined workflow."
}
```

There was no matched reconstruction without REA, so the experiment cannot tell us how much REA improved the result. [Method audit](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/docs/full-app-method-audit.md).

## What the checks support

The original-artifact reconstruction matched 312 of 312 dispatch responses and passed an independent feasibility and optimum check on those scenarios. It also passed **84 other selected HTTP and state checks**, including legacy quote behavior. Those passes cover the exercised validation, persistence and conflict workflows; they do not prove every possible state transition or input combination. [Result summary](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/summary.json).

There was one complete-app reconstruction per artifact variant. The 312 cases probe one submitted app; they are not 312 reconstruction attempts or a general success rate.

The environment also limits the result. Both in-trial scans parsed all eight JavaScript files and emitted usable JSON, then failed during cleanup when the sandbox denied process-table access. They ran on Node 24.13.1, below REA's supported patch requirement. Later scans of the unchanged inputs, outside that sandbox with Node 24.22.2, exited successfully. They happened after submission and supplied no recovery feedback. [Environment evidence](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/README.md#rea-environment-issue).

## Try a question small enough to verify

For your own artifact investigation, start with one behavior: "How does this planner respond when the bridge closes?" Ask for the relevant files, evidence and unresolved questions before requesting a replacement.

The current upstream setup entry is `npx rea-agents setup`. It previews agent configuration changes for approval. A standalone JavaScript scan can also run through the CLI without MCP registration or a native analysis engine; the [installation guide](https://github.com/morluto/rea/blob/main/docs/getting-started/installation.md) explains the prerequisites and routes.

When you inspect a reconstruction, change the same constraint in both apps and compare the output. For Dispatch Lab, keep checking routes, costs and saved reservations after the first pleasant-looking map. That gives the delivery vans a better acceptance test than "the screenshot seems convincing."
