# Revision 8 visual update

Updated 21 October 2026 for the 18-paragraph, 223-word canonical narration. This pass changes scene markup only; revision 8 timing, audio and the main timeline remain parent work. The existing opening path remains available until the new timeline selects `kind="definition"`. No video was rendered or exported.

## Definition and support scenes

- Added a dedicated `definition` scene for the opening definition of agentic RAG. It shows one causal chain: a model-requested search returns the Orbit guide, `AUDIO-90` physically becomes the next query, and the matching policy replaces the earlier objects. Cue keys are `search`, `result`, `next` and `answer`.
- The definition scene keeps its active objects above the caption lane. It uses one heading and only two functional labels, `Model asks` and `Next query`; the document titles and quoted policy text belong to the evidence itself.
- The control contrast now labels the application-defined route **Standard RAG** and retains **Agentic RAG / The model**.
- The investigation and tool-loop scenes retain the visible `AUDIO-90` handoff, application validation/execution boundary and returned policy. Their existing cue interfaces remain available for revision 8 word anchors.
- Evaluation skips the historical source-log stage when no `logs` cue is supplied. Revision 8 can move directly from adding the agent, to budgets, to accuracy/citation/latency/cost checks.

## Company scenes

- Slack carries a persistent, large **Basic RAG use case** label while retaining **Illustrative UI · sample data**. When the new timeline omits the historical `rag` cue, the opened Devon source message holds through the cut; the access-boundary outro remains available to the older timeline only when that cue exists.
- Dropbox carries a persistent, large **Agentic RAG use case** label. The date → meeting → attached notes sequence remains illustrative and the final stage separates model planning from application validation and execution. A supplied `validation` cue can anchor the second state to the exact words; older timelines retain the fallback delay.
- The company labels describe the illustrated use cases rather than claiming that every Slack request is one fixed search or every Dropbox Dash request is agentic.

## Verification performed

- `npm run lint` passed after the source edits.
- `npm run build` produced a fresh Remotion bundle.
- No revision 8 still review is claimed yet because the main timeline and measured narration cues have not been switched. The parent should capture definition search/result/next/answer states, both company labels, Slack source [2], Dropbox validation, evaluation budgets/checks and caption-safe frames after timing integration.
