# Production RAG pipeline script — fact check

Checked **19 October 2026** against primary documentation. The supplied narration is user-approved **exact audio** and is not rewritten here. This note records qualifications for production, captions, visual labels and any later user-approved revision.

## Recording decision

- The clean voice-over is **180 words**, not approximately 300.
- A natural technical read is roughly **65–83 seconds** at 165–130 words per minute, before extra holds for the named terms. The proposed 52-second map implies about **208 words per minute**, which is likely to sound rushed.
- The supplied script initially had no day assignment or CTA. The user later requested the next-day **Day 9** banner, establishing this production as Day 8; a separate voiced “Follow for Day nine” now follows the unchanged body. No Day 9 topic is invented.

## Claim review

| Exact script phrase | Assessment | Production qualification |
| --- | --- | --- |
| “Gemini 3.8 Flash” | **Current model name is valid.** Google lists `gemini-3.8-flash` as GA and ready for production. | The joke that it is hallucinating is rhetoric or a first-hand anecdote, not a documented property of the model. Avoid presenting it as a measured comparative claim. |
| “Using a better model probably won't fix it.” | **Rhetorical, not a guarantee.** Retrieval can supply application-specific sources, but model choice can still affect answer quality. | Keep as the approved hook; do not add a visual claiming model quality never matters. |
| “Small chunks lose context; large chunks dilute answers… index small sentences… retrieve the full parent paragraph” | **Sound small-to-big retrieval pattern, stated as a heuristic.** LlamaIndex documents sentence-window and parent/child retrieval patterns that index fine-grained nodes and expand to surrounding or parent context. | Sentence and paragraph sizes are implementation choices, not universal optima. Evaluate chunking on the application’s corpus and questions. |
| “Pinecone store[s] meaning as coordinates” | **Acceptable metaphor.** Pinecone describes dense vectors as points in multidimensional space where closer vectors are semantically similar. | It is an embedding model that maps content to vectors; the database stores and searches those vectors. |
| “semantic search is blind to exact error codes and IDs” | **Too absolute.** Dense search can retrieve exact codes, but it may underweight rare literal tokens. Pinecone says keyword retrieval matches specific tokens such as product codes and error strings, while semantic retrieval matches meaning; each can miss what the other catches. | Preserve the approved audio, but show this as a miss-risk, not an impossibility. |
| “Hybrid Search—combining semantic vectors with exact keyword matching” | **Directionally correct.** Hybrid search combines semantic and keyword signals. BM25/sparse retrieval is lexical matching, not necessarily exact-string equality. | Label the second lane “keyword / BM25” or “lexical,” and let the error-code example illustrate why it helps. |
| “Metadata Filtering so user data never leaks across accounts” | **Unsupported security guarantee.** Metadata filters narrow candidates to matching records; they do not by themselves guarantee authorization or prevent an application from supplying the wrong tenant filter. Pinecone recommends one namespace per tenant for physical separation and says this *reduces risk*. | Do not display “never leaks.” The safer production concept is authenticated tenant scope, one namespace per tenant where appropriate, server-side authorization, and isolation tests. Metadata filtering remains useful for relevance and scope. |
| “Cross-Encoder… reads the question and search results together… scoring true relevance and kicking out false positives” | **Mechanism is accurate; outcome is overstated.** Cross-encoders score query/document pairs jointly, and reranking reorders initial candidates by predicted semantic relevance. | A reranker score is not “true relevance” or verification. It can improve ranking and can still make errors; evaluate it on labeled queries from the target domain. |
| “highest-scoring verified paragraphs” / visual `Ground Truth Verified` | **Incorrect equivalence.** A high retrieval or reranker score means estimated relevance, not factual verification. | Use visual language such as “top-ranked source context” or “source attached.” A `0.99` score must not be presented as 99% truth. |
| “cite the source document, and instruct the model to answer strictly from that reference” | **Useful grounding instructions, not a guarantee.** Source citations improve traceability, while prompt instructions can still be ignored or misapplied. Retrieved content may itself be wrong, stale or adversarial. | Avoid a “Ground Truth Verified” seal and treat `Context: Read Only` as a prompt instruction, not a security boundary. Production readiness also needs authorization, evals, monitoring, failure handling and prompt-injection defenses. |

## Primary sources

- [Google AI: Gemini 3.8 Flash](https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash) — dedicated model page for the `gemini-3.8-flash` model ID and stable release.
- [Pinecone: Semantic search](https://docs.pinecone.io/guides/search/semantic-search) — dense-vector similarity and multidimensional-space description.
- [Pinecone: Hybrid search overview](https://docs.pinecone.io/guides/search/hybrid-search) — keyword signals for product codes/error strings, semantic signals for meaning, and supported hybrid patterns.
- [Pinecone: Filter by metadata](https://docs.pinecone.io/guides/search/filter-by-metadata) — filters limit search to records matching expressions.
- [Pinecone: Implement multitenancy](https://docs.pinecone.io/guides/index-data/implement-multitenancy) — one namespace per tenant, physical isolation and risk reduction.
- [Pinecone: Rerank results](https://docs.pinecone.io/guides/search/rerank-results) — two-stage retrieval and relevance-score reranking.
- [Sentence Transformers: Cross-Encoder rerankers](https://www.sbert.net/examples/cross_encoder/training/rerankers/README.html) — query/document pair input and predicted relevance scores.
- [LlamaIndex: Small-to-big recursive retrieval](https://docs.llamaindex.ai/en/v0.10.23/api_reference/packs/recursive_retriever/) and [sentence-window retrieval](https://docs.llamaindex.ai/en/v0.10.34/examples/node_postprocessor/MetadataReplacementDemo/) — fine-grained indexing expanded to parent/surrounding context.
- [OpenAI: Retrieval ranking](https://developers.openai.com/api/docs/guides/retrieval#ranking) — relevance thresholds may exclude useful chunks and hybrid weights balance semantic similarity against textual overlap.

## Installed graphics capability

No installed `SKILL.md` is named **vector graphics**.

- Closest production-video capability: `/Users/neeraj/.agents/skills/motion-graphics/SKILL.md`. It supports vector-oriented charts, maps and SVG path-draw logo reveals, but routes narrated or multi-scene videos to `/Users/neeraj/.agents/skills/hyperframes/SKILL.md`.
- Closest static/interactive SVG capability: `/Users/neeraj/.codex/plugins/cache/openai-bundled/visualize/1.0.50/skills/visualize/SKILL.md`, which permits handwritten SVG for simple diagrams and plots.
- `/Users/neeraj/.codex/skills/.system/imagegen/SKILL.md` generates raster images, so it is not a vector-graphics substitute.

No skill was installed or updated during this check.
