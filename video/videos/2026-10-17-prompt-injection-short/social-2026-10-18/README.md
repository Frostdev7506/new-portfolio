# Day 7 Instagram and LinkedIn publication — 18 October 2026

Status: **Instagram and LinkedIn published and verified on 18 October 2026.** User explicitly requested an Instagram Reel with suitable title/metadata, followed by a LinkedIn post containing the video and relevant hashtags. Publication was authorized on @jareenforthewin and Neeraj Butola's LinkedIn profile. Instagram completed first.

The approved revision 4 was rebuilt without edit changes: 1080×1920, 30fps, 2002 frames / 66.733s. Source/recovery remains in the [episode](../README.md), [v4 review](../video-handoff-v4.md), and [YouTube cleanup record](../cleanup-2026-10-18.md). Retained source produced the new MP4; it was not downloaded from YouTube. SHA-256: `65742749b31ce1a93f8e7e96605f31e134e1ce60d962ce034d518fc5d367534a`, 7,963,704 bytes. Full decode, typecheck and bundle passed. All 58 protected source/config/audio/asset hashes and 13 historical revision-4 hashes matched.

## Defaults check

| Rule | Application | Evidence / limits |
| --- | --- | --- |
| Captions | Applied through preserved v4 | Full burned-in English, plain words, cyan highlights; avoid duplicate platform captions. |
| Soundtrack/mix | Applied through preserved v4 | Sleepy Cat and approved ducking retained; no new mix. |
| Voice/timing | Applied | Preserve approved body and separate Day 8 CTA. |
| Motion/assets/banner | Applied through preserved v4 | Essential example quotes and opening-only Day 7 banner retained. |
| Voiced next-day ending | Applied | Separate Follow for Day eight card and voice retained. |
| Opening/script planning | Not applicable | Publishing an existing approved edit; no new hooks or script changes. |
| Thumbnail | Applied | Approved cover in ../upload-2026-10-18/thumbnail/day7-prompt-injection-cover.png; Instagram grid and LinkedIn composer inspected. |
| Post-upload cleanup | Complete | Both destinations verified before removal; source, assets, cover and compact receipts retained. |

## Metadata and settings

[Instagram caption](instagram-caption.txt) and [initial LinkedIn copy](linkedin-post.txt) use accurate topic terms, practical qualifications, four relevant hashtags and source credits. The user independently saved a LinkedIn edit removing the optional music/B-roll credit lines; that edit is preserved in the [final rendered text](linkedin-published-text.txt). This is editorial positioning, not measured or guaranteed reach. Both uploads are native video. No location, paid-partnership, product or unrelated account tags were added.

The user previously requested no caption statement about generated narration and no voluntary AI label. Preserve that explicit preference; it is not a claim of platform-policy exemption or undetectability.

## Sources checked

- [Instagram Best Practices](https://about.fb.com/news/2024/10/best-practices-education-hub-creators-instagram/): account-specific creation/reach guidance.
- [Mixkit music license](https://mixkit.co/license/modal/musicFree/) and [video license](https://mixkit.co/license/modal/videoFree/): social-video use permitted.
- [Actual B-roll](https://mixkit.co/free-stock-video/working-on-a-macbook-pro-41183/): Free License.
- [LinkedIn video help](https://www.linkedin.com/help/linkedin/answer/a7174587): video, thumbnail, caption and visibility controls; inspect the actual composer.
- [LinkedIn Guide to Creating](https://www.linkedin.com/pulse/video-feed-breakdown-part-2-linkedin-guide-to-creating-bzduc): current guidance says hashtags are optional and do not affect distribution. Selected tags describe the topic; no reach uplift is claimed.

## Verification

- [Instagram Reel](https://www.instagram.com/jareenforthewin/reel/DeoIW-VAwyX/): Shared reel success, then profile reload showed 9 posts and the new Day 7 entry. Direct permalink showed the complete saved caption and all four hashtag links. Native video playback advanced with duration 66.733s, 720×1280 platform rendition, readyState 4. Composer used explicit 9:16 crop, full 0–67s trim, sound on, approved custom cover, comments/counts on, duplicate auto-captions off. Facebook crosspost disabled for this Reel only. See [profile proof](instagram-profile.png), [published proof](instagram-published.png), and [structured receipt](publication.json).
- [LinkedIn post](https://www.linkedin.com/feed/update/urn:li:activity:7517486954079461376/): **Post successful** and View post link observed about 07:29 UTC / 12:59 PM IST. Reloaded permalink retained the native video, complete topic copy and four hashtag links. Posted to Anyone was shown in the edit dialog; the public globe was visible on the post. Playback advanced, 66.733s, 720×1280 platform rendition. Native-video activity showed one Day 7 entry with the approved cover and 1:06 runtime; no duplicate Day 7 appeared. See [published proof](linkedin-published.png) and [cover/grid proof](linkedin-video-grid.png).
- LinkedIn caption limit: the auto-caption switch was toggled off in the composer, but the final platform page nevertheless reported an available auto-caption track. Its control read **Turn closed captions on**, so that extra track was off in the observed player. Full burned-in English captions remain in the video. Do not claim the platform generated no additional caption track.
- LinkedIn recovery: the first submission closed its composer but produced no confirmed post. After checking activity/notifications and waiting, one retry from the feed showed **Uploading… Keep the page open to finish uploading**, progressing from 64% to 69%, then Post successful. The initial profile-origin flow did not expose that banner in the captured state; an early reload may have interrupted its transfer (inference, not a diagnosed server failure). The successful retry stayed on the page until completion. [Upload evidence](linkedin-upload-progress.png).

Prior review evidence is inherited only where the approved edit is unchanged. This delivery did not perform a new complete subjective audiovisual review. Decode, media metadata and visible playback checks do not establish a new listening review.

## Cleanup and recovery

After both posts were verified, scoped cleanup removed **62 delivery/build files (94,545,823 logical bytes)**. Separately, **144 disposable validation files (174,578,450 bytes)** were removed. Free-disk change was not measured. The MP4 path recorded in publication.json and export verification is now historical.

[Exact manifest](cleanup-manifest.json) · [Cleanup receipt](cleanup-receipt.json) · [Before checks](cleanup-before-validation.log) · [After checks](cleanup-after-validation.log). Both checks passed lint/typecheck, the project-configured Remotion CLI/Rspack bundle, and the same 11 representative frames. All 11 frame outputs were byte-identical; 58 protected source hashes and seven compact verification hashes were unchanged. An initial direct bundler-API check used incompatible webpack defaults; the [failure log](cleanup-api-bundler-attempt.log) is retained. No source edit was needed.

The editable project remains at `/Users/neeraj/.codex/visualizations/2026/10/16/01a142b5-25d3-71f0-89e0-87eb09f610f6/day7-prompt-injection-remotion`. Retained source, lock/config/scripts, required media, voice/music, captions/cues, licenses, selected cover and shared dependencies support the [existing recovery commands](../cleanup-2026-10-18.md). The seven files under `review/instagram-2026-10-18/` retain compact encode and endpoint evidence. The parent independently checked the receipt/logs and confirmed the removed export/build are absent while source, cover and verification remain.
