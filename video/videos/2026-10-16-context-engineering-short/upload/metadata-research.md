# Day 6 metadata research — 17 October 2026

**Selected title: Context Engineering Explained: What the AI Sees | Day 6.** This is an editorial choice that matches the ten-word hook and the actual explanation, not a measured SEO winner. [Three options](title-options.md) · [Upload metadata](metadata.json) · [Description](description.txt) · [Tags](tags.txt).

## Checked search signals

### Google Trends: YouTube Search

The parent agent opened the [live comparison](https://trends.google.com/trends/explore?gprop=youtube&q=context%20engineering,prompt%20engineering,LLM%20context) in the user's browser. I inspected the retained [DOM capture](google-trends-youtube-2026-10-17.txt); [screenshot](google-trends-youtube-2026-10-17.png). Scope: **Worldwide, Past 12 months, All categories, YouTube Search**, checked 17 October 2026. The web text reader alone did not expose the chart.

| Search term | Displayed average index | Latest displayed week, 11 October |
| --- | ---: | ---: |
| context engineering | 5 | 7 |
| prompt engineering | 65 | 71 |
| LLM context | 1 | 2 |

These are normalized values in this one shared comparison. They are **not monthly search volumes**, and cannot be compared as absolute demand with another separately normalized chart. The average and last week do not establish that context engineering is rapidly growing. No fresh Web Search comparison was obtained for this episode. Google explains the sampling, normalization and low-volume limitations in its [Trends FAQ](https://support.google.com/trends/answer/4365533?hl=en).

Editorial inference: use the actual topic prominently and explain its relationship to a prompt naturally. The larger prompt-engineering index does not justify promising a full comparison, a course or a tutorial the video does not contain.

### YouTube autocomplete

Four public HTTP requests to Google's YouTube autocomplete endpoint returned HTTP 200 on 17 October 2026; exact URLs, parameters, timestamps and response bodies are saved in [youtube-autocomplete-2026-10-17.json](youtube-autocomplete-2026-10-17.json). Requests used `ds=yt`, English, and the indicated country parameter, without an authenticated account. Requested country is not proof of a viewer's actual location or personalized results.

| Seed / requested country | Relevant returned wording |
| --- | --- |
| context engineering / India | context engineering; context engineering ai; context engineering vs prompt engineering; context engineering tutorial; context engineering course |
| context engineering explained / India | context engineering explained |
| context engineering / United States | context engineering; context engineering ai; context engineering vs prompt engineering; context engineering for agents; context engineering claude code |
| llm context / United States | llm context window; llm context management; llm context engineering; llm context window explained |

These are wording suggestions, **not volume, competition or ranking scores**. The complete responses include other phrases; irrelevant course, tool-specific and language-specific suggestions were not added as tags. Google's [explanation of autocomplete limitations](https://support.google.com/trends/answer/4365533?hl=en) cautions that suggestions are filtered and are not simply the most popular searches.

### Other tools: actual access limits

- Opened the official [Ahrefs YouTube Keyword Tool](https://ahrefs.com/youtube-keyword-tool) and [Keyword Tool for YouTube](https://keywordtool.io/youtube) pages. The web reader exposed their product/input pages, **not query-specific results**. No volume, competition or difficulty estimate from either tool was used.
- The parent agent reported vidIQ and Metricool connectors disabled by the administrator. Neither supplied analytics or an SEO score.
- No authenticated Google Ads Keyword Planner report or TubeBuddy report was obtained in this session. Historical access notes are not a fresh check.
- No claim that every analytics product was usable, that this is the highest-volume title, or that metadata guarantees reach.

## Actual channel evidence

The parent agent captured Day 5's live Studio Overview, Reach and Engagement panels. I checked their saved DOM text. Video: `vXV51kD1LW0`; **Since published, 15 October 2026—Now**, observed 17 October. [Overview](day5-analytics-overview-2026-10-17.txt) · [Reach](day5-analytics-reach-2026-10-17.txt) · [Engagement](day5-analytics-engagement-2026-10-17.txt).

| Observation | Displayed result |
| --- | --- |
| Views | 74 |
| Engaged views | 31 |
| Watch time | 0.2 hours, rounded display |
| Average view duration | 0:25, rounded; applies to engaged views |
| Stayed to watch / swiped away | 44.9% / 55.1% |
| Shorts feed / YouTube Search | 50.0% / 44.6% of views |
| Browse / notifications / direct or unknown | 4.1% / 1.4% / 0.0% of views |
| Only displayed search-term row | routing, 5.6% within YouTube-search traffic |
| Net subscribers | Unavailable dash, not zero |
| Audience-retention curve | Unavailable; separate Since uploaded (lifetime) panel |

This is a small, early sample. The search-term report is partial; 5.6% is neither a share of all views nor total demand for “routing.” Traffic shares are not CTR. Watch-choice percentages are not completion rates and should not be recomputed from 31/74. Realtime and still-processing unique-viewer estimates were excluded. No precise retention drop, causal effect of earlier metadata or universal target is established.

Editorial inference: clear topical wording deserves attention because search is a meaningful observed source for Day 5. It does not establish the best title for a different topic. Record these observations as a new dated database snapshot; preserve earlier records.

## Official metadata guidance applied

- Put the actual topic first, keep the title concise and place Day 6 last. [YouTube title guidance](https://support.google.com/youtube/answer/12340300?hl=en).
- Use a unique description whose first lines explain the video, with the main topic words naturally included. The description labels the return as fictional and preserves the context-window qualification. [YouTube description guidance](https://support.google.com/youtube/answer/12948449?hl=en).
- Thirteen narrow tags cover the actual content. YouTube says tags play a minimal discovery role except useful spelling variants; title, thumbnail and description matter more. [YouTube tag guidance](https://support.google.com/youtube/answer/146402?hl=en).
- Search considers relevance and viewer click/watch behavior. Shorts recommendations also depend on viewer response and personalization; metadata alone is not a growth mechanism. [Shorts search and discovery](https://support.google.com/youtube/answer/11914225?co=YOUTUBE._YTVideoType%3Dshorts&hl=en).
- Preserve the four URLs verified on 15 October from [Day 5's published metadata](../../2026-10-15-model-routing-short/upload/youtube-published-metadata.json) and [profile evidence](../../../series/social-links-2026-10-15/verified-links.json). These were not reverified externally today. Shorts-description URLs are not clickable, so propose the dedicated Day 5 related-video control and point to existing channel-profile links. [YouTube links guidance](https://support.google.com/youtube/answer/13748639?hl=en).
- Technical reference: [Anthropic's context-engineering guide](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). The copy follows the approved script/hook and illustrates selecting history, facts and tools; it promises no guaranteed model correctness.

## Own cloned voice: disclosure assessment

**Recommended Studio answer: No** for the current own-voice narration and illustrative video. YouTube explicitly lists “Cloning one’s own voice to create voice overs or dubs” among examples that do not require disclosure. The current video uses the creator's own local voice clone, non-realistic explanatory graphics, licensed phone-typing footage and the preserved licensed Sleepy Cat music. It does not portray a real person or event doing something fabricated. [Official disclosure rule, checked 17 October 2026](https://support.google.com/youtube/answer/14328491?hl=en).

This is an assessment of the current assets, not a blanket exemption for all generated media. It has not been applied in Studio by this research subtask. The draft does not add a mandatory AI disclaimer that YouTube does not require for this case.

## Draft checks

Selected title: 55 characters. Description: 1,176 characters. Thirteen tags: 292 characters comma-separated. Three hashtags: `#ContextEngineering #AIEngineering #LLM`. Four verified profile URLs preserved exactly. The reference list is one relevant technical source; music credit remains Sleepy Cat, and the B-roll credit identifies the current Mixkit 1711 clip. No claim of a 60-second runtime: the current edit is 70.333 seconds.

No video, audio, caption, publication state or user-account setting was changed by this research subtask. No title A/B test or post-publication performance outcome exists for Day 6 yet.
