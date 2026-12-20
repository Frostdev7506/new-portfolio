# Day 6 — Context Engineering Explained

Recording script v3 · 16 October 2026 · **201 spoken words** · status: **draft, not approved** · hook **H2 selected by the user**

Estimated **101–121 seconds** at 100–120 words per minute, before longer pauses; the actual recorded read sets the timing. Day 5's reviewed read ran at about 109 words per minute. `//` marks a short pause. Part labels and the notes below are not spoken.

**Version history:** v1's hook was rejected — it did not hook, and “your AI support bot” presumed the viewer runs one. v2 opened on one AI giving two answers; the user then chose H2, which names the problem as context instead. H2 makes PART 2 open on the definition, and both fallback hooks are retained in the alternatives section.

The return request is an **illustration**, not a measured model run: same model, same task instructions and same question throughout, with the assembled input changed. Order #4182 and the thirty-day rule are invented teaching facts, not a real retailer's policy. Nothing here claims a processed refund or a measured improvement.

---

**PART 1 — HOOK**

Your AI can be smart and still give you a useless answer. //

The problem usually isn't the model — it's the context. //

**PART 2 — WHAT CONTEXT ENGINEERING COVERS**

That's context engineering: supplying what the model needs. //

Prompt engineering writes the instructions. //

Context engineering also covers retrieved evidence, conversation history, tools and memory. //

RAG supplies some of that evidence. It isn't the whole job. //

**PART 3 — BUILD THE CALL**

Take one question: can I return it? With nothing else, the honest reply asks for the order. //

First, the earlier message: order four one eight two — the headphones, still unopened. //

An order lookup returns: delivered ten days ago. //

The policy that applies to this order: unopened headphones, thirty days from delivery. //

Same model, same question — the input changed. The reply can now say: those qualify under the return policy. //

**PART 4 — WHAT IT DOESN'T FIX**

A bigger window gives you room. It doesn't guarantee the model uses every fact reliably. //

That depends on the model and the task, so you measure it. //

And don't over-trim. Compress too hard and you drop the condition that decides the answer. //

Context is a selection, not a database dump. Unrelated promotions and other customers stay out. //

**PART 5 — CLOSE**

Instructions set the task. Context gives the model what it needs to carry it out. //

Follow for Day 7.

---

## Visual cues per part — not spoken

One focal action at a time. Captions carry the narration; graphic copy stays at the short labels below.

| Part | On screen (first frame → visible change) | Essential on-screen words |
| --- | --- | --- |
| 1 | The question, then a confident but empty reply — a cheerful “Happy to help!” bubble with nothing specific in it. The frame reveals the one thing it never had: an empty `Order details` slot beside the reply. Brief “AI Engineering · Day 6” overlay appears after the empty slot lands. | `Can I return it?` · `Happy to help!` · `Missing: order details` |
| 2 | The empty slot expands into one request card that grows labelled blocks in order — Instructions, History, Retrieved evidence, Tools, Memory. Cyan highlights the block just added; on the RAG line only “Retrieved evidence” pulses. | `Model input` |
| 3 | Return to the same question: the empty reply and its empty slot are still there. The earlier message fills the History block, a compact order record arrives, the policy card tagged `Applies to #4182` appears, and the supported reply lands in the slot that was empty in the hook. | `Order #4182` · `Delivered: 10 days ago` · `Unopened · 30 days` · `Qualifies` |
| 4 | Window meter widens while one inside fact fades to low contrast and returns — room, not a guarantee. History compresses, the “still unopened” condition squeezes out and is restored. Promos and other customers meet the context boundary and stay outside. | `More room` · `Not guaranteed` |
| 5 | Retained answer stays on screen behind two recap lines, then the separate end card. | `Instructions → the task` · `Context → what it needs` · `Day 6 · Follow for Day 7` |

Hold the completed arrangement through the recap. Do not dissolve two labels over each other; replace text inside the retained object.

## Hook alternatives — swap PART 1 only

**H2 is now the script** (user-selected, 16 October 2026). The v1 support-bot hook is retired: the user rejected it as not hooking and as presuming the viewer runs an AI support bot. H1 and H3 are retained only as fallbacks. Each keeps the same PART 2–5 narration.

- **H2 — selected:** “Your AI can be smart and still give you a useless answer. The problem usually isn't the model — it's the context.” First frame: the question, a confident but empty reply, and the empty order-details slot it never had. Names “context” in the hook, so PART 2 opens on the definition.
- **H1 — fallback:** “Same AI. Same question. Two completely different answers. Only one thing changed — and it wasn't the model.” First frame: one anchored question, two contrasting replies, cyan on the specific one. Delays the term “context” to PART 2, so PART 2 would open on the original definition line.
- **H3 — fallback:** “Should your AI read every document before answering?” First frame: one return question; its policy and order record are selected out of a small source pile. Preserved from the brief's option C.

Because H2 says “context” in the hook, PART 1's empty-reply visual should stay a **reply-shaped bubble that visibly asks nothing specific** — not a fabricated wrong policy answer. The example must not imply the model invented a return rule; it simply lacked the facts.

Rules learned here: open on an experience the viewer already has, and never assume they operate the system in the example. A support bot, store or warehouse can be the *example* without being the viewer's own setup.

## Production note

Show the brief “AI Engineering · Day 6” identity over the continuing example after the opening action begins; no spoken welcome and no separate intro scene. Full English captions stay; graphic copy stays limited to the current question, the changed facts and short technical labels. Deliver the separate Day 6 end card after the spoken close, holding the conclusion through “carry it out.” No renderer, music, timeline or export decision is made in this document.

## Claims, labels and review notes

- The example is illustrative. Do not present it as a benchmark, an experiment or evidence that adding context always helps.
- “Same model, same question — the input changed” is deliberate: the full model input changes even when the user's question is fixed.
- “Those qualify under the return policy” is an eligibility explanation, not a completed return, refund or authorization.
- “A bigger window gives you room” is a capacity statement. “Effective context” means demonstrated reliable use on a particular task, not a universal second token limit.
- Avoid: “prompt engineering is dead,” “RAG equals context engineering,” “shorter is always better,” “a bigger window guarantees understanding,” “memory is automatically accurate.”
- Long-term memory, compaction, multi-agent isolation, retrieval evaluation and prompt-injection defenses belong in follow-ups, not the main narration.

## Interview follow-up notes — not narration

Practice questions and design recommendations, not a claim about a universal interview rubric.

1. **Is context engineering replacing prompt engineering?** No. Instructions are part of the context; prompt design is one input among retrieved evidence, history, tool definitions and results, and memory. The scope is wider, and none of it guarantees correctness.
2. **Where does RAG fit?** Retrieval supplies relevant external information for generation, and it can be one component of context engineering. It does not determine all instructions, memory, history, tool availability or how context is updated. Vector search is one retrieval mechanism, and retrieve-then-generate and agent-controlled retrieval are different designs.
3. **Why “the policy that applies,” not the newest policy?** An automatically selected newest document may be inapplicable to an older order. Select by applicability to the request, and keep the source of each fact distinguishable in the assembled input.
4. **Context window versus effective context?** The window is an accounting limit on what fits; it is separate from measured task performance. Liu et al. (2023) found multi-document question answering often suffered when the needed information sat in the middle, on specified historical models and tasks. Chroma's 2025 Context Rot report examined 18 models across controlled tasks, and not every model ran every experiment; its extended needle-retrieval experiment found no notable position effect despite length effects. Cite the qualification, not a blanket “models forget the middle.”
5. **What are the trust boundaries?** Retrieved pages, customer text and tool output are evidence to interpret, not privileged instructions. A document saying “ignore the policy” must not override application rules, and formatting or selection alone does not stop injection — defenses also involve constrained tools, permissions and checks. Keep credentials and permission objects in application/tool runtime; derive identity from the authenticated session, enforce access in code, and return only necessary authorized facts. Hiding a tool or telling the model a rule is not an access-control boundary.
6. **How would you evaluate a context strategy?** Hold model and settings fixed and compare strategies across ordinary returns, missing facts, changed policies, stale memories, long conversations and injected instructions. Measure decision correctness, evidence support, appropriate clarification, unauthorized disclosure or action, tokens, latency and total cost. Inspect whether retrieval omitted necessary evidence or generation misused supplied evidence; repeat trials and calibrate any model grader against human judgments.
7. **What do engineers actually control?** A useful framing is write, select, compress, isolate — persist useful state outside the window, choose relevant information and tools, condense bulky history, separate independent work. These are options, not four mandatory stages. Compaction can discard details that later matter, and persistent notes only help if the agent retrieves them.

## Technical basis

[Anthropic, effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (29 September 2025) · [LangChain context engineering](https://docs.langchain.com/oss/python/langchain/context-engineering) and [retrieval](https://docs.langchain.com/oss/python/deepagents/retrieval) documentation · [Claude context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) · [LangChain context engineering for agents](https://www.langchain.com/blog/context-engineering-for-agents) (2 July 2025) · Liu et al., [Lost in the Middle](https://arxiv.org/abs/2307.03172) (submitted 6 July 2023, revised 20 November 2023) · Chroma, [Context Rot](https://www.trychroma.com/research/context-rot) (14 July 2025) · [Anthropic agent evaluation guide](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) (9 January 2026) · [Anthropic trustworthy agents](https://www.anthropic.com/research/trustworthy-agents) (9 April 2026) · [LangChain tools](https://docs.langchain.com/oss/python/langchain/tools). Documentation checked 16 October 2026.
