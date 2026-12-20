# Day 6 — question hook, B-roll and starting banner

17 October 2026. [Open the revised preview](http://localhost:3117/Day6ContextEngineering). **70.333 seconds, 1080×1920, 30fps / 2110 frames.** No MP4 export or publication. [V2](video-handoff-v2.md) is preserved as history.

## New opening

> You type one sentence. Is that all the AI sees?

This 10-word question follows the user's proposed angle. The [hook research](hook-research-v1.md) considers three options against official YouTube, Google and Meta guidance. The chosen wording is an editorial judgment, not an empirically best hook. It leads straight into the existing approved answer: “When you type into ChatGPT or Claude, your message is only part of what the model receives.” No extra definition or voiced branding was added.

The new 100-frame intro uses a close-up of hands typing on a phone, with a brief **Day 6 · Context Engineering** banner and two English caption pages. The licensed [Mixkit 1711 source](https://mixkit.co/free-stock-video/a-person-texting-on-a-smartphone-1711/) is used at natural speed, from 1.0–4.333s, in a fixed centered portrait crop. The screen's text is unreadable and the footage does not establish an actual send press; it illustrates typing. The existing graphic supplies the explicit fictional message and the app-built input. Source, license, hash and contact-sheet evidence are [saved locally](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion/media/broll/README.md). No added grade or decorative zoom.

## Voice and timeline

The hook was synthesized locally using the same preserved Qwen3-TTS model, Day 5 voice reference and MLX Audio runtime. The new hook is 3.333s after removal of only a quiet tail; a −1.71dB linear adjustment matches the accepted opening's measured −20.58 LUFS. No speed, pitch or compression change. [Hook generation, captions and verification](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-voice/hook-v1/README.md).

The 64.960s approved WAV remains byte-identical. Its entire visual/caption group moves by exactly **100 frames**, preserving all original cue relationships. The separate Day 7 card remains 93 frames / 3.1s, now at **67.233–70.333s**. Source caption data is intact: two hook pages plus 35 explanation pages, with the final CTA supplied by the end card. Total narration is 182 spoken words.

The original hook generation, quiet-tail trim, level measurement and unhinted/vocabulary-only ASR are retained. Whisper wrote “AICs”; the explicit phonetic expansion to “AI sees” matches the supplied text. This is documented as an ASR spelling ambiguity, not a raw exact-text match or a subjective listening assessment.

## Music

The same Day 5 Sleepy Cat source remains at the established base level. New music v3 covers all 2110 frames. Ducking uses an analysis-only, exact PCM concatenation of the new hook and approved recording; the preview still mounts the two voice clips separately. The closing reduction moves to 58.333–59.333s and the final fade to 67.833–70.333s. [Music evidence](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion/review/music-v3/README.md).

Full decode, finite-sample, duration, peak and preservation checks passed. Diagnostic mix: **−17.80 LUFS, −0.92dBTP**. The approved WAV, previous stems and previous provenance files are unchanged. The new asset existed before MusicBed was switched to it; Studio was reloaded and its waveform appeared with playback advancing.

## Review

- Final ESLint, TypeScript and Remotion bundle passed.
- Twenty-one actual 432×768 frames captured. Parent reviewed the hook and ending sheets; independent review inspected 15 frames, including 99→100 and 2016→2017 boundaries. No sampled blank join, clipped banner/caption or changed end-card duration. [Visual review](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion/review/v3/visual-review.md).
- Full source captions match their JSON timing records, approved voice hash matches, hook copy hash matches and the main music is mounted once. [Timeline and final checks](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion/review/v3/verification.json).
- The live preview displayed the new hook and shifted explanation, with loaded music and advancing playback. Transient caption hot-refresh errors during edits were not present in the captured final frames or visible reloaded composition.
- Sampled visual and signal checks do not establish full subjective audiovisual comfort, voice likeness, viewer comprehension or improved retention. The new hook awaits user feedback.

## Editable assets

[Project](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion) · [Hook scene](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion/src/HookScene.tsx) · [Hook voice](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion/public/audio/day6-hook-v1.wav) · [Frame review](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion/review/v3/hook-review.png) · [Final verification](/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day6-context-remotion/review/v3/verification.json). Existing v2 source snapshots are in `review/revision-2/`.
