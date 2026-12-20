# Day 9 — RAG vs agentic RAG in production

21 October 2026. **Canonical revision 9: exact user-supplied narration.** The user approved definition → production implementation → evaluation → Slack and Dropbox examples → decision rule. Generate the full voice again and update motion graphics, with sparse explanatory text and more 2026 meme B-roll. Preserve natural contextual RAG pronunciation using prompt-only conditioning; no output word splices. The provided rationale and “Voiceover Script” heading are not spoken. Earlier alternate drafts, headphone example and return/warranty graphics are superseded. The explicit questions below are now spoken as requested, superseding the earlier avoid-reading-query preference for these two lines. No video export without user review and explicit instruction.

## Canonical narration

Agentic RAG is RAG with a decision loop.

The model can search, read the result, and decide what to look up next.

Standard RAG follows retrieval steps your application has already defined.

In production, agentic RAG runs as a controlled loop.

The model proposes a search, but the application stays in control. It validates the tool, its inputs, and the user’s permissions before executing the request.

The result returns to the model, which can answer or request another lookup.

Keep this loop bounded. Cap tool calls, tokens, and execution time.

Before shipping, measure answer accuracy, citation quality, tool-call reliability, latency, cost, and whether the system abstains or escalates when evidence is missing.

Now, let’s compare them in practice.

A product manager asks Slack AI, “Why is the launch blocked?”

Slack AI searches the messages they’re allowed to access and returns a cited answer: checkout is still failing, so the launch is on hold.

This task has a predictable retrieval path. That’s a standard RAG use case.

An employee asks Dropbox Dash, “Where are tomorrow’s all-hands notes?”

Dash works out tomorrow’s date, finds the meeting, then follows its attachment to the notes.

The model plans these dependent lookups, while the application validates and runs each one.

That’s an agentic RAG use case.

Use standard RAG when the retrieval path is predictable.

Use agentic RAG when later lookups depend on earlier results.

Because using agentic RAG everywhere is like bringing a rocket to a sword fight.

Follow for Day ten.

## Company feature cues

Current cues must follow this narration exactly. Slack: ask why launch is blocked → permitted messages → checkout failure and launch hold → cited answer → standard RAG classification. Dropbox: ask for tomorrow’s all-hands notes → resolve date → find meeting → follow attachment → application-validated model plan → agentic RAG classification. The two questions are part of the user’s exact voice-over. Sample messages, dates and note contents remain visibly illustrative.

## Sources and interpretation

- [Slack Engineering](https://slack.engineering/how-we-built-slack-ai-to-be-secure-and-private/) documents permission-aware RAG for search and summarization. [Slack Help](https://slack.com/help/articles/25076892548883-Guide-to-AI-features-in-Slack) documents cited answers and opening original sources. The depicted question is a standard RAG use case, not a claim that every Slack feature has one fixed architecture.
- [Dropbox Engineering, April 2025](https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users) documents an LLM-authored dependent meeting/attachment plan, static validation and restricted execution. [November 2025 context engineering](https://dropbox.tech/machine-learning/how-dash-uses-context-engineering-for-smarter-ai) documents planning/search-agent roles and consolidated retrieval. The published plan is not proof of replanning after every operation.
- [Company evidence](research/company-examples.md) and [production-use research](research/production-use.md) retain detailed boundaries. Standard RAG can make multiple searches and use coded branches. The model’s control of the plan or next lookup distinguishes agentic orchestration. Known dependent steps can also be implemented as a fixed workflow.

## Voice, captions and preview

- Regenerate the complete narration in the existing approved local series voice. Use the supplied RAG recording only as a pronunciation guide in conditioning; no output word replacement, pitch processing or time stretch. Say rocket, as written.
- Preserve every supplied word in narration and full English white/cyan captions. Keep sparse graphic labels separate from the full captions, stable in their safe lane.
- Use the new natural recording to time all stages. Let each explanatory object settle before a reaction; keep essential permission checks, source handoffs and classifications visible. Increase 2026 reaction moments for the longer script, with readable holds and direct handoffs rather than flashes.
- Preview/audio/still QA only. Wait for user review and explicit render instruction before any video encode/export.
