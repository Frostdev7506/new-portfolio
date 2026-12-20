# Day 9 — RAG vs agentic RAG

Editable 1080×1920 / 60fps Remotion project, canonical script revision 9 and full natural audio revision 10, updated 21 October 2026.

[Interactive preview](http://localhost:3149/Day9AgenticRAG) · [Episode brief](/Users/neeraj/neeraj/projects/Porfolio_blog_Site/video/videos/2026-10-20-agentic-rag-vs-rag-short/BRIEF.md) · [Publication and cleanup](/Users/neeraj/neeraj/projects/Porfolio_blog_Site/video/videos/2026-10-20-agentic-rag-vs-rag-short/publication-2026-10-21/README.md)

The user's exact 250-word narration has 20 newly synthesized continuous takes and nine contextual RAG occurrences. Measured runtime is 121.350 seconds / 7,282 frames. The 11 scenes follow definition, contrast, controlled loop, bounds, evaluation, two company examples, decision rule, rocket/sword joke and separate Day 10 ending. Headphone/warranty video scenes are superseded. Slack and Dropbox artwork is a labeled illustration of sourced features and fictional sample records.

The supplied RAG recording is conditioning guidance only; no output word splices, pitch shift or time stretching. `public/audio/narration.wav` is the full new voice; `public/audio/mix-preview.wav` adds the rebuilt ducked Sleepy Cat bed. `rag-context-review.wav` contains complete generated RAG paragraphs for listening review. Alignment and ASR are diagnostics; human pronunciation acceptance remains pending.

Five muted 2026-origin anime/meme clips follow finished explanations, with 1.17–1.30 seconds of speech-free hold before each cutaway. Source files, ranges, dates and hashes are recorded in `assets/` and `src/meme-cuts.json`. The original 2026 rocket/sword artwork provides the final gag.

Run `npm run dev` for Studio. Validate using `npm run verify`, `npm run lint` and `npx remotion bundle src/index.ts --out-dir=/private/tmp/day9-cleanup-verify-build --log=error`; the pinned CLI requires the explicit `--out-dir` flag. `scripts/review-frames.mjs` captures still images and `scripts/contact-sheet.mjs` groups them; neither exports video.

The frozen canonical revision 9 / audio revision 10 export was published on [YouTube](https://www.youtube.com/shorts/BLcwFprzpwE), [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7518539795246137344/) and [Instagram](https://www.instagram.com/jareenforthewin/reel/DevptFDg4z7/). After publication verification, scoped cleanup removed both rendered MP4s and generated review/build artifacts while preserving source, current media, all 20 take pairs and the shared runtime. See the [cleanup receipt](/Users/neeraj/neeraj/projects/Porfolio_blog_Site/video/videos/2026-10-20-agentic-rag-vs-rag-short/publication-2026-10-21/cleanup-receipt.json) and [exact manifest](/Users/neeraj/neeraj/projects/Porfolio_blog_Site/video/videos/2026-10-20-agentic-rag-vs-rag-short/publication-2026-10-21/cleanup-manifest.json).

**Do not render/export autonomously.** A future export requires a fresh interactive review and explicit render instruction. The verified recovery command is `npx remotion render src/index.ts Day9AgenticRAG out/day9-agentic-rag-rev9.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=320k --sample-rate=48000 --concurrency=4 --log=error`.

The project reuses local series dependencies through its existing node_modules symlink. Direct versions and local fonts remain pinned. Do not remove shared runtime dependencies. Earlier timing files, archived audio takes and revision 8 reviews are historical, not current delivery evidence.
