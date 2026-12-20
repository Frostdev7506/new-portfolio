# Day 8 — RAG vs agentic RAG

Prepared **18 October 2026** for **19 October 2026**. Status: **Script draft + working local demo**. The user selected this topic and requested the minimal frontend/backend project first, with simple seed data and a Short script and blog afterward. No recording, video production, scheduling or publication was requested or performed.

- [Brief and defaults check](BRIEF.md)
- [Standalone project and run instructions](../../../../rag-vs-agentic-rag/README.md)
- [Canonical Short script](../../../../rag-vs-agentic-rag/docs/short-script.md)
- [Companion blog draft](../../../../rag-vs-agentic-rag/docs/blog.md)
- [Primary-source research](../../../../rag-vs-agentic-rag/docs/research.md)
- [Verification and actual observations](../../../../rag-vs-agentic-rag/docs/verification.md)
- [Six real API runs](../../../../rag-vs-agentic-rag/evidence/live-smoke.json)

Demo: React/Vite + Express/TypeScript, official OpenAI SDK, local JSON embedding cache. Both paths use `gpt-4.1-mini`, `text-embedding-3-small`, seven fictional Pebble Shop documents and top-two semantic retrieval. Baseline retrieves once; the agent controls repeat searches within four searches/five model calls. The connected example follows order 1042 → Orbit guide → AUDIO-90 to resolve a replacement policy. Unknown questions remain unknown.

Verified: lint, 11 deterministic tests, production build, real embedding seed, all six API example runs, citation IDs and the built browser flow. No video/sync/audio review is claimed. Narration draft: 155 spoken words; 60–75 seconds is an estimate pending a natural recording. Separate voiced ending: “Follow for Day nine.” Day 9's topic remains unselected.

The Desktop OpenAI key is configured only in the standalone project's ignored server environment file. No credential is included in this record, script, article or browser bundle.
