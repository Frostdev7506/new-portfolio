# Independent thumbnail review — AI Engineering Days 1–3

Date: 14 October 2026. Reviewer task: inspect five sequential sets of actual rendered thumbnails, checking mobile hierarchy, technical accuracy, truthful topic promise and changes against newly consulted sources. This is design QA, not evidence of improved click-through or Shorts retention.

## Context read

Read `playbook/README.md`, the thumbnail/publication and attention sections (8 and 11) of `playbook/video-production.md`, `playbook/troubleshooting.md`, `playbook/series/ai-engineering-interview-series.md`, and the current Day 1–3 episode README files. Preserve approved video, narration, captions, visibility and metadata unless the user explicitly requests changes. This task authorizes replacing the three covers after five review rounds.

## Old cover inspection

- Day 1 (`kv-caching-thumbnail-v2.png`): readable main topic, but the imaginary glowing memory module and wrapping arrow show a generic technology symbol rather than reuse of previously computed results. Very small series identity and no question or payoff. The lower quarter is mostly unused dark space.
- Day 2 (`prefill-decode-thumbnail-v1.png`): “FIRST TOKEN / NEXT TOKEN” is legible, but prefill and decode are not named. The GPU and glowing wires do not make the waiting-to-streaming distinction concrete. Surface/detail/lighting resembles Day 1, causing the two different concepts to blend.
- Day 3 (`day3-prompt-caching-thumbnail.png`): “PROMPT CACHING” is legible, but floating book pages, dessert and locked box are a complicated metaphor. The lock can imply privacy/security and the page transfer can imply stored content or answers. The actual benefit and matching-prefix condition are absent. Glossy 3D is visually consistent with the user's stated AI-looking concern.

## Initial direction

Use plain editorial type and one concrete causal drawing. Reference style means borrowing composition, hierarchy and emphasis, not copying creator identity or making up a human face.

| Episode | Suggested hook | Small topic marker | One visual |
|---|---|---|---|
| Day 1 | STOP RECOMPUTING | KV CACHE | Previously calculated K/V results retained beside the newest-token computation. |
| Day 2 | WHY THE WAIT? | PREFILL → DECODE | Empty reply cursor, first token, then streaming output with one clear divider. |
| Day 3 | SAME PREFIX. NEW ANSWER. | PROMPT CACHE | Two aligned shared instruction prefixes followed by distinct questions; only shared processing reused. |

These hooks are creative hypotheses. Keep the subject visible at small scale; avoid claims about guaranteed speed, costs or reach.

## Primary sources researched

1. [YouTube: Thumbnail & title tips](https://support.google.com/youtube/answer/12340300?hl=en), accessed 14 October 2026. Supports readable fonts, restrained complexity, awareness of device size, community-style research, accurate promises and inspecting post-publication metrics. It does not prove that a design caused this channel's low views.
2. [YouTube: Add custom thumbnails](https://support.google.com/youtube/answer/72431?hl=en&isappinstalled=0), accessed 14 October 2026. Current help explicitly says verified accounts can upload custom Shorts thumbnails in desktop Studio; recommends 9:16, 2160×3840 for Shorts, PNG/JPG, and gives desktop limit as 50 MB. Saved preview and persistence still need real UI verification.
3. [YouTube Shorts deep dive](https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/), dated 28 January 2025, accessed 14 October 2026. Discusses thumbnails as more relevant to branding than attraction within the swipe feed. Do not claim new covers repair feed retention, and do not repeat a creator's distribution percentage as a universal metric.
4. [Hugging Face: How caching works](https://huggingface.co/docs/transformers/cache_explanation), accessed 14 October 2026. KV caching retains attention-layer key/value results for processed tokens and adds new results; these are not raw words or cached whole answers. The new token still attends to earlier context.
5. [NVIDIA: Mastering LLM Techniques — Inference Optimization](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/), accessed 14 October 2026. Prefill processes known input tokens into states used for the first output token. Ordinary autoregressive decode generates subsequent tokens sequentially and uses stored states. Initial wait also includes other overhead; do not frame prefill as the universal sole cause.
6. [OpenAI: Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching), accessed 14 October 2026. Reusable matching leading context can reuse stored KV state subject to cache eligibility/availability and compatible settings; new input still needs processing and output is freshly generated. “New answer” means newly generated, not guaranteed different wording. Avoid implying raw prefix text or the answer itself is cached.

## Five-round review log

### Round 1 — editorial lesson-sheet draft

Inspected `thumbnails/round-1/contact-sheet.png` and all three `day-N-120.png` renders. The plain cream paper and clear black type avoid the former glossy 3D aesthetic, but the small diagrams/annotations turn the covers into miniature lesson sheets. The main questions remain legible; most explanatory handwriting and footer copy disappears at 120 pixels wide.

Concrete edits requested:

- Day 1: shorten the unusually long “RECOMPUTING” line; simplify repeated K/V boxes and add a visible endpoint/payoff. Use white on saturated blue. Keep retained computed K/V states visibly distinct from the new result; current blank arrow endpoints do not communicate the benefit.
- Day 2: enlarge one reply/cursor and show an immediately visible WAIT → STREAM contrast. Too many prompt/first-token/prefill/decode/token labels currently dilute the focal point.
- Day 3: enlarge the two shared leading portions and make the differing tails distinct beyond color. A single reuse link between prefixes is stronger than two entire request-to-answer processes. Keep freshly generated outputs distinct from cached prefix processing.
- Whole set: remove the generic “ONE CONCEPT. CLEARLY EXPLAINED.” footer and most tiny labels. Do not rely on handwriting for understanding. Inspect a central 4:5 crop alongside the portrait result.

Re-research after viewing: reopened [YouTube thumbnail/title guidance](https://support.google.com/youtube/answer/12340300?hl=en) for easy-read type and restrained complexity, and [Hugging Face cache explanation](https://huggingface.co/docs/transformers/cache_explanation) for retained past K/V plus new computation. The requested simplification matches those sources. This round is design QA only; no performance measurements were taken.

### Round 2 — simplified diagrams and hooks

Inspected `thumbnails/round-2/contact-sheet.png` and all three `day-N-120.png` renders. Shorter Day 1 question, larger diagrams and white-on-blue K/V letters improve mobile legibility. The removed annotation/footer clutter is a material improvement. All hooks and topic names remain legible at 120 pixels.

Concrete edits requested:

- Day 1: current REDO/REUSE comparison is serviceable. Keep newly computed K/V visibly separate from the retained trio; an outline/brace can reinforce reuse without adding explanatory copy.
- Day 2: accuracy correction required. The prefill outcome currently contains only ellipsis, while decode is assigned the full first “Hi there” output. Show “Hi” as the first output in prefill, then retain it in decode while visually highlighting the added remainder and cursor. This thumbnail must not imply that the first output belongs entirely to decode.
- Day 3: blue prefix strokes on charcoal are weaker than needed. Use light strokes on a blue prefix band, with an explicit connector linking upper and lower shared-prefix work. The connector must avoid question tails and output, or it would imply reuse of the answer. A/B outputs are abstract; either remove them or use simple distinct reply bubbles without a guarantee of different text.

Re-research after viewing: consulted the body of [NVIDIA's chunked prefill article](https://developer.nvidia.com/blog/streamlining-ai-inference-performance-and-deployment-with-nvidia-tensorrt-llm-chunked-prefill/), specifically the first-token boundary, and reopened [OpenAI prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching) at its prefix/state description. These sources support the Day 2 boundary and Day 3 reuse-link corrections. The Markdown version of the OpenAI page was unavailable through the web tool; the normal HTML source was retrieved successfully.

### Round 3 — causal/technical corrections and bounds audit

Inspected `thumbnails/round-3/contact-sheet.png`, each `day-N-120.png`, and full Day 3 PNG plus SVG geometry. Day 2 now shows the first “Hi” at prefill and added “there” at decode; the earlier first-token misassignment is resolved. Day 3's bright blue shared-prefix bands and white strokes read more clearly; its new context/question headline avoids implying a guaranteed different output.

Concrete edits requested:

- Day 3 reuse arrow endpoints sit outside the card: x851, whereas the right edge of the actual blue prefix band is x791. Connect the start and arrival to x791 at the existing shared-prefix heights (y900 and y1440), retaining the curved path outside the cards. Reuse should visibly reach the shared work.
- Day 3 yellow topic badge ends before the text. Extend it to the actual rendered text width plus padding.
- A mathematical central 4:5 audit at a 1080×1920 viewBox gives y285–1635. Main headline glyphs begin approximately y273 (Day 3) and y255 (Days 1/2); Day 3's lower card reaches y1695. Thus this hypothetical crop cuts the top hook and lower card. Move the first hook baseline around 410–420 and second around 535–550, and compact lower cards into about y320–1590. Requested actual crop previews in Round 4; no actual 4:5 raster crop was inspected during this round.

Re-research after viewing: reopened [current YouTube thumbnail help](https://support.google.com/youtube/answer/72431?hl=en&isappinstalled=0). Its 4:5 replacement statement applies specifically to vertical videos with 16:9 custom thumbnails; it does **not** establish that these 9:16 covers always receive a centered 4:5 crop. The requested crop review is a robustness check, not a platform guarantee. [YouTube's July 2026 thumbnail update](https://blog.youtube/news-and-events/youtube-studio-custom-thumbnail-updates/) confirms that Shorts custom thumbnail capabilities have been evolving, so saved account UI remains decisive for upload verification.

### Round 4 — actual crop and arrival review

Inspected `thumbnails/round-4/contact-sheet.png`, actual `crop-contact.png` (central 4:5 robustness previews), and all three `day-N-120.png` renders. The crop now preserves each full hook, topic marker and diagram. The widened badges cover their text. Day 3's curved reuse path visibly starts and arrives at the actual shared-prefix bands, while leaving both question tails untouched. Day 1 retains a clear grey recomputation versus blue reuse/yellow new-result comparison.

One focused edit requested for Round 5: Day 2's vertical arrow is only 22 viewBox pixels long and appears as a tiny chevron/dot at 120 pixels wide. Make it about 80 pixels long (for example y1160→1240 at x650, stroke about 8 and wings about 26), keeping the DECODE label to the left and current card bounds unchanged. This preserves a meaningful first-token-to-later-output link without adding copy. No extra texture or decoration is needed.

Re-research after viewing: reopened [YouTube thumbnail/title tips](https://support.google.com/youtube/answer/12340300?hl=en) on readability and device differences; consulted [OpenAI prompt cache diagnostics](https://developers.openai.com/api/docs/guides/prompt-caching/diagnostics) for exact leading-prefix matching and compatible settings. “SAME CONTEXT” is an accessible headline here because the diagram explicitly shows identical leading portions and distinct question tails; it must not be taught as arbitrary similar-meaning matching.

### Round 5 — final candidate review

Inspected `thumbnails/round-5/phone-contact.png`, actual `crop-contact.png`, all three full `day-N.png` files, and the three SVG sources. A file-dimension command independently confirmed all three PNGs are 2160×3840 (9:16). This is the fifth distinct sequential rendered set reviewed; no upload has been performed by this reviewer.

Findings and final verdict:

- Day 1 spelling and geometry are correct: “WHY REDO WORK?”, “KV CACHE”, “REDO”, “REUSE”, “K/V” and “+ NEW”. The curved redo path reads as repeated calculation; the blue enclosure groups three retained K/V results separately from the yellow new result. No whole-answer reuse claim appears.
- Day 2 spelling and phase boundary are correct: “WHY THE WAIT?”, “PREFILL / DECODE”, “PREFILL”, “FIRST TOKEN”, “DECODE”, “Hi” and “there”. The enlarged 80-pixel vertical arrow now reads as a directional link at phone size. “Hi” persists in the lower reply while the added remainder is highlighted; the cursor signals continued generation. The text example is illustrative, not a universal tokenizer decomposition.
- Day 3 spelling and shared-prefix relationship are correct: “SAME CONTEXT. NEW QUESTION.”, “PROMPT CACHING”, “QUESTION A”, “QUESTION B”, “REUSE PREFIX”. Matching blue leading bands are identical, distinct question tails follow, and the connector reaches the shared band rather than the question. It does not imply reusing the answer or a guarantee that outputs differ.
- All hooks and topic markers remain readable in the phone contact sheet. Small series/day identity is deliberately subordinate; it is not needed for concept comprehension. The central 4:5 QA crops retain complete hooks and diagrams. The Day 3 reuse label sits close to the crop's bottom but is fully visible in the actual preview.

Re-research after viewing: reopened [YouTube's current upload/resolution guidance](https://support.google.com/youtube/answer/72431?hl=en&isappinstalled=0), [thumbnail/title clarity guidance](https://support.google.com/youtube/answer/12340300?hl=en) and [NVIDIA's inference explanation](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/) at the first-token/decode boundary. Current file dimensions match the official portrait recommendation; readable type and restrained comparisons match the design guidance. The first-token attribution matches NVIDIA's body text.

**Verdict: no remaining design, spelling, bounds or technical-claim blocker found in this fifth set. Ready for the parent's authorized upload and saved-state verification.** This verdict establishes local visual QA only. It does not establish thumbnail performance, a reason for prior low views, or persistence on YouTube. Verify each actual filename/preview and saved thumbnail after reopening Studio.
