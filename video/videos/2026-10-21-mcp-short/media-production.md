# Day 10 anime B-roll and source preparation

Prepared **24 October 2026** for the Day 10 APIs, sandboxes and MCP preview. This is an asset handoff only: no composition, preview timeline, rendered draft or exported video was created.

Four exact 1.8-second silent square H.264 anime editing copies and one optional live-action reaction are in [`output/day10-api-sandbox-mcp/assets/video`](../../../output/day10-api-sandbox-mcp/assets/video). Exact source hashes, source ranges, transformations, playback posters, rights limits and review sheets are in [`assets/media-manifest.json`](../../../output/day10-api-sandbox-mcp/assets/media-manifest.json). The protected official-trailer source is retained separately under `assets/video/sources/`.

## Selected files

| File | Duration | Visually verified action | Suggested Day 10 placement |
| --- | ---: | --- | --- |
| `anime-drstone-execute-result.mp4` | 1.800s | A worker raises a pickaxe, the crystal wall activates, and the partners finish with a fist bump. | Sandboxed-code/test workflow after the real workflow steps are readable: execute → visible result → settled success. |
| `anime-witch-hat-shared-interface.mp4` | 1.800s | Multiple drawn circles surround one figure, then a pen adds another symbol to the same diagram; the final frame holds for 0.2s. | MCP reusable-interface beat after the real client/server relationship is established; metaphor only. |
| `anime-witch-hat-success-reaction.mp4` | 1.800s | A character gestures, glowing marks appear, and she raises her hands toward her mouth in delighted surprise; that reaction holds for 0.75s. | Brief reaction after the illustrative invoice result has visibly returned and held. |
| `anime-liar-game-token-countdown.mp4` | 1.800s | A woman reacts, a hand selects token 11, a one-second countdown appears, and the masked dealer supplies an exit handle. | “What about tokens?” as a literal token/countdown pun, followed immediately by the real cost caveat. |
| `meme-pattinson-skeptical-course-sales.mp4` | 2.711s | Pattinson opens his hands and gives a skeptical audit look before the trailer cuts away. | Optional after both fictional headlines reveal the same BUY MY COURSE button; let the button land first. |

The first four clips satisfy the requested anime treatment across three identifiable shows in Crunchyroll's first-party Spring 2026 trailer: *Dr. Stone: Science Future*, *Witch Hat Atelier* and *Liar Game*. Two Witch Hat excerpts are retained because they show distinct literal actions. The Pattinson cut reuses the retained Day 9 source rather than downloading another reaction.

## Source and trim decisions

- The Day 9 manifest already retained the official Crunchyroll trailer URL and a short Witch Hat reaction. That 2.127-second trim was too narrow for the requested execute/result, shared-interface and token-cost actions, so the same official trailer was downloaded once as video-only H.264 format 137 and preserved unchanged.
- Every anime delivery clip is a browser-friendly 720×720 H.264 MP4 with `yuv420p`, constant 30fps, exactly 54 frames / 1.8 seconds, fast-start metadata and no audio stream. The 1920×1080 original remains untouched.
- The anime source ranges are `8.85–10.65`, `33.65–35.25`, `35.05–36.10` and `47.20–49.00` seconds. The two short Witch Hat actions clone-hold only their final source frame to reach 1.8 seconds; no generated in-between frames or speed change is used. The Pattinson source range remains `30.45–33.15` seconds in the A24 trailer, inherited from the Day 9 manifest.
- Center square crops were chosen only after checking the full source and range-specific contact sheets. The selected actions stay inside the crop; no speed change, generated frames, captions or new logos were added.
- A local Stripe PNG was found in an old article-design workspace but had no standalone logo provenance record. It was not adopted. No Decagon, E2B or Goose mark was invented.

The reproducible anime trim shape was:

```sh
ffmpeg -ss <source-in> -i assets/video/sources/crunchyroll-spring-2026-trailer-source.mp4 \
  -vf "trim=duration=<source-duration>,setpts=PTS-STARTPTS,crop=1080:1080:(iw-1080)/2:0,scale=720:720:flags=lanczos,setsar=1,format=yuv420p,tpad=stop_mode=clone:stop_duration=<optional-hold>,fps=30,trim=duration=1.8,setpts=PTS-STARTPTS" \
  -an -c:v libx264 -profile:v high -level 3.1 -crf 19 -preset medium \
  -movflags +faststart -fps_mode cfr <output>.mp4
```

## Editorial boundaries

- The teaching action stays primary. Show the request, validation, execution and returned evidence before a reaction cut; anime must not substitute for the invoice, test logs, MCP relationship or cost caveat.
- The Dr. Stone cut is an execute-to-result metaphor, not footage of Lark, E2B or a browser test. The Witch Hat diagram is a shared-interface metaphor, not MCP evidence. The Liar Game piece is not a model token or money.
- Use roughly 1–2 seconds of each production trim. The longer Liar Game and Pattinson files retain edit handles; there is no obligation to use every selected file.
- Keep the original show logo when it remains in frame. Do not remove ownership marks or present the footage as project-created animation.
- Crunchyroll, the applicable production committees, A24 and performers retain their rights. Public trailer availability is not a reuse license. Publication clearance remains unknown; replace any excerpt if the publishing risk is unacceptable.

## Review evidence

[`review/assets-contact.jpg`](../../../output/day10-api-sandbox-mcp/review/assets-contact.jpg) combines sampled frames from all five production trims in manifest order. Additional sheets in `assets/stills/` cover the full 60.06-second anime trailer, each source range at four frames per second, and each final crop.

FFmpeg decoded every source and output. `ffprobe` confirmed the four anime files are H.264, 720×720, `yuv420p`, constant 30fps, exactly 54 frames / 1.8 seconds and have no audio stream. The optional Pattinson file retains its original `24000/1001` rate and 2.711-second edit handles. The contact sheets, four anime final-frame PNG posters and representative Pattinson poster were visually checked for the start, dominant action, result and exit handle. This review verifies the retained frames and crop; it does not establish publication rights or how a future composed preview will feel at narration speed.

## Reused fonts

- `SpaceGrotesk-Variable.ttf`: actual variable Space Grotesk family; includes Bold.
- `DMSans-Variable.ttf`: actual variable DM Sans optical-size/weight file; includes Regular and Bold.
- `JetBrainsMono-Medium.ttf`: static JetBrains Mono Medium (weight 500). It was deliberately not renamed “Regular.”

Matching SIL OFL files are retained beside the fonts. Hashes and original local provenance are recorded in the media manifest.
