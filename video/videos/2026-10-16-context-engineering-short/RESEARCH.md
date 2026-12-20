# Day 6 — Context engineering research

Researched **16 October 2026**. Research and teaching recommendations only; no model experiment, script approval, recording or production. Read the production playbook, Shorts attention guidance, troubleshooting, series notes and [topic/trend research](../../series/day-6-trend-research-2026-10-16.md). Applied the mattpocock research workflow. Earlier approved media is unchanged. Search demand is documented separately; these sources establish technical grounding, not popularity.

## Recommended teaching answer

**Context engineering is designing how an AI application selects, organizes and maintains the information available to a model at each step.** Prompt engineering shapes instructions; context engineering also handles retrieved evidence, conversation state, tool definitions/results and relevant memories. It is a broader engineering practice, not a standardized algorithm or a guarantee of correctness. [Anthropic, 29 September 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents).

Day 6's useful question: **“What does the model need to know before answering?”** Use the concrete support example below. The secondary lesson is that a larger window provides capacity, but does not establish reliable use of every included fact.

## Claim, evidence and limits

| Claim | Primary evidence | Limit for this episode |
| --- | --- | --- |
| Context includes more than the latest user message. | [LangChain context-engineering documentation](https://docs.langchain.com/oss/python/langchain/context-engineering), checked 16 October 2026, separates model input, tool runtime and lifecycle processing. | Framework terminology varies. Do not present runtime credentials or every stored value as model-visible input. |
| RAG supplies relevant external information for generation; it can be part of context engineering. | [LangChain retrieval documentation](https://docs.langchain.com/oss/python/deepagents/retrieval), checked 16 October 2026, covers retrieve-then-generate and agent-controlled retrieval. | RAG alone does not determine all instructions, memory, history, tool availability or context updates. Vector search is one retrieval mechanism. |
| A context window is a capacity limit, separate from measured task performance. | [Claude context-window documentation](https://platform.claude.com/docs/en/build-with-claude/context-windows), checked 16 October 2026, explains input/output accounting and what occupies the window. | Use the selected provider's accounting rules in implementation. “Effective context” here means demonstrated reliable use on a particular task, not a universal second token limit. |
| Relevant information's location can affect results. | Liu et al., [Lost in the Middle](https://arxiv.org/abs/2307.03172), first submitted **6 July 2023**, revised **20 November 2023**, tested multi-document question answering and key-value retrieval. Its models often performed worse when needed information was in the middle. | Historical models and specified tasks; not proof that every current model always forgets the middle. |
| Additional irrelevant input and distractors can reduce performance. | Chroma's [Context Rot](https://www.trychroma.com/research/context-rot), **14 July 2025**, examined 18 models overall using controlled retrieval, conversational-memory and repetition tasks. Not all models participated in every experiment. | The report does not establish the degradation mechanism or cover all applications. Its specific extended needle-retrieval experiment found **no notable position effect**, despite length effects. This qualifies blanket interpretations of the older paper. No current-model ranking follows. |
| Context changes require evaluation. | Anthropic's [agent evaluation guide](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), **9 January 2026**, distinguishes transcripts from actual outcomes and supports task-specific grading. | A plausible answer or smaller prompt is not a measured improvement. |

## What engineers actually control

A useful framework is **write, select, compress, isolate**: persist useful state outside the window; choose relevant information and tools; condense bulky history; and separate independent work when helpful. These are options, not four mandatory stages. [LangChain, 2 July 2025](https://www.langchain.com/blog/context-engineering-for-agents).

For a support agent, distinguish instructions about behavior, reference material such as policies, current order facts from a tool, relevant earlier customer statements, and the latest question. Build the next model call from the needed pieces, then update it when new tool results arrive. Model-visible context is a selection from application state, not the whole database. [LangChain context-engineering documentation](https://docs.langchain.com/oss/python/langchain/context-engineering).

Compaction summarizes or removes history to make room; it can discard details that later matter. Persistent notes can retain decisions and unresolved work, but the agent must retrieve them when needed. Start with sufficient information and remove redundancy carefully; “minimal” does not mean “as short as possible.” [Anthropic context-engineering guide](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents).

## One fictional example for the Short

Keep the **same model, task instructions and current customer question**: “Can I return it?” The assembled full model input changes as relevant context is supplied.

1. With the question alone, an appropriate response asks for missing order details. Do not fabricate a wrong answer to claim a measured improvement.
2. Retain the relevant earlier turn: “Order #4182—the headphones. They're still unopened.” This resolves the item reference and supplies the customer's condition claim.
3. An authorized order lookup supplies delivery 10 days ago. Retrieve the fictional policy applicable to this order: unopened headphones can be returned within 30 days of delivery. An automatically selected newest policy may be inapplicable to an older order.
4. The assembled context supports: “Based on your order and what you've told me, these qualify under the return policy.” This is an eligibility explanation, not proof that a return or refund was processed.

Keep unrelated marketing copy and other customers' orders outside this context. If delivery date or condition is missing, obtain it instead of guessing. The example is our illustration, not a reproduced benchmark or real store policy. It demonstrates selecting enough relevant information; it does not imply that adding context always helps.

## Trust boundaries and evaluation

Retrieved pages, customer text and tool outputs are evidence to interpret, not privileged instructions. A document containing “ignore the policy” must not override application rules. Formatting and selection alone do not solve prompt injection; defenses also involve constrained tools, permissions and checks. [Anthropic, 9 April 2026](https://www.anthropic.com/research/trustworthy-agents).

Keep credentials and permission objects in application/tool runtime; do not copy them into model input. LangChain's `ToolRuntime` is injected outside the model-visible tool schema. Our implementation recommendation: derive identity from the authenticated session, enforce access in application/tool code, and return only necessary authorized facts. Hiding a tool or telling the model a permission rule is insufficient as an access-control boundary. [LangChain tools documentation](https://docs.langchain.com/oss/python/langchain/tools).

Proposed evaluation: keep model/settings fixed and compare context strategies on ordinary returns, missing facts, changed policies, stale memories, long conversations and injected instructions. Measure decision correctness, evidence support, appropriate clarification, unauthorized disclosure/action, tokens, latency and total cost. Inspect whether retrieval omitted necessary evidence or generation misused supplied evidence. Repeat trials and calibrate any model grader against human judgments. These are proposed checks, not completed tests. [Anthropic evaluation guide](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

## Precise interview answer

“Context engineering designs what information a model receives at each step: instructions, relevant data, history, tools and memory. I retrieve what the task needs, preserve important state and trim carefully. Then I evaluate whether the model uses that information correctly within the application's access rules.” This is our synthesis of the sources above.

Avoid: “prompt engineering is dead,” “RAG equals context engineering,” “shorter is always better,” “a bigger window guarantees understanding,” or “memory is automatically accurate.” Keep detailed retrieval algorithms, multi-agent tradeoffs and prompt-injection defenses for follow-ups.
