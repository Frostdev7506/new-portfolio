# Video brief: RAG vs agentic RAG

Date/status: prepared 18 October; target 19 October 2026 (India). Script draft and working demonstration.

User request/stopping point: build a separate minimal frontend/backend project at `/Users/neeraj/neeraj/projects`, implement both flows using the authorized Desktop OpenAI key, prepare simple seed data, then write the Short and blog. Stop at source project and writing; no publication or video render.

Current record: [Day 8](README.md). Read [playbook entry](../../README.md), [production workflow](../../video-production.md), section 11, [troubleshooting](../../troubleshooting.md) and the [series](../../series/ai-engineering-interview-series.md). Applied Matt Pocock codebase-design/research guidance, independent code review, local frontend-design/web-design-guidelines and verification-before-completion. Research and implementation were delegated to GPT-6 Astra; read-only review used GPT-5.6 Sol. Parent integrated changes and performed all runtime checks.

## Defaults check

| Rule | Status | Evidence or exception |
| --- | --- | --- |
| Captions | Not applicable to script-only delivery | Future production note preserves full English captions, white/cyan, transparent safe lane. No aligned captions produced. |
| Soundtrack and mix | Not applicable | No audio produced. Script production notes preserve Sleepy Cat and recording-led ducking. |
| Approved voice and timing | Not applicable | No recording exists. Spoken count is defined; estimated duration is not measured. |
| Motion text, assets, continuity and opening banner | Applied to visual planning only | Script includes one object/action per semantic beat, quoted question, stable order→guide→policy identity and secondary opening-only banner. No rendered motion review claimed. |
| AI Engineering voiced next-day ending | Applied to script | Separate “Follow for Day nine” after payoff/tradeoff; no invented next topic. |
| Shorts opening and explanation | Applied | Three hook/first-frame options; A selected editorially, not user approved. Early answer, one concrete example and one tradeoff. |
| Thumbnail style/checks | Not applicable | No thumbnail requested or generated. Current playbook style remains in force for later production. |
| Post-upload cleanup | Not applicable | Nothing uploaded. |

## Brief and evidence

- Audience/language: developers learning practical AI engineering; conversational English.
- Viewer question: who decides whether to retrieve again when the first results miss a necessary fact?
- Payoff: understand fixed 2-step retrieval versus model-directed retrieval, then inspect both in real code.
- Evidence: [research](../../../../rag-vs-agentic-rag/docs/research.md), [live traces](../../../../rag-vs-agentic-rag/evidence/live-smoke.json), simple fictional source documents. Existing [Day 8 topic research](../../series/day-8-trends-2026-10-18/README.md) is dated background; user selection now controls the topic.
- Example: order 1042, normal-use speaker fault at 45 days, Orbit product guide names AUDIO-90, separate policy allows replacement within 90 days and excludes refunds.
- Comparison controls: same corpus/model/retriever/top-two result count. No forced agent win or promise that standard RAG always fails.
- Limits: repeated searches can add time/tokens, and neither flow can retrieve absent facts. Source IDs/JSON are validated; factual support still requires review.

## Opening and example

Three exact options and canonical narration are in the [script](../../../../rag-vs-agentic-rag/docs/short-script.md). Selected editorial opening: “What if your chatbot finds the order, but misses the warranty?” The first frame shows headphones and the order while the policy is absent.

Progression: missing remedy → shared initial retrieval → model requests named policy → replacement answer → extra-work tradeoff → separate Day 9 ending. Retain 1042, AUDIO-90, 45 days, 90 days and replacement/refund labels where they explain a relationship. Exact holds and caption cues await recording.

## Verification and handoff

[Verification record](../../../../rag-vs-agentic-rag/docs/verification.md) contains code/API/browser evidence and limits. Script is 155 spoken words. No source audio, cue map, renderer, captions, soundtrack, thumbnail, export or publication receipt exists. Their associated review checks are unperformed and not implied by the passing application tests.
