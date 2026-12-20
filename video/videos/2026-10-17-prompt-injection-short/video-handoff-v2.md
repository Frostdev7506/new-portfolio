# Day 7 — B-roll and continuous motion revision

17 October 2026. Current preview: [Day7PromptInjection](http://localhost:3118/Day7PromptInjection). This replaces the visual treatment in [v1](video-handoff-v1.md). No MP4 export or publication was requested or performed.

## Edit

The user asked for a full review, opening B-roll, stronger assets and smoother motion. The edit now opens on licensed portrait footage of hands typing, then brings the illustrated PDF into the same frame as the footage fades. The malicious instruction appears before the large prompt-injection diagnosis. A layered paper asset, folded corner, attachment packet and envelope details replace the flatter cards.

The same malicious text moves from the PDF into the model input and becomes a requested command. Direct and indirect examples receive sequential focus. The outgoing email and private attachment persist through permissions, code enforcement, the second-model warning, human approval and the final blocked-send result. JSON briefly overlays the attachment to demonstrate that valid syntax can still contain malicious instructions. The closing rule retains the blocked email rather than replacing the result with an unrelated card.

Movement follows the recording: longer object handoffs settle over roughly 0.65–0.9 seconds; smaller controls enter faster. The transfer test advances to a closed permission rail, stops and rebounds. No connector network or continuous decorative drift is used.

## Preserved material

- 1080×1920, 30fps, 1,912 frames / **63.733 seconds**.
- Exact approved 159-word narration, **62.720 seconds**, natural speed and pitch; same local Day 6 Qwen voice.
- All 40 English caption phrases, their timings and lower caption lane.
- Same Day 6 **Sleepy Cat** music stem. Only the opening and final SFX cues were moved to match the revised motion.

`metadata/revision2-preservation.json` records matching SHA-256 hashes against the saved baseline for narration, music, SRT, narration metadata, edit timing and `src/Day7.tsx`. Voice-model provenance and ASR limitations remain documented in v1 and the project metadata.

## Opening footage

[Working on a MacBook Pro — Mixkit 41183](https://mixkit.co/free-stock-video/working-on-a-macbook-pro-41183/), under the [Mixkit Video Free License](https://mixkit.co/license/modal/videoFree/), checked 17 October 2026. Native portrait H.264, 1080×1920, 23.976fps, 5.797s; retained source is 21,586,366 bytes and has no audio. Source starts at 0.9s; timeline visibility is 0–3.67s, fading from 2.95–3.65s. The shot illustrates typing; the animated PDF establishes the document example.

Source, SHA-256, licensing evidence and full-decode result are in `metadata/broll-provenance.json`. Keep the footage as a referenced edit asset during future cleanup.

## Review and repairs

The complete duration was sampled at one-second intervals (64 frames), with 124 additional cue-adjacent poses for opening, motion, arrival and hold checks. The parent inspected all four full-timeline contact sheets at phone scale. Final images are in `review/v2/full/` and `review/v2/motion/`.

The review found and repaired six issues:

1. Overlapping old/new ending headings: old words clear before the final rule enters.
2. Defense status touching the email recipient: the status row now has its own space.
3. An invalid JSON illustration: the object now has a key, quoted value and closing brace.
4. Lifted malicious text losing contrast at the paper edge: a solid tinted chip travels with it.
5. App rules covering the moving PDF: the rules card waits until the paper clears.
6. Requested command covering the app instruction: it remains inside the separate lower slot.

Muted frame review shows the document instruction, its two entry routes and the blocked file request without a connector diagram. Captions remain separate from the graphic actions. Narration/motion checks use the preserved word-aligned cue map; alignment remains approximate rather than sample-accurate phonetic timing.

Live Studio playback was observed at frames 2, 658, 1118 and 1683, then after looping. The three audio elements had readyState 4, no media errors and clocks within approximately 22ms in the recorded check. This is playback/media evidence, not a claim of uninterrupted audiovisual viewing or subjective listening.

Fresh audio checks: full decode and finite samples passed. The temporary unity sum measured **−18.01 LUFS / −0.99 dBTP**, with no clipping, then was removed. Narration and music hashes are unchanged. Subjective listening was not performed or claimed; no encoded MP4 exists for this revision.

Remotion ESLint, TypeScript and bundle passed after the final repairs. These checks do not establish viewer acceptance or improved retention.

## Editable source

Project: `/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day7-prompt-injection-remotion`.

`src/PromptInjectionStory.tsx` owns the narrative motion; `src/story-assets.tsx` owns reusable illustration assets and easing helpers; `src/OpeningBroll.tsx` owns the footage trim/fade. `src/Day7.tsx` retains narration, music, SFX and captions. `scripts/review-v2.cjs` and `scripts/review-sheets-v2.py` regenerate the review samples. Design rationale and baseline hashes are in `metadata/revision2-design.md` and `metadata/revision2-baseline.json`.

Use the existing Studio on port 3118. Preserve package/lockfiles, fonts, referenced media and the shared Day 6 dependencies described in v1. The compact v1 source/contact-sheet checkpoint remains under `review/v1/`; unnecessary export files were not created.
