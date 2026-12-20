# Choose the next video topic

Use this workflow whenever the user asks which topic to cover next, asks what is trending, or requests topic/keyword research. When the user has already selected a topic, keep it and research the audience's question and wording.

## Workflow

1. **Shortlist three to five topics.** Read the series backlog and latest episode record. State what each candidate adds, one viewer question and concrete example options. Include a timely adjacent topic when evidence supports it; avoid repeating the preceding lesson under another name.
2. **Check search interest.** In Google Trends, compare the same terms together using **YouTube Search · All categories · Past 90 days**, for **Worldwide and India separately**. Check **12 months** for sustained interest and sparse daily results. Use the channel's actual audience geography if available; the creator's location alone does not establish that audience. Record whether each item is a search term or a topic. Prefer unambiguous phrases; examine acronym variants separately when useful.
3. **Check audience fit.** Open **YouTube Studio → Analytics → Trends** when accessible. Read relevant searches, audience interest and Shorts content gaps if the account exposes them. Review actual channel search terms and comparable Shorts separately. If unavailable, record that limitation and continue using public evidence; do not infer a content gap from a missing report.
4. **Cross-check one independent source.** For AI engineering, start with **GitHub Trending** or **Hugging Face Papers**. Use **Exploding Topics** for broader discovery. Follow promising items to the original repository, paper or official announcement and verify the date. Use autocomplete, AnswerThePublic or vidIQ when a candidate needs better question/title wording. Consulting every site is unnecessary.
5. **Choose a teachable angle.** Compare the candidates on observed interest, recent momentum where measured, series fit and one visible payoff. Return **one recommendation and two alternatives**, explaining any conflict between sources. A higher average index indicates greater relative interest in that comparison; it does not establish fastest growth. Treat a conclusion based on sparse or conflicting data as provisional. Keep interview relevance as an editorial judgment unless a source actually measures it.
6. **Save the decision before scripting.** Create a dated note under `playbook/series/`, retain relevant captures/exports and link it from the episode brief. Completion means every reported number has an inspectable source, settings and date; unavailable checks are explicit; observations and recommendations are separated. The existing video workflow then handles hooks, recording and review within the user's requested scope.

## Source guide

Capabilities/access below were checked against first-party pages on **17 October 2026**. Recheck the relevant tool when using it, as access, quotas and reports change.

| Site | Use it for | Interpretation and access |
| --- | --- | --- |
| [Google Trends Explore](https://trends.google.com/trends/explore) | Compare relative interest and rising related queries, with YouTube Search selected for Shorts. | Public. Sampled/normalized 0–100 indices; zeros can reflect insufficient data. Keep each comparison's terms/filters together. [Data definitions](https://support.google.com/trends/answer/4365533?hl=en). |
| [YouTube Studio Trends](https://studio.youtube.com/) | Searches, audience interest and Shorts content gaps relevant to the channel. | Signed-in channel access. Cards and coverage vary by country, language, device and rollout. Use the period actually shown; reports commonly refer to the last 28 days. [Official guide](https://support.google.com/youtube/answer/11962757?hl=en). |
| [YouTube search](https://www.youtube.com/) and autocomplete | The language people use: “what is…”, “explained”, comparisons and specific problems; inspect relevant recent videos for how the question is framed. | Public suggestions/results may be personalized and filtered. Suggestions are not volumes; views, upload age and channel size do not isolate topic demand. Record locale/login state and avoid declaring a competition score from a few results. [Google's autocomplete caveat](https://support.google.com/trends/answer/4365533?hl=en). |
| [GitHub Trending](https://github.com/trending) | Developer attention around tools and repositories; inspect This week for a less volatile discovery pass. | Public. Record date range, programming-language and spoken-language filters; these can persist. Stars gained are developer activity, not unique users, adoption or YouTube demand. Open the repository to understand what it actually does. |
| [Hugging Face Papers](https://huggingface.co/papers) | Research vocabulary and community interest around new papers; daily/weekly lists. | Public. Record the list date, paper publication date and votes only if actually observed. Community selection/upvotes do not establish scientific quality or viewer demand. Read the linked primary paper before making technical claims. |
| [Exploding Topics: AI](https://explodingtopics.com/ai-topics) | Broad emerging-topic discovery before checking the phrase in YouTube-oriented sources. | Public entries plus members-only results and paid features. Its proprietary multi-source discovery is distinct from YouTube data. The checked AI page showed **two-year growth**, despite “This Month” in its title; preserve the metric's actual window and source. [Provider methodology](https://explodingtopics.com/methodology). |
| [vidIQ keyword research](https://vidiq.com/features/keyword-tools/) | Related keywords and an estimated YouTube search/competition signal when available. | Limited free results; fuller access is paid. Its search volume is an **estimate** over a rolling 30-day window. The keyword tool does not support country/language filtering according to current help; do not label it India demand. Exact free-result limits differ between help pages, so inspect the account instead of assuming a quota. [Metric and access documentation](https://support.vidiq.com/en/articles/9421214-keywords-research). |
| [AnswerThePublic](https://answerthepublic.com/) | Autocomplete questions and comparison wording, including YouTube reports. | Limited free access and paid features. Its **volume/CPC figures come from Google even for YouTube/social reports**; use YouTube suggestions for phrasing, not YouTube search volume. [Data provenance](https://answerthepublic.zendesk.com/hc/en-us/articles/7299190956827-How-AnswerThePublic-Collects-Data). |
| [Ahrefs YouTube Keyword Tool](https://ahrefs.com/youtube-keyword-tool) | Conditional fallback for keyword ideas if its dedicated YouTube tool is operational again. | The official page displayed **“This tool is under maintenance”** on 17 October 2026. A replacement Google Keyword Generator report is not YouTube demand. Recheck availability; no query result from this tool was obtained for Day 7. |

For an occasional social cross-check, [TikTok Creative Center Trends](https://ads.tiktok.com/creative/creativeCenter/trends?region=US) exposes TikTok hashtag/video activity. The linked view is US; retain the actual selected region. Give it low weight for this YouTube technical series, and use it for framing rather than as Indian YouTube demand. The [official workflow](https://ads.tiktok.com/resources/help/article/how-to-use-trends?redirected=2) requires login; no query-level TikTok report was inspected in the Day 7 task.

Google Ads Keyword Planner is optional for a companion **web article**, not a prerequisite for choosing a Short. The previous check reached account/campaign setup without metrics. Inspect existing access; an account, billing setup or paid subscription is not part of topic research by default. [Access requirements](https://support.google.com/google-ads/answer/7337243?hl=en).

## Evidence rules

- **Interest, growth and buzz are distinct.** Save the displayed average index separately from a related-query growth percentage, repository star gain, community vote, vendor download count or product announcement. Never add them into one invented demand score.
- **Compare within a shared scope.** Separate countries, search properties, term sets and date windows normalize independently. Do not subtract their indices to report growth. Record incomplete current periods and preserve fixed dates in the note even when the link uses a rolling window.
- **Keep related queries attached to their base term.** “What is prompt injection: Breakout” under `prompt injection` is a statement about that related query. [Google defines Breakout as growth above 5,000%](https://support.google.com/trends/answer/4355000?hl=en); it can start from a small base.
- **Verify the live page.** For interactive reports, inspect the chart/table and selected filters, and save a relevant text/screenshot/CSV capture without private account details.
- **Record unavailable access honestly.** Use available public sources and lower confidence where appropriate. Research does not require installing an extension, connecting an account, starting a trial, entering billing details or purchasing a tool.
- **Preserve history.** Keep dated research notes and evidence. If adding measured observations to the [evidence database](data/README.md), follow its schema/hash/verification process; editorial recommendations remain in prose. Do not overwrite yesterday's observations with today's values.
- **Separate topic appeal from video performance.** After publication, record traffic mix, stayed-to-watch, engaged-view duration and retention only when available. Treat any proposed explanation for a result as a hypothesis unless supported by stronger evidence.

## Research-note template

```markdown
# Day N topic research — YYYY-MM-DD
Scope and stopping point:
Series/current episode and topics already covered:
Audience geography: observed / assumed / unknown

| Candidate | Exact query | Source, date, filters/window | Observed signal | Limitation | One viewer problem/payoff |
| --- | --- | --- | --- | --- | --- |

Sources actually queried and capture paths:
Sources checked for capability only / unavailable:
Recommendation and reason:
Two alternatives and why deferred:
Evidence versus editorial inference; confidence:
Technical primary sources and dates:
User selection / next authorized step:
```

Worked example: [Day 7, 17 October 2026](series/day-7-trends-2026-10-17/README.md). Its mixed regional signals illustrate why the recommendation weighs a clear next lesson alongside interest.
