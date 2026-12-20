# AI Engineering Interview Series — Day 1: KV caching

**Instagram — 17 October 2026:** [Day 1 Reel](https://www.instagram.com/reel/DemG8BVgMKJ/) is published and publicly verified, with the approved edit and cover. [Caption, duration and publication evidence](../../series/instagram-days1-6-2026-10-17/README.md).

**Cleanup update — 17 October 2026:** Local rendered MP4s and confirmed generated review leftovers were removed after preserving and rechecking the editable project. Historical export/review links below may now be unavailable. [Current recovery commands, retained assets and exact cleanup record](cleanup-2026-10-17.md).

**Current cover, 15 October 2026:** [approved clean charcoal/white/cyan PNG](../../series/thumbnail-clean-2026-10-15/day-1-clean-thumbnail.png), saved and verified on YouTube. Follow the [current style specification](../../video-production.md#current-thumbnail-style) for future covers; the earlier designs below are historical.

**Earlier cover, 14 October 2026 (superseded):** [WHY REDO WORK? — PNG](thumbnail/thumbnail-2026-10-14.png) · [editable SVG](thumbnail/thumbnail-2026-10-14.svg). Saved and reopened on existing YouTube video `fdulpDUOA_E` after [five research/review rounds](../../series/thumbnail-refresh-2026-10-14/README.md); 2160×3840 PNG, 312,440 bytes. Public channel-grid verification passed. Title, description and Public visibility matched their live baseline. Approved video/audio and the prior v2 cover remain retained; older cover descriptions below are historical.

**Current revision: [Remotion v10 Studio](http://localhost:3110/KVCacheMotion), 92.600 seconds / 2778 frames / 30 fps.** Voice v4, music v9 and narration cues remain unchanged.

V10 replaces the “Work done” loading bar with fixed, connected open-circle traces under the same anchored email and reply. Without caching, earlier results erase and redraw. With caching, those results stay: the scan uses only prior cached results, the newest token adds a result pair, and the cache enclosure expands before the next reply appears. “Keys” and “Values” labels appear only at their spoken cue; the ending uses the same traces. There are no machine graphics, numbers or moving tiles.

Lint/build and `motion-prep/verify-v10.cjs` passed, including all 2778 frames. Superseded motion-source archives were removed in the authorized 11 October cleanup; the current source is retained.

The v10 MP4 export is verified and saved to Downloads. [Download the verified v10 MP4](/Users/neeraj/Downloads/ai-engineering-day-1-kv-caching-v10.mp4). Verified copies are `/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/ai-engineering-day-1-kv-caching-v10.mp4` and `/Users/neeraj/Downloads/ai-engineering-day-1-kv-caching-v10.mp4`. Final evidence is in `/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/out/export-v10-verification.json` and `/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/video-sync-v10.json`.

The [v4 voice WAV](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio/final-v4/kv-cache-whistle-traffic-reduced-v4.wav) uses DeepFilterNet3 with a 35 dB cap and 0.02 postfilter, without the global dry restoration that reintroduced noise. Established pause attenuation stays at 6 dB; final gain is +2 dB with a limiter. The 7.9–11.5s topic phrase comes from v3 with 80 ms crossfades and gain compensation to protect “KV” clarity. No extra notch/EQ, new cuts or speech speed/pitch changes. [Settings](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio/work/v4/settings.json) · [Diagnosis](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio/work/v4/diagnosis/findings.md).

Voice measures **−17.7 LUFS / −1.9 dBTP**. [Band measurements](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio/final-v4/noise-band-verification.json) show **21.23 dB and 11.83 dB less 5–8 kHz energy** than v3 in the two reported windows, with changes of at most 0.1 dB in the 250–3000 Hz bands. These mixed voice/noise measurements do not certify complete noise removal or audible quality. Listening acceptance remains pending.

The approved **Pilates and Yoga — Arulo, Mixkit #419** source is unchanged. Music ducking is rebuilt against v4 at `audio/music-v9/kv-cache-bgm-v9-ducked.wav`. Studio uses separate `public/audio/kv-cache-whistle-traffic-reduced-v4.wav` and `public/audio/kv-cache-bgm-v9-ducked.wav` tracks. [Source/license evidence](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio/music-v7/provenance.json) retains no required attribution and optional credit; do not publish the music stem alone.

Final v4 ASR, timing, duration and peak checks passed, including zero measured lag at both reported whistle windows. V9 asset, lint/build and Studio playback checks passed; see [v9 verification](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/video-sync-v9.json). Auditory quality remains unconfirmed. [V8 verification](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/video-sync-v8.json) is preserved as historical evidence. The [194-word canonical script](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/recording/script.json), [plain-text wording](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/narration-recording-draft.txt) and [teleprompter](http://localhost:3111/teleprompter.html) are unchanged. The take still ends at “takes up more space”; its unrecorded tagline was not added. Original audio, the corrected WAV container, final voice/music masters, authorized word-repair/edit records and lightweight verification/settings evidence remain preserved. Prior audio/video drafts and processing intermediates were removed in the 11 October cleanup. [Project README](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/README.md) · [Audio handoff](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/audio-prep/README.md).

[Saved v10 source and evidence record](revision-v10/README.md) contains text snapshots, audio settings/verification, provenance and screenshots. It is not a standalone media backup: original recordings, fonts, images and licensed stems remain in the project.

## Re-render this version

Render command settings: **1080 × 1920, 30 fps, H.264 CRF 18, requested yuv420p, AAC 320 kbps**. The verified file reports full-range **yuvj420p** (8-bit 4:2:0), video duration **92.600s** and AAC duration **92.608s** (8 ms codec padding). From the project directory, run:

```sh
npx remotion render src/index.ts KVCacheMotion out/ai-engineering-day-1-kv-caching-v10.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=320k --concurrency=4 --browser-executable='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
```

The default renderer attempted an unavailable Chrome Headless Shell download. Using the installed Chrome worked after scoped approval for the sandbox-blocked browser launch. That is an environment recovery, not a change to the composition. Final verification with `motion-prep/verify-export-v10.py` passed: full decode without errors, 2778 frames, five zero-lag waveform comparisons above 0.99997 similarity, and visual review of the actual MP4 contact sheet. Export loudness is −17.77 LUFS / −4.74 dBTP. The project and Downloads copies are identical: 6,719,410 bytes; SHA-256 `12456e359a6af6e5b9c8b661ea79fdbd99a56b5d4077446abadc75f2193e05b1`. These checks do not certify subjective audio quality. See the [saved verification and source record](revision-v10/README.md).

## YouTube upload assets — 11 October 2026

Suggested title: **KV Caching Explained | AI Engineering Interview — Day 1**.

Suggested hashtags: `#KVCaching #AIEngineering #LLM #AIInterview #LLMInference #Shorts`.

[Current portrait thumbnail v2](revision-v10/kv-caching-thumbnail-v2.png), **941×1672 PNG, 1,883,285 bytes**, made with the built-in image-generation tool. Exact title text and phone-size legibility visually checked. Charcoal/orange palette, “KV CACHE”, series/day identifier, and a reuse arrow around a memory illustration. The generated dimensions differ from the requested 1080×1920; the actual aspect is approximately 9:16. [Full generation prompt](revision-v10/thumbnail-prompt-v2.txt) · [Suggested metadata](revision-v10/youtube-metadata-v2.json).

Files are saved in the project and thumbnail also in `/Users/neeraj/Downloads/kv-caching-thumbnail-v2.png`. Suggestions and asset creation only; no YouTube upload, publication or metadata changes were performed by the agent. Current official [custom thumbnail guidance](https://support.google.com/youtube/answer/72431) supports desktop Shorts uploads for verified accounts and recommends 9:16; [hashtag guidance](https://support.google.com/youtube/answer/6390658?hl=en) requires relevance and notes up to three description hashtags may appear by the title. These choices are topical recommendations, not claims of search volume or guaranteed reach.

### Thumbnail v2 revision

At the user's request, removed “FASTER LLMs” and rebalanced the existing portrait design by raising the memory-module hero. Read and applied the public [YouTube Thumbnail Brief SKILL.md](https://github.com/sergebulaev/youtube-skills/blob/main/skills/yt-thumbnail-brief/SKILL.md) and its thumbnail-principles reference: one object, high contrast and a mobile readability check. The skill was consulted, not installed; generation/editing used the built-in image tool. Scope stayed with one requested revision and the existing Shorts/series identity; no publishing integrations or unsupported CTR claims were used.

Inspected the full image and a separate 120-pixel-wide review copy: the main “KV CACHE” wording and reuse/memory silhouette remain recognizable; the small series marker stays secondary. Exact text removal, remaining spelling, PNG dimensions, byte size and Downloads copy hash were checked. The superseded v1 thumbnail was removed in the 11 October cleanup; v2 is retained. The exported video, title and hashtag suggestions were not changed.

## Cleanup and recovery — 11 October 2026

Removed **336 superseded or redundant files totalling 1,247,807,088 bytes (about 1.25 GB)**. This includes old audio masters/candidates, ASR crops, diagnostic arrays/images, unused public audio, old motion stills/source drafts, the v1 thumbnail, the initial HyperFrames scaffold and build output. Only explicitly identified KV duplicates were removed from Downloads/generated images. Other projects and unrelated Downloads were untouched. Files were deleted directly, not moved to Trash; these are file-byte totals rather than an APFS free-space measurement.

Kept the verified v10 MP4 and v2 thumbnail in both the project and Downloads; current source, configuration, installed dependencies, voice v4/music v9, the envelope/fonts, the original recording and its usable corrected WAV, approved script/teleprompter, music source/license evidence and lightweight settings/edit/verification records. The original recording now lives in `audio/source/`; its byte-identical Downloads duplicate was removed. Historical settings and manifests can name deleted intermediate files; they document history, not a promise that those older pipelines can run without regenerating inputs.

After pruning, all **62 protected-file hashes** matched, all five runtime assets resolved, **lint and bundle passed**, and the **2778-frame motion verification passed**. The newly regenerated verification bundle was then removed too. Use `npm run dev` to continue editing or the documented Remotion render command to export from the retained final stems. Latest delivery files were not changed.

The production runbook now performs this cleanup after every verified export.

[Detailed cleanup manifest](cleanup-2026-10-11.json) · [Standing cleanup workflow](../../video-production.md#10-clean-up-after-every-verified-export).

## LinkedIn Day 1 draft — 11 October 2026

Created an unpublished LinkedIn draft for Neeraj introducing the daily AI Engineering Interview Series, with a concise KV caching explanation, the memory tradeoff and the Day 1 YouTube link (`fdulpDUOA_E`). The opening credits Puneet Patwari’s AI engineering concepts post through a native LinkedIn mention selected from the matching Atlassian/Microsoft profile. The user’s commitment is phrased as trying to learn and share one concept every day; no recurring automation was created.

LinkedIn confirmed **Draft successfully saved**. The post was not published. [Draft text](linkedin-day-1/draft.txt), [metadata and source references](linkedin-day-1/metadata.json), [saved confirmation](linkedin-day-1/saved-confirmation.png) and [composer preview](linkedin-day-1/draft-preview.png) are retained.

## Early analytics review — 14 October 2026

Public Day 1 (`fdulpDUOA_E`) showed **118 views, 91 engaged views, 0:22 average view duration and +7 subscribers** in Since published Analytics. External sources supplied 63.6% of views, mainly LinkedIn within that external subset. Studio reports 27% remaining around 0:30; the cached-reuse comparison starts at 44.14s in the source. Test an earlier demonstration in a future cut; this timing does not prove the cause of viewer departures. A cleaner title is proposed, not applied. [Full Day 1/Day 2 comparison, evidence and independent research](../../series/analytics-2026-10-14/README.md). Approved recordings and exports are unchanged.

## Analytics and metadata review — 15 October 2026

Since published: **121 views, 94 engaged views, 0:23 average view duration, 58.3% stayed to watch and +7 subscribers**. Search supplied 12.4% of views; external supplied 64.5%. The separate lifetime retention card shows 0:22, with 27% remaining around 0:30. These windows remain separate in the evidence database.

Saved and verified after reload: **KV Cache Explained: How LLMs Avoid Repeated Work | Day 1**, a clearer description, eight relevant tags and Day 2 as the related video. The search report includes “kv cache”; Google Trends YouTube Search also supports that spelling, with “kv cache explained” shown as a rising related query. This is a metadata test, not evidence of increased reach. Public visibility, cover and media remain intact. [Full review and saved metadata](../../series/analytics-2026-10-15/README.md) · [Studio proof](../../series/analytics-2026-10-15/day1-saved.png).

**Social links — 15 October 2026:** Added the verified portfolio, GitHub, LinkedIn and Instagram URLs to this Short’s description. Saved and reloaded successfully; unrelated copy and title preserved. [Exact before/after records and proof](../../series/social-links-2026-10-15/README.md).

## Earlier Print collage cover — 15 October 2026 (superseded)

The user selected Option 3, Print collage. The [2160×3840 PNG master](/Users/neeraj/.codex/visualizations/2026/10/14/01a13833-8ea1-7c73-8955-ad0519dd036c/thumbnail-variations/typography-final/option-3-day-1.png) was uploaded in desktop Studio and saved. Reopening confirmed the new cover and disabled Save state; title, description, tags and Public visibility matched the pre-upload baseline. The new cover is also visible on the public channel grid. Earlier covers are retained as history. [Upload and verification record](../../series/thumbnail-print-collage-2026-10-15/verification.json) · [Public proof](../../series/thumbnail-print-collage-2026-10-15/print-collage-public-channel.jpg).

Reviewed the selected full PNG and public thumbnail presentation. This cover-only task did not edit or re-review video motion, narration or audio, and establishes no reach improvement.


## Clean series cover uploaded — 15 October 2026

At the user's request to match the approved Day 4–5 replacements, built-in image generation produced the charcoal/white/cyan cover with “KV CACHE” and saved computed K/V states alongside new K/V states. [Final PNG](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/day-1-clean-thumbnail.png) (941×1672) · [Generation prompts](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/day1-3-prompts.json). Parent and independent visual review checked legibility, technical meaning and crop boundaries. Still-cover review only; audio/motion review is not applicable.

Uploaded and saved in YouTube Studio, then reloaded: the selected cover persisted, Save was disabled, Public visibility remained, and title/description/all 8 tags exactly matched the baseline. The public channel shows all five clean covers together. Original recordings and video exports were not edited. [Verified asset hashes and upload receipts](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/days1-3-verification.json) · [Public channel proof](/Users/neeraj/.codex/visualizations/2026/10/15/01a13ecd-673b-7342-b4f3-465efc132a1a/shorts-clean-covers/youtube-all-five-clean-covers.jpg). No reach improvement is claimed. Earlier cover records are historical.
