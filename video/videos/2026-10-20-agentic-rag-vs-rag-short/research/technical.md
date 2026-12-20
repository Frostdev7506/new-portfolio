# Technical fact-check: 2-step RAG vs agentic RAG

Checked **20 October 2026** for the English Short. This note supports planning only. The Pebble Shop example is fictional, and the live evidence is one recorded six-run smoke check rather than a benchmark.

## Verdict

The core comparison is technically honest if the narration names the baseline **2-step RAG** rather than implying that all RAG searches once. In this demo, application code performs one retrieval before one answer call for the baseline. In the agentic path, the model can form a search query, inspect the returned documents and request another search; application code still enforces a maximum of four executed searches and five model calls.

The linked Order 1042 run supports the teaching example. Both paths used `gpt-4.1-mini`, the same seven-document corpus, the same `text-embedding-3-small` index, cosine ranking and top-two retrieval. The baseline's one search returned `order-1042` and `orbit-guide`, then said that AUDIO-90's terms still had to be checked. It **did not deny a refund**. The agentic run searched again for AUDIO-90, retrieved `audio-90`, and answered that the normal-use speaker fault at day 45 qualified for a free replacement rather than a refund.

## Claim, evidence and caveat

| Script-safe claim | Evidence | Required caveat |
| --- | --- | --- |
| “2-step RAG retrieves first, then generates.” | LangChain's current retrieval docs define 2-step RAG as retrieval executed before generation. The local `answer.ts` performs one `search(question)` before its single baseline model call. | Say **2-step RAG** or **this baseline**. RAG is a family of architectures; the original RAG paper itself describes RAG-Sequence and RAG-Token variants. |
| “Agentic RAG lets the model decide when and how to retrieve.” | LangChain describes agentic RAG this way. Anthropic distinguishes agents, where a model dynamically directs tool use, from fixed code-path workflows. The local agent receives `search_documents` and may request it across turns. | The application executes and validates tool requests. A model request is not proof that a search ran. “Agentic” does not mean guaranteed autonomy, multiple agents or unlimited searching. |
| “Both use the same model and seven documents.” | `server/config.ts` supplies one answer-model setting and loads seven entries from `data/documents.json`; `answer.ts` shares one retrieval dependency between modes. The smoke receipt records `gpt-4.1-mini` and `text-embedding-3-small`. | This is true of this controlled demo, not a defining property of RAG comparisons. The recorded model identifier is an alias rather than a pinned snapshot. |
| “The first search found the order and product guide.” | In the recorded linked run, both modes' first searches returned `order-1042` and `orbit-guide` as the top two documents. | Phrase this as an observed run: “In our recorded demo...” Retrieval results can vary if data, embeddings, model behavior or query wording changes. |
| “The guide names AUDIO-90 but does not contain the remedy.” | `orbit-guide` says Orbit uses AUDIO-90 and instructs the reader to look it up for coverage, remedy and exclusions. | Do not treat a plan name as evidence of eligibility, duration or remedy. |
| “The agent searched for AUDIO-90 next and found a 90-day replacement rule.” | The recorded agentic trace shows a second query, `warranty AUDIO-90 coverage period remedy exclusions`, returning `audio-90`; that document covers this normal-use speaker fault within 90 days and specifies free replacement, not refund. | This is one successful observation, not proof that agentic RAG always follows references or answers correctly. |
| “The model controls the next search within limits we set.” | The model supplies the tool query; local code validates it, executes at most four searches, allows at most five model calls and forces a final response at the cap. Anthropic recommends stopping conditions such as maximum iterations. | “Controls” means it selects whether/what to request inside an application-controlled loop. The application retains real execution control and guardrails. |
| “Extra rounds can add time and tokens.” | The recorded linked baseline used 1 search, 1 model call, 482 generation tokens and 2.222 s; the agentic run used 2 searches, 3 model calls, 1,482 generation tokens and 4.013 s. Anthropic says agentic systems often trade latency and cost for task performance; LangChain calls agentic latency variable. | These six sequential runs are not a performance study. Do not promise a fixed multiplier, universal slowdown or higher accuracy. Token totals exclude embedding usage, and elapsed time includes network/model variability. |
| “One search may be enough for a simple question.” | For the recorded return-window question, both modes retrieved `returns` and answered the 30-day rule; the agentic version did not need a second search. Anthropic advises adding complexity only when needed. | “May” is essential. One example does not establish comparative quality. |
| “If the documents do not contain the answer, either approach should say so.” | In the recorded international-shipping question, both modes acknowledged that the corpus lacked the policy and price. Local instructions explicitly require naming missing evidence. | This is desired and observed behavior, not a guarantee. Retrieval and tool use cannot manufacture absent evidence, and a model can still fail or hallucinate. |

## Return and warranty distinction

- **Change-of-mind return:** `returns` allows an unused, originally packaged item to be returned within 30 days for a refund. After 30 days, that particular refund path is unavailable.
- **Product warranty:** `audio-90` separately covers qualifying normal-use hardware faults reported within 90 days. For the fictional Orbit speaker fault, its stated remedy is a free replacement, not a refund.
- **Order 1042:** the headphones were delivered 45 days ago and the right speaker failed during normal use. The relevant resolution is therefore the fictional AUDIO-90 warranty replacement. Avoid saying “RAG says no refund” or “45 days means no refund”: the recorded baseline abstained on the remedy, and the warranty document—not the passage of 30 days alone—establishes replacement rather than refund for this fault.
- These are synthetic merchant rules. They say nothing about real consumer-law remedies.

## 146-word explanation outline

> What if your chatbot finds the order, spots the warranty name, then clocks out before reading it? In our demo, 2-step RAG searches once and answers from those results. Agentic RAG gives the model a search tool, so it can choose a query, inspect the results, and ask again. Same model, same seven fictional documents. For order ten forty-two, the first search finds Orbit headphones delivered forty-five days ago and a guide pointing to AUDIO ninety. Our baseline stops there and says the remedy still needs checking. The agent searches AUDIO ninety next. That policy covers this normal-use speaker fault for ninety days and offers a free replacement, not a refund. Useful—but not magic. We cap the loop at four searches, extra rounds can cost more time and tokens, and another run can still fail. If the documents lack the answer, both systems should admit it.

Pronounce written **RAG** as one drawn-out word, “raaag.” Keep `1042` and `AUDIO-90` on screen while narrating “ten forty-two” and “AUDIO ninety.”

## Script pitfalls to avoid

- Do not say “RAG only searches once.” Say “our 2-step RAG baseline searches once.”
- Do not stage the baseline as confidently choosing the wrong remedy. Its recorded answer left the remedy unresolved pending AUDIO-90.
- Do not collapse change-of-mind returns and fault warranties into one policy. The 30-day refund rule and 90-day replacement warranty are separate.
- Do not claim that the agent “reasoned” from a private chain of thought. The evidence shows observable queries, retrieved IDs, tool rounds and the final answer.
- Do not imply the model directly searched the index. It requested a tool call; application code validated and executed the search.
- Do not say agentic RAG is inherently more accurate, cheaper or faster. The example demonstrates a useful second retrieval and also more model calls, tokens and elapsed time in one run.
- Do not imply a second search guarantees success. Poor queries, bad retrieval, missing documents, tool errors, caps and unsupported synthesis can still fail.
- Do not present the live timings or token totals as a benchmark. They are individual sequential observations and generation totals omit embedding tokens.
- Do not imply a vector similarity score is answer confidence. It ranks documents in this implementation.
- Reconcile episode numbering before narration: the older source draft is titled Day 8 and ends “Follow for Day nine,” while this production folder/request identifies the topic as Day 9.

## Strongest primary sources

1. [LangChain retrieval architectures](https://docs.langchain.com/oss/python/deepagents/retrieval) — current first-party definitions of 2-step, agentic and hybrid RAG; retrieval control and latency qualifications. On 20 October 2026, the former `/oss/python/langchain/retrieval` URL redirected to this page.
2. [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — first-party distinction between fixed workflows and model-directed tool use; complexity, latency/cost tradeoffs, iteration caps and compounding-error risk.
3. [OpenAI function calling guide](https://developers.openai.com/api/docs/guides/function-calling) — first-party contract for model-produced function calls, application execution and `function_call_output` returned with the matching `call_id`.
4. [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) — original RAG paper; establishes retrieval-augmented generation as a broader family rather than “one search” by definition.
5. [OpenAI embeddings guide](https://developers.openai.com/api/docs/guides/embeddings) — first-party embedding behavior and the default 1,536 dimensions for `text-embedding-3-small`.
6. Local primary evidence: [documents.json](/Users/neeraj/neeraj/projects/rag-vs-agentic-rag/data/documents.json), [answer.ts](/Users/neeraj/neeraj/projects/rag-vs-agentic-rag/server/answer.ts), [retrieval.ts](/Users/neeraj/neeraj/projects/rag-vs-agentic-rag/server/retrieval.ts) and [live-smoke.json](/Users/neeraj/neeraj/projects/rag-vs-agentic-rag/evidence/live-smoke.json) — exact synthetic policy text, enforced budgets, shared retrieval and the recorded linked-case traces.

## Evidence limits

No new API run was made for this note. The factual demo claims above come from the saved 18 October 2026 smoke receipt and the current local source/corpus. The receipt contains six runs total—one per mode for three questions—so it supports wording about **this recorded demo**, not a general quality ranking or success rate.

## Review of the proposed canonical script and motion plan

Reviewed the episode's `script.md` and `motion-plan.md` on 20 October 2026. The control-flow claims are properly scoped: “In our demo” carries into the one-retrieval baseline, the first search and follow-up search match the saved trace, the baseline visibly leaves the remedy unresolved, and the script's notes limit “Case solved” to this example. The lunch-break joke therefore depicts stopping with missing evidence rather than hallucinating or choosing a wrong remedy.

The reviewed draft now resolves the warranty-timing ambiguity. Its spoken line says:

> Now the warranty appears: report that fault within ninety days for a free replacement, not a refund.

This makes the 90 days the reporting window rather than implying a 90-day replacement-delivery time. The setup also now says the headphone speaker fails after 45 days of normal use, so it does not suggest the warranty covers accidental breakage.

Beat 8 uses the exact corpus sentences rather than placing a condensation in quotation marks:

> AUDIO-90 covers hardware faults during normal use reported within 90 days of delivery.
>
> The remedy is a free replacement, not a refund.

The motion plan further labels the replacement pictogram as the answer's supported remedy rather than a replacement actually approved, issued or shipped. With those corrections, I found no remaining misleading universal or demo-specific technical claim in the proposed script or motion plan.
