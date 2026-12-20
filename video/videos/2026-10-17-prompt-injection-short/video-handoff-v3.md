# Day 7 — assets carry the explanation

17 October 2026. Current [Remotion preview](http://localhost:3118/Day7PromptInjection). The user rejected the remaining text in v2 and requested the Day 6 approach: recognizable assets, full captions and an opening-only Day 7 banner. This revision supersedes [v2's graphic treatment](video-handoff-v2.md). No MP4 export or publication was requested or performed.

## Changes

- Removed graphic headings, labels, filenames, prompt prose, code statements and status sentences. Full English narration captions remain unchanged.
- The small **DAY 7: PROMPT INJECTION** banner appears only at 0–4s, fading from 3.5–4s. It is absent for the rest of the edit.
- Retained licensed portrait typing B-roll at the beginning. An enlarged folded PDF takes over as the footage fades.
- A red document-to-email pictogram represents the malicious instruction. It starts inside the document, moves into the model input, and later enters through either a user chat or a document. Color, origin and movement carry the distinction.
- The same locked file and open envelope remain through the safeguards. A scanner flags an instruction, then another recognizable document-to-email instruction escapes during the caveat; a human visibly holds the gate; braces surround the unchanged instruction during the JSON line.
- The test attachment advances to the permission rail, stops and rebounds. The same blocked arrangement remains through the closing narration.

The graphic layer contains no words after four seconds. JSON braces are the only later characters; the captions explain their meaning. A source AST audit found only the opening title as JSX text and the two braces as literal text expressions. Live DOM checks confirmed the opening title at frame 0 and an empty graphic-text value at frame 120, separate from narration captions.

## Preserved

The edit remains **63.733s**, 1080×1920 at 30fps. Its approved 159-word narration, natural speed/pitch, 40 caption phrases, Day 6 Qwen voice and **Sleepy Cat** music remain identical to the baseline. `metadata/revision3-preservation.json` verifies hashes for narration, music, SRT, narration metadata, cue timing and `src/Day7.tsx`.

B-roll license/source evidence and the latest objective audio checks remain in the [v2 handoff](video-handoff-v2.md) and project metadata. The temporary unity mix measured −18.01 LUFS / −0.99 dBTP with full decode and no clipping. Subjective listening was not performed or claimed. Visual changes do not establish audience retention gains.

## Review evidence

Rendered 64 one-second samples across the complete duration and 159 additional poses around scene cues, the title fade, document transfer and both injection routes. Contact sheets are in `review/v3/full/` and `review/v3/motion/`. Parent inspected every full-timeline sheet at phone size. The caption lane remains clear and the opening banner is absent from four seconds onward in those samples.

The human was revised from a detached icon row to an arm/hand physically holding the permission rail. The test movement was extended so the file reaches the rail before rebounding. An extra paper/check/lock arrangement was removed from the ending to retain one focal result. The input tray waits for the moving paper to clear.

Independent GPT-5.6 Sol review caught one semantic issue in the initial v3 samples: an escaping red dash no longer looked like the attack. It was replaced with the same document-to-email pictogram, and affected poses were recaptured. The reviewer otherwise confirmed the attack origins, human-held gate, unchanged JSON payload, file rebound, caption lane and held ending in the sampled frames.

The final independent recheck of frames 1315, 1321, 1327 and 1335 confirmed the escaping token retains its identity and clears the scanner, envelope, rail and caption lane. No further material findings remained in the sampled review. Preview proof: `review/v3/studio-preview.png` at six seconds, showing the enlarged PDF and narration caption with no persistent day badge or graphic labels.

Live playback was observed advancing from frame 2 to 1,097. All three audio elements reported readyState 4, no media errors, active playback and clocks within approximately 22ms. Repository lint and Next.js production build passed (53 pages) after the playbook update.

This is sampled visual-comprehension and transition evidence, not a claim of uninterrupted audiovisual viewing, subjective audio acceptance or a security-system test. Remotion ESLint/TypeScript and bundling passed. Narration cues and the entire audio/caption arrangement remain unchanged.

## Editable source and reusable guidance

Project: `/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day7-prompt-injection-remotion`.

Primary files: `src/PromptInjectionStory.tsx`, `src/story-assets.tsx`, `src/OpeningBroll.tsx`; audio and captions remain in `src/Day7.tsx`. Run the existing Studio on port 3118. V2 source is retained under `review/v2/source/`. `metadata/revision3-design.md` documents the repository UI/UX skill assessment; `metadata/revision3-text-audit.json` records the text audit. Review scripts accept `--v3` / `v3` to reproduce the current evidence.

The user's preference is saved once in [asset-led motion graphics](../../video-production.md#asset-led-motion-graphics), with pointers from the playbook entry point, brief template and editing-skill catalog. It applies to future motion work unless the user changes the brief. Existing caption/music and post-upload cleanup defaults remain in effect.
