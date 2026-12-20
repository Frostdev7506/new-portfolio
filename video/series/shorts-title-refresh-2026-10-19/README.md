# YouTube Shorts title refresh — 19 October 2026

Scope: review current Shorts analytics and search wording, then change **titles only** on four public AI Engineering Shorts. Descriptions, tags, visibility, related videos, captions, thumbnails, audio and video files were unchanged. The four titles were saved, reopened with Save disabled, and confirmed as Public in the final Studio inventory.

## Applied title changes

| Day | Video | Previous title | Saved title | Evidence |
| --- | --- | --- | --- | --- |
| 3 | `vNJjm7b1QDU` | Prompt Caching Explained: Same Context, Fresh Answers \| Day 3 | **Prompt Caching Explained: Cut Repeated LLM Input Costs \| Day 3** | [before](day3-before.json) · [after](day3-after.json) · [reload](day3-saved.txt) |
| 4 | `o20J-96a9RY` | Semantic Caching Explained: Fewer LLM Calls \| Day 4 | **Semantic Caching: Reuse AI Answers, Skip LLM Calls \| Day 4** | [before](day4-before.json) · [after](day4-after.json) · [reload](day4-saved.txt) |
| 5 | `vXV51kD1LW0` | LLM Model Routing: When to Use a Cheaper Model \| Day 5 | **LLM Model Routing: Stop Overpaying for Simple Tasks \| Day 5** | [before](day5-before.json) · [after](day5-after.json) · [reload](day5-saved.txt) |
| 7 | `RYmhrVb4BZg` | Prompt Injection Explained: Direct vs Indirect Attacks \| Day 7 | **What Is Prompt Injection? Direct vs Indirect Attacks \| Day 7** | [before](day7-before.json) · [after](day7-after.json) · [reload](day7-saved.txt) |

The saved wording matches each video's existing promise: identical-prefix input reuse and provider-dependent input-cost savings; reuse of a suitable cached answer instead of a new LLM call; routing simple tasks away from an unnecessarily costly model while testing quality; and direct versus indirect prompt injection. The before/after descriptions are byte-equivalent for every changed video. [Final inventory](shorts-after.txt) and [Studio screenshot](titles-saved.png) show all four new titles as Public.

## Pre-edit performance snapshot

Captured on 19 October using **Since published** video reports. Day 4 is 2:55 long; its 0:36 average view duration and 18.5% stayed-to-watch indicate an opening/pacing hypothesis to investigate, not an established title-caused problem. These are small, differently aged samples and do not isolate the effect of a title.

| Day | Views | Engaged views | Stayed to watch | Average view duration | YouTube Search | Shorts feed | Subscribers |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2 | 86 | Not captured | 72.2% | 1:05 | 71.8% | 9.4% | +1 |
| 3 | 91 | 27 | 36.1% | 0:46 | 56.0% | 20.9% | — |
| 4 | 104 | 20 | 18.5% | 0:36 | 23.1% | 65.4% | +1 |
| 5 | 92 | 35 | 46.7% | 0:25 | 54.4% | 40.2% | — |
| 7 | 58 | 13 | 23.2% | 0:16 | 13.8% | 82.8% | — |

Sources: Day 2 [overview](day2-overview.txt) and [reach](day2-reach.txt); Day 3 [overview](day3-overview.txt), [reach](day3-reach.txt) and [engagement](day3-engagement.txt); Day 4 [overview](day4-overview.txt), [reach](day4-reach.txt) and [engagement](day4-engagement.txt); Day 5 [overview](day5-overview.txt), [reach](day5-reach.txt) and [engagement](day5-engagement.txt); Day 7 [overview](day7-overview.txt), [reach](day7-reach.txt) and [engagement](day7-engagement.txt).

Day 2's content inventory displayed 82 views while its video Overview and Reach reports displayed 86; the table uses the Overview value. Day 7 was published one day earlier, and its retention curve was still processing; 23.2% is the available stayed-to-watch split, not a completed timestamped retention analysis. Day 2 was retained because its 72.2% stayed-to-watch and 71.8% search share were materially stronger than the title-test candidates. GoDaddy, Day 1 and the current public Day 6 were also left unchanged; they led the 28-day channel list at 306, 134 and 117 views. The former unlisted Day 6 upload was untouched. [Pre-edit inventory](shorts-before.txt) · [channel baseline](channel-baseline.txt).

## Search wording evidence

Google Trends compared the same five **search terms** together with All categories and YouTube Search selected. Each column is separately normalized; values are relative indices, not search counts or percentages. Sparse zeros can mean insufficient sampled interest and do not establish no demand.

| Search term | Worldwide 90d | India 90d | Worldwide 12m | India 12m |
| --- | ---: | ---: | ---: | ---: |
| prompt caching | 3 | 2 | 0 | 1 |
| semantic caching | 0 | 0 | 0 | 0 |
| model routing | 2 | 0 | 1 | 1 |
| prefill decode | 0 | 0 | 0 | 0 |
| prompt injection | 18 | 1 | 6 | 18 |

Evidence: [Worldwide 90 days](trends-worldwide-90d.txt) · [India 90 days](trends-india-90d.txt) · [Worldwide 12 months](trends-worldwide-12m.txt) · [India 12 months](trends-india-12m.txt). The related query **“what is prompt injection”** rose 300% in Worldwide 90 days, was Breakout in India 90 days, and rose 50% in India 12 months. That supports the Day 7 question wording, but not a forecast. `model routing` results included OSI/TCP-IP networking queries, so its apparent interest is contaminated and was not treated as clean LLM demand. The signed-in Studio Trends query for prompt caching returned broad, unrelated prompt suggestions and did not establish exact-topic demand. [Studio result](studio-trends-prompt-caching.txt).

The channel's Shorts content report showed 47.6% YouTube Search over 21 September–18 October, supporting clear topic wording at the channel level. The Audience report showed India at 64.4% and the United States at 1.8% of views for the same 28-day period, but that geography card is channel-wide rather than a Shorts-only or per-video filter. [Channel search baseline](channel-baseline.txt) · [channel audience](channel-audience.txt).

Two primary papers were checked for technical adjacency, not audience demand: [TokenRouter](https://huggingface.co/papers/2610.12242), published 8 October 2026, concerns token-level routing and is outside Day 5's request-level routing lesson, so its vocabulary was excluded from the titles; [calibration research](https://huggingface.co/papers/2606.19719), published 18 June 2026, is a technical cross-check rather than a popularity signal. Product documentation and Hugging Face paper listings do not prove YouTube demand.

## Scope and defaults

| Item | Result |
| --- | --- |
| Title relevance and measurement | Applied: canonical scripts, saved metadata, analytics and dated search wording were reviewed. |
| Save and reload | Applied: all four titles persisted; Save was disabled after reopening, descriptions matched, and the final inventory showed all four Public. |
| Production, script and motion | Not applicable; unchanged. |
| Audio, captions and subtitles | Not applicable; unchanged. |
| Thumbnail and cover | Not applicable; unchanged. |
| Description, tags, links and visibility | Not applicable; unchanged. |
| Export and cleanup | Not applicable; no media was created or removed. |

YouTube's [title guidance](https://support.google.com/youtube/answer/12340300?hl=en) supports accurate, succinct wording; its [Shorts discovery guidance](https://support.google.com/youtube/answer/11914225?co=GENIE.Platform%3DDesktop&hl=en-GB) makes viewer response, personalization, topic interest and competition separate factors. [Metric definitions](https://support.google.com/youtube/answer/12220281?co=GENIE.Platform%3DDesktop&hl=en) distinguish stayed-to-watch from engaged-view duration, and [retention guidance](https://support.google.com/youtube/answer/9314415?hl=en) explains processing and timestamped analysis. A saved metadata edit does not guarantee more search traffic, feed distribution, views or retention.

This audit reviewed canonical scripts, metadata and captured analytics; it did not perform a new full audiovisual watch-through. No code or test changes were required.

Evidence integrity: [manifest of 37 retained captures and copy files](evidence-manifest.json). No post-edit performance uplift has been measured.
