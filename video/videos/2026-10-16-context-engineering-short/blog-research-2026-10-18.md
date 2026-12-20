# Context engineering blog research

Checked **18 October 2026** for the Day 6 companion article. This note applies the Matt Pocock research workflow and uses primary sources. It adds no claim about the published video's performance and does not change approved video material.

## Source findings

- Anthropic defines context as the tokens present when an LLM is sampled and frames context engineering as choosing the configuration most likely to produce the wanted behavior. Its examples include instructions, tools, retrieved information, conversation history and compacted state. It also warns that context is finite and that adding tokens can reduce attention available elsewhere. [Anthropic, “Effective context engineering for AI agents,” 29 September 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents).
- For user-defined client tools, the model emits a structured `tool_use` request; the application executes the operation and sends a `tool_result` in a later request. The model does not execute the application code. Anthropic also distinguishes server-executed tools, so the article should qualify the backend statement as the common client-tool case. [Claude Platform, “How tool use works”](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works).
- Tool definitions and returned tool results consume context. Current Claude documentation recommends choosing context-management techniques according to the actual source of token pressure rather than loading every tool or retaining every old result. [Claude Platform, “Manage tool context”](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context).
- *Lost in the Middle* varied context length and the position of relevant information in multi-document question answering and key-value retrieval. The tested models often performed best when relevant information appeared near the beginning or end and worse when it appeared in the middle. This is task- and model-specific evidence, not a universal law for current models. [Liu et al., TACL 2024](https://aclanthology.org/2024.tacl-1.9/).
- Anthropic's evaluation guidance defines an eval as an input plus grading logic, recommends task-specific graders, and notes that multi-turn agent evaluation may need the transcript and the final outcome. Context strategies should therefore be compared on concrete cases and outcomes, not by prompt length alone. [Anthropic, “Demystifying evals for AI agents,” 9 January 2026](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

## Article guardrails

- Present the headphone return as a fictional system walkthrough: unopened, delivered 10 days ago, eligible within a fictional 30-day policy.
- Derive customer identity from login/session state, resolve the order from the current page or relevant history, and ask when the reference remains ambiguous.
- Treat authorization as backend enforcement. A model-suggested order ID or a prompt instruction is not access control.
- Separate predictable workflows, where the application can fetch required facts before the first call, from model-selected tool use.
- Say prompt engineering is part of context engineering; also cover retrieval, history selection, summaries, tool definitions/results and source/version selection.
- Qualify long-context claims. Capacity is not proof of reliable use, and one historical benchmark does not describe every current model.
- Evaluate ordinary returns, ambiguous orders, missing condition, conflicting/stale policies, long histories and unauthorized order IDs. Grade order resolution, policy/version selection, clarification, eligibility accuracy, evidence use and data isolation.
