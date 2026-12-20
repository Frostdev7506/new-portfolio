# Five-week article and voice-over drafts

Requested **8 November 2026**. One subagent per topic; three can run concurrently in this session, so the five assignments run in two batches. Shared rules and ownership are in the [writing brief](writing-brief.md).

The articles use the same user-approved conversational, playful storytelling direction as the voice-overs, adapted for reading with examples, headings and sources. This is an approved target style, not a claimed personal voice fingerprint derived from unverified samples.

| Upload window | Topic | Article | Written voice-over | Status |
| --- | --- | --- | --- | --- |
| 9–15 Nov | REA | [Article](../../../blog/posts/rea-reverse-engineer-anything.md) | [Script](rea/voiceover.txt) | Four passes complete; editorially ready |
| 16–22 Nov | UI/UX Pro Max | [Article](../../../blog/posts/ui-ux-pro-max-explained.md) | [Script](ui-ux-pro-max/voiceover.txt) | Four passes complete; editorially ready |
| 23–29 Nov | Claude Motion | [Article](../../../blog/posts/claude-motion-explained.md) | [Script](claude-motion/voiceover.txt) | Four passes complete; editorially ready |
| 30 Nov–6 Dec | Matt Pocock's skills | [Article](../../../blog/posts/matt-pocock-claude-skills.md) | [Script](matt-pocock/voiceover.txt) | Four passes complete; editorially ready |
| 7–13 Dec | die-a-rea | [Article](../../../blog/posts/die-a-rea-hardening-explained.md) | [Script](die-a-rea/voiceover.txt) | Four passes complete; editorially ready |

All articles remain drafts and are editorially ready after the independent review. Audio, recordings, compositions, publication and real product demonstrations are outside this writing task. The final checks below cover the delivered files.

## Independent review requested

After all five writing agents finished, a separate reviewer completed **four full review-and-edit passes** across the batch. It checked clarity, technical comprehension, factual support, SEO metadata and structure, and the shared writing voice on each revised article. The [review record](review.md) identifies actual edits or no-change findings and before/after hashes per article in every pass. The parent's final verification confirms all four hash chains match the delivered articles. The original combined REA/die-a-rea draft was preserved.

## Article illustrations

The parent created five distinct **1200×630** editorial covers, with editable SVG sources beside their PNG files under `public/illustrations/articles/`. They explain each article's mechanism rather than imitating product screenshots. The layout follows the existing agent-browser article illustration palette and repository-local frontend-design guidance. The [contact sheet](cover-contact-sheet.png) was visually inspected for label fit, legibility and topic correspondence. Diagram content inside each article remains separate from the cover.

## Final verification · 8 November 2026

| Check | Actual result |
| --- | --- |
| `node playbook/series/claude-skills-articles-2026-11-08/verify.mjs` | Five articles parse; headings render; diagram JSON, metadata/JSON-LD, distinct existing covers and all four review hash chains pass. **Zero local SEO errors or warnings.** [Report](verification.json) |
| `npm test` | **90 passed, 0 failed.** [Log](test.log) |
| `npm run lint` | Passed. [Log](lint.log) |
| `npm run build` | Production build passed. [Log](build.log) |
| Local production HTTP smoke checks | `/`, `/blog`, existing article `/blog/kv-cache-explained`, `/api/hello` and `/api/github-repos` returned 200. All five new draft routes returned the expected 404 and were absent from the public blog index. [Report](runtime-verification.json) |

Written voice-over lengths after review: REA **147**, UI/UX Pro Max **155**, Claude Motion **153**, Matt Pocock **157**, die-a-rea **168** words. These are planning counts; no recording duration or audio quality was measured. The local production server used for checks was stopped afterward.

Editorial readiness covers the sourced explanations and clearly labelled illustrative workflows. No fresh product demonstrations or human-reader comprehension study were performed. Recheck time-sensitive installation and Claude Motion availability near publication. The existing non-Claude Dispatch Lab evidence remains explicitly attributed; a Claude-specific recovery demonstration would require its own run.
