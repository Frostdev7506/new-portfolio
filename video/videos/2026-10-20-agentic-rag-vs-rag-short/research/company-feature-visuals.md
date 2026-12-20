# Slack and Dropbox feature visuals

Checked 21 October 2026 against public first-party help, demo and engineering pages. No authenticated workspace was opened and no product run was recorded. The shot plans below separate documented public feature flows from source-backed explanatory animation. The editorial [company cue sheet](../company-visual-cues.md) supersedes the alternate sample content and optional shots listed here.

## Editorial recommendation

Give each company one tiny user story rather than a logo-and-diagram interlude:

- **Slack:** ask a natural-language question, receive an AI answer with citations, open one cited message. Channel summaries are an optional separate example, excluded from the canonical revision 4 cut.
- **Dropbox Dash:** ask for tomorrow's all-hands notes, then leave the product-style frame and visibly execute the three dependent operations from Dropbox's published engineering example: resolve tomorrow, find the meeting, fetch its attached notes.

Use a small persistent tag to distinguish the visual modes:

- `PUBLIC FEATURE FLOW` for a schematic based on an official help/demo page.
- `ENGINEERING EXAMPLE` for Dropbox's simplified meeting-notes architecture.

Do not title either sequence `LIVE DEMO`, `SCREEN RECORDING` or `ACTUAL RUN`. No run was observed in this project.

## Slack AI: search answers, citations and channel summaries

### What the official pages currently support

Slack's current help guide says a user can type a natural-language question in the top search bar. An AI answer appears at the top of search results and includes citations to the messages or files that informed it. On desktop, hovering a citation previews its source and clicking opens the message or file. The answer also has a `Share` action.

For summaries on desktop, the user opens a channel or DM, uses the three-dot menu and selects `Summarize channel` or `Summarize conversation`. The user can summarize unread messages, the last seven days or a custom date range. `More details` opens the summary's sources. A thread also has a `Summarize` button at its top.

Slack's engineering report provides the mechanism boundary: Slack AI uses stateless RAG, fetches only information the requesting user can already access, and sends relevant context with instructions to the model. It does not publish a one-search control-flow guarantee.

Official sources:

- [Guide to AI features in Slack — Slack Help](https://slack.com/help/articles/25076892548883/Guide-to-AI-features-in-Slack)
- [How We Built Slack AI To Be Secure and Private — Slack Engineering](https://slack.engineering/how-we-built-slack-ai-to-be-secure-and-private/), published 18 April 2024 and updated 17 July 2025

### Visible feature labels that are safe to reproduce

- Top `Search` bar
- `Search details`
- `Filters`
- AI answer at the top of results
- Citation markers linked to source messages or files
- `Share`
- Three-dot conversation menu
- `Summarize channel`
- `Summarize conversation`
- `Summarize`
- `More details`

These labels come from Slack's current public help text. Exact placement, icons, colors and spacing can change; a faithful schematic is safer than pretending to show current pixel-perfect UI.

### Recommended five-shot Slack mini-scene

1. **Question in the search bar — public feature flow.** Show a Slack-like search header and type the illustrative question: `What did we decide about the Atlas launch date?` Keep `PUBLIC FEATURE FLOW` visible. This exact query is ours; Slack's documented behavior is the ability to ask a question in natural language.
2. **Allowed sources become retrieval candidates — explanatory overlay.** Briefly fan three readable source objects behind the search frame: a public project-channel message, a linked launch brief and one inaccessible private-channel message. The inaccessible message stops outside the tray with a text label such as `Not in this user's access`. This visualizes Slack's documented ACL-aware fetching; it is not a product UI element.
3. **AI answer with citations — public feature flow.** Put a concise answer at the top of the results and attach two small numbered citation chips. Keep the source titles readable. The answer wording should be fictional and internally consistent, for example: `Launch moved to 18 November after the security review.`
4. **Open the evidence — public feature flow.** Hover one citation to reveal a source-message preview, then open that message. Leave a visible line from answer citation to source. This shows what the citation is for instead of using a generic checkmark.
5. **Optional related summary feature — excluded from canonical cut.** Cut to a channel header, open the three-dot menu, select `Summarize channel`, then settle on a short summary with `More details` revealing source messages. This needs separate narration and readable interaction time if later selected; do not cram the menu, summary and source opening into a two-second end-cap.

### What the viewer should learn

The sourced messages or files are the retrieved context; the AI answer or summary is generated from that context; the citations let the user inspect the evidence. Permission filtering happens before context reaches the answer. None of these visuals establishes that Slack searches only once.

### Slack caveats

- Do not label Slack `fixed two-step RAG`, `one search`, or `non-agentic`. The public sources establish RAG behavior, not the absence of every model-directed step in every current Slack feature.
- Do not show an inaccessible message entering the model and then being removed. Slack says access controls govern what is fetched; depict exclusion before context assembly.
- Do not reproduce a fabricated Slack screenshot as if it were captured. Either use a clearly stylized schematic with the labels above or obtain and review an official public screenshot separately.
- The illustrative Atlas project, date and messages are fictional. Keep them visibly generic and do not attribute the decision to Slack itself.

## Dropbox Dash: question/search plus dependent meeting-note retrieval

### What the current public feature pages support

Dropbox's public learning pages show that Dash users can enter keywords or natural-language questions in the Dash search bar, or open `Chat` from the left sidebar. Dash searches connected apps and files, returns answers based on accessible content and lets users add sources to narrow context. Some public demos use `Ask` and `Write`, source-backed answers and suggested follow-ups; they can retain older navigation. A public demo also shows `Summarize and Ask` on a search result. **Current-shell override:** the [March 2026 release notes](https://dash.dropbox.com/release-notes) describe a chat-first default, with file search in left navigation and source controls. Use that chat-first direction for the selected storyboard; do not reproduce older tab layouts as the current default.

The public feature material supports a visible user interaction: question in Dash, answer, sources and optional follow-up. It does not publicly expose the hidden step-by-step agent trace for that answer.

Official public feature sources:

- [Search and find answers — Dropbox Learn](https://learn.dropbox.com/self-guided-learning/dropbox-dash-team-member-course/search-and-find-answers)
- [Ask questions in Dropbox Dash — Dropbox Learn](https://learn.dropbox.com/video-library/ask-questions-documents-dash)
- [Navigate key features in Dropbox Dash — Dropbox Learn](https://learn.dropbox.com/video-library/key-features-in-dash)
- [Search smarter with Dropbox Dash — Dropbox Learn](https://learn.dropbox.com/video-library/dropbox-dash-search)

### What the engineering example supports

Dropbox's 24 April 2025 engineering article publishes a **simplified** meeting-notes example for its multi-step agent architecture. The LLM creates a high-level plan that:

1. resolves `tomorrow` to a concrete time window;
2. searches for an all-hands meeting in that window;
3. retrieves documents attached or linked to the identified meeting.

Dropbox says the plan is expressed in a restricted Python-like domain-specific language, then validated and executed in a purpose-built interpreter. The article shows simplified helper calls and example values; it is not evidence that this project ran the query in Dash.

Dropbox's 17 November 2025 follow-up describes a broader current architecture: the main planning agent decides when search is needed, while a specialized search agent constructs the query. The search agent handles user intent, index-field mapping, query rewriting, typos, synonyms and implicit context. Retrieval goes through a purpose-built interface backed by Dash's universal search index.

Official engineering sources:

- [Building Dash: How RAG and AI agents help us meet the needs of businesses — Dropbox Engineering](https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users), 24 April 2025
- [How Dash uses context engineering for smarter AI — Dropbox Engineering](https://dropbox.tech/machine-learning/how-dash-uses-context-engineering-for-smarter-ai), 17 November 2025

### Visible feature labels that are safe to reproduce

- Dash search bar
- `Chat`
- `Ask`
- `Write`
- `Summarize and Ask`
- Source links or source cards
- Suggested follow-up questions
- `Web content` only when illustrating the documented optional web-search toggle; omit it from the meeting-notes story

These labels describe the linked help/demo material, not a guarantee that all appear in the current default navigation. The selected storyboard uses a simplified chat-first shell with sources, following March 2026 release notes. No current pixel-perfect capture was inspected.

### Recommended five-shot Dropbox mini-scene

1. **User request in Dash — public feature flow.** In a stylized Dash search/Chat frame, enter the engineering article's request: `Show me the notes for tomorrow's all-hands meeting.` Tag the shot `PUBLIC FEATURE FLOW`. The public Dash material supports natural-language questions; the exact all-hands request comes from the engineering example.
2. **Resolve the dependency — engineering example.** Transition out of the UI shell to three large operation cards and switch the tag to `ENGINEERING EXAMPLE`. On card one, transform `tomorrow` into a concrete illustrated date window. Use a clearly fictional date or the article's marked example value only if labeled `simplified example`; do not make it look like today's live calendar.
3. **Find the meeting — engineering example.** Send the resolved time window plus `all-hands` into a calendar/search card. Return one readable `Company All-Hands` meeting object. The time window visibly travels into this request so the dependency is obvious.
4. **Fetch the attached notes — engineering example.** Move the identified meeting object into an attachment lookup. A document titled `All-Hands Notes` comes back and settles before the answer. This is the payoff: the later lookup could not be formed until the meeting was identified.
5. **Return to the user with sources — combined explanatory ending.** Bring the notes into a Dash-like answer frame with a source card, then briefly inset the documented architecture cue: `Planning agent` decides `Search needed`; `Search agent` constructs the query. Label this inset `Architecture from Dropbox Engineering`, not `Live trace`. The meeting helper sequence and the planning-agent/search-agent division come from two separate Dropbox engineering articles and should not be presented as one observed execution log.

### What the viewer should learn

The first result changes the next operation. Resolving `tomorrow` creates the date filter; the date filter identifies the meeting; the meeting identity provides the attachment to fetch. That dependent control flow is the visible distinction from a predetermined answer path. The model proposes or selects steps, while the application validates and executes them.

### Dropbox caveats

- The all-hands flow is a simplified published architecture example, not an authenticated Dash run or a public end-user demo. Keep `ENGINEERING EXAMPLE` on all three operation cards.
- Do not draw private chain-of-thought. Show only observable operation names, requests, results and the source-backed planning/execution boundary.
- The April example uses simplified helpers such as meeting search and attached-document retrieval. The November article separately documents the planning-agent to specialized-search-agent handoff. State that the scene combines two engineering descriptions.
- Do not imply that every Dash question invokes this three-step flow. Dropbox explicitly retains RAG for straightforward retrieval and describes agents for complex multi-step tasks.
- Do not show Dash automatically joining the meeting, writing notes or opening an editor in this example. The sourced operation ends with retrieving the attached notes.

## Compact placement in the Day 9 video

The two company scenes work best after each corresponding mechanism:

- After the fixed RAG explanation, use Slack's question → answer → citation sequence as a production RAG feature example, without assigning Slack a fixed orchestration architecture. Leave the optional summary flow out of this cut.
- After the store's dependent AUDIO-90 lookup, use Dropbox's tomorrow → meeting → attached notes sequence as the parallel real-company architecture example.

Keep the companies visually distinct from the fictional store case with a dated official-source footer and the mode tag. Return to the same store objects immediately afterward so the main example remains continuous.
