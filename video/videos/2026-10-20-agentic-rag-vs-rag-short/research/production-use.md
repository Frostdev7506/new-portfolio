# Production use: fixed RAG and agentic RAG

Checked **20 October 2026** against current first-party documentation. This is a production-focused replacement direction for the current toy comparison. It deliberately starts after Day 8's indexing lesson: both paths share the same governed corpus and retrieval stack; the difference is **who controls retrieval at query time**.

## Recommended narration (318 whitespace-delimited words)

One practical production design puts fixed RAG and agentic RAG behind one router.

Build the shared foundation. Ingest documents with a source ID, version, timestamp, tenant and access labels. At request time, your server authenticates the user and applies those permissions before search.

For a FAQ like “What is the return window?”, use the fixed path. The application runs permission-scoped hybrid search, mixing semantic matches with exact terms. It reranks the candidates, sends passages to the model, and requires an answer with source links—or an honest “I don’t have enough evidence.” The steps and model-call budget are predictable, although databases, networks and models vary.

Now ask: “My headphone speaker died after forty-five days. Refund or replacement?” The first results contain the order and a guide saying, “See `AUDIO-90`,” but not the policy. Route that incomplete question to the agentic path. The model requests a search tool with a query. Your application validates the tool name and arguments, reapplies the user’s authorization, executes the search, and returns passages. The model sees the missing reference, reformulates around `AUDIO-90`, searches again, then answers: qualifying normal-use faults reported within ninety days get a replacement, not a refund.

Great. The answer was in another PDF. Enterprise knowledge has a sense of humor.

Keep that loop boringly controlled: allowed tools, maximum steps, token and cost budgets, a deadline, duplicate-query detection, and a fallback to fixed retrieval or abstention. Consequential writes such as refunds need deterministic business rules, authorization and the approval policy appropriate to their risk; routine ticket updates can follow application policy. Every material claim keeps its citation.

Route common, well-formed questions to fixed RAG. Route ambiguous questions, missing links and cross-source investigations to the bounded agent. Evaluate both on the same held-out questions: answer correctness, groundedness and citation quality, retrieval quality, task success, p95 latency and cost. Agentic RAG is not “more accurate RAG.” It is model-directed query-time control, inside application-owned limits.

## Production reading of the claims

- LangChain defines 2-step RAG as retrieval before generation, with known/capped model calls, and agentic RAG as model-directed decisions about when and how to retrieve. Its hybrid architecture explicitly includes query enhancement, retrieval validation and repeated retrieval for ambiguous or multi-source questions. It also names answer correctness, relevance, groundedness and retrieval quality as evaluation dimensions. [LangChain retrieval architectures](https://docs.langchain.com/oss/python/deepagents/retrieval)
- The model emits a **request** for a tool; application code executes it and returns the result. OpenAI's function-calling flow makes that boundary explicit and recommends strict schemas, predictable functions and moving known arguments into code. [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling)
- Anthropic recommends the simplest architecture that works, notes the latency/cost tradeoff of agents, and calls for environmental evidence, stopping conditions, guardrails and extensive testing. Its support example separates data lookup from programmatic actions. [Anthropic, “Building effective agents”](https://www.anthropic.com/engineering/building-effective-agents)
- Metadata filters restrict candidates but are not authorization by themselves; Day 8's fact-check already records the safer server-side tenant scope and isolation qualification. Hybrid retrieval and reranking improve candidate selection but do not verify truth. [Day 8 fact-check](../../2026-10-19-production-rag-pipeline/fact-check-2026-10-19.md)

## Editorial boundary

This recommends a routing pattern, not a universal architecture. Thresholds, budgets and approval policy must be tuned to the application's risk and measured workload. No company adoption or performance claim is made here.
