# Day 7 — motion edit and local voice

17 October 2026. Preview: [Day7PromptInjection](http://localhost:3118/Day7PromptInjection).

## Deliverable

- Editable project: `/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day7-prompt-injection-remotion`.
- Composition: `Day7PromptInjection`, 1080×1920, 30fps, 1,912 frames / **63.733 seconds**.
- Narration: exact approved 159 words, five locally generated segments, **62.720 seconds**, natural speed/pitch. The original 50–55-second planning target is shorter than this measured take; no unapproved word edits or speed-up were applied.
- Full English captions: 40 phrase pages, fixed lower lane, at most two lines in reviewed frames. The source stays inline for Remotion's caption editor; `public/captions/day7-en.srt` preserves a separate subtitle file.
- Soundtrack: the same **Sleepy Cat** source as Day 6, ducked for this narration, with original restrained SFX matched to visual arrivals. Source, license and hashes are retained.
- No MP4 export or publication. Day 6's project, shared model and voice reference remain intact.

## Design and timing

The user's five-scene plan is retained: PDF example, instruction/data distinction, direct/indirect routes, tool risk and safeguards, then testing and the closing rule. Use the approved slate `#0B131B`, cyan `#38D9F5` and white `#FFFFFF` palette with Archivo Black/Inter and occasional JetBrains Mono.

Motion serves the explanation: the PDF settles into place; its malicious instruction appears in the document; separate chips travel into context; the malicious chip becomes a requested command; the active injection route gains focus; safeguards replace one another inside a persistent card; the attempted send becomes blocked; the final cyan perimeter closes. Only two short temporary arrows are used in the input handoff. Captions carry the complete spoken explanation.

The recorded-word cue map is `metadata/edit-timing.json`. Key starts: PDF instruction 4.617s; instruction/data 10.930s; direct 21.100s; indirect 27.535s; tool risk 34.070s; safeguards 37.585s; JSON 47.860s; testing 53.990s; final rule 56.635s. The last spoken word ends around 62.390s, followed by the retained audio tail and final hold.

Review caught a 1.27s empty defense-card body. The first controls now enter with “To secure it” instead of waiting for the later least-privilege phrase. The same private-files filename stays visible through the safeguards. The separate closing principle card follows the user's explicit scene-5 brief. The reviewer's alternative of carrying the full email UI through the entire defense/outro was not adopted because the current brief requests sequential safeguards and a dedicated final card.

## Voice and audio evidence

Model: `mlx-community/Qwen3-TTS-12Hz-0.6B-Base-8bit`, revision `50f45ef0047cde7e84c2ef04326acb8ada2436a7`, MLX Audio 0.5.9. It uses the same preserved Day 5 reference already used for Day 6, entirely locally. Voice generation settings, hashes and reference provenance are in `metadata/voice-provenance.json`; generation intermediates and raw ASR remain in the sibling `day7-voice` folder during production.

Narration SHA-256: `873bb4d4ab00bb3899ff42bc32e6de29c710d7cd35222008727b44a4d4027c64`. PCM is mono 24kHz. Five segments join with 180ms pauses. Canonical captions reproduce all 159 approved tokens exactly; Whisper recognition is retained separately. One unhinted ASR pass wrote “attacker type”; a separately labeled vocabulary-prompted pass recognized “attacker types.” This diagnostic discrepancy is recorded, not silently treated as proof of pronunciation.

Fresh signal checks: narration −20.89 LUFS / −0.96 dBTP; music −34.83 LUFS / −17.90 dBTP; SFX −41.54 LUFS / −27.99 dBTP. The temporary unity mix measured **−18.01 LUFS / −0.99 dBTP**, with full decode and no clipping, then was removed. Retained stems contain no duplicate narration. The scene-4 tail was inspected after its ASR endpoint approached the clip end; decay to a zero last sample and remaining tail showed no signal evidence of cutoff.

Signal/ASR checks do not establish naturalness or speaker likeness. **Subjective listening was not performed or claimed.** No encoded MP4 audio has been checked because this is a preview edit.

## Visual and runtime checks

- Captured 16 overview poses and 55 adjacent transition frames (start, motion, arrival, hold), with final contact sheets in `review/`. Parent inspected overview and the repaired defense/input-transfer poses; an independent GPT-5.6 Sol reviewer inspected the overview and dense transitions. No visible collision or caption/graphic overlap was found in those samples.
- Muted visual comprehension: the inspected frames show a summary request, malicious PDF text, two entry routes, a requested email attachment, access restrictions, approval, a failed test action and the final rule. This is still-frame comprehension evidence, not a complete continuous muted playback review or an audience result.
- Narration/motion synchronization: absolute cues come from canonical words aligned to the recording, and SFX land on the actual visual arrivals. DTW timing is approximate, not sample-accurate phonetic timing.
- Browser playback observed advancing from frame 58 through 995 to 1,187; all three audio elements reported `readyState: 4`, `paused: false`, no media error and closely aligned playback clocks. Captions and graphics changed with the clock. Playback was paused after the check.
- Remotion ESLint/TypeScript and bundle passed. Repository lint and Next.js production build passed (53 pages) after playbook updates.
- No retention metrics, subjective listening result, viewer acceptance or publication claim is made.

## Recovery and editing

Run commands inside the editable project:

```sh
npm run dev
npm run lint
npm run build
```

The Studio uses port 3118. `src/PromptInjectionStory.tsx` owns graphics; `src/Day7.tsx` combines visuals, inline captions and three audio stems; `src/Root.tsx` registers the composition. `scripts/build-edit.py` regenerates cue metadata and caption source from the canonical script/timings, so save any manual Studio caption edits before rerunning it. `scripts/build-audio.py` rebuilds music/SFX and measurements from the frozen music source and cue map. Capture scripts are included for targeted visual review.

Dependencies currently reuse the Day 6 `node_modules` symlink; the local package/lockfiles permit `npm ci` recovery if that shared install is unavailable. Voice synthesis additionally uses the retained Day 6 model/runtime/reference by absolute path. These shared dependencies are required assets, not cleanup candidates. Apply post-upload cleanup only after every requested destination is verified, preserving the edit and all referenced media.

## Reusable preference saved

The user explicitly requested captions and the Day 6 soundtrack by default for **every Short and short-form video**, unless they say otherwise. The authoritative [short-form defaults](../../video-production.md#short-form-defaults) now carry that rule; the playbook entry point and brief template link to it.
