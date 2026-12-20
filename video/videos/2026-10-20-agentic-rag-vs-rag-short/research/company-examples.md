# Company examples: RAG and agentic retrieval

Research checked 20 October 2026. This note uses first-party engineering, product and help documentation only. It distinguishes what a source explicitly documents from what would be an inference. It does not treat every proprietary retrieval system as either a one-search baseline or an agentic loop.

## Recommendation for the script

Use **Slack AI** as the concrete production RAG example and **Dropbox Dash** as the concrete agentic example. Dropbox is especially useful because its engineers describe both modes in the same product: straightforward retrieval and answer generation for common questions, plus model-planned multi-step execution for more complex work.

### Spoken version

> Slack AI uses RAG to put the messages you are allowed to see into a stateless model request, so it can summarize channels or answer searches without training on customer data.
>
> Dropbox says Dash uses ordinary RAG for straightforward retrieval, then uses an agent for complex requests: the model plans steps, decides when search is needed, and delegates the query to a search agent.

These are safe company-specific descriptions. Do not introduce them with “every company does this” or claim that Slack’s system is a pure two-step, one-search pipeline.

## 1. Slack AI — deployed RAG for search and summaries

**Evidence class:** deployed engineering report. First published 18 April 2024; updated 17 July 2025.

Slack’s engineers say Slack AI uses off-the-shelf models statelessly with RAG. For a channel summary, Slack sends the model a prompt containing the messages to summarize and task instructions. Slack also says its search and summary data fetches reuse the requesting user’s access-control list, so the model receives only information that user can already see. The article names search and summarization as the first use cases and describes point-in-time search answers and conversation summaries as product outputs.

Primary source: [How We Built Slack AI To Be Secure and Private — Slack Engineering](https://slack.engineering/how-we-built-slack-ai-to-be-secure-and-private/).

**Safe script sentence:**

> Slack AI uses RAG to put the messages you are allowed to see into a stateless model request, so it can summarize channels or answer searches without training on customer data.

**Limits:**

- The source establishes deployed RAG, stateless model requests, permission-aware fetching, search and summarization.
- It does **not** say the model gets exactly one retrieval attempt, nor does it publish the full search-answer control flow. Use Slack as a production RAG example, not as proof that production RAG is always “search once, answer once.”
- “Without training on customer data” is Slack’s stated architecture choice. It is not a general property of RAG.

## 2. Dropbox Dash — RAG for direct answers, agents for multi-step work

**Evidence class:** deployed engineering reports about a launched product. Published 24 April 2025 and 17 November 2025.

Dropbox describes Dash as a launched universal-search and knowledge-management product. Its 24 April 2025 engineering article says Dash uses RAG for query responses and summarization: retrieve relevant content, then generate an answer from it. The same article describes Dropbox agents as multi-step orchestration systems. An LLM creates a high-level plan in a restricted Python-like language; Dropbox validates and executes it in a purpose-built interpreter. In the worked example, the plan resolves “tomorrow,” searches for an all-hands meeting, then retrieves the attached notes.

The 17 November 2025 follow-up makes the retrieval control clearer. Dropbox says Dash began with a traditional RAG pipeline combining semantic and keyword search, then evolved into an agentic system that plans and carries out steps. It says the main planning agent decides when a search is needed and delegates query construction to a specialized search agent. That agent handles intent, field mapping, query rewriting, typos, synonyms and implicit context. Retrieval itself goes through one purpose-built interface backed by Dash’s universal search index.

Primary sources:

- [Building Dash: How RAG and AI agents help us meet the needs of businesses — Dropbox Engineering](https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users)
- [How Dash uses context engineering for smarter AI — Dropbox Engineering](https://dropbox.tech/machine-learning/how-dash-uses-context-engineering-for-smarter-ai)

**Safe script sentences:**

> Dropbox says Dash uses ordinary RAG for straightforward retrieval, then uses an agent for complex requests.
>
> The model plans the steps, decides when search is needed, and delegates the query to a specialized search agent.

**Limits:**

- “Straightforward” is safer than “one search.” Dropbox documents a RAG pipeline with lexical retrieval, chunking and reranking, but does not reduce every RAG request to one backend operation.
- The agent can plan several tools and actions; it is broader than merely repeating retrieval. Describe the search-agent handoff when the video needs a specifically retrieval-centered example.
- The April article’s all-hands flow is explicitly a simplified example of the architecture. The November article’s planning-agent/search-agent division is the stronger present-tense implementation evidence.
- Dropbox reports latency and quality figures in the April article. They are unnecessary for this video and should not be generalized beyond the measured Dash configuration.

## 3. Glean — useful corroboration, weaker for the main script

**Evidence class:** company-authored architecture preview plus product-launch marketing. Architecture preview dated 19 November 2024; product announcement updated 12 February 2025.

Glean describes its initial RAG architecture as plan, retrieve and generate. It says an LLM rewrites a user query, Glean retrieves permission-filtered information, and an LLM generates a cited response. For agentic reasoning, Glean describes decomposing a question into a multi-step plan, using tools including search, and reflecting on initial search results before deciding whether to stop at search or continue down an agentic path. Its later Glean Agents announcement describes dynamic multi-step workflows and agentic loops, but states that the reasoning engine and deep-reasoning Assistant capability were beta at that announcement’s date.

Primary sources:

- [Agentic reasoning: The future of Work AI — Glean](https://www.glean.com/blog/agentic-reasoning-future-ai)
- [Glean Agents: the horizontal environment for building, deploying, orchestrating, and governing AI agents in the enterprise — Glean](https://www.glean.com/blog/agents-product-blog)

**Safe backup sentence:**

> Glean describes a fast RAG route for direct company questions and a separate agentic route that plans multiple steps, uses search as a tool, and checks the first results before continuing.

**Limits:**

- The detailed 2024 control flow is labeled a preview, and the February 2025 announcement labels relevant reasoning features beta. This is weaker production evidence than the Dropbox engineering reports.
- Glean’s “50 million agentic actions” is a company-reported marketing figure without the denominator or measurement definition needed here. Omit it.
- The source says the system uses heuristics to choose search or agentic reasoning; it does not establish that the language model alone makes the top-level routing choice.

## Editorial boundary

The company examples should follow the demo explanation, not replace it. The demo can truthfully compare its own fixed two-step baseline with its own model-directed retrieval loop. The company examples then show why both patterns exist in products:

- Slack uses retrieved, permission-aware company context for fast search answers and summaries.
- Dropbox keeps RAG for straightforward information retrieval and adds planning, tool selection and search delegation when a request needs several dependent steps.

That framing answers “how companies use both” without redefining all RAG as one search or calling every multi-stage retrieval pipeline agentic.
