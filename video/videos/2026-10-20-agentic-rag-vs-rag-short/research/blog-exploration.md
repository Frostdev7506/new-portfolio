# Blog exploration: Agentic RAG vs standard RAG

Research checked 21 October 2026. This note is for a detailed, plain-language article. It uses first-party engineering documentation, first-party product documentation and the original RAG paper. Product facts are separated from illustrative records and proposed application behavior.

## Recommended thesis

The useful distinction is **who controls the next retrieval step**.

- In standard RAG, application code defines the retrieval path. The path may include query rewriting, several searches, metadata filters, hybrid retrieval and reranking. Multiple operations do not make the system agentic.
- In agentic RAG, a model controls at least part of the retrieval path: it decides whether another lookup is needed, what to search for or which retrieval tool to request after reading the task or an intermediate result. Application code still validates permissions, tool arguments, limits and execution.
- RAG is the broader pattern of retrieving external evidence and using it during generation. Agentic RAG is one way to orchestrate retrieval within that pattern, not a replacement for RAG.

The original RAG paper combines a generator's parametric memory with non-parametric memory retrieved from a dense Wikipedia index. It establishes retrieval plus generation, but it does not define today's product shorthand of “standard RAG” or “agentic RAG” ([Lewis et al., 2020](https://arxiv.org/abs/2005.11401)). For the control-flow distinction, Anthropic's first-party engineering guide is useful: it calls predefined code paths workflows and systems in which the model dynamically directs its own process and tool use agents ([Anthropic, “Building effective agents”](https://www.anthropic.com/engineering/building-effective-agents)).

### A precise sentence for the article

> Standard RAG follows retrieval steps the application has already defined. Agentic RAG lets the model choose at least some later retrieval steps from the question and the evidence returned so far.

### What this definition prevents

- Do not define standard RAG as “exactly one search.” A fixed pipeline can search several indexes or rerank results.
- Do not define agentic RAG as “a longer prompt,” “chain of thought” or “more than one model call.” The defining change is model-directed control of the retrieval process.
- Do not imply that the model receives database credentials or directly executes arbitrary code. In a production tool loop, the model proposes a structured action; the application authorizes and executes it.
- Do not imply that every dependent lookup requires an agent. If the dependency is known in advance, code can implement `lookup order -> read product code -> fetch policy` as a fixed workflow.

## Verified product facts

### Slack: a documented production RAG use case

Slack says it uses off-the-shelf models statelessly with RAG. For a channel summary, Slack sends the messages and task instructions in the request. Its first use cases included summarization and search ([Slack Engineering](https://slack.engineering/how-we-built-slack-ai-to-be-secure-and-private/)).

Slack says its AI fetches search and summary data using the requesting user's access-control list and existing Slack fetch libraries. Search should not surface anything that ordinary Slack search would withhold from that user. Only the invoking user sees the generated output ([Slack Engineering](https://slack.engineering/how-we-built-slack-ai-to-be-secure-and-private/)).

Slack's current help page says a natural-language query can receive automatically applied filters. AI answers appear above search results and include citations to the messages or files that informed them; on desktop, a person can preview or open a citation ([Slack Help, “Guide to AI features in Slack”](https://slack.com/help/articles/25076892548883-Guide-to-AI-features-in-Slack)). Slack also says it applies in-house ranking models to find and sort relevant information ([Slack Help, “Security for AI features in Slack”](https://slack.com/help/articles/28310650165907-Security-for-AI-features-in-Slack)).

**Boundary:** These sources establish deployed RAG, ranking, permission-aware retrieval and inspectable citations. They do not publish a one-search limit, the entire search-answer control flow or proof that all present-day Slack AI features use only fixed retrieval. Use Slack AI search as a clear RAG use case, not as a claim that the whole Slack product is non-agentic.

### Dropbox Dash: documented direct RAG and agentic execution

Dropbox describes Dash as a launched universal-search and knowledge-management product. Its April 2025 engineering article says Dash uses RAG for query responses and summarization. The described retrieval pipeline uses lexical information retrieval, query-time chunking and embedding-based reranking. The same article says agents handle complex, multi-step work while RAG remains useful for simpler information retrieval ([Dropbox Engineering, “Building Dash”](https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users)).

For the worked question “Show me the notes for tomorrow's all-hands meeting,” Dropbox says an LLM creates a high-level plan in a restricted Python-like domain-specific language: resolve tomorrow, find the meeting within that window, then fetch attached documents. Dropbox validates the generated code using static analysis and runs it in a purpose-built interpreter with runtime type enforcement ([Dropbox Engineering, “Building Dash”](https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users)).

A November 2025 engineering article says Dash began with a traditional RAG pipeline combining semantic and keyword search, then evolved to plan and carry out steps for broader tasks. It says the main planning agent decides when search is needed and delegates query construction to a specialized search agent. That search agent handles intent, field mapping, query rewriting, typos, synonyms and implicit context. Retrieval is consolidated behind one purpose-built interface backed by Dash's universal search index ([Dropbox Engineering, “How Dash uses context engineering”](https://dropbox.tech/machine-learning/how-dash-uses-context-engineering-for-smarter-ai)).

**Boundary:** Do not say that all of Dropbox Dash is agentic or that every Dash request replans after every returned result. Dropbox explicitly documents both direct RAG and agentic paths. The April worked example shows an LLM-authored high-level plan whose steps depend on earlier values; it does not establish token-by-token replanning after every operation.

## Four detailed walkthroughs

Every company name, capability and control below is tied to the verified facts above. Every message, date, filename, project name and answer is explicitly **illustrative data**, not an observed customer workspace or product run.

### Slack walkthrough 1: find the launch decision

**Why standard RAG fits:** The user wants a concise answer from a bounded body of permitted workspace content. The application can run a known search-and-answer path without letting the model invent a new sequence of tools.

**Illustrative question**

> “What did we decide about the Atlas launch date, and why?”

**Illustrative workspace evidence**

- `#atlas-launch`, Priya, 8 October: “Move launch from 14 October to 21 October.”
- Thread reply, Mateo: “The Android crash fix needs a full staged rollout.”
- `Atlas launch checklist.pdf`: “Go/no-go review: 18 October.”

**Step-by-step flow**

1. The application receives the question and invokes its predefined Slack search-answer path.
2. Search interprets “Atlas,” “launch date” and “why”; Slack may automatically apply relevant filters and uses ranking to order results. These are documented product capabilities. The exact filters in this fictional query are illustrative.
3. The fetch layer applies the requester's Slack permissions. A message from a private channel the requester cannot access is excluded before evidence reaches the answer generator.
4. The generator receives the relevant permitted snippets and their source identities.
5. It produces an illustrative answer: “The team moved Atlas from 14 October to 21 October so the Android crash fix could complete a staged rollout. The go/no-go review is on 18 October.”
6. The answer cites Priya's message, Mateo's reply and the checklist. The reader can preview or open each source in Slack.

**Evidence boundary:** Slack documents natural-language search, automatic filters, ranking, access-aware retrieval and citations. It does not document the exact query rewrite or number of retrieval calls used for this example.

### Slack walkthrough 2: recover the latest customer handoff

**Why standard RAG fits:** This is still a bounded retrieval-and-synthesis question. “Latest” can be handled with application-defined date filters and ranking; the answer does not inherently need an open-ended retrieval loop.

**Illustrative question**

> “What is blocking Northstar's renewal, and who owns the next step?”

**Illustrative workspace evidence**

- `#northstar-account`, Leena, 19 October: “Security review is the remaining renewal blocker.”
- `Northstar handoff.docx`, updated 20 October: “Owner: Arjun. Send the data-retention response by Friday.”
- An older 2 October message says pricing approval is pending.

**Step-by-step flow**

1. A fixed application path searches the Slack content that the requester may access.
2. Retrieval ranks the newer blocker message and handoff file above the stale pricing message. The sample ranking outcome is illustrative; Slack documents ranking, not this result.
3. The generator compares dates and avoids merging the old pricing blocker into the current state.
4. It returns an illustrative answer: “The remaining blocker is the security review. Arjun owns the next step: send the data-retention response by Friday.”
5. Citations point to the 19 October message and 20 October handoff, allowing the user to verify the answer and notice if either source changes.

**Failure behavior:** If the newest evidence conflicts or does not identify an owner, the system should say what is missing rather than invent a resolution. This is a recommended product behavior, not a Slack implementation claim.

### Dropbox walkthrough 1: follow a meeting to its notes

**Why agentic control fits:** Dropbox itself uses this question to illustrate an LLM-created multi-step plan. The meeting lookup cannot be completed until “tomorrow” has been resolved, and the attachment lookup needs the meeting object returned by the previous step.

**Question from Dropbox's published example**

> “Show me the notes for tomorrow's all-hands meeting.”

**Illustrative concrete values**

- Current local date: 18 March 2025.
- Resolved interval: 19 March 2025.
- Matching event: `Company All-Hands`, 10:00 a.m.
- Attached document: `All-Hands-Notes`.

**Step-by-step flow documented by Dropbox**

1. The LLM creates a high-level plan in Dropbox's restricted Python-like DSL.
2. Resolve “tomorrow” relative to the current date and time.
3. Search for an all-hands meeting inside that resolved interval.
4. Use the returned meeting as the input to fetch attached or linked documents.
5. Validate the generated program with static analysis, then execute it in Dropbox's restricted interpreter with runtime type checks.
6. Return the document list. In this illustrative instance, the answer links `All-Hands-Notes`.

**Evidence boundary:** The question and three-step architecture are Dropbox's published simplified example. The date, time and document values are illustrative values shown or expanded for explanation. Describe it as dependent, model-planned lookup, not proof that Dash replans after each operation.

### Dropbox walkthrough 2: create a status brief for projects I own

**Why agentic control fits:** The set of projects determines how many later lookups are needed, and each project's evidence can point to a different current-status source. Dropbox gives “open the editor and write an executive summary of the projects that I own” as an example of work that required Dash to move beyond simple search and summarization. The detailed records and sequence below are a plausible explanatory expansion, not Dropbox's disclosed trace.

**Illustrative question based on Dropbox's published example**

> “Write an executive summary of the projects I own.”

**Illustrative company evidence**

- Project directory: Neeraj owns `Identity refresh` and `Billing migration`.
- Latest `Identity refresh` status: pilot complete; rollout waits on security sign-off.
- Latest `Billing migration` status: data backfill is 80% complete; reconciliation is due Friday.

**Step-by-step proposed flow**

1. The planning model identifies that it first needs the user's identity and owned-project set.
2. It requests search through Dash's retrieval interface. The specialized search agent constructs the query and handles field mapping or implicit context.
3. The result supplies two project names. The planner now has evidence that two project-specific retrievals are needed; that number was not hard-coded before the ownership result.
4. It requests current status evidence for each project, with recency and project identity preserved.
5. It checks whether each project has enough evidence for progress, blocker and next milestone. If one is missing, it can search again or mark that section incomplete, subject to call and time limits.
6. It opens the editing surface and drafts an illustrative summary grounded in the retrieved status records.

**Illustrative answer**

> “Identity refresh has completed its pilot and is waiting on security sign-off before rollout. Billing migration has finished 80% of its backfill, with reconciliation due Friday.”

**Evidence boundary:** Dropbox documents the initial-to-agentic product progression, the planning agent, specialized search agent, unified retrieval interface and assisted editing. It does not publish this exact ownership/status plan, project data, retry policy or answer.

## Standard RAG and agentic RAG side by side

| Question | Standard RAG | Agentic RAG |
| --- | --- | --- |
| Who chooses the retrieval sequence? | Application code. | The model chooses at least some retrieval actions; the application validates and runs them. |
| Can it perform several retrieval operations? | Yes, if code defines them. | Yes, and later retrieval may depend on task interpretation or intermediate evidence. |
| Can it rewrite a query or rerank? | Yes. These techniques alone do not make it agentic. | Yes, often through a model or specialized search agent. |
| Best fit | Predictable questions with a stable evidence path. | Questions whose needed sources or number of lookups are difficult to know in advance. |
| Main operational advantage | Lower and more predictable latency, cost and failure surface. | More flexible evidence gathering for variable, dependent tasks. |
| Main operational risk | The fixed path misses evidence outside its designed retrieval scope. | More calls, higher latency/cost and compounding planning or tool-use errors. |

The last two rows are engineering recommendations, not performance claims about Slack or Dropbox.

## Practical decision rule

Start with the retrieval path you can explain in code. Add model-directed retrieval when evaluations show that real questions regularly need different or dependent evidence paths.

Use standard RAG when:

- the evidence source and query pattern are known;
- one fixed pipeline can reliably retrieve enough context;
- predictable latency and cost matter;
- a wrong extra tool call creates more risk than a clarifying question.

Consider agentic RAG when:

- one result determines what should be looked up next;
- the number or type of sources varies substantially by question;
- the system must resolve references such as dates, people, meetings or product identifiers before retrieval;
- evaluations show a fixed pipeline misses necessary evidence and the added calls produce a measurable improvement.

Even with an agent, application code should enforce identity, authorization, allowed tools, argument schemas, call/token/time budgets and consequential-action rules. Missing or contradictory evidence should lead to a bounded retry, a focused question, abstention or escalation. The article can link this control boundary to [Context Engineering Explained](/blog/context-engineering-explained), [AI agents should finish work, not just narrate it](/blog/ai-agents-that-finish-work), [From an impressive AI demo to evidence you can use](/blog/evaluating-ai-beyond-the-demo) and [Prompt Injection Explained](/blog/prompt-injection-explained).

## Recommended article structure

1. **Open with the decision, not terminology.** Compare a stable policy question with a question where the first result reveals the next lookup.
2. **Define both patterns in one paragraph.** Lead with application-controlled versus model-controlled retrieval.
3. **Show the same architecture boundary visually.** Separate model requests from application-owned permission checks and tool execution.
4. **Walk through Slack twice.** Use the launch-decision and renewal-handoff examples to show permission-aware, cited answers without claiming a one-search architecture.
5. **Walk through Dropbox twice.** Use the published meeting-to-notes example and the clearly labeled project-brief expansion.
6. **Explain the engineering tradeoff.** Cover answer quality, citations, latency, cost, stopping conditions and compounding errors.
7. **Give a short decision checklist.** Ask whether the next source is predictable before reaching for an agent.
8. **End with a concise interview answer.** “RAG retrieves evidence before generation; agentic RAG lets the model control some of the retrieval path. I use fixed retrieval when the path is predictable and add model-directed steps only when evaluations justify the cost and risk.”

Target roughly 1,800–2,400 words. The four walkthroughs should carry most of the detail; avoid padding the definition or repeating the same contrast after every example.

## Diagram recommendations

The repository's `diagram` fence accepts only `flow` or `comparison`, with two to five labeled steps plus optional input and output. Two diagrams would be useful.

### Diagram 1: the control-flow difference

Use a `comparison` with two steps:

- **Code-defined retrieval:** application chooses search, filters and reranking; model answers from returned evidence.
- **Model-directed retrieval:** model requests a lookup, reads the result and chooses whether and what to retrieve next; application validates every request.

Caption: “The number of searches is not the dividing line. Control over the next retrieval step is.”

### Diagram 2: a dependent lookup

Use a `flow` with input “Show me tomorrow's all-hands notes,” three steps “Resolve tomorrow,” “Find meeting,” “Fetch attachment,” and output “Return cited notes.” Caption it as Dropbox's published simplified planning example; do not present it as a recorded product trace.

A third diagram is unnecessary. The four textual walkthroughs already provide detail, and a comparison table covers the decision criteria.

## Search intent and wording

**Primary reader intent:** understand the difference between agentic RAG and standard RAG, see credible production examples and decide which architecture fits a product.

**Natural title:** `Agentic RAG vs RAG: the practical difference`

**Suggested description:** `Learn who controls retrieval in standard and agentic RAG through detailed Slack and Dropbox examples, then choose the simpler architecture that fits your task.`

Use “agentic RAG vs RAG” in the title, opening definition and one later heading. Use adjacent terms naturally: “standard RAG,” “traditional RAG,” “multi-step retrieval,” “model-directed search,” “permission-aware retrieval” and “RAG architecture.” Avoid awkward repetition or promises to rank.

## FAQ and glossary guidance

A compact FAQ is useful only if it resolves recurring category mistakes:

1. **Is every multi-search RAG system agentic?** No. Several code-defined searches are still a workflow.
2. **Does agentic RAG replace RAG?** No. It changes how retrieval is orchestrated.
3. **Does the model execute tools directly?** Usually it proposes calls; the application validates, authorizes and runs them.
4. **Is agentic RAG always more accurate?** No. It can gather missing evidence, but extra steps also add latency, cost and failure opportunities. Evaluate on representative tasks.

A separate glossary would mostly repeat the definition. If the writer needs one, keep it to four inline terms: retrieval, reranking, tool call and grounding.

## Factual boundaries for writer and checker

- Label every invented message, project, person, date, filename and answer **illustrative**.
- Attribute the all-hands question and three-step plan to Dropbox's published simplified example.
- Call the project-summary walkthrough a proposed explanatory expansion based on documented Dash capabilities.
- Say Slack AI **shows a RAG search use case**. Do not say Slack as a whole is “standard RAG,” “non-agentic” or limited to one retrieval.
- Say Dropbox Dash documents **both** direct RAG and agentic behavior. Do not classify its whole product as always agentic.
- Do not treat “semantic plus keyword search,” query rewriting, reranking or multiple retrievals as sufficient evidence of agency.
- Do not claim the April Dropbox architecture replans after each result. It documents an LLM-authored plan with dependent values, followed by validated execution.
- Do not turn company statements about latency, accuracy or privacy into universal RAG properties.
- Keep answer citations distinct from access control: citations let a user inspect evidence; ACL-aware fetching determines which evidence may be retrieved.
- Keep answering distinct from acting. A cited eligibility answer does not itself authorize a refund, send a message or modify a document.

## Primary sources

- Patrick Lewis et al., [“Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks”](https://arxiv.org/abs/2005.11401), 2020.
- Anthropic, [“Building effective agents”](https://www.anthropic.com/engineering/building-effective-agents), 19 December 2024.
- Slack Engineering, [“How We Built Slack AI To Be Secure and Private”](https://slack.engineering/how-we-built-slack-ai-to-be-secure-and-private/), 18 April 2024; updated 17 July 2025.
- Slack Help, [“Guide to AI features in Slack”](https://slack.com/help/articles/25076892548883-Guide-to-AI-features-in-Slack), checked 21 October 2026.
- Slack Help, [“Security for AI features in Slack”](https://slack.com/help/articles/28310650165907-Security-for-AI-features-in-Slack), checked 21 October 2026.
- Dropbox Engineering, [“Building Dash: How RAG and AI agents help us meet the needs of businesses”](https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users), 24 April 2025.
- Dropbox Engineering, [“How Dash uses context engineering for smarter AI”](https://dropbox.tech/machine-learning/how-dash-uses-context-engineering-for-smarter-ai), 17 November 2025.
