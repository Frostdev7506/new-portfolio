# Tech video topic recommendations — 7 November 2026

**Recommendation: make a practical Claude Code video next.** Use a visible task and a reusable takeaway; a useful first angle is **“Claude Code Skills: Stop Repeating the Same Instructions.”** Show one code-review checklist loaded as a skill and applied to a small change. The proposed title and demonstration are editorial choices, not measured keyword results or a selected episode.

## Scope and sources

Checked live Google Trends Explore and signed-in YouTube Studio for Neeraj Butola on **7 November 2026**. This request covers topic research and recommendations, with no scripting, video production, scheduling or publishing. Read the existing [series register](../ai-engineering-interview-series.md) and latest project context to avoid repeating introductory context-engineering, prompt-injection, RAG and MCP lessons.

Evidence: [scoped live-page transcriptions](evidence/live-observations.md), [Worldwide 90-day CSV](evidence/trends-worldwide-90-days.csv), [India 90-day CSV](evidence/trends-india-90-days.csv), [Worldwide 12-month CSV](evidence/trends-worldwide-12-months.csv), and the [primary-source developer/research cross-check](primary-source-crosscheck.md).

Audience geography is **observed**: India supplies **59.1% of views** in Studio's displayed **9 October–5 November 2026** window. India therefore receives additional editorial weight; this is not inferred from the creator's location.

## Observations

Studio Overview reports **1,846 views**, **6.1 hours watch time**, and **+12 subscribers** for that window. **52.4% of Shorts views come from YouTube Search**, compared with **33.7% from the Shorts feed**. This supports testing clearly worded, searchable problems. It does not prove that search-led packaging will cause growth.

The GoDaddy domain tutorial leads the Overview table with **344 views**, **0:26 average viewing**, and **56.7% average percentage viewed**. Prefill vs Decode has **179 views**, **1:12 average viewing**, and **56.5% average percentage viewed**; Context Engineering has **186 views**, **0:25**, and **28.6%**. The DeepSeek edit has **261 views** and **86.9%** average viewed, but its short entertainment format makes it a weak benchmark for an engineering explanation. These are small, differently aged samples, not controlled tests of topic quality or video length.

Google Trends: all categories, **YouTube Search**, exact **search terms**, compared together. Values below are displayed average normalized indices, **not searches or growth rates**. The 90-day preset's retained export actually spans **7 August–7 November 2026**; the current day is incomplete.

| Search term | Worldwide / Past 90 days | India / Past 90 days | Worldwide / Past 12 months | India / Past 12 months |
| --- | ---: | ---: | ---: | ---: |
| Claude Code | 61 | 60 | 53 | 46 |
| n8n | 19 | 27 | 31 | 37 |
| AI agents | 17 | 29 | 13 | 23 |
| local LLM | 4 | 1 | 3 | 2 |
| agent skills | 1 | 1 | 1 | 1 |

Claude Code leads each scoped comparison. Its recent momentum also improves within the fixed 90-day exports: the mean index for **7 August–3 September** versus **10 October–6 November** rises from **51.00 to 81.00 Worldwide**, and **58.61 to 72.64 India**. n8n's corresponding means are **19.54 to 17.68** and **30.25 to 24.68**. These are index averages, not absolute-search growth. Each geography/window is separately normalized; do not subtract values across columns to infer growth.

Studio Trends was accessible. Its Claude Code topic page showed a recent first-agent tutorial among “What people are watching,” while its top-search cards were mostly low volume. n8n's cards included **“n8n alternative” — Medium volume**. The Trends feed and these topic pages did not expose a channel-specific Shorts content-gap badge. Audience reports for other watched channels/videos lacked enough eligible data. Therefore no personalized content gap, low-competition score or exact audience demand was established.

## Shortlist and editorial decision

| Candidate | Exact queried term / proxy | What it adds | Viewer question and visible example | Decision |
| --- | --- | --- | --- | --- |
| Practical Claude Code / reusable skills | `Claude Code`; `agent skills` checked separately | A concrete implementation after general AI concepts | “How do I stop repeating the same code-review rules?” Apply one skill to a small diff; alternatively fix one failing test and inspect the result | **First choice.** Strong broad-tool interest, recent momentum, practical payoff; exact title demand remains unmeasured |
| n8n automation | `n8n` | Accessible task automation beyond conceptual explainers | “Can I sort incoming support requests automatically?” Show form input → classification → draft response with human review; alternatively explain when a simple workflow is enough | **Alternative 1.** Substantial relative interest and a clear demo, though not the fastest-growing candidate in this series |
| Agent memory | `AI agents` is a broad proxy only; memory-specific search demand was **not measured** | A distinct context-engineering follow-up about persistence between chats | “Why does a new chat forget yesterday's decision?” Save PostgreSQL as a project decision and retrieve it in a fresh session | **Alternative 2.** Strong current developer signal: claude-mem leads the GitHub weekly snapshot; channel fit is an editorial hypothesis |
| Local model setup | `local LLM` | Privacy/cost/control question with a visible local run | “Can I run an AI model on my own laptop?” Show actual hardware, memory requirements and measured latency | Defer pending broader variants such as Ollama; this exact term has low measured interest, especially India |
| Standalone Agent Skills definition | `agent skills` | Distinguishes procedural guidance from tool connectivity | “Is a skill different from MCP?” Show instructions being loaded and a tool being invoked | Use inside a **Claude Code** task first. GitHub interest is strong, but the standalone search term is sparse |

Independent evidence supports the memory/skills sub-angles: the [7 November GitHub weekly list](https://github.com/trending?since=weekly) showed **claude-mem 8,726 stars this week** and **anthropics/skills 3,159**. This measures developer attention, not YouTube searches. Original format/project documentation is linked in the cross-check. A skill supplies reusable instructions/resources; it does not train the model or guarantee correct execution. Avoid implying a new launch this week.

For a future interview-series lesson, **speculative decoding** is a useful reserve: it fits the channel's Prefill vs Decode viewing-depth signal and an untouched backlog item. The [SpecPilot paper](https://arxiv.org/abs/2611.02501), submitted **2 November 2026**, supplies a current research trigger. Its search demand was not measured here; do not rank it above the live search-supported topics on that basis.

## Proposed packaging experiment

Lead with the result or the problem in the first frame, then teach one mechanism. For Claude Code, show the repeated review instruction and its reusable skill replacement; keep “skills versus MCP” as a supporting distinction. Test a **35–50-second Short** with one payoff, or use a longer tutorial when the full task needs it. This duration is a creative experiment, not a platform requirement; the 1:12 average viewing of Prefill vs Decode argues against imposing a universal short-duration rule.

Observe comparable **24-hour, 72-hour and 7-day** snapshots after any user-authorized publication: traffic source, stayed-to-watch, engaged views, average view duration/percentage, shares and subscribers. No monitoring was scheduled by this research.

## Limits and stopping point

Confidence is **moderate** for prioritizing Claude Code, **lower** for the exact skills title and agent-memory subtopic. The channel is small, some Studio data remains in processing, sampled Trends indices are relative, related-query cards include noise, and public popular videos do not prove a content gap. Actual channel searches still concern the channel's existing subjects; they do not validate every proposed new subject.

The dated evidence is saved separately from the historical analytics database. No historical observations were overwritten, no new episode was selected, and no production brief was created. **Next step requires the user's topic selection or an instruction to proceed with scripting.**
