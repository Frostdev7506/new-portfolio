# DeepSeek Search cost — original posts and charts

Current revision: **fullscreen-v4 — failed phone-size UX review; needs recut.** [Studio](http://127.0.0.1:3018/#project/deepseek-search-cost). No composed video exported or uploaded. The current cut is an inspectable draft, not a delivery-ready film.

The latest UX evaluation is in `qa/fullscreen-v4/ux-audit.json`, with `ux-phone-evidence.jpg` and the actual enlarged Chrome screenshot `ux-live-preview.png`. Repository UI/UX Pro Max guidance was applied to hierarchy, legibility, information density, motion and chart context. Web-only CTA/hover/touch controls were not applied to the video.

The review fails on: dense full-post text, fast reading resets, repeated generic typing footage dominating source excerpts, clipped comparison context, and unreadable scope labels. Exact edit-map metrics: 52 slots in 28.2 seconds; median 0.467s, 28 slots under 0.5s; 27px source labels become 9px at 360px video width. Several same-source runs last longer, but shifting crops still require the viewer to relocate text. Zero authored cards did not solve the source text density.

Required next recut: 6–8 coherent evidence moments; keep the active excerpt or comparison stable across several musical beats; readable native source sentence/author or both chart categories/values/units; use relevant actual demo footage instead of repeated generic padding. Preserve the single NCS track and no-authored-cards constraint. Distinguish standalone successful Search-call rate from personal per-question estimates and local-workload tests. See audit acceptance gates before calling a future revision ready.

## Technical verification and limits

`qa/fullscreen-v4/check.json`: strict lint/runtime/layout/motion/contrast checks passed at all 52 shot midpoints with zero findings. This does not establish usability. `qa/fullscreen-v4/timing-proof.json`: 846 contiguous frames, one audio track, unchanged music hash/offset 11.704s, all 22 muted source-video ranges in bounds. `qa/fullscreen-v4/final-stills/`: 17 inspected snapshots, zero blank/near-black candidates. Deliberate camera/image crop overflow was visually inspected before annotation. No full-frame encoded movie decode or Content ID check. Live Chrome showed the revised 28.2s timeline and source-first picture; subjective human listening remains pending.

## Sources / recovery

Actual sources: Pi Web Access merged provider and release; u/PocketManey Hermes build; u/ranthishq personal 20-query report; u/Kraionix personal local-log/synthetic comparison and original charts. Twenty-two B-roll-backed slots; zero authored title/quote/price/ending cards. Sources and hashes: `sources.json`, `.media/manifest.jsonl`, episode research. Original source UI pixels are unchanged, framed only.

`python3 build-preview.py` runs `build-fullscreen-preview.py`; it generates editable HTML/storyboard/timing only. v3 archived in `archive/posts-v3`, with older versions retained. Official billing source: https://api-docs.deepseek.com/guides/search/#billing . NCS credit/license: `assets/licenses/ncs-montagem-india-license.json`. Usage allowance unknown because reporting was unavailable. Prior render approvals apply to the separate release film; this film requires review and explicit render instruction for the reviewed revision.
