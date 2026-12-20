# Day 7 topic decision — 17 October 2026

Scope: compare audience-interest signals for the next AI Engineering Interview Short and improve the reusable research workflow. Research only; Day 7 has not been selected by the user or put into production. Existing videos and audio are unchanged.

## Recommendation

**Recommend prompt injection for Day 7:** “Prompt Injection Explained: Can a Webpage Hijack an AI?” Day 6 explained what enters the model's context. The next lesson can show how an external page can contain instructions that try to redirect the task. This is an editorial choice based on continuity, an understandable problem, and observed search signals; it is not a claim that prompt injection has the highest demand everywhere.

**MCP is the strongest alternative for recent worldwide search interest.** Explain how an AI application connects to a tool through a common standard. **Agentic RAG is the strongest India search-interest candidate among the five terms checked**, but a Short would need a tightly bounded retrieval example. We have not verified the channel's audience-country mix in this session, so India is a comparison market, not an assumed audience profile.

| Candidate | Editorial decision |
| --- | --- |
| Prompt injection | First recommendation: a clear continuation from context engineering and an immediate visible failure mode. |
| Model Context Protocol (MCP) | Best alternate: leads the fresh worldwide 90-day comparison; keep integration separate from model tool calling. |
| Agentic RAG | Strong India signal; explain one retrieval decision rather than a full agent architecture. |
| Tool calling | Useful, but the expanded Day 6 preview already covers much of the request/backend/result loop. |
| LLM evaluation | Strong subsequent lesson: compare a claimed result with what actually happened. Smaller exact-term search index here. |

Technical sources and distinctions are in the [primary-source review](../day-7-primary-source-research-2026-10-17.md). For prompt injection, the proposed example is an AI summarizing a page that also contains an instruction to perform an unrelated action. The payoff is the distinction between external content and authorized instructions, with application permissions limiting actions. This is a concept proposal, not a tested attack or a claim that one filter solves injection.

## Fresh Google Trends observations

All four reports were read directly in Chrome on **17 October 2026**. Filters: **All categories · YouTube Search · Search terms**, in this exact order: `prompt injection`, `tool calling`, `model context protocol`, `agentic RAG`, `llm evaluation`. The same five terms were compared together in each report. “MCP” alone was avoided because acronyms can have unrelated meanings.

| Term | Worldwide, 90 days | India, 90 days | Worldwide, 12 months | India, 12 months |
| --- | ---: | ---: | ---: | ---: |
| prompt injection | 8 | 2 | 6 | 5 |
| tool calling | 7 | 1 | 3 | 7 |
| model context protocol | 12 | 2 | 5 | 9 |
| agentic RAG | 8 | 5 | 4 | 52 |
| llm evaluation | 4 | 2 | 2 | 13 |

Each column is a **separately normalized average index**, not monthly searches, percentages or directly comparable volume across regions/windows. Read ranks within a column. The daily 90-day series contain many zeros, especially India; longer weekly reports were checked because those sparse samples weaken precise rankings. No growth rate was computed from these averages. Historical Day 6 comparisons used a different term set and must not be subtracted from these observations.

Sources and retained captures:

- [Worldwide, 90 days](https://trends.google.com/trends/explore?date=today%203-m&gprop=youtube&q=prompt%20injection,tool%20calling,model%20context%20protocol,agentic%20RAG,llm%20evaluation) · [capture](worldwide-90d-youtube.txt).
- [India, 90 days](https://trends.google.com/trends/explore?date=today%203-m&geo=IN&gprop=youtube&q=prompt%20injection,tool%20calling,model%20context%20protocol,agentic%20RAG,llm%20evaluation) · [capture](india-90d-youtube.txt).
- [Worldwide, 12 months](https://trends.google.com/trends/explore?date=today%2012-m&gprop=youtube&q=prompt%20injection,tool%20calling,model%20context%20protocol,agentic%20RAG,llm%20evaluation) · [capture](worldwide-12m-youtube.txt).
- [India, 12 months](https://trends.google.com/trends/explore?date=today%2012-m&geo=IN&gprop=youtube&q=prompt%20injection,tool%20calling,model%20context%20protocol,agentic%20RAG,llm%20evaluation) · [capture](india-12m-youtube.txt).

The rolling links will change; the dated captures preserve this observation. The browser initially loaded slowly and displayed a reCAPTCHA-service connection warning at the bottom, but the selected filters, complete chart tables and related-query reports loaded. No challenge was solved or bypassed. Account labels were redacted from saved Trends text.

Selected **90-day Rising related queries**, preserving which term owns the report:

| Region / base term | Related query | Displayed change |
| --- | --- | --- |
| Worldwide / prompt injection | what is prompt injection | +50% |
| India / prompt injection | what is prompt injection | Breakout |
| Worldwide / tool calling | mcp | +140% |
| India / tool calling | mcp | +130% |
| India / model context protocol | what is model context protocol | Breakout |
| Worldwide and India / agentic RAG | llm evaluation | Breakout |

These changes apply to the related query, not its base term. Google defines Breakout as growth above 5,000%; a low starting base can still mean a small audience. [Related-query definitions](https://support.google.com/trends/answer/4355000?hl=en). Sampling, normalization and low-volume zeros are explained in [Google's FAQ](https://support.google.com/trends/answer/4365533?hl=en).

## Other sites actually checked

**GitHub Trending:** the [weekly page](https://github.com/trending?since=weekly) loaded in Chrome with **Spoken language: English · Programming language: Any · This week**. It included `huggingface/transformers` (1,035 stars this week), `f/prompts.chat` (1,047) and `colinhacks/zod` (82), alongside unrelated projects. [Retained page](github-weekly.txt). This is developer attention, not YouTube demand; it did not independently pick a clear Day 7 winner. The selected spoken-language filter matters and may persist from previous use.

**Hugging Face Papers:** opening [Daily Papers](https://huggingface.co/papers) returned the [16 October list](https://huggingface.co/papers/date/2026-10-16), including “Self-Evolving Agent Harness,” “MAI-Gym” and “JevAgentHarness.” This suggests active research discussion around agent systems/evaluation, not a measured preference among this channel's viewers. No technical paper claim or vote-based popularity ranking is inferred from those titles alone.

**Official engineering sources:** the linked primary-source review verified prompt-injection defenses, the July 2026 MCP release, retrieval work and agent evaluation guidance. Dated releases establish timeliness; SDK downloads and vendor announcements are separate from audience-interest measurements.

**Exploding Topics:** the [AI discovery page](https://explodingtopics.com/ai-topics) was inspected. It presents broad AI/product topics with a **Past 2 years** growth window, although the page also says “This Month.” That window and audience scope did not establish a better Day 7 candidate. The site is retained as a discovery source rather than treated as a current YouTube ranking.

**Keyword-tool capability checks:** official vidIQ and AnswerThePublic documentation was inspected, together with the Ahrefs YouTube tool page. vidIQ describes rolling-30-day YouTube estimates without country/language filtering. AnswerThePublic uses Google-derived volume/CPC even in other platform reports. Ahrefs displayed a maintenance notice. These are tool limitations, not results for our five candidate keywords; the source guide preserves the links.

The expanded [trend-research playbook](../../topic-trend-research.md) records other verified discovery sites and access limits. No fresh channel-specific YouTube Studio Trends report, paid keyword report, Ahrefs keyword result, or absolute monthly search volume was obtained in this task. Product documentation establishes what a tool offers, not that its query results were inspected. New observations remain in these narrative/evidence files; the existing analytics database was not changed.
