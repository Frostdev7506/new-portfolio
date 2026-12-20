# Day 2 — Prefill and decode

**Instagram — 17 October 2026:** [Day 2 Reel](https://www.instagram.com/reel/DemHoOXAIpn/) is published and publicly verified, with the approved edit and cover. [Caption, duration and publication evidence](../../series/instagram-days1-6-2026-10-17/README.md).

**Cleanup update — 17 October 2026:** Local rendered MP4s and confirmed generated review leftovers were removed after preserving and rechecking the editable project. Historical export/review links below may now be unavailable. [Current recovery commands, retained assets and exact cleanup record](cleanup-2026-10-17.md).

**Current cover, 15 October 2026:** [approved clean charcoal/white/cyan PNG](../../series/thumbnail-clean-2026-10-15/day-2-clean-thumbnail-v2.png), saved and verified on YouTube. Follow the [current style specification](../../video-production.md#current-thumbnail-style) for future covers; the earlier designs below are historical.

**Earlier cover, 14 October 2026 (superseded):** [WHY THE WAIT? — PNG](thumbnail/thumbnail-2026-10-14.png) · [editable SVG](thumbnail/thumbnail-2026-10-14.svg). Saved and reopened on existing YouTube video `5rKn3R9MxU8` after [five research/review rounds](../../series/thumbnail-refresh-2026-10-14/README.md); 2160×3840 PNG, 275,445 bytes. The first token appears after prefill; subsequent output is highlighted in decode. Public channel-grid verification passed. Title, description and the already-Public visibility matched their live baseline. Approved video/audio and the prior v1 cover remain retained; historical private-upload records below were not reapplied.

Updated: **12 October 2026**. Current status: **v1 exported and reviewed; YouTube now observed Public; Day 2 LinkedIn draft saved**. The original upload on 11 October was explicitly authorized as **SAVE PRIVATE DRAFT**. On 12 October, Studio showed Public when checked for the user's LinkedIn post; the agent did not change YouTube visibility.

## Approved narration

The [exact approved script](narration-approved.txt) contains **195 words in 12 paragraph sections**. The email example explains prompt processing in prefill, token-by-token decode using the KV cache, compute versus memory-bandwidth limits, first-token versus inter-token latency, and cache memory growth. Preserve this wording unless the user requests a revision.

The approved text remains preserved exactly. The user's actual recorded wording now drives animation timing; the take differs from the written script. In particular, the email question and completed reply remain visual examples rather than spoken lines in this recording. The prompter's null section times are historical preparation data; current timing is in the production project's `audio/cues.json` and `src/timing.ts`.

## Final artifacts and production

- [Open Remotion Studio](http://localhost:3113/PrefillDecode), composition `PrefillDecode`.
- [Final v1 MP4](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/prefill-decode-remotion/out/ai-engineering-day-2-prefill-decode-v1.mp4): **1080 × 1920, 30fps, 3828 frames, 127.600 seconds of video / 127.616-second container**, **9,287,126 bytes**. SHA-256: `aa38404e9a0e2902e8084ddddf95416f09bbbd6709037480df8dde1df88b3e3a`.
- [Generated thumbnail v1](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/prefill-decode-remotion/thumbnail/prefill-decode-thumbnail-v1.png): **941 × 1672 PNG**, **1,773,163 bytes**. SHA-256: `c42e70aba842c3c73092c0a50a22e804be3ba9fa6c555a4a32c09f73cf97c2b1`.
- Source narration: `audio/source/recording-1911-cleaned.wav`, downloaded from the user's Floi recording. The original is retained unchanged; source SHA-256 `eb7e83b83b61f5c06992ecdd6eb787237dcfa9df6e7acbd76ac09fae8c89034b`.
- Audio edit: **152.580 → 127.571 seconds**, removing **25.009 seconds** of quiet opening, ending and long pauses. No voice speed or pitch change, synthesized repair or additional denoising. Retained pauses have 650ms breathing room and 6ms de-click fades in silent margins. Gentle loudness normalization produces `public/audio/day2-voice.wav`.
- Detailed timing and edit records: `audio/edit-manifest.json`, `audio/cue-anchors.json`, `audio/cues.json`, and `audio/verification.json` in the production folder.
- Background music: [Arulo / Mixkit source and reuse notes](music-provenance.md), with Day 2-specific processing in `audio/music/provenance.json`. The current bed is `public/audio/day2-bgm.wav`.

The visual design keeps Day 1's charcoal, ivory and orange palette, local Archivo Black / Inter, envelope asset and connected pairs representing computed results. A separate series introduction and topic graphic lead into one anchored email/reply. Prefill processes the known input positions together; decode feeds the newest piece back in, reads cached results, retains new results, then emits the next piece. The cache shows calculated results rather than text tokens.

Later graphics contrast simultaneous matrix work with waiting for data transfers, retaining “often” and the small-batch qualification. Latency graphics distinguish the request-to-first-token interval from intervals between later tokens. A fixed GPU-memory container gains cached results. Essential labels support muted comprehension; narration paragraphs are not used as slides.

Review covered rendered visual frames and sequences plus automated cue/timing checks. Final FFmpeg decode passed, black-frame detection reported no events, and encoded audio measured **−18.3 LUFS / −4.4 dBTP**. This is not a claim of subjective listening quality. The last spoken word is inconsistently transcribed by ASR; the audio has not been rewritten.

The [aggregated render, visual and audio results](review/final-verification.json) preserve the checks and review limits, with the original record retained in the production project.

## Original YouTube private draft — 11 October

The upload was **saved with Private visibility** on 11 October, as explicitly requested. YouTube Studio returned to the Shorts list showing Private; reopening details confirmed the title, description, custom thumbnail and related video persisted. The historical receipt below documents that upload, before the later Public visibility observation.

- Title: **Prefill vs Decode: How LLM Inference Works | Day 2**.
- Video ID: `5rKn3R9MxU8` — [Short](https://www.youtube.com/shorts/5rKn3R9MxU8), [edit in Studio](https://studio.youtube.com/video/5rKn3R9MxU8/edit).
- [Exact title, description and 17 tags](upload/metadata.json) are saved here and in the production project. Category: Education; educational type: Concept overview; language: English; not made for kids. Reopened Studio confirmed all tags, category/type/language and related-video settings persisted.
- Related video: Day 1 KV caching, `fdulpDUOA_E`.
- Copyright and Community Guidelines checks both showed **No issues found**.
- **SD and HD processing are complete**, verified after refreshing Studio. Private visibility remained saved.
- [Saved-private receipt](upload/receipt.json) records the observation time. The [details screenshot](upload/youtube-details.png) captures the title, description and custom thumbnail; the [final Studio screenshot](upload/youtube-private-hd.png) shows Private visibility and completed SD/HD quality badges. A [thumbnail copy](thumbnail/prefill-decode-thumbnail-v1.png) is retained with this case.

Verified Downloads copies are available: [MP4](/Users/neeraj/Downloads/ai-engineering-day-2-prefill-decode-v1.mp4) and [thumbnail](/Users/neeraj/Downloads/prefill-decode-thumbnail-v1.png). Their sizes and SHA-256 values match the project artifacts above; [The export manifest](review/export-manifest.json) records both paths.

## Teleprompter and recovery

- [Open the Day 2 teleprompter](http://localhost:3112/teleprompter.html).
- Production folder: `/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/prefill-decode-remotion`.
- [Standalone HTML](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/prefill-decode-remotion/recording/teleprompter.html), [section data](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/prefill-decode-remotion/recording/script.json), and [verification record](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/prefill-decode-remotion/recording/verification.json).

The prompter defaults to manual sections: **Space / right arrow** advances and **left arrow** returns. Optional full-script auto-scroll, text size, scroll speed and fullscreen controls are retained. Visual-cue text is removed so the narration remains the focus. The self-contained HTML also opens offline and does not access the microphone or record audio.

To restart the local preview from the production folder:

```sh
python3 -m http.server 3112 --bind 127.0.0.1 --directory recording
```

The plain-text script and embedded section data match. The Day 1 prompter is unchanged. Browser checks confirmed next-section navigation, all 12 sections in full-script mode, auto-scroll reaching and stopping at the end, and Back to top restoring a paused view. The [saved preview](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/prefill-decode-remotion/recording/teleprompter-preview.png) and linked verification record preserve that evidence.

## Recovery and upload checkpoint

The editable Remotion project contains `src/`, `public/`, `audio/`, `package.json`, `package-lock.json`, `BRIEF.md` and the retained prompter. Run `npm run dev` for Studio, `npm run lint` for TypeScript/ESLint, `npm run build` for the bundle, and `npm run render` to reproduce the MP4. Keep the original cleaned narration, music source and provenance, current public assets and fonts, latest MP4/thumbnail, and editable code.

Export review, automated checks, saving the YouTube private draft and SD/HD processing are complete. Post-export cleanup is complete: **74 obsolete/generated files removed, 111,001,598 bytes recovered** (about 111 MB). The latest MP4/thumbnail, original narration, final audio stems, source code, current assets/fonts, licensed music/provenance, prompter and selected review evidence remain. All 108 baseline retained hashes matched immediately after deletion; later README/receipt updates were intentional. Post-cleanup ESLint/TypeScript checks and all **3828 motion-frame checks** passed; five static media references and source imports resolved. The shared `node_modules` link was untouched and the build bundle was not regenerated. See the [cleanup manifest](cleanup-2026-10-11.json). Day 1 remains protected.

## LinkedIn Day 2 draft — 12 October

Prepared and saved an unpublished LinkedIn post explaining prefill versus decode through the email example, followed by the qualified compute/memory-bandwidth and first-token/inter-token latency takeaways. The user edited some wording in the composer; those edits were preserved. Added the requested footer: “For more on system design, visit my site:” followed by `https://neerajbutola.in`.

- [Saved draft text](linkedin-day-2/saved-text.txt) and [verification metadata](linkedin-day-2/metadata.json).
- [LinkedIn composer](https://www.linkedin.com/sharing/compose) was reopened after the “Draft successfully saved.” confirmation. Both the video link and website link were verified in the saved text. The draft was left open for the user; **Post was not clicked**.
- The supplied video link is `https://www.youtube.com/shorts/5rKn3R9MxU8`; LinkedIn shortened it to `https://lnkd.in/dJsJhNDS` and displayed the matching Day 2 video preview.
- [Draft preview](linkedin-day-2/draft-preview.png) and [save confirmation](linkedin-day-2/saved-confirmation.png) retain UI evidence. The saved text is the record of the footer and both links; later user edits in the open composer may differ.
- Technical wording was checked against [NVIDIA’s inference optimization explanation](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/). Preserve “often” and “especially at small batch sizes” rather than claiming universal bottlenecks.

Composer lesson: pasted blank lines may become adjacent paragraphs with no visual gap. Insert real empty paragraphs through the editor and verify the result. LinkedIn may shorten a video URL while saving; verify the target preview and saved text. Preserve concurrent user edits and never treat a requested draft as authorization to publish.

### Published post link — supplied on 12 October

The user supplied the [published Day 2 LinkedIn post](https://www.linkedin.com/feed/update/urn:li:activity:7515313280635084801/). The companion article at `blog/posts/prefill-vs-decode.md` now uses that permalink beside its YouTube link, replacing the profile link. Publication is reported by the user; the earlier saved-draft evidence above remains a historical record. The agent did not publish or edit the LinkedIn post.

## Early analytics review — 14 October 2026

Studio now shows Day 2 Public, dated 12 October; this is an observation of its current status, not a publication action by this review. Since published Analytics showed **48 views, 15 engaged views, 1:21 average view duration, 59.1% stayed to watch and +1 subscriber**. Search supplied 66.7% of views. The retention curve was unavailable, so no specific dropout is inferred. Keep the clear current title and gather more evidence before a major recut. [Full Day 1/Day 2 comparison, evidence and independent research](../../series/analytics-2026-10-14/README.md). Original upload and export records remain historical evidence; no metadata or media changed in this review.

## Analytics and metadata review — 15 October 2026

Since published: **50 views, 17 engaged views, 1:21 average view duration, 62.5% stayed to watch and +1 subscriber**. Search supplied 68.0% of views. The retention curve still has insufficient information. Kept **Prefill vs Decode: How LLM Inference Works | Day 2** and its 17 tags stable; the small sample does not establish that its title caused the search share.

Saved and verified after reload: Day 3 is now the related video, and the description includes a next-lesson cue. Technical qualifications, credits and the Day 1 link were preserved. Public visibility, cover and media are unchanged. [Review and saved metadata](../../series/analytics-2026-10-15/README.md) · [Studio proof](../../series/analytics-2026-10-15/day2-saved.png).

**Social links — 15 October 2026:** Added the verified portfolio, GitHub, LinkedIn and Instagram URLs to this Short’s description. Saved and reloaded successfully; unrelated copy and title preserved. [Exact before/after records and proof](../../series/social-links-2026-10-15/README.md).

## Earlier Print collage cover — 15 October 2026 (superseded)

The user selected Option 3, Print collage. The [2160×3840 PNG master](/Users/neeraj/.codex/visualizations/2026/10/14/01a13833-8ea1-7c73-8955-ad0519dd036c/thumbnail-variations/typography-final/option-3-day-2.png) was uploaded in desktop Studio and saved. Reopening confirmed the new cover and disabled Save state; title, description, tags and Public visibility matched the pre-upload baseline. The new cover is also visible on the public channel grid. Earlier covers are retained as history. [Upload and verification record](../../series/thumbnail-print-collage-2026-10-15/verification.json) · [Public proof](../../series/thumbnail-print-collage-2026-10-15/print-collage-public-channel.jpg).

Reviewed the selected full PNG and public thumbnail presentation. This cover-only task did not edit or re-review video motion, narration or audio, and establishes no reach improvement.


## Clean series cover uploaded — 15 October 2026

At the user's request to match the approved Day 4–5 replacements, built-in image generation produced the charcoal/white/cyan cover with “PREFILL vs DECODE,” with the first token produced in prefill and subsequent tokens added in decode. [Final PNG](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/day-2-clean-thumbnail-v2.png) (941×1672) · [Generation prompts](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/day1-3-prompts.json). A targeted spacing revision keeps “Next tokens” visible in the channel-grid crop; [revision prompt](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/day2-revision-prompt.json). Parent and independent visual review checked legibility, technical meaning and crop boundaries. Still-cover review only; audio/motion review is not applicable.

Uploaded and saved in YouTube Studio, then reloaded: the selected cover persisted, Save was disabled, Public visibility remained, and title/description/all 17 tags exactly matched the baseline. The public channel shows all five clean covers together. Original recordings and video exports were not edited. [Verified asset hashes and upload receipts](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/days1-3-verification.json) · [Public channel proof](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/youtube-all-five-clean-covers.jpg). No reach improvement is claimed. Earlier cover records are historical.
