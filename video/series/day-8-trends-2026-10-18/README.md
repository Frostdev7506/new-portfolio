# Day 8 topic recommendation — 18 October 2026

Scope: research and help the user choose the next AI Engineering Interview Series topic. No topic has been approved for production; no script, media, upload, account setup or paid tool purchase was performed. Read the [topic runbook](../../topic-trend-research.md), [series](../ai-engineering-interview-series.md), current Day 7 record, production defaults/section 11 and troubleshooting. Applied the Matt Pocock research skill with an independent primary-source agent using the approved model family.

## Recommendation

**Agentic RAG, framed as “RAG vs Agentic RAG: What Actually Changes?”** It leads the India YouTube Search comparisons, and the actual channel geography report shows India as 71.3% of views for 19 September–16 October 2026. This is the strongest audience-fit recommendation among the five candidates, not a claim that agentic RAG is the fastest-growing topic everywhere.

MCP leads both worldwide comparisons and has the stronger direct GitHub attention signal. The recommendation prioritizes the observed India audience and a distinct next lesson after context engineering and prompt injection. Channel geography covers all content, including the GoDaddy video; it is not an isolated AI-series cohort. Confidence is **moderate** because the narrow-term daily series are sparse and the account did not expose an audience-interest rating or Shorts content-gap metric.

## Fresh Google Trends comparison

All four live reports were inspected on **18 October 2026**. Same ordered search terms in every comparison: `model context protocol`, `agentic RAG`, `llm evaluation`, `AI guardrails`, `structured outputs`. Filters: **YouTube Search · All categories · Search terms**.

| Search term | Worldwide, 90 days | India, 90 days | Worldwide, 12 months | India, 12 months |
| --- | ---: | ---: | ---: | ---: |
| model context protocol | 23 | 1 | 26 | 10 |
| agentic RAG | 12 | 8 | 22 | 50 |
| llm evaluation | 4 | 2 | 8 | 12 |
| AI guardrails | 5 | 3 | 6 | 3 |
| structured outputs | 1 | 1 | 1 | 0 |

These are **displayed average relative-interest indices**, not search volumes, percentages or growth rates. Each column normalizes independently: compare ranks within a column; do not subtract columns or compare their raw scales. Low-volume zeros and statistical noise weaken precise rankings. Current periods are incomplete; no growth rate was calculated. [Google data definitions](https://support.google.com/trends/answer/4365533?hl=en).

The UI labels the shorter window Past 90 days, with chart labels July 18–October 18, 2026. The yearly charts show weekly labels October 12, 2025–October 18, 2026, including the incomplete current week. Captures preserve these observed labels without relabeling the data.

- [Worldwide, 90 days](https://trends.google.com/trends/explore?date=today%203-m&gprop=youtube&q=model%20context%20protocol,agentic%20RAG,llm%20evaluation,AI%20guardrails,structured%20outputs): [page](worldwide-90d-youtube.txt), [tables](worldwide-90d-tables.json).
- [India, 90 days](https://trends.google.com/trends/explore?date=today%203-m&geo=IN&gprop=youtube&q=model%20context%20protocol,agentic%20RAG,llm%20evaluation,AI%20guardrails,structured%20outputs): [page](india-90d-youtube.txt), [tables](india-90d-tables.json).
- [Worldwide, 12 months](https://trends.google.com/trends/explore?date=today%2012-m&gprop=youtube&q=model%20context%20protocol,agentic%20RAG,llm%20evaluation,AI%20guardrails,structured%20outputs): [page](worldwide-12m-youtube.txt), [tables](worldwide-12m-tables.json), [chart](worldwide-12m-youtube.png).
- [India, 12 months](https://trends.google.com/trends/explore?date=today%2012-m&geo=IN&gprop=youtube&q=model%20context%20protocol,agentic%20RAG,llm%20evaluation,AI%20guardrails,structured%20outputs): [page](india-12m-youtube.txt), [tables](india-12m-tables.json), [chart](india-12m-youtube.png).

The India 90-day report initially stalled and loaded after one ordinary reload. No challenge was solved or bypassed. The links above are rolling queries; retained captures preserve this observation. [Structured observations](observations.json).

## Channel and comparable-video evidence

**Audience:** Studio Audience, Views, Last 28 days, **19 September–16 October 2026**: India **71.3%**, United States **2.4%**. These are the displayed rows, not a complete country breakdown. [Capture](studio-audience.txt).

**Studio Trends** actually queried MCP, agentic RAG and LLM evaluation. Relevant surfaced searches included “what is model context protocol,” “mcp (model context protocol),” “rag and agentic ai course,” “how to evaluate llm model performance” and “llm evaluation in production.” The MCP card also contained an unrelated data-oriented-design query, so suggested rows require judgment. These screens showed neither volume nor audience-interest ratings nor a Shorts content-gap metric. They also did not display a reporting window, so the help page’s usual 28-day framing is not assigned as an observed filter. [MCP](studio-mcp.txt), [agentic RAG](studio-agentic-rag.txt), [evaluation](studio-llm-evaluation.txt), [official feature definitions](https://support.google.com/youtube/answer/11962757?hl=en).

**Actual Shorts search traffic**, same displayed 28-day period: YouTube search contributed **49.9%** of total Shorts traffic. Visible query rows were `godaddy website review` 1.3%, `godaddy promo code` 1.1%, `kv cache` 0.8%, `what is llm and how it works` 0.8%, and `caching` 0.5%. Query shares belong to the search-traffic report, not all channel views. This partial list does not independently establish demand for any Day 8 candidate. [Capture](studio-shorts-search.txt).

**Comparable Shorts:** signed-in YouTube, locale IN, query `agentic rag shorts`. Results included “Agentic RAG vs RAGs,” “How Agentic RAG works? RAG vs Agentic RAG in 1 minute” and “When do we need Agentic RAG? AI System Design Interview Question.” This supports familiar comparison/question wording. Displayed views differ widely; publication ages and channel-size controls were not established for the Shorts shelf, so no competition score, growth claim or expected-view estimate is inferred. No full audiovisual review of these Shorts was performed. [Search](https://www.youtube.com/results?search_query=agentic+rag+shorts), [captured results](youtube-agentic-rag-comparables.txt).

## Independent cross-check and alternatives

[GitHub Trending](https://github.com/trending?since=weekly&spoken_language_code=) and [Hugging Face Papers](https://huggingface.co/papers/week/2026-W42) were checked with primary repositories/papers. [Full independent findings and dates](independent-sources.md).

- **MCP:** strongest global alternative. `mksglu/context-mode` appeared on GitHub’s weekly list; this is attention to one developer project, not YouTube demand. A simple integration example would explain how an AI app connects to an existing tool through a standard interface.
- **LLM evaluation / LLM-as-a-judge:** strong fresh research activity. Teach “The AI says it completed the task. How do we check?” before a later judge-calibration episode. Lower exact-term search interest than the leading candidates in the checked comparisons.
- **AI guardrails:** useful, but a broad explainer immediately after Day 7 risks repeating its defenses. Reserve a concrete implementation/test example.
- **Structured outputs:** clear visual payoff, but weaker exact-term search signal here. A good future topic: valid JSON can still contain wrong values.

No exact agentic-RAG title appeared on the inspected GitHub/Hugging Face snapshots. Recent primary papers establish technical activity, not measured audience demand: [Agentic RAG Evaluation, 4 October 2026](https://arxiv.org/abs/2610.05034), [fixed versus agentic retrieval comparison, 12 January 2026](https://arxiv.org/abs/2601.07711). This mixed-source outcome is why the final choice is described as audience fit rather than universal momentum.

## Teachable angle and stopping point

Viewer question: **When should an AI search again instead of answering from the first documents?**

Use one fictional support question: “Why was I charged twice?” A simple retrieve-then-answer pipeline finds a general billing FAQ. An agentic workflow can decide it also needs transaction evidence, request an authorized lookup, inspect the result and decide whether another retrieval is needed. Show that decision visibly. Do not imply ordinary RAG cannot use databases or that every agentic system follows one fixed architecture.

Payoff: the model can help choose the retrieval steps; application code executes the allowed tools and enforces permissions, budgets and stopping conditions. Extra searches add time/cost and can still fail. Retrieval and self-checking do not guarantee a correct answer. This builds on Days 6–7 while introducing a distinct decision loop.

Working title: **RAG vs Agentic RAG: What Actually Changes? | Day 8**

Possible opening question: **“Your AI found a document. But what if it still doesn't have enough information?”** This is a proposed angle, not an approved recording/script.

Not consulted for fresh candidate metrics: Exploding Topics, vidIQ, AnswerThePublic, Ahrefs, TikTok Creative Center or Google Ads Keyword Planner. The runbook requires one independent cross-check, not every site; Google Ads is optional for a companion web article. No absolute monthly search volume was obtained. New evidence stays in this dated folder; the historical analytics database was not modified.

**Next step:** user chooses the topic; then create the episode brief and three opening options before scripting/production. Existing videos, audio and publication settings remain unchanged.
