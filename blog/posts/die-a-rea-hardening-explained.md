---
title: 'die-a-rea: What Hardening Changed in One App Recovery'
seoTitle: 'die-a-rea Explained: Hardening and AI Recovery'
description: >-
  See how die-a-rea hardens compiled code and what one Next.js lab found:
  54 suboptimal recovered plans, preserved tested planning behavior and larger files.
seoDescription: >-
  See how die-a-rea hardens compiled code and what one Next.js lab found:
  54 suboptimal recovered plans, preserved tested planning behavior and larger files.
date: '2026-11-08'
category: Practical AI
tags:
  - die-a-rea
  - Reverse Engineering
  - Application Security
  - Next.js
  - AI Agents
cover: /illustrations/articles/die-a-rea-hardening-explained.png
coverAlt: >-
  Editorial illustration comparing readable original artifacts with hardened
  artifacts containing transformed code and added noise.
coverWidth: 1200
coverHeight: 630
takeaway: >-
  The hardened original preserved tested planning behavior, while one reconstruction from
  its files failed 54 of 312 planning cases. Judge hardening by preserved
  functionality, recovered behavior and file size, alongside its scores.
draft: true
---
Imagine someone rebuilding your delivery app from its compiled files. The map loads, the vans move, and saved plans survive a restart. Everyone's ready to celebrate. Then you compare the cost: the planner has overlooked a cheaper feasible plan.

That happened in an existing Next.js lab. A reconstruction from original files matched 312 planning cases. A reconstruction from die-a-rea-hardened files matched 258. Its other 54 plans were feasible but suboptimal: they respected the delivery constraints while missing the lowest-cost result. Both reconstructions passed the selected 84 other HTTP and state checks. [Full-app results](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/summary.json).

## What die-a-rea changes

[`die-a-rea`](https://github.com/danihelenterprises/die-a-rea) is a separate hardening CLI. You run it against artifacts produced by your build. It adds obstacles for software-analysis tools and the agents using them; the original tool is not a Claude slash-command skill.

For JavaScript, its built-in layers include source-map removal, decoy material and analysis padding. A separate adapter uses `javascript-obfuscator` when that dependency is available. The tested adapter enables control-flow flattening, which makes execution order harder to follow, and base64-encoded string arrays, which replace direct text with lookups. Base64 is reversible encoding. Recovering the decoder exposes the strings again. [Pinned JavaScript adapter](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/adapters/js/direa-js).

The lab pinned die-a-rea commit `0d322552673309372f9937bc5f0c50641ed1514e`, REA 6.8.0 and `javascript-obfuscator` 5.10.0. Its High profile retained the default prompt gate: an embedded notice aimed at analysts, not an authentication check or execution barrier. It also requested 200 generated decoy functions, 500 strings and 128 KiB of padding per selected file. Some generated comments can disappear during obfuscation, so requested noise and final bytes need separate checks. [Configuration review](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/docs/v2-method-review.md).

## Keep the protected app and its reconstruction separate

Dispatch Lab plans deliveries across a small road network. Vehicle capacity, refrigeration and deadlines constrain which shipments each courier can serve. The optimizer minimizes fleet cost plus penalties for missed shipments.

The experiment supplied copied browser and server build chunks, CSS and reference screenshots. It did not extract a private backend by visiting a public website. Two fresh coding-agent sessions each had 15 minutes to reconstruct the app, including investigation, a mandatory REA scan, implementation and self-checks. These recoveries used another coding agent, not Claude Code. [Frozen protocol](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/protocol.json).

The application source was already public. Recovery-session restrictions denied repository access, but network avoidance was an instruction, not an enforced firewall. These are limits of the controlled exercise, especially when interpreting it as an unseen-target test. [Access record](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/README.md).

Before interpreting recovery failures, check the actual protected original. It matched all 312 frozen planning cases. Hardening had preserved those decisions; the reconstruction introduced the errors. [Hardened-original check](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/actual-hardened-check.json).

```diagram
{
  "title": "Three apps that must not be confused",
  "caption": "The actual hardened original preserved all 312 planning cases. The reconstructed app from those files failed 54. Results come from the retained full-app checks.",
  "layout": "comparison",
  "steps": [
    {"label": "Original app", "detail": "Its frozen planning responses define the reference behavior."},
    {"label": "Hardened original", "detail": "Same application after file transformation: 312/312 preserved."},
    {"label": "Reconstruction from hardened files", "detail": "New implementation: 258/312 planning cases matched."}
  ]
}
```

## The clone launched with the wrong comparison

At 09:30, with the full fleet and open roads, the original and hardened original produced a $260.87 planning objective. The reconstruction from hardened files returned $261.11 and swapped shipments between couriers. Both plans served four shipments; the second cost more. At 08:00, the original's objective was $140.85 and the reconstruction's was $160.22, with a different shipment missed. [Four-way comparison](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/counterexamples.json).

The reconstructed optimizer compared a new plan's total cost against only the best existing plan's missed-service penalty. Its search-pruning and tie comparisons were also wrong. Consider the late-start incumbent: $215 in penalties plus $46.11 in fleet costs totals $261.11. A $260.87 candidate improves it. Comparing that candidate against $215 rejects it.

After scoring, a separate in-memory repair corrected the comparisons and matched all 312 cases. The submitted reconstruction stayed at 258/312. That repair diagnoses a recoverable mistake; it does not improve the official result. [Optimizer diagnosis](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/optimizer-diagnosis.json).

## What the extra time can tell us

| First submitted reconstruction | Original files | Hardened files |
| --- | ---: | ---: |
| Correct planning cases | 312/312 | 258/312 |
| Other selected HTTP/state checks | 84/84 | 84/84 |
| Attempt completion time | 7:14 | 8:51 |
| Uncached input tokens | 114,504 | 142,512 |

The protected attempt took about 98 seconds longer and read more uncached input. There was one reconstruction per variant, with original first. The 312 cases test those two implementations; they are not 312 independent attempts. [Recorded effort](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/summary.json).

Both in-trial REA scans used unsupported Node patch 24.13.1 and emitted valid reports before sandbox process-table restrictions broke cleanup. Both later scans, using explicit Node 24.22.2 outside that sandbox, exited successfully. Those later checks supplied no candidate feedback. Whole-attempt time also includes builds and self-tests, so this pair cannot establish a clean causal speed benchmark for hardening. [Environment record](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/README.md#rea-environment-issue).

## Read the resistance score alongside the bill

die-a-rea's Reverse-engineering Resistance Score combines exposure measurements such as surviving readable tokens, source maps and injected noise. Its built-in probes are proxies. A score of 69 does not mean 69% of an application's behavior is protected. Behavioral recovery requires its own tests. [RRS specification](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/docs/RRS.md).

The owner pays for added material too. This lab's selected browser chunk grew from 4,733 to 67,850 gzip bytes, about 14.34 times larger. That is a chunk-size measurement; it does not establish a page-load slowdown. [Retained file sizes](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/v2/sizes.json).

For an evaluation of your own app, preserve the original build, harden a copy, verify its real workflows, then compare fresh recoveries against hidden behavioral cases. Measure delivery size alongside analyst effort. The upstream threat model assumes someone controlling the host can inspect runtime values and patch checks. This pair supports treating die-a-rea as an additional analysis obstacle, with a demonstrated reconstruction error and a measurable size cost. It cannot promise that the app is impossible to reverse engineer. [Threat model](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/docs/THREAT-MODEL.md).
