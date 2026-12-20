# Primary-source topic cross-check — 7 November 2026

Observed **7 November 2026** (clock checkpoint during research: **10:44:08 AM IST / 05:14:08 UTC**). This is a public-source developer/research-interest cross-check, not search-volume or channel-performance research. No authenticated browser, analytics account or Google Trends was used. Paper findings below are the authors' reported results, not independently reproduced measurements.

## Series fit

Read the [series register](../ai-engineering-interview-series.md), [Day 10 README](../../videos/2026-10-21-mcp-short/README.md) and [Day 7 README](../../videos/2026-10-17-prompt-injection-short/README.md). The register records context engineering, prompt injection, production RAG, agentic RAG and API/sandbox/MCP comparisons as covered. Its latest Day 11 selection is machine learning interview questions for written content; it does not select a new video. Avoid another introductory MCP, RAG or prompt-injection explainer. Evals and speculative decoding remain in the original backlog.

## Current first-party observations

The web fetcher rejected the [GitHub Trending weekly URL](https://github.com/trending?since=weekly). A direct unauthenticated `curl` of that same first-party HTML succeeded; the article order and displayed weekly counts were read directly from it. These are snapshots of GitHub's display, not an independently calculated seven-day growth series or a statement about its ranking algorithm.

| Display order | Repository | Displayed “stars this week” |
| --- | --- | ---: |
| 1 | [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | 8,726 |
| 4 | [max-sixty/worktrunk](https://github.com/max-sixty/worktrunk) | 2,184 |
| 6 | [anthropics/skills](https://github.com/anthropics/skills) | 3,159 |
| 9 | [obra/superpowers](https://github.com/obra/superpowers) | 4,577 |

The [Hugging Face Trending Papers feed](https://huggingface.co/papers/trending) also surfaced VisSearch-Bench (17 upvotes), Harness-S (55), SpecPilot (19), and Edge0's memory-wall paper (29). Those counts are displayed engagement, with no claim that they accrued this week. HF includes older papers in Trending; publication dates were checked against original arXiv records rather than inferred from feed placement.

## Five teachable candidates

### 1. Agent Skills: what does the agent load, and when?

**Editorial recommendation: strongest overall adjacent topic.** Suggested title: **“Agent Skills Explained: How Are They Different from MCP?”** A concrete hook: the agent has access to the same tools, but a repeatable code-review or document workflow tells it how to use them.

**Observed evidence:** Anthropic's skills repository appears in the weekly GitHub snapshot above. The [open format's own documentation](https://agentskills.io/home) defines a skill as a folder with a required `SKILL.md`, optionally scripts and resources. It describes staged loading: discover name/description, load full instructions when activated, then load resources or execute bundled code as required. [Anthropic's implementation repository](https://github.com/anthropics/skills) supplies examples and cautions that implementations should be tested in their own environment.

**Inference / series fit:** This extends Day 10 from tool connectivity to reusable procedural knowledge and extends Day 6 into a specific implementation pattern. Explain one skill activating around one real task; avoid another broad MCP comparison. A skill does not train model weights, guarantee obedience or grant permissions merely by existing.

**Date limits:** Living documentation and repository observed 7 November; no new launch or release date established. Weekly interest supports timeliness, not a claim that skills were invented this week.

### 2. Agent memory: how can a new session remember a past decision?

**Editorial recommendation: strongest current GitHub signal.** Suggested title: **“AI Agent Memory Explained: What Survives a New Chat?”** Hook: yesterday the user chose PostgreSQL; today's fresh agent session proposes another database.

**Observed evidence:** Claude-mem is first in the captured weekly list. Its [original repository](https://github.com/thedotmack/claude-mem) describes capturing session activity, compressing it, and injecting relevant context into later sessions. Its documented features include configurable context injection, search, citations to past observations and privacy controls. Those are project descriptions, not independently tested guarantees.

**Inference / series fit:** Teach a simple write → store → retrieve → insert loop, using a saved architectural decision. Differentiate persistent storage from the model's active context and from remembering everything verbatim. This is adjacent to Day 6 and RAG but has a distinct user question. Include stale or incorrect memories as an example of why recall needs provenance and updating.

**Date limits:** Repository observed 7 November; the weekly snapshot is fresh, but no launch date was verified. Do not claim universal support, privacy, quality improvement or “infinite memory” from a README.

### 3. Agent evals: did the task finish, or just make progress?

**Editorial recommendation: strongest fresh interview lesson.** Suggested title: **“How Do You Evaluate an AI Agent Beyond Its Final Answer?”** Hook: an agent found four correct items out of five; is that a pass?

**Observed evidence:** [VisSearch-Bench's original arXiv record](https://arxiv.org/abs/2611.04894) confirms submission **3 November 2026**. The [authors' repository](https://github.com/antins-labs/VisSearch-Bench-v1) distinguishes complete-answer Accuracy from a Process Score for correctness and completeness of constituent results. It contains 204 tasks and reports best complete-answer accuracy of 26.47%, while the best Process Score is 49.52%, from different systems. “Process Score” here is a task rubric, not proof that every internal reasoning step was verified.

**Supporting fresh signal:** [Harness-S](https://arxiv.org/abs/2611.04277), submitted **3 November 2026**, investigates how changes to agent harnesses can fix some tasks while regressing others. Its [first-party repository](https://github.com/DeepExperience/Harness-S) explicitly distinguishes paper settings from public defaults and says the portable GPU launcher has not completed an end-to-end training run.

**Inference / series fit:** This converts the original eval-sets backlog into a concrete lesson: define success, retain representative tasks, inspect partial scores and regressions, compare at stated budgets. Keep the novice explanation broader than these specialized visual-search/training papers. No claim that these scores describe all agents.

### 4. Speculative decoding: why can guessing tokens make generation faster?

**Editorial recommendation: best continuity with Days 1–2 and the existing backlog.** Suggested title: **“Speculative Decoding Explained: Draft Fast, Verify Together.”** Show a small draft proposing several tokens and the target accepting a prefix before continuing.

**Observed evidence:** [SpecPilot's original arXiv record](https://arxiv.org/abs/2611.02501) confirms submission **2 November 2026**. Its [authors' repository](https://github.com/StargazerX0/SpecPilot) releases deployment-specific engines and benchmark scripts. It reports that the effective optimization changes with drafter, target, GPU and request concurrency; its released results use greedy decoding and target-model verification. The repository states its short grading runs are a sanity check rather than an accuracy evaluation.

**Inference / series fit:** Explain draft/verify and why acceptance rate plus verification overhead matter, then use SpecPilot only as the timely research trigger. The earlier prefill/decode episode provides a natural bridge. Do not headline a universal “10× faster”: the reported 10.87× versus autoregressive decoding is one specific single-request deployment, while batching and other settings differ.

### 5. Local MoE inference: fewer active parameters still means many stored weights

**Editorial recommendation: useful reserve topic, weaker fresh-date signal.** Suggested title: **“Why a Sparse AI Model Still Needs So Much Memory.”** Hook: a model activates only a few experts per token, yet its weights do not fit in RAM.

**Observed evidence:** [The Other Half of the Memory Wall](https://arxiv.org/abs/2609.18063) was submitted **16 September 2026**, revised **17 September**. The authors explain that sparse compute does not remove the need to hold weights; SSD offload also encounters a dependency because the next layer's expert choice ordinarily depends on the current layer's output. Their Edge0 approach predicts routing to stage weights early and uses recovery adapters. The paper reports a 35B MoE at 20 tokens/s with 3 GiB peak active memory on a 24 GB machine, under its stated setup.

**Inference / series fit:** A visual weight-storage versus active-computation explanation is teachable and distinct from KV-cache memory. Keep the number scoped: 3 GiB active memory does not mean the complete model or machine needs only 3 GB, and the reported quality is near its teacher on selected benchmarks rather than identical.

## Selection guidance and limits

Prioritize **Agent Skills** for an immediately practical next explainer; choose **Agent Memory** if the channel's current search/analytics check corroborates interest; choose **Agent Evals** for the strongest fresh engineering/interview angle. **Speculative decoding** is the safest direct continuation of the existing technical backlog. These rankings are editorial judgments combining teachability, novelty within the series and observed public signals; they are not predictions of views.

All consequential technical links above are primary project/specification/paper sources. Hugging Face was used as a discovery and engagement surface; its generated summaries were not treated as authoritative technical evidence. Search also surfaced third-party trend aggregators, but their counts and interpretations were excluded. No models, repositories or benchmark code were installed or executed. No code changes or video-production decisions were made.
