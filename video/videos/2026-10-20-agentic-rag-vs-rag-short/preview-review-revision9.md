# Day 9 revision 9 preview review

21 October 2026, Asia/Kolkata. **Canonical revision 9 / audio revision 10. Preview ready for user review; no video exported.**

[Interactive preview](http://localhost:3149/Day9AgenticRAG) · [Exact script](script.md) · [Audio generation and limits](audio-production.md) · [Motion changes](motion-revision9.md) · [Independent review](review-revision9.md).

## Current recording and source identity

- Exact user-supplied narration: **20 paragraphs, 250 lexical words and nine RAG occurrences**. Canonical SHA-256: `eac636d7d4387df14c194a269bb265c98a53c9a312747f8d33f845fcee341a60`.
- All 20 takes newly synthesized continuously, seeds 2910–2929; speed 1; no output word splices, pitch processing or time stretching. Supplied pronunciation reference is conditioning only.
- Measured duration **121.350s**, **7,282 frames** at 1080×1920/60fps, 11 scenes. Narration body ends at 119.150s; separate Day 10 ending runs to 121.350s.
- Full narration SHA-256: `dd8f7e719b56bd64027f29b174bcc1b51ec9d974d154ddf49c0c30eb3ffb4770`.
- Mixed preview SHA-256: `711703e430924af178912a0c2557c8f95ac20f0596595ab8642652285a457fe6`. Studio cache key `711703e43092`.
- Caption count **250**, with positive monotonic approximate acoustic intervals and paragraph-aware page boundaries. White/cyan captions remain at y1490; the Day 10 card carries its own voiced wording.

## Visual review

Fresh still capture produced **142 PNG images**, six contact sheets and **0 reported browser errors**. `review/frame-manifest.json` records SHA-256 hashes of the eight runtime source/timing files; all matched at the end of capture and in the parent's subsequent read-only audit. Repeated seek to frame 4526 after frame 5493 reproduced the identical image hash. This checks deterministic sampled output, not a complete audiovisual watch-through.

The parent reviewed the source, six first-pass sheets and the final opening, production introduction/permission gate, Slack source/citation, Dropbox pre-execution gate/validated recap and reaction handoff frames. The visual implementer additionally reviewed all six final sheets. Opening duplicate labels were removed; production now has a visible panel during its introductory paragraph; the Dropbox post-run footer says “Validated execution.” Sample-data provenance is 31px; compact questions are 30px at full composition resolution.

The model request, app Tool/Inputs/Permissions gate, execution, returned evidence and answer/another-lookup choice appear sequentially. Evaluation uses four successive small groups rather than displaying six metrics at once. Slack shows the exact question, Nisha's checkout failure, Devon's hold decision, the two-clause cited answer and the matching Devon source [2]. Its scoped classification remains visible. Dropbox shows the exact question, an app gate before any lookup, date → meeting → attachment, followed by the model-authored plan and application-validation recap. A redundant unreachable result stage was removed. Main content remains above the stable caption lane. No headphone/warranty scene is used.

| Scene | Measured interval |
| --- | --- |
| definition | 0.000–11.240s |
| intro | 11.240–16.760s |
| production | 16.760–37.840s |
| limits | 37.840–45.560s |
| evaluation | 45.560–56.360s |
| bridge | 56.360–59.320s |
| slack | 59.320–80.880s |
| dropbox | 80.880–104.500s |
| decision | 104.500–113.540s |
| cost | 113.540–119.150s |
| cta | 119.150–121.350s |

## More 2026 reactions with reading holds

All five muted source assets have recorded 2026 origin/source dates, file hashes and valid source ranges. The original rocket/sword artwork is separate from these reactions. Source provenance is in `assets/memes-manifest.json` and `assets/source-dates.json`.

| Reaction | Timeline | Clip length | Hold after speech |
| --- | --- | --- | --- |
| decision-loop-realization | 9.590–11.240s | 1.65s | 1.29s |
| checked-before-execution | 36.190–37.840s | 1.65s | 1.24s |
| bounded-api-bill | 44.010–45.560s | 1.55s | 1.30s |
| found-the-launch-decision | 79.230–80.880s | 1.65s | 1.17s |
| found-the-meeting-notes | 102.600–104.500s | 1.90s | 1.21s |

Each reaction starts after its explanation's speech and settled hold. Every cut ends exactly at the scene boundary and hands directly to the next explanation; no brief flashback to the previous graphic is scheduled. Total reaction time is 8.40s. The source trims fit the actual local media durations.

## Validation and limits

- Project `npm run verify`, `npm run lint` and `npm run build` passed after final scene edits. The build bundles JavaScript; it does not encode a video.
- Independent Python audio verification returned `passed-listening-pending` for exact text/take hashes, audio formats/durations, music identity and caption timing. Narration measures −22.1 LUFS / −1.6dBFS true peak; mix −22.9 LUFS / −4.6dBFS true peak.
- Root repository lint passed. Its restricted build failed fetching existing Google Fonts; the network-enabled retry passed, with TypeScript and 59/59 static pages generated. `git diff --check` passed.
- The Studio process remains running. Opening the current preview through the app returned `queued`; no claim is made that the calling window visibly focused it.
- Historical revision 4 MP4 SHA-256 is unchanged: `1805097f23d75359d68eb92ed14a1b3f2b5372420dce051500b14a47d2543328`.

**Human pronunciation/naturalness listening, a continuous audiovisual watch-through and user acceptance remain pending.** Unhinted ASR flags Dropbox/all-hands wording and some “agentic” tokens; recognition is diagnostic and cannot accept or reject the voice by itself. Company screens are sourced illustrations with fictional sample data, not observed product runs. Rights are not established by public clip availability. Audience retention has not been tested.

The standing workflow requires preview, review and a later explicit render instruction. No new MP4, export, upload or deployment was produced.
