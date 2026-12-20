# Video: Can AI recover an app after obfuscation?

**Current planning, 8 November 2026:** REA is the user's next “Claude Skill of the Week” selection. Use the [five-week plan and updated episode outline](../../series/claude-skills-five-week-plan-2026-11-08.md), which leads with the later full-app evidence in the current article. The original brief below describes the earlier quote-calculation experiment; its measurements are not the current full-app results.

Date / revision: 6 November 2026 / brief 1.

User request: introduce REA, explain die-a-rea, and use a nontrivial full-stack Next.js app with actual experiments. **Write the blog first.** Current work is the demo, measured findings and article draft. Narration, composition, preview, render and upload have not started.

Audience: developers interested in AI reverse engineering and protecting their own application logic.

One learning decision: distinguish keeping server logic out of a browser build from obfuscating code an analyst already possesses. Test recovered behavior; never equate an obfuscation score with prevented copying.

## Story evidence

- [Article draft](../../../blog/posts/rea-die-a-rea-nextjs-experiment.md).
- [Companion app](https://github.com/Frostdev7506/rea-hardening-lab).
- [Measurements and method](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/README.md).
- The app has interacting pricing, dimensional-weight, item, insurance, promo and calendar rules, plus stored quotes and idempotent reservation.
- Both recovered pure calculations matched 42/42 frozen cases. Both app variants passed the API scenarios and separate request/persistence checks.
- The browser page chunk grew from 2,824 to 20,714 gzip bytes (7.33×). This is not a full-site transfer or latency measurement.
- Recovery used compiled server artifacts in a copied-build scenario. Do not imply a website visitor downloaded the server code. Separate REA static output from the agent's decoder work.
- One fresh recovery attempt per variant, eight-minute limit, instructional isolation. No general success rate or controlled time comparison.

## Proposed sequence

Opening question: “Can AI still recover your code after you obfuscate it?” The visible action should compare the real readable and hardened artifacts, not imply an impossible barrier.

1. Define REA as an agent-connected inspection toolkit.
2. Show the actual Parcel Lab UI and one non-obvious rule interaction.
3. Show the real die-a-rea build and explain that it adds obfuscation and decoys.
4. Show both recovered functions passing 42/42, then the browser chunk size cost.
5. Finish with the decision: keep confidential logic on the server; measure any client hardening against actual recovery.

Exact spoken script and duration remain to be written from the article. Do not claim the whole app was cloned; the recovery target was the pure quote calculation. No series day number has been assigned.

## Production defaults and handoff

Use the [production workflow](../../video-production.md) at the requested next stage. The shared approved voice profile applies when narration is generated; no audio has been generated here. Runtime and composition are unselected. Actual app captures and code/results are available in the companion repository; label any explanatory mockups as illustrative.

The [preview-before-render gate](../../video-production.md#preview-before-rendering) applies to future composition work. No preview, render instruction, delivery file, platform upload or publication is recorded. The next production task is a concise script using these verified results, followed by an interactive preview.
