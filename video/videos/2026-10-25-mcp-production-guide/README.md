# MCP tutorial — published revision 7

**Local cleanup, 5 November 2026:** The user requested removal of previous video projects and renders to free disk space. This episode’s local `output/` project was deleted, including unpublished drafts where applicable. Preview/source paths below are historical. Shared voice references, compact records and the explicitly retained Day 10 Downloads MP4 were preserved. See the [cleanup receipt](../../cleanup/2026-11-05-video-output/receipt.json) and [retained project records](../../cleanup/2026-11-05-video-output/records/).

4 November 2026. The user explicitly requested a companion repository, a matching blog and publication of the current video on YouTube. The active R7 preview was exported without changing its composition.

- **YouTube:** https://www.youtube.com/watch?v=W_5nOBNx1ss — Public, saved and verified after reopening Studio. Signed-out playback advanced from 00:00 to 01:02. The watch page displays the correct title/channel, 24 chapters, repository link, credits and hosting caveat. Studio accepted the manual English subtitle track. Both platform checks reported no issues.
- **Companion repository:** https://github.com/Frostdev7506/mcp-api-production-guide — tag `video-r7`, commit `ea59292`. All six application source files match the video project. A fresh public clone passed all 16 HTTP/MCP integration tests against a fresh isolated development database. The repo includes local setup, hosted setup, pinned CLI deployment commands, troubleshooting, operating limits and timestamp links.
- **Blog:** [MCP explained: connect an AI assistant to your API](../../../blog/posts/mcp-explained-build-server-for-api.md), saved as a draft with two diagrams, a cover and the published video ID. The article parser counts 1,918 words. All ten editorial SEO checks and all 90 website tests pass. Root lint/build remain blocked by generated GSAP bundles/recording source snapshots already included in the portfolio's broad checks; neither is claimed as passing. No portfolio deployment was performed.

## Delivery evidence

The export is 1080×1920, 30 fps, 32,904 frames, **18:16.800**, H.264/yuv420p with one stereo AAC audio track. HyperFrames **0.8.197** rendered it in 39m57.6s. Size: **116,437,089 bytes**. SHA-256: `f26fefcbf3137db4e0e63ae4ccd95931fcdbfd24861a5abe46e85642b798eb8c`.

A full decode passed. Encoded audio measured **−16.6 LUFS**, **4.2 LU LRA**, **−1.9 dBTP**. No black intervals were detected at a 0.02 pixel threshold and 0.12-second minimum. Thirteen representative exported frames and sixteen frames around renderer recapture warnings were inspected. The flagged frames show short scene fade-ins and their adjacent content; the warnings do not represent persistent missing media. This is sampled visual verification, not a claim of a new uninterrupted subjective viewing/listening pass.

The same approved voice remains at 1×. R7 adds 211 quiet-boundary sentence pauses, totaling 64.107 seconds, and resyncs all 55 scenes, 881 caption groups and source-recording holds. The same Sleepy Cat bed remains in the master. The user never supplied the later sound pack; no new chapter voice effects were added.

Compact receipts and measurements are in [publication](../../../output/mcp-production-guide/publication). Export retention/removal is recorded in `publication/cleanup.json`. Required source recordings, audio, fonts, licenses, captions and editing scripts remain available.

## Reproduce the edit

Project: `output/mcp-production-guide`. Use the pinned HyperFrames 0.8.197 runtime; do not upgrade as part of a routine replay. The current clock is in `data/edit-timeline.json`, with `data/sentence-pauses-r7.json`, `data/alignment-master-r7.json` and `data/sentence-pauses-r7-media.json`. The active master is `assets/audio/master-r7/mcp-voiceover-sentence-pauses.wav`. `scripts/add_sentence_pauses.py` and `scripts/retime_scene.mjs` preserve the timing derivation. The old `build_edit.py` refuses to overwrite revision 7.

[Interactive source preview](http://localhost:3027/#project/mcp-production-guide?v=1&t=0&tab=design&rc=0). Future composition changes still require preview review and explicit export authorization.

## Scope retained in the public materials

The hosted demonstration verified sign-in/refresh and reads in ChatGPT and Inspector; ChatGPT write confirmation remains unverified. Private connections and public directory submission are separate. No public MCP directory submission occurred.

Current Auth0 documentation lists Private Key JWT client authentication as an Enterprise feature. The recorded tenant accepted it, which does not establish permanent free entitlement for new tenants. The public guide/description explain this and retain the completely local route. The PostgreSQL-backed API request budget is shared across instances using that database; deployment-specific ingress limits, capacity and counter retention still need attention. Free educational infrastructure has no production SLA.
