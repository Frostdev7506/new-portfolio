# Remaining RAG steps source check

Checked: 2026-10-20

## Verdict

Sections 2 onward are technically sound but too compressed for a teaching article. The highest-value additions are one worked hybrid-search calculation, one access-control flow, one visible reranking example, one illustrative context ledger, one citation-versus-support counterexample, and one failure-diagnosis table. These can replace repeated cautions rather than simply lengthening the article.

Keep the running example fictional and internally consistent: version 2.4, `ERR_404_NULL`, `POOL_TIMEOUT=30`, restart `app-worker`, Docker v24+, Cluster Admin permission, and the warning that no active sync job may be running.

## Section 2: hybrid retrieval and authorization

### Worked RRF example

Use three allowed, same-version parent passages:

- **D1 — runbook 4.2:** complete version 2.4 fix, prerequisites and active-sync warning.
- **D2 — error glossary:** defines `ERR_404_NULL`, but gives no recovery procedure.
- **D3 — startup checklist:** useful version 2.4 operational checks, but not this error's fix.

Illustrative candidate ranks:

| Passage | Dense rank | Lexical rank | RRF with `c = 60` |
| --- | ---: | ---: | ---: |
| D1 runbook | 2 | 1 | `1/62 + 1/61 = 0.032522` |
| D2 glossary | 1 | 3 | `1/61 + 1/63 = 0.032266` |
| D3 startup checklist | 3 | 2 | `1/63 + 1/62 = 0.032002` |

The fused order is D1, D2, D3. This teaches the actual point of RRF: it combines positions from independently scored lists without pretending BM25 and embedding scores share a scale. State that `60` is the Elasticsearch default used for the example, not a universal optimum. The candidate window still matters: a document absent from a branch's window contributes zero there.

Elasticsearch defines `score(d) = sum(1 / (k + rank))`, uses one-based ranks, documents a default `rank_constant` of 60, and explains that each retriever is run independently before fusion. Pinecone's current hybrid-search overview likewise documents dense plus keyword searches fused with RRF, or dense and sparse vectors linked by record ID. Sources: [Elasticsearch RRF reference](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion), [Pinecone hybrid search](https://docs.pinecone.io/guides/search/hybrid-search).

Do not claim that dense retrieval necessarily ranks D2 first; label every ordering and score as illustrative. Do not imply that an embedding score measures correctness or can be compared across arbitrary models/index configurations.

### Authorization flow worth diagramming

Use this sequence:

```text
authenticated identity
  -> derive tenant, roles and allowed document scope
  -> run dense and lexical retrieval inside that scope
  -> fuse only allowed candidate IDs
  -> fetch parent from the same allowed scope and source revision
  -> rerank and assemble context
  -> generate and validate
```

The query text must not select the tenant. Apply the same scope to both branches, parent lookup and cache key. If authorization cannot be evaluated, fail closed rather than silently returning a smaller or unrestricted set.

OWASP requires access-control metadata on every chunk, enforcement at retrieval time, tenant isolation, and enforcement before content reaches the model. It also says caches must be scoped by user, tenant and permission level, and invalidated after source or permission changes. Pinecone documents namespace-per-tenant as one concrete isolation design; finer document permissions still require application-enforced rules. Sources: [OWASP RAG Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html), [Pinecone multitenancy](https://docs.pinecone.io/guides/index-data/implement-multitenancy).

## Section 3: reranking

Show the fused order changing after the cross-encoder sees each `(question, parent passage)` pair:

```text
RRF candidates:       D1 runbook -> D2 glossary -> D3 startup checklist
Cross-encoder order:  D1 runbook -> D3 startup checklist -> D2 glossary
Final context:        D1, then D3 only if the remaining budget and question need it
```

The distinct second/third order makes reranking visible: the glossary repeats the exact identifier but does not answer “how do I fix it?”, while the checklist is operationally closer. Do not invent model scores unless they are explicitly labelled illustrative; rank order is enough.

Sentence Transformers documents that a CrossEncoder jointly processes an input pair and can rank documents for a query. It also explicitly states that inputs longer than `max_length` are truncated. Therefore, a long parent can hide the relevant tail from the reranker. Check the chosen model's tokenization/truncation behavior and keep rerank passages bounded; the generator's context-window size does not remove this separate reranker limit. Source: [Sentence Transformers CrossEncoder reference](https://sbert.net/docs/package_reference/cross_encoder/model.html).

## Section 4: context budget and citation checks

### Illustrative 8,000-token ledger

Use a concrete ledger and label it as an example, not a prescription:

| Prompt component | Reserved tokens |
| --- | ---: |
| System and answer policy | 700 |
| Conversation and current question | 900 |
| Source labels/metadata/delimiters | 300 |
| Retrieved evidence | 4,400 |
| Answer reserve | 1,200 |
| Safety margin | 500 |
| **Total** | **8,000** |

The useful lesson is operational: count the fully formatted request, reserve output capacity before selecting passages, deduplicate overlap, and stop adding evidence when the evidence allocation is exhausted. “8,000” is illustrative and must not be presented as a model limit. Keep the generator budget separate from the cross-encoder pair limit.

### Valid citation ID, unsupported claim

Give readers a failure that a citation-ID validator cannot catch:

```text
Generated: Set POOL_TIMEOUT=60 and restart the database [S1].

ID check: pass — S1 was supplied in this request.
Support check: fail — S1 says POOL_TIMEOUT=30 and restart app-worker.
```

This cleanly separates two checks:

1. **Citation integrity:** the source ID belongs to the supplied context and resolves through trusted application metadata.
2. **Claim support:** the cited text entails the nearby atomic claim, including values, version, command, prerequisites and warnings.

Do not say that an automated or model-based support checker guarantees truth. It checks agreement with supplied evidence and itself needs evaluation. Microsoft's prompt guidance recommends labelled sources, citations beside claims, and an insufficient-evidence response; its evaluation guidance treats groundedness, correctness, completeness, utilization and relevance as distinct signals. Sources: [Azure RAG prompt engineering](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-prompt-engineering), [Azure RAG end-to-end evaluation](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase).

## Final section: diagnose the stage that failed

A compact table adds more value than another generic metric list:

| Observed trace | Likely failure stage | First thing to inspect |
| --- | --- | --- |
| D1 never appears in top-k candidates | Retrieval | Indexing, version/access filters, analyzer, branch recall and fusion window |
| D1 is a candidate but is dropped before generation | Ranking/context selection | Parent expansion, deduplication, reranker order and token allocation |
| D1 is in the final prompt, but answer says `60` or restarts the database | Generation/support validation | Prompt behavior, claim decomposition, support checker and abstention policy |
| Answer states the right fix but cites D2 | Attribution | Source-ID preservation and citation placement/validation |
| Another tenant's runbook appears at any stage | Authorization/isolation | Identity-derived scope, both search branches, parent fetch and cache scope |
| No supporting source exists, but the model still answers | Sufficiency/abstention | Missing-evidence policy and fail-closed path |

Microsoft documents precision@k, recall@k and MRR for search evaluation, then separately documents end-to-end measures such as groundedness, completeness, utilization, relevance and correctness. Its examples show why metric combinations matter: accurate but incomplete retrieval and grounded but incorrect reasoning are different failures. Sources: [Azure RAG information-retrieval evaluation](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-information-retrieval), [Azure RAG end-to-end evaluation](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase).

## Redundancy cuts

- Explain once that retrieval/reranking scores measure relevance rather than truth; later sections should demonstrate that with the unsupported-claim example.
- Consolidate access-control guidance into the authorization flow plus one cache sentence instead of repeating “apply scope” at every stage.
- Replace the long metric bullets with the diagnosis table and retain only the definitions needed to read it.
- Keep one failure-policy paragraph near the pseudocode: retrieval failure, authorization failure, missing evidence and unsupported output each have an explicit result.
- Prefer diagrams for state changes: two branch rankings into RRF, authenticated scope around both branches, RRF order into reranked order, and the 8k budget ledger. The citation failure works better as a small code block than a diagram.


## Applied article revision

The final worked ranks differ from the initial proposal: D1 dense 3 / lexical 1 → 0.03227; D2 dense 1 / lexical 2 → 0.03252; D3 dense 2 / absent lexical → 0.01613, with c=60. The fused glossary leads, then reranking promotes the runbook. Six native diagrams were added (nine total). An 8,000-token example reserves 3,200 and leaves 4,800 for evidence. Conflict handling, citation claim checks and retrieval-versus-generation diagnosis are explicit. Three reviews found no remaining blockers after editorial corrections. Content before section 2 is unchanged; lint, 92 tests, build and production checks passed.

## RRF clarity follow-up

Checked: 2026-10-20

### Necessary explanations

- A dense/cosine score such as `0.82` and a BM25 score such as `12` are illustrative outputs from different scoring systems. `12` is not “more relevant” merely because it is numerically larger, and adding them as `12.82` gives the lexical branch's scale accidental control. Elasticsearch's linear retriever explicitly normalizes heterogeneous retriever scores; its reference warns that disabling normalization can bias results toward lexical matches. RRF avoids this raw-scale comparison by using positions. Sources: [Elasticsearch linear retriever](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/linear-retriever), [Elasticsearch retriever examples](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/retrievers-examples).
- Avoid calling `0.82` a cosine score unless the example explicitly assumes cosine similarity. Search products can transform a configured vector similarity into their exposed `_score`. “Illustrative dense score of 0.82” is the most portable wording.
- In `1 / (c + rank)`, `c` is an offset that smooths the gap between adjacent ranks. With `c = 60`, rank 1 contributes `1/61 = 0.016393`, rank 2 contributes `1/62 = 0.016129`, and rank 3 contributes `1/63 = 0.015873`. A larger constant makes rank differences flatter, so appearing in both lists matters more relative to a small movement within one list. It is not a candidate count, threshold, percentage, confidence or probability. Elasticsearch calls it `rank_constant`, defaults it to 60, and says higher values give lower-ranked documents more influence. Source: [Elasticsearch RRF reference](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion).
- Trace D1 in two lines before showing the total: dense rank 3 gives `1/(60+3) = 1/63`; lexical rank 1 gives `1/(60+1) = 1/61`; adding them gives `0.032266…`, displayed as `0.03227`. The final points only order this fused shortlist. They do not estimate the chance that D1 is relevant or that its answer is true.
- The final table remains correct: D1 = `0.032266…`, D2 = `1/61 + 1/62 = 0.032522…`, and D3 = `1/62 = 0.016129…`. Therefore the fused order is D2, D1, D3. Reranking can then promote D1 because the cross-encoder judges whether each passage answers the full question.

### Candidate-window pitfall

RRF only sees the retained results from each child retriever. D3's dash means zero contribution from the lexical branch because D3 is absent from that retained list; it does not prove that D3 had no lexical match anywhere in the index. `rank_window_size` bounds each child result set before fusion, and a larger window can improve relevance at a performance cost. For a kNN child, `k` must be large enough to fill that window or the vector branch supplies fewer candidates. Source: [Elasticsearch RRF reference](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion).

### Exact-identifier pitfall

An exact `term` query does not reconstruct a string that was already split or normalized at index time. Elasticsearch analyzes `text` fields during indexing; the standard analyzer removes most punctuation, splits text into tokens and lowercases them. For identifiers such as `ERR_404_NULL`, store a dedicated `keyword` field (or an intentional multi-field) and query that field for equality. A `keyword` field preserves the value as one token, although a configured normalizer can still change case or characters. Sources: [Elasticsearch index and search analysis](https://www.elastic.co/docs/manage-data/data-store/text-analysis/index-search-analysis), [Elasticsearch term query](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-term-query), [Elasticsearch keyword field](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/keyword).

### Dense-search caveats to keep brief

- Generate the query vector with the same embedding model or the compatible query encoder prescribed for the indexed document vectors. Arbitrary models do not share a meaningful vector space. Elasticsearch explicitly instructs users to specify the same model that generated the document vectors. Source: [Elasticsearch kNN search](https://www.elastic.co/docs/solutions/search/vector/knn).
- Production dense search is often approximate. It does not score every stored vector, so the true nearest passage can be missed. Candidate exploration trades latency for recall; in Elasticsearch, increasing `num_candidates` generally improves recall at greater latency. This belongs as a short candidate-recall caveat, not inside the step-by-step RRF arithmetic. Sources: [Elasticsearch approximate kNN optimization](https://www.elastic.co/docs/solutions/search/vector/knn/optimize-performance-accuracy), [Elasticsearch approximate kNN](https://www.elastic.co/docs/solutions/search/vector/knn/approximate-knn).

### Concrete wording pitfalls

- Do not say RRF “normalizes” the raw scores. It ignores them after each branch establishes its rank order.
- Do not describe `c = 60` as chosen because there are 60 documents; Elasticsearch's default is an implementation setting and still needs evaluation for the workload.
- Do not call an RRF score a relevance percentage, confidence score or truth score.
- Do not say a dash means “the lexical search found nothing.” It means the passage was outside the retained lexical result list.
- Do not promise an exact code match from BM25 over an analyzed text field. Show the separate keyword/exact field as the reliable equality path.
