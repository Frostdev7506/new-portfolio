# Day 10 preview revision 2 review

25 October 2026. Canonical script revision 8, 201 lexical words, 79.610s, 1080×1920 / 60fps. [Interactive preview](http://localhost:3150/#project/day10-api-sandbox-mcp). [Receipt](../../../output/day10-api-sandbox-mcp/review/preview-receipt-r2.json). The user rejected r1 for robotic voice, excess text and disrupted comparison flow; r1 is superseded.

## Changes and actual review

- Kept the approved 6.2s two-tab course gag, then one sequence: direct API, sandbox, MCP, overlap and selection. Removed the cost/token scene and fourth reaction.
- Same approved speaker reference; replaced 0.6B local voice model / 15 short takes with 1.7B Base 8-bit / six continuous topic takes. Raw API/MCP spellings replace forced letter aliases. No pitch/speed changes or output word splices. These are method changes, not proof of naturalness.
- Narration explains use/selection. Invoice, failure/retry and shared-tool graphics carry the actions. Removed repeated returned/ready/passed labels, long graphic footers, duplicate headings and extra approval panel. Company credits appear only with the relevant source context.
- Retained full white/cyan narration captions: 197 body words in 34 phrases; separate four-word voiced Day 11 card. Three anime reactions follow completed examples, each with a result hold and source poster.
- Reviewed 12 native stills and two contact sheets at 1.5, 9.8, 18.2, 22.8, 33.8, 37.8, 48.8, 54.2, 60.5, 62.2, 71 and 78s. Active calls/results remain readable, captions have their own lane, old phases clear, and the closing comparison has only three labels. Source media and source-critical claim limits remain recorded separately.

## Fresh verification

`python3 scripts/build.py` returned revision 2,duration79.61,7scenes,3reactions,34caption phrases,197body words. Independent script/audio hashes and promoted data were checked against the r2 package. Canonical script hash remains `4ce255d37b36c06d1de9a456735d8f103826095856578337bccd25487e1dcf18`.

HyperFrames 0.8.192 `check --json --snapshots` exited 0: browser ran, lint/runtime/layout/contrast/craft all have 0 errors / 0 warnings. 31 contrast checks passed. Two layout information items describe the intentional page scroll behind clipped browser viewports. The headline opacity is set to 0 only after it has fully scrolled out, preventing invisible text from being contrast-tested against the root. A missing-heading animation was removed from the deliberately title-free choice scene. The check's motion adapter is disabled; the craft scan sampled 599 instants, and representative frame review supplies separate visual evidence.

The existing live Studio tab was reloaded. It shows 7 main scenes / 3 reaction clips and 01:19 display duration. Playback advanced from 6.2s to 17.627s; DOM-backed media inspection confirmed narration and music are loaded from `assets/audio/r2/`, both duration 79.610042 and readyState 4. Studio reports 79.633333s, within the final 60fps frame boundary. The player was paused at 22.8s and left open for review. This proves playback/source loading, not subjective listening quality.

Objective audio verification passes: 201 canonical word intervals, monotonic positive times, exact 6.2s opening voice silence, three 1.8s reserved reaction gaps, expected headers/durations and all file hashes. The optional mastered mix peaks at−2.38dBFS; the separately placed voice/music sum has a recorded pre-master peak 0.90344. Neither metric establishes audible balance. [Audio provenance](../../../output/day10-api-sandbox-mcp/notes/audio-provenance-r2.md).

Snapshot files were saved locally; the CLI could not update its external history cache due to a filesystem permission error. A manual r1 source/voice baseline is retained. Usage reporting remained unavailable. No allowance is inferred.

## Remaining review boundary

User listening is still needed for naturalness, speaker likeness, pronunciation, joins and music balance. A full continuous audiovisual watch-through and encoded-media review have not been established. Word alignment is approximate acoustic guidance. Anime media rights remain as documented in the manifest; public trailer availability is not a license claim. No composed video export, upload or publication was made. Render only after user review and an explicit instruction for this revision.
