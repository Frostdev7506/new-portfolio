# Video preview review

Run this before the [preview-before-render gate](video-production.md#preview-before-rendering). Match review depth to the change size.

> Moved here from the repository root (`Check.md`) on 21 December 2026. Dated episode records that name `Check.md` refer to this file.

## Choose review scope

- **Full independent review** (new video, structural/timing change, or audio/narration edit): an independent checker agent plays the complete cut at phone scale (with sound and muted), inspects transition start/movement/arrival/hold/adjacent cut frames, and checks seek-sensitive scenes by both playback and scrubbing.
- **Scoped check** (small visual, typo, caption-styling, or spacing edit with unchanged audio/timing): inspect only the affected frames, adjacent cuts, and protected script/audio/cue hashes. No independent full-cut re-watch is required.

**No audio playback?** Verify objective audio checks instead (cue alignment, waveform/silence boundaries, word timestamps, and `ffprobe`/loudness on exports). Mark subjective listening `Unverified — no audio playback` without blocking handoff.

## Review loop

1. **Identify the revision.** Provide the working preview URL/composition, revision, brief, approved script/cue map, requested change, and protected inputs. For visual-only edits, record script, audio, and cue hashes before editing.
2. **Inspect and report.** Mark each applicable check `Pass`, `Fix`, or `Unverified`. For each `Fix`, record scene, timestamp/frame, defect, expected result, and evidence (representative frames for visual defects; listening scope for audio).
3. **Revise and recheck.** Fix in-scope items, then recheck the failing cases and adjacent cuts. Replay the full cut only if timing, narration, or scene structure changed.
4. **Hand off.** Record the preview URL, revision, checker (if full review), evidence, resolved findings, and any `Unverified` items in the episode record.

## Preview checks

| Check | Evidence of a pass |
| --- | --- |
| Scope and integrity | Requested changes are visible; protected inputs match baseline; assets load; aspect ratio and duration match the brief. |
| Series look | Palette, typography, stroke weights, and spacing match the reference; focal subject reads first at phone size; text stays legible. |
| Composition and legibility | Densest frame fits safe areas at phone size; labels are clear; visual hierarchy survives muted. |
| Motion and continuity | Moves clarify change/handoffs; no clipping, flicker, overlap, early disappears, or jumps; holds give reading time. |
| Narration and captions | Action, captions, and word highlights match audio; first/last words, joins, music balance, and ending tail are clean (or marked `Unverified — no audio playback`). |
| Claims and footage | Graphics match the stated mechanism; illustrative data is labeled; required B-roll/reactions play; quoted comments use real screenshots. |
