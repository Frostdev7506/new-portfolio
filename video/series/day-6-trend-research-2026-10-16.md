# Day 6 topic and trend research — 16 October 2026

Scope: identify an AI Engineering Interview Series topic and reusable trend sources. Research only; no script, recording, video, upload or account setup. Read the production playbook, Shorts attention guidance, troubleshooting, series backlog and latest Day 5 record. Applied the mattpocock research skill. Browser observations below were supplied by the parent agent; public-source checks were completed by the research agent.

## Recommendation

**Lead candidate for trend-led Day 6: context engineering.** It has the highest average worldwide YouTube Search interest among the five specific terms compared below. Teach it through the existing backlog's context window versus effective context question: fitting information into the window does not guarantee that a model will use it reliably. Proposed title: **Context Engineering Explained: Is More Context Always Better?** This is a scoped editorial recommendation, not a claim that it is the largest or fastest-growing AI trend.

**Strong continuity alternative: LLM evaluation, taught through LLM-as-a-judge.** After Day 5's model routing, ask how to check whether the selected model's answer is good enough. Both LLM-as-a-judge and eval sets are already in the [series backlog](ai-engineering-interview-series.md). Proposed title: **LLM Evaluation: Can AI Judge AI?** Related phrases to investigate include `llm as a judge` and `ai agent evaluation`; their exact demand was not measured here. Choose eventual metadata only for what the video explains.

Other candidates: **LLM guardrails**, **prompt injection**, **MCP** and **agentic RAG**. Official documentation supports technical accuracy; search observations support the separate demand assessment. Day 6 remains at topic research, with no approved script or production brief.

## Direct Google observations

**Google Ads, checked 16 October:** opening Keyword Planner redirected to **Create your first campaign → business setup**. No keyword metrics were accessible; no setup form was submitted. Therefore this research contains **no Google Ads monthly search volumes**. Google's current help states that account setup, including billing information, is required for basic Keyword Planner access. [Keyword Planner access](https://support.google.com/google-ads/answer/7337243?hl=en-419).

**Google Trends, Worldwide:** past 90 days; all categories; **YouTube Search**; search terms rather than broad topics. Observed 16 October 2026. The visible average relative indices were:

| Search term | Average relative index |
| --- | ---: |
| context engineering | 25 |
| model context protocol | 19 |
| prompt injection | 11 |
| agentic RAG | 10 |
| llm evaluation | 4 |

[Reopen the worldwide comparison](https://trends.google.com/trends/explore?date=today%203-m&gprop=youtube&q=llm%20evaluation,agentic%20RAG,context%20engineering,prompt%20injection,model%20context%20protocol). These describe relative interest across the selected period, not a growth ranking.

Worldwide **Rising related queries under context engineering** included `llm evaluation`, `mcp model context protocol` and `claude code subagents` marked **Breakout**, `model context protocol` **+1,050%**, and `context window` **+550%**. These changes belong to that related-query report and are not growth rates for the parent term. A separate comparison replacing agentic RAG with `llm guardrails` showed average indices 4/1/25/11/19 in the order evaluation/guardrails/context engineering/prompt injection/MCP. Under guardrails, `llm evals` was Breakout and `guardrails ai` was +70%. [Guardrails comparison](https://trends.google.com/trends/explore?date=today%203-m&gprop=youtube&q=llm%20evaluation,llm%20guardrails,context%20engineering,prompt%20injection,model%20context%20protocol).

Google defines **Breakout** as growth above 5,000% versus the prior comparable period; it does not establish a large absolute audience. [Related searches definitions](https://support.google.com/trends/answer/4355000?hl=en).

**Google Trends, India:** same five terms, past 90 days, all categories, YouTube Search. This is an independently normalized regional comparison:

| Search term | Average relative index |
| --- | ---: |
| llm evaluation | 5 |
| agentic RAG | 6 |
| context engineering | 4 |
| prompt injection | 1 |
| model context protocol | 3 |

[Reopen the comparison](https://trends.google.com/trends/explore?date=today%203-m&geo=IN&gprop=youtube&q=llm%20evaluation,agentic%20RAG,context%20engineering,prompt%20injection,model%20context%20protocol). The rolling date range will change after this observation date.

Observed **India Rising related queries**:

- Under agentic RAG, context engineering and model context protocol: `llm evaluation` — **Breakout**.
- Under llm evaluation and context engineering: `llm guardrails` — **Breakout**.
- Under llm evaluation: `agent evaluation` — **Breakout**.
- Under prompt injection: `what is prompt injection` — **+60%**; `llm prompt injection` — **Breakout**; `ai security` — **+150%**.
- Under agentic RAG: `rag tutorial` — **+80%**.

These are platform-reported changes within that exact scope. The comparison contains sparse zeros; small differences should not be treated as decisive rankings. Trends samples and normalizes searches to 0–100, and low-volume terms can show zero or noise. These indices are not monthly volumes or percentages of all viewers. [Google's data explanation](https://support.google.com/trends/answer/4365533?hl=en).

## Sites to keep using

| Source | What it helps measure | Limit/access |
| --- | --- | --- |
| [Google Trends](https://trends.google.com/trends/explore) | Relative search interest; compare terms, countries, periods and YouTube Search | Free public comparison; normalized/sample data, weak for very small terms. [Definitions](https://support.google.com/trends/answer/4365533?hl=en). |
| [Google Ads Keyword Planner](https://business.google.com/ad-tools/keyword-planner/) | Keyword ideas and estimated average monthly Google searches | Requires account setup; unavailable in this check. “Competition” measures advertisers, not YouTube creator difficulty. [Metric definitions](https://support.google.com/google-ads/answer/3022575?hl=en-uk). |
| [YouTube Studio Trends](https://studio.youtube.com/) | Audience-related top searches, watched topics and possible Shorts content gaps, generally tied to the last 28 days | Sign-in; availability varies by country/language/device. No channel-specific Trends results inspected by this subtask. [Official guide](https://support.google.com/youtube/answer/11962757?co=GENIE.Platform%3DDesktop&hl=en). |
| [GitHub Trending](https://github.com/trending) | Repositories attracting developer attention today/week/month | Public; repository/star activity is developer buzz, not search demand or adoption. |
| [Hugging Face Papers](https://huggingface.co/papers) | Current research discussions and community upvotes; daily/weekly/monthly views | Public reading; community selection, not YouTube interest or proof of paper quality. |
| [Exploding Topics AI](https://explodingtopics.com/ai-topics) | Broad emerging-topic discovery | Public pages plus Pro features; proprietary collection/curation across sources. Verify the exact geography and period before quoting growth. [Method described by the provider](https://explodingtopics.com/). |

## Public engineering signals, separate from search demand

- **LLM evaluation:** Anthropic published its [agent evaluation guide](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) on **9 January 2026**. It supports the practical relevance of testing agent behavior; it does not measure keyword growth.
- **Agents and agent skills:** GitHub Trending on **16 October 2026** displayed Anthropic's official plugin directory and K-Dense-AI's scientific agent skills. This is a current developer-attention signal. [Observed list](https://github.com/trending).
- **Agent harnesses and routing:** Hugging Face's **16 October** daily list featured [JevAgentHarness](https://huggingface.co/papers/2610.21412), published **15 October**, and [EdgeWise](https://huggingface.co/papers/2610.17560), published **13 October**. Both concern delegation decisions/cost in agent systems. This supports timely engineering relevance adjacent to Day 5, not a reason to repeat that episode.
- **MCP:** maintainers released the [2026-07-28 specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/) on **28 July 2026**. Protocol development is concrete activity, not proof of current search acceleration.
- **Context engineering / prompt injection / agentic RAG:** primary foundations are Anthropic's [context article, 29 September 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), [agent security discussion, 9 April 2026](https://www.anthropic.com/research/trustworthy-agents), and [LangChain retrieval documentation](https://docs.langchain.com/oss/python/deepagents/retrieval), checked **16 October 2026**. Use these for accuracy after topic selection.

## Repeatable weekly check

Compare the same keyword set in India and Worldwide, first over 90 days and then 12 months, using YouTube Search. Inspect rising related queries and Studio content gaps. Use GitHub/Hugging Face for new technical vocabulary, then validate that vocabulary in search data. Record date, filters, source and metric separately. Choose one teachable viewer problem; no tool guarantees reach.
