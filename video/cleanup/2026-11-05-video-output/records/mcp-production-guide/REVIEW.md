# MCP tutorial — current review

Updated 4 November 2026. Active revision **7**, **18:16.800**, 1080×1920/30 fps, 55 scenes and 881 caption groups. The user requested breathing room between sentences while keeping the normal fast speaking speed. The same approved voice and Sleepy Cat bed remain in one audio master. R7 has now been exported and published at https://youtu.be/W_5nOBNx1ss after the user's explicit publication request. Current publication/export evidence is in `publication/` and the episode README.

## Sentence pacing

Revision 7 adds **211 pauses**, totaling **64.107 seconds**. The intended annotated sentence gaps vary around 0.46–0.52 seconds, with approximately 0.58–0.70 seconds at section changes. Existing longer pauses remain. Twenty-seven uncertain sentence boundaries are preserved because no suitable quiet inter-word cut was verified; other boundaries already had enough space. This is a targeted silence insertion, not a new voice generation or a change to the speed inside phrases.

Cuts use the original Whisper DTW token centers and measured low-energy waveform windows. Three-millisecond ramps are confined to those quiet cut edges. A sample comparison proves that every source sample outside those ramps remains identical and every inserted interval contains zero speech samples. There is no tempo or pitch change, per-sentence gain adjustment, gate, denoiser or chapter voice effect. The original R5/R6 assets remain intact.

The one-file master is `assets/audio/master-r7/mcp-voiceover-sentence-pauses.wav`, with a matching MP3 and a 48-second opening sample. The mix retains the prior fixed voice gain/peak protection and the exact licensed Sleepy Cat source, EQ and quiet gain; its ending fade follows the extended duration. Both final formats decoded completely for measurement. MP3: **−16.60 LUFS**, **−2.09 dBTP**, **LRA 4.2**. Full subjective listening remains for user review.

## Resync and visuals

The exact pause map shifts all 55 scene windows, 730 GSAP timing calls, 881 caption groups, word highlights, chapters and SRT. Every scene's CSS remains byte-identical. Layout, copy, geometry and topic flow are preserved. Twenty-nine silent recording placements have derived editing sources that hold genuine captured frames during the added gaps, then continue at 1×. Their original files, offsets, source hashes and exact holds are recorded in `data/sentence-pauses-r7-media.json`; no generated UI or result is introduced.

Five representative source-hold checks found essentially identical pictures throughout each hold and a mean grayscale difference below 0.36/255 from the genuine source. Root checks confirm one audio element, unchanged narration words, monotonic caption intervals, 55 scenes and 881 groups. The prior unpaused builder now refuses to overwrite revision 7 accidentally. The reviewed R6 source snapshot is preserved under `notes/backups/r6-before-sentence-pauses/` with `.source` extensions.

## Verification

`notes/check-all-scenes-r7.json` samples the midpoint of every scene: zero static/runtime/layout/contrast errors, zero runtime/layout warnings, 23/23 contrast checks passed. `notes/check-sentence-pauses-r7.json` adds nine opening pause-boundary samples and the whole-duration craft sweep: zero errors, 32/32 contrast checks passed and no craft warnings. The 24 retained static warnings describe the caption-track density and deliberate scene-local media offsets; they are unchanged categories from revision 6. No whole-film motion assertion pass is claimed.

Before/after snapshots cover the opening, definition, setup, SDK, OAuth token movement, actual VSCodium selection, ChatGPT result, client comparison and final frame. The original geometry and results remain visible. Files: `notes/review-r7-before/`, `notes/review-sentence-pauses-r7/` and `notes/review-r7-pause-boundaries/`. The opening pause snapshots confirm captions clear during the added gaps and resume on the next phrase. The enlarged interactive preview recovered from a hot-update React 185 error after a reload, showed the new 18:16 duration at 1×, advanced from 0.277 to 54.667 seconds, and was left paused at the opening. This confirms the live review surface, not a complete audiovisual watch-through.

## Hosted implementation and remaining limits

Both hosted services, real Auth0 sign-in/refresh, private ChatGPT T104 retrieval, Inspector tenant isolation and fail-closed missing-company sign-in were verified in revision 6 and retained. Maya's Acme assignment remains restored. ChatGPT exposes a retrieval summary; Inspector supplies the actual input/JSON output. ChatGPT write confirmation remains untested. Free educational hosting has no production SLA. Prior backend, genuine recording and visual evidence remains in `notes/review-r6-before-sentence-pauses.md` and the repository's `examples/mcp-support/HOSTED.md`.

The weakest small-text detail is still the long live endpoint URL. The focus crops keep the essential ticket title, status and priority readable; the irrelevant continuation of the description is naturally cropped. The soundtrack and full narration need the user's final listening review. The sound pack has not been supplied.

## Review gate

[Interactive preview](http://localhost:3027/#project/mcp-production-guide?v=1&t=0&tab=design&rc=0). R7 was exported after the user explicitly requested YouTube publication, and the public upload/playback is verified. Future edits still require a fresh preview and explicit export instruction. Public MCP directory submission remains a separate, unperformed action.
