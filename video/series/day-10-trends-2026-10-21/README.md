# Day 10 topic recommendation — 21 October 2026

Scope: select the next AI Engineering Interview Series topic using recent Google Trends evidence and current first-party engineering sources. No script, media, episode, render or publication was authorized or created.

## Recommendation

Choose **Model Context Protocol (MCP)** for Day 10.

Suggested interview angle: **“What problem does MCP solve, and when should an AI application use it?”**

Concrete payoff: show one assistant connecting to a GitHub repository or SQL database through a standardized MCP server instead of maintaining a different custom integration for each AI host. The essential caveat is that MCP standardizes the connection; it does not make an untrusted tool safe or remove the need for authentication, authorization, validation and user approval.

Proposed title: **MCP Explained: How AI Agents Connect to Tools | Day 10**

Proposed opening: **“Your AI can reason—but how does it safely reach GitHub, Slack or a database without a new integration every time?”**

## Search evidence

The freshest completed Google Trends comparison is the verified **18 October 2026** Day 8 research. It compared five exact search terms with **YouTube Search · All categories · Past 90 days and Past 12 months**, for Worldwide and India separately.

| Search term | Worldwide, 90 days | India, 90 days | Worldwide, 12 months | India, 12 months |
| --- | ---: | ---: | ---: | ---: |
| model context protocol | 23 | 1 | 26 | 10 |
| agentic RAG | 12 | 8 | 22 | 50 |
| llm evaluation | 4 | 2 | 8 | 12 |
| AI guardrails | 5 | 3 | 6 | 3 |
| structured outputs | 1 | 1 | 1 | 0 |

These are normalized average relative-interest indices, not search volumes or percentages. Rankings are comparable within a column only. Sparse exact-term data lowers precision. The [full retained evidence](../day-8-trends-2026-10-18/README.md) includes settings, captures and limitations.

MCP led both worldwide comparisons. Agentic RAG led India, but Days 8 and 9 already cover production RAG and RAG versus agentic RAG, so another RAG topic would repeat the current lesson. The channel geography snapshot used in the earlier research showed India as 71.3% of views, but that report covered all channel content rather than only the AI series.

A fresh Google Trends page was requested on 21 October with `model context protocol`, `AI agents`, `llm evaluation`, `structured outputs` and `tool calling`, using YouTube Search and Past 90 days. Google returned HTTP 429 before the comparison loaded. No fresh indices are claimed. The three-day-old retained comparison is therefore the newest inspectable Google evidence used for this recommendation.

## Current primary-source cross-check

- The official MCP TypeScript SDK documents v2 as the stable line implementing the 2026-07-28 specification and defines MCP as an open standard connecting AI applications to tools and data.
- The official MCP roadmap, published 22 August 2026, describes active work on transport scalability, enterprise readiness, governance and agent-related extensions.
- The official A2A documentation distinguishes the two protocols: MCP connects an agent to tools/data; A2A supports communication between independent agents. This makes **MCP vs A2A** a useful later follow-up after viewers know MCP.

These sources establish technical activity and teachability, not Google or YouTube demand.

## Alternatives

1. **LLM evaluation / LLM-as-a-judge** — strongest backlog alternative for interview depth. Angle: “The model says the answer is correct. How do you test the judge?” It introduces datasets, rubrics, calibration and human checks without repeating RAG. Its exact-term Google Trends signal was lower than MCP in the verified comparison.
2. **Structured outputs** — best compact visual lesson. Angle: “Valid JSON can still contain the wrong answer.” Show schema-constrained output followed by semantic validation. It had the weakest observed exact-term search signal, so prefer it as a later high-clarity episode rather than the trend-led Day 10 choice.

**Emerging follow-up:** **MCP vs A2A** is timely and distinct, but `Agent2Agent protocol` was not included in the retained Google comparison. Treat it as an editorial watchlist item, not a measured Day 10 winner.

## Series and audience fit

Days 1–9 already cover caching, prefill/decode, routing, context engineering, prompt injection and two RAG lessons. MCP opens a new systems-integration branch while still connecting naturally to agents and tool use.

Keep Day 10 to one decision and one payoff. Target a 35–50 second discovery cut only if the explanation remains natural. A cold viewer should leave with this saveable rule:

> **MCP standardizes agent-to-tool connections. It does not decide whether the tool call is safe.**

Status: **recommended, awaiting user selection**. No episode brief or production work has started.
