# Day 10: API tools, sandboxed code and MCP

**Current approved cut:** revision 3, canonical script revision 8 (201 lexical words), 1080×1920 at 60fps. The measured source composition is 83.210s; delivery metadata records 83.216667s. The hook is followed by the captioned JoJo reaction, then API → sandbox → MCP → overlap → choice. Eight main scenes and four reactions describe this edit, not a future template.

**Last recorded upload:** YouTube scheduled for 25 October 2026 at 10:00 AM IST after user review and approval. [Publication/recovery record](../../playbook/videos/2026-10-21-mcp-short/publication-2026-10-25/README.md) · [YouTube URL](https://www.youtube.com/shorts/BhYEjyvxyXo). This is a dated checkpoint, not a fresh live-visibility check.

**Retained delivery:** `/Users/neeraj/Downloads/day10-api-sandbox-mcp-r3.mp4`, recreated at the user's explicit request after initial cleanup. Keep this file. [Retention verification](../../playbook/videos/2026-10-21-mcp-short/publication-2026-10-25/downloads-retained.json).

For edits, read [the playbook router](../../playbook/README.md), [current brief](BRIEF.md) and [design direction](DESIGN.md). Preserve approved audio and script outside the requested change. New narration follows the shared voice profile in the current workflow. Every future composed export follows its [preview-before-render gate](../../playbook/video-production.md#preview-before-rendering).

## Edit and reproduce

- Source: `index.html`, modular `compositions/`, `DESIGN.md`, `STORYBOARD.md` and `scripts/build.py`.
- Canonical [script](../../playbook/videos/2026-10-21-mcp-short/script.md) and [voiceover text](../../playbook/videos/2026-10-21-mcp-short/voiceover.txt).
- Current narration: `assets/audio/r2/narration.wav`, placed at composition 3.6s. It already contains opening silence and the voiced Day 11 ending; layering the separate CTA source would duplicate it.
- Current music: `assets/audio/r3/music.wav`, rebuilt from time 0 for the JoJo insertion. Six topic-length takes, the Qwen3-TTS 1.7B model and unprocessed speed/pitch are recorded in [audio provenance](notes/audio-provenance-r2.md).
- Active timing: `data/audio-timeline.json`, `audio-captions.json` and `edit-map.json`. Alignment is approximate acoustic guidance. The 197 body-caption words plus four ending-card words match the 201-word narration.
- Generated teaching/caption/reaction HTML belongs to `scripts/build.py`; change that source rather than patching generated files. `scripts/build_jojo_music.py` rebuilds the inserted gap's music.
- Episode runtime: HyperFrames 0.8.192 in the project's scripts/lockfile. Keep its pin unless an upgrade is part of the requested work. Media provenance: `assets/media-manifest.json`. Original registry sources stay under `vendor/*.html.source`, outside composition discovery.

Recorded local rebuild and preview commands, run from this directory after checking their dependencies:

```sh
/Users/neeraj/.venvs/day6-voice/bin/python scripts/build_jojo_music.py
python3 scripts/build.py
npm run check
npm run dev -- --port 3150
```

The recorded Studio address is `http://localhost:3150/#project/day10-api-sandbox-mcp`; confirm the server and nonzero composition duration before a handoff. A preview/build command is not export authorization.

## Evidence and history

[Revision 3 review](../../playbook/videos/2026-10-21-mcp-short/preview-review-r3.md) records the actual JoJo insertion and 0-error/0-warning HyperFrames checks. [Revision 2 review](../../playbook/videos/2026-10-21-mcp-short/preview-review-r2.md), r2 timing under `data/r2/`, `history/r2-before-jojo/` and older audio/history describe superseded checkpoints. Full subjective listening is not established by their objective checks.

The later publication/retention records above supersede the old preview-only stopping point for that delivered revision. They do not authorize exporting a future edit. Source, audio/media/history, shared dependencies and compact proof remain the recovery material.
