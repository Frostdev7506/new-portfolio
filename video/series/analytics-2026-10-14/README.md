# Day 1 and Day 2 Shorts review — 14 October 2026

Read-only YouTube Studio review, with browser research on Reddit, vidIQ and ShortLens. Comparison totals use **Since published**; retention cards separately show **Since uploaded (lifetime)**. Realtime 48-hour counts are excluded from the comparison. This is an early, small sample with different traffic mixes, video lengths and publication dates. No titles, metadata, videos, audio or exports were changed during this review.

The [repository-local SEO and marketing database](../../data/README.md) now preserves the verified observations from this review and the earlier Day 3/Day 4 captures. It excludes the suggestions and causal hypotheses below. Each imported observation retains its evidence, reporting window and limitations.

## Observed metrics

| Metric | Day 1: KV cache | Day 2: Prefill vs decode |
| --- | ---: | ---: |
| Video | [fdulpDUOA_E](https://youtube.com/shorts/fdulpDUOA_E) | [5rKn3R9MxU8](https://youtube.com/shorts/5rKn3R9MxU8) |
| Export duration | 92.600 seconds | 127.600 seconds |
| Views | 118 | 48 |
| Engaged views | 91 | 15 |
| Average view duration | 0:22 | 1:21 |
| Stayed to watch, engagement card | 58.3% | 59.1% |
| Subscribers | +7 | +1 |
| YouTube search share | 12.7% | 66.7% |
| Shorts feed share | 17.0% | 12.5% |
| External share | 63.6% | 6.3% |
| Audience retention | 27% remaining at about 0:30 | Not enough information to display |

Evidence: [Day 1 overview](day1-overview.txt), [reach](day1-reach.txt), [engagement](day1-engagement.txt), [retention screenshot](day1-retention.png); [Day 2 overview](day2-overview.txt), [reach](day2-reach.txt), [engagement](day2-engagement.txt), [engagement screenshot](day2-engagement.png). Screenshots and visible-page text were captured on 14 October. The Day 2 reach snapshot was recaptured after an initial navigation race; the retained file is validated against the correct video title and 66.7% search share.

Metric qualifications:

- Day 1's retention/overview card displayed 58.8% stayed, while its separate engagement card displayed 58.3%. Both observations are preserved; summaries use approximately 58%. No cause for this discrepancy is established.
- For Shorts, average view duration uses engaged views and their watch time. It is not a completion rate or the average of all playback starts. The stayed-to-watch metric is distinct. See [YouTube's metric definitions](https://support.google.com/youtube/answer/12220281?co=GENIE.Platform%3DDesktop&hl=en).
- Unique-viewer estimates showed two days still processing and are excluded from conclusions. Day 2's retention curve was unavailable; no specific drop-off is inferred for it.
- Studio's Day 2 content list showed Public dated 12 October, while its Since published analytics range began 11 October, the original upload date. Day 1's public date was 11 October. The 48-view analytics total differed from the concurrently observed 45-view content-list total; the table consistently uses Analytics.
- Day 1's external-source detail was dominated by linkedin.com and the LinkedIn Android app. Their percentages are shares of external traffic, not all traffic. Subscriber source was not established.
- Search terms are partial, small reports. Day 1 included “kv cache” and “kv caching”; Day 2 included “llm inference.” The unrelated “process decoder” query is not a reason to add irrelevant keywords.
- Feed traffic share is not a measure of feed impressions. This review did not obtain shown-in-feed counts or establish a distribution ceiling.

## Interpretation and next tests

**Day 1: prioritize earlier demonstration of cache reuse.** Its additional views mostly came through external distribution, and +7 subscribers is a useful observed outcome. The actual retention graph drops steeply early; the exact Studio annotation says 27% remain at about 30 seconds and describes that point as typical. This is a description of the observed curve, not a claim that the video universally underperforms.

Source cue review places the email example at 11.40s, prompt processing at 18.10s, first token at 26.35s, no-cache replay at 35.28s and cached reuse at 44.14s. Thus the main comparison arrives after the observed 30-second retention point. That timing supports a test of an earlier payoff, but does not prove why people left. References: [Day 1 narration cues](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/src/narration.ts), [timing](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/kv-cache-remotion/src/timing.ts).

For a future cut, open on the repeated-work problem, demonstrate recomputation versus reuse within roughly the first 5–8 seconds, and place the brief series banner after that action. This is an editorial test target, not an algorithmic threshold. Preserve natural speech and technical accuracy; do not add decorative motion to compensate for a delayed explanation.

Current title: “What is KV cache? #KVCaching #AIEngineering #LLM #AIInterview #LLMInference #Shorts”. Suggested single metadata test: **“KV Cache Explained: How LLMs Avoid Repeated Work | Day 1”**. Keep relevant hashtags in the description and the primary search term at the start. This suggestion was not applied. A title change cannot repair an in-video retention problem, and no measured search-volume or ranking uplift is asserted.

**Day 2: retain the clear title and collect a larger sample.** Engaged viewers watched 81 seconds on average, compared with Day 1's 22 seconds, and 66.7% of its views came from search. These are encouraging observations, but there were only 15 engaged views. They do not establish that the edit is superior, given different audiences and durations. Current title **“Prefill vs Decode: How LLM Inference Works | Day 2”** already identifies the searched topic and explanation clearly.

The Day 2 source places the concrete email at 13.298s, parallel-processing pulse at 29.565s, first visible “Yes” at 39.665s and decode at 41.494s. A future opening test could show the wait before the first token, followed by streaming tokens, then explain both phases. The current data does not justify a major recut or a claim about a particular dropout. [Day 2 timing source](/Users/neeraj/.codex/visualizations/2026/10/10/01a12670-f183-7291-9b30-fdba8c0caee3/prefill-decode-remotion/src/timing.ts).

If testing metadata, change one meaningful element at a time and log the date. Compare search traffic and query relevance separately from feed stayed-to-watch and retention, using consistent reporting windows and allowing processing to settle. Changes in views alone would not demonstrate causation. No monitoring automation was created.

## Independent browser research

- [Reddit: Shorts initially weak analytics and later outcomes](https://www.reddit.com/r/shortsAlgorithm/comments/1rnjaop/my_youtube_shorts_start_with_bad_analytics_then/) was opened and read, including comments. One commenter claims 75–80% stayed-to-watch is necessary; another reports large-view videos with 55–65%. These are unverified anecdotes with conflicting claims, useful for generating tests and rejecting a supposed universal success threshold—not for setting a new benchmark.
- [vidIQ: 3 Secrets to Improve YouTube Audience Retention](https://vidiq.com/blog/post/audience-retention-secrets-youtube/) was opened and read in the browser. Its practical advice to match the title's promise, start with relevant action and deliver payoffs progressively fits the Day 1 timing hypothesis. It is commercial creator guidance, not a controlled experiment or evidence that more animation necessarily improves retention.
- [ShortLens: over-100% retention analysis](https://shortlens.app/research/over-100-percent-retention) was opened and read, including its limitations. Its reported 737-Short, 24-channel sample associates very high percentage viewed with short, replayable clips. This is a selected customer dataset, not a universal platform benchmark or proof that a loop causes distribution. Do not compare these 93- and 128-second explainers against very short entertainment loops without accounting for duration and audience.

Official sources anchor definitions: [Shorts discovery](https://support.google.com/youtube/answer/11914225?co=YOUTUBE._YTVideoType%3Dshorts&hl=en-GB), [retention processing and reports](https://support.google.com/youtube/answer/9314415?hl=en), and [tags' limited role](https://support.google.com/youtube/answer/146402?hl=en). The independent sources supply hypotheses; the user's observed analytics determine the priorities.

## Review limits

This was an analytics and source-timing review. The actual Day 1 retention chart was visually inspected; Day 2 had no available curve. No new full-video muted comprehension pass, narration/motion playback pass or subjective audio listening pass was performed or claimed. Existing approved exports and production reviews remain intact.
