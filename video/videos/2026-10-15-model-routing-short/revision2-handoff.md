# Day 5 — Model Routing

Status: **Recorded revision 2 ready for review; not published.** Updated 15 October 2026.

[Remotion preview](http://localhost:3116/Day 5ModelRouting) · [Verified1080p MP4](/Users/neeraj/.codex/visualizations/2026/10/14/01a1388f-6a8a-7083-8a05-4253e5eee10a/day5-model-routing-remotion/out/day5-model-routing-v2.mp4) · [English subtitles](/Users/neeraj/.codex/visualizations/2026/10/14/01a1388f-6a8a-7083-8a05-4253e5eee10a/day5-model-routing-remotion/out/day5-captions.srt) · [Editable project](/Users/neeraj/.codex/visualizations/2026/10/14/01a1388f-6a8a-7083-8a05-4253e5eee10a/day5-model-routing-remotion)

The user supplied three Floi recordings and confirmed using these takes, removing the deleted prompt-length paragraph and keeping “Follow for Day 6” as an on-screen-only CTA. The written [v5 script](script.md) remains the requested reference; the recorded wording differs. Captions follow the recordings. No replacement speech, time stretching, pitch change or extra denoising was applied.

## Recorded edit

- Sources: project `audio/source/recording-0915-cleaned.wav`, `recording-0920-cleaned.wav`, `recording-0924-cleaned.wav`; frozen source hashes and retained native 48kHz intervals in `audio/edit-manifest.json`. Parts preserve natural delivery; the removed paragraph and long quiet pauses are cut, with 5ms edge fades and 0.3s between parts.
- Picture:1080×1920,30fps,3191frames;106.3667s picture duration (106.368s container). H.264/AAC stereo48kHz; target audio bitrate256kbps. Final file5,778,125bytes; SHA256`f0c53f0a2f845c2c466f5c256949e09d35e9dca7967b7aca0b6f3a9ec3be2414`.
- Music: the same **Sleepy Cat — Alejandro Magaña (A.M.), Mixkit 135** used for Day 4, with voice-driven ducking and fades. Final encoded measurements−17.36LUFS integrated and−1.32dBTP. The audio master hash stayed`b618ba4f22254b501a936febf0bf31ccbd2d576d51720673ca89e889077e0b9a`through the graphics revision.
- Licensed opening footage: Pexels 7140931 by MrColo, muted under the native request/model example. Source, source-page/license evidence, crop/probe/hashes remain under `assets/broll`. The second Mixkit coding insert was deliberately removed from the explanation after the council found it displaced the concrete debugging example; its licensed source remains available.
- Captions:54 spoken pages plus one visual-only CTA; stable lower lane, at most two lines. All 209 recognized words in the retained recording are covered after documented ASR spelling corrections. Timing is approximate DTW plus acoustic boundary review.

## Council revision

The user rejected excessive movement and poor narration/graphic sync, then requested four reviews before changes and an agent council. **Four independent passes completed before editing:** timing, temporal motion, novice comprehension and phone captions. This describes four reviewer perspectives, not four different model families or four listening sessions. [Decision record](council-review.md).

The review found that squeezing old choreography into new scene lengths accelerated some sequences over 3× and left results almost no hold. Two occurrence-insensitive word corrections also moved later occurrences of“router”and“latency”backward. Source timings are now strictly monotonic and occurrence-specific.

Revision 2 uses real elapsed seconds and29 named spoken cues. It removes travelling dots, processor outlines, repeated send/return/result passes, sweeping clocks and overlapping text dissolves. Request/router/check positions stay stable. The A/B graphic waits for its sentence; complete metrics remain readable while the named row is emphasized. The false-pass example keeps “Actual: two charges” beside “Check passed.” Failure/escalation waits for“fails,” and the completed combined route holds through goal/CTA. The final typo correction is tied to“fixing,” beginning13.78s and fully settled by14.13s.

## What was actually checked

- Before changes: timing/source audit of every scene;320 encoded frames at3fps;106 one-second frames;55 caption-page midpoints at270×480; previous32pose frames.
- After changes: independent cross reviews of other reviewers' components, plus39 routing frames,46 cue-boundary frames,12 opening/closing temporal sheets and all 55 caption-page midpoints. Final1080p export includes13 additional keyframe captures; four around13.767–14.167s were directly inspected to verify the final typo cue.
- Lint/TypeScript and bundle passed. Timing regeneration is deterministic; all 55 caption pages, subtitles, scene cuts, duration and audio hashes are preserved. Source/SSR checks confirm exact Caution→Misses identity and unchanged final pose through recap/CTA.
- Full final MP4 decode passed. Dimensions/frame count/audio streams/probe and final encoded loudness checked. Evidence is retained in project `review/council-*`, `review/cue-timing-verification.json` and the copied reports here.
- These are sampled visual sequences, source checks and audio measurements/ASR. **Continuous subjective audiovisual listening was not performed**, and no human comprehension/retention improvement is claimed. ASR interpreted“form”as“work,”“train”as“trained,”and“H”as“edge”from context; final listening acceptance remains the user's review.

## Recovery

Use the project README for exact build/render commands. Remotion4.0.534 and local fonts/media are retained; node_modules is a symlink to the existing Day 3 dependency installation. Reinstall from the lockfile if moving the project. Superseded generated previews/exports and the rebuildable bundle are removed only after replacement verification; see `review/cleanup-council-v2.json`. Keep original takes, source music, B-roll/licenses, current source, source-before review snapshot and final export. No upload, PR or publication was performed in this editing request.
