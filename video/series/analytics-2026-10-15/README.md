# Days 1–4 YouTube analytics and metadata review — 15 October 2026

This review uses the saved YouTube Studio captures below, Google Trends with **YouTube Search** selected, and current official guidance. Each video's retained analytics precede its own metadata changes in this session. These small, differently aged samples do not establish why a video received its reach or whether a metadata change improves it. Approved videos, audio and exports were not edited.

## Observed metrics

The table uses **Since published** Analytics totals and the separate engagement cards. Realtime 48-hour cards are excluded. Export durations come from the episode records; they are not rounded Studio player labels.

| Metric | Day 1: KV cache | Day 2: Prefill vs decode | Day 3: Prompt caching | Day 4: Semantic caching |
| --- | ---: | ---: | ---: | ---: |
| Video | [fdulpDUOA_E](https://youtube.com/shorts/fdulpDUOA_E) | [5rKn3R9MxU8](https://youtube.com/shorts/5rKn3R9MxU8) | [vNJjm7b1QDU](https://youtube.com/shorts/vNJjm7b1QDU) | [o20J-96a9RY](https://youtube.com/shorts/o20J-96a9RY) |
| Export duration | 92.600s | 127.600s | 98.167s | 174.267s |
| Views | 121 | 50 | 60 | 83 |
| Engaged views | 94 | 17 | 22 | 17 |
| Average view duration, engagement card | 0:23 | 1:21 | 0:26 | 0:23 |
| Stayed to watch | 58.3% | 62.5% | 40.4% | 17.2% |
| Swiped away | 41.7% | 37.5% | 59.6% | 82.8% |
| Subscribers | +7 | +1 | Unavailable (—) | +1 |
| YouTube search share | 12.4% | 68.0% | 50.0% | 7.2% |
| Shorts feed share | 16.5% | 12.0% | 31.7% | 80.7% |
| External share | 64.5% | 6.0% | 1.7% | 4.8% |
| Retention report | Annotation: 27% at about 0:30 | Not enough information | Not yet available | Not yet available |

Evidence by episode:

- Day 1: [overview](day1-overview.txt), [reach](day1-reach.txt), [engagement](day1-engagement.txt).
- Day 2: [overview](day2-overview.txt), [reach](day2-reach.txt), [engagement](day2-engagement.txt).
- Day 3: [overview](day3-overview.txt), [reach](day3-reach.txt), [engagement](day3-engagement.txt).
- Day 4: [overview](day4-overview.txt), [reach](day4-reach.txt), [engagement](day4-engagement.txt).

The files carry UTC capture timestamps. Day 1, Day 2 and Day 4 analytics were captured between 01:04:40 and 01:06:17 UTC; Day 3 engagement at 01:06:33 UTC and its later overview/reach recaptures at 01:09:54–01:09:59 UTC. These are separate observations, not one synchronized snapshot. The earlier [content list](content-list-before.txt) showed Day 3 at 59 views; the retained Analytics overview/reach show 60. Day 1's overview retention card displays 0:22 average view duration, while its engagement card displays 0:23. The table consistently uses the engagement-card value; no cause for the discrepancy is established. The [14 October review](../analytics-2026-10-14/README.md) preserves its different readings and reporting windows without overwriting them.

For Shorts, average view duration is calculated from engaged views and their corresponding watch time; it is not the average across every playback start or a completion rate. Stayed to watch measures continuation past the initial seconds. Processing unique-viewer estimates are excluded; no unique-viewer comparison is made here. Traffic shares describe views, not feed impressions or a distribution ceiling. Percentages are rounded. See [YouTube's metric definitions](https://support.google.com/youtube/answer/12220281?co=GENIE.Platform%3DDesktop&hl=en).

## Search terms and keyword demand

The visible search-term reports are partial. Their percentages apply within each video's YouTube Search report, not all video views:

| Video | Visible search terms |
| --- | --- |
| Day 1 | `kv cache` 20.0%; `kv caching` 6.7%; `llm` 6.7%; `local llm` 6.7% |
| Day 2 | `llm inference` 3.1%; `process decoder` 3.1% |
| Day 3 | `caching` 5.9% |
| Day 4 | `phir wohi mohabbat episode 1` 16.7% |

These reports are not complete keyword-demand estimates. The unrelated Day 2/Day 4 queries do not justify adding those words to the metadata. Day 1's directly relevant `kv cache` query supports using that phrase clearly; it does not prove a new title will increase views. Sources are the four linked reach captures.

**Google Ads Keyword Planner was unavailable.** The saved [access observation](google-ads-access.txt) says there are no Google Ads accounts. No account or campaign was created, and no monthly volumes, CPCs or competition estimates were obtained.

The [Google Trends capture](youtube-search-trends.txt) uses **Worldwide · Past 12 months · All categories · YouTube Search**, comparing five search terms together. The displayed average interest indices are:

| Search term | YouTube Search index, 15 October |
| --- | ---: |
| kv cache | 33 |
| kv caching | 0 |
| prompt caching | 5 |
| semantic caching | 0 |
| prefill vs decode | 0 |

These are normalized relative indices, not monthly searches, percentages of viewers or advertiser keyword volumes. A zero can reflect insufficient volume and does not establish no demand. The capture also lists rising related queries `kv cache explained` (+90%) and `claude prompt caching` (+120%); this is vocabulary research within that report, not a forecast of views or a reason to imply these videos cover a vendor-specific implementation. [Google explains normalization and low-volume zeros](https://support.google.com/trends/answer/4365533?hl=en).

The prior [14 October Web Search research](../keyword-research-2026-10-14/README.md) used a different search property. Its average indices were 46/2/17/2/1 in the same term order. Do not subtract these from today's 33/0/5/0/0 or call the difference a one-day decline: **Web Search and YouTube Search are different scopes**, and each comparison is normalized independently.

## Interpretation and next editorial tests

**Day 1:** most views still come from external sources, with +7 subscribers recorded. The overview repeats the annotation that 27% remain at about 30 seconds, described by Studio as typical; the same card also says typical retention is unavailable, so this is not an independently established benchmark. The retained [narration cues](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/src/narration.ts) place the email at 11.40s, prompt processing at 18.10s, first token at 26.35s, no-cache replay at 35.28s and cached reuse at 44.14s. The payoff therefore arrives after the reported 30-second point. An earlier recomputation-versus-reuse demonstration is a reasonable future test; timing alone does not prove why viewers left.

**Day 2:** retain the clear searched-topic title. Search accounts for 68.0% of views and engaged viewers average 81 seconds, but there are only 17 engaged views and no retention curve. This is not proof that its edit is superior to the others or that one particular scene loses viewers.

**Day 3:** search contributes 50.0%, but the only visible query is the broad term `caching`. Its 40.4% stayed and 26-second average viewing suggest reviewing the opening separately from the explanation once the curve is available. The sample does not justify a new promise or an unrelated keyword expansion.

**Day 4:** 80.7% of views came from the Shorts feed; only 17.2% stayed, and the 17 engaged views averaged 23 seconds. This is an early watch-choice and pacing concern, rather than evidence that tags are the limiting factor. The retained [scene timing](/Users/neeraj/.codex/visualizations/2026/10/14/01a1388f-6a8a-7083-8a05-4253e5eee10a/semantic-caching-remotion/src/shots.json) places semantic meaning at 41.47s, the embedding mechanism at 49.73s and cached-answer retrieval at 69.93s. A future version could demonstrate the semantic-reuse payoff earlier and shorten repeated setup. Average duration does not locate an exact drop-off; the missing retention curve prevents attributing departures to a scene. Today's 17.2% is a new observation, not a reinterpretation of the unusably small three-view baseline from 14 October.

The [current vidIQ retention article](https://vidiq.com/blog/post/audience-retention-secrets-youtube/), updated 5 October 2026, recommends matching the opening to the title promise and delivering payoffs progressively. This commercial creator guidance supports the tests above, but is not controlled evidence of an improvement for this channel. The conflicting Reddit anecdotes in the [previous review](../analytics-2026-10-14/README.md#independent-browser-research) remain anecdotes; no universal success threshold is adopted.

## Metadata and navigation changes

| Video | Change | Verification status |
| --- | --- | --- |
| Day 1 | Title changed to **KV Cache Explained: How LLMs Avoid Repeated Work \| Day 1**; description leads with attention keys/values and the computation/memory tradeoff; eight relevant tags; related video Day 2 with a matching next-video cue. | **Saved and verified after reload**; capture 01:09:43 UTC. Public visibility retained. |
| Day 2 | Existing title and 17 tags retained; related video changed to Day 3 with a matching next-video cue in the description. | **Saved and verified after reload**; capture 01:10:48 UTC. Public visibility retained. |
| Day 3 | Existing title and 14 tags retained; related video changed to Day 4 with a matching next-video cue in the description. | **Saved and verified after reload**; capture 01:11:41 UTC. Public visibility retained. |
| Day 4 | **Semantic Caching Explained: Fewer LLM Calls \| Day 4**, the existing qualified description, 14 tags and related Day 3 retained. | **Verified unchanged**; capture 01:11:51 UTC. Public visibility retained; no new title test. |

Day 1 evidence: [before metadata](day1-metadata-before.json), [planned exact copy and eight clean tag values](day1-planned-metadata.json), [after-reload metadata](day1-metadata-after.json), [saved UI text](day1-metadata-after.txt), [saved screenshot](day1-saved.png). The saved tag strings have surrounding UI whitespace removed; their eight values match the planned copy. Day 2: [after-reload metadata](day2-metadata-after.json), [UI text](day2-metadata-after.txt), [screenshot](day2-saved.png). Day 3: [after-reload metadata](day3-metadata-after.json), [UI text](day3-metadata-after.txt), [screenshot](day3-saved.png). [Day 4 verification](day4-metadata-verified.json) and [UI text](day4-metadata-verified.txt) confirm its unchanged metadata against the [baseline](day4-metadata-before.json), preserving qualifications about the unsupported recorded 90% line, illustrative threshold and workload-dependent performance. No playlist changes were made.

The rationale is limited: accurate, succinct titles can help viewers recognize a relevant result; unique descriptions can clarify the subject; related-video links provide clickable continuation inside Shorts. Tags have little discovery importance except for spelling variants. None of these edits establishes more reach. Official references checked on 15 October: [title tips](https://support.google.com/youtube/answer/12340300?hl=en), [description tips](https://support.google.com/youtube/answer/12948449?hl=en), [tags](https://support.google.com/youtube/answer/146402?hl=en), [related videos](https://support.google.com/youtube/answer/14075157?hl=en).

## Limits and follow-up

YouTube says search considers metadata relevance and whether viewers click/watch; Shorts recommendations also use viewer response, personalization and external factors such as topic interest and competition. A metadata edit does not itself reset distribution. [Shorts discovery](https://support.google.com/youtube/answer/11914225?co=YOUTUBE._YTVideoType%3Dshorts&hl=en-GB), [performance FAQ](https://support.google.com/youtube/answer/141805?hl=en-GB).

Log completed changes and their timestamps, then compare later snapshots using consistent reporting windows and separate search from feed behavior. Views rising after an edit would be an association, not a causal result: publication age, traffic mix, the prior cover refresh and multiple simultaneous metadata/navigation changes remain confounders. Retention normally takes one to two days to process, but an absent report is unavailable data, not zero retention. [Retention guidance](https://support.google.com/youtube/answer/9314415?hl=en).

This was an analytics, metadata and source-timing review. No new full-duration muted comprehension, narration/motion playback or subjective listening review was performed or claimed. No video recut, paid campaign or monitoring automation was created.

Independent final verification passed for **132 findings, 10 keyword observations and 39 evidence files**, including SQL restoration and preserved baseline row hashes. [Verification receipt](verification.json) · [Repository-local SQLite database](../../data/seo-and-marketing.db) · [Database guide](../../data/README.md).
