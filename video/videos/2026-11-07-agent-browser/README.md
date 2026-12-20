# Agent-browser · current delivery · revision 3

**Rendered and scheduled on YouTube.** Release: **8 November 2026, 12 noon IST** (06:30 UTC). [YouTube Short](https://youtube.com/shorts/Y1sdih8Ay3M) · [Studio details](https://studio.youtube.com/video/Y1sdih8Ay3M/edit).

- Final MP4: `/Users/neeraj/Downloads/claude-skill-of-the-week-01-agent-browser.mp4` — 55.267 s, 1080 × 1920, 60 fps, H.264/AAC, 6,244,429 bytes. SHA-256 `a485e62ab3f74afcf49d9f55b0bae4f05cd90b9e2f7ac44c1069e8a8be19c7a1`.
- User approved the R3 preview and explicitly requested render, upload, schedule and cleanup. Full decode passed; actual export frames inspected; encoded audio measured −18.81 LUFS and −2.30 dBTP. Automated checks do not establish subjective voice quality; the user's preview approval is the acceptance record.
- Saved YouTube metadata, uploaded cover, SD/HD processing and the reopened schedule verified. Copyright and Community Guidelines checks both reported no issues. The video remains private until its scheduled release.
- Current source: `output/agent-browser-short/index.html`, 26 shot compositions, `assets/audio/r3/narration.wav`, `compositions/captions-r3.html`, and `evidence/edit-map-r3.json`. Exact saved voice tempo 0.918, applied once to original takes; 4.740 seconds retained as concept pauses. Shared voice profile unchanged.
- Reopen editing from `output/agent-browser-short` with `npx hyperframes preview --background`. Preview server was stopped after delivery. `scripts/restore-approved-pace.py`, its R2 original takes/maps/revision sources, fonts and captures are retained for rebuilding. The duplicate project export and disposable capture/editor/snapshot caches were removed after verification; the Downloads master remains.
- [Publication receipt](evidence/youtube-scheduled-2026-11-07.json), [schedule proof](evidence/youtube-scheduled-r3.jpg), [delivery checks](evidence/delivery-r3.json), [publishing copy](publishing.md). Instagram is prepared only; no Instagram publication was requested in this delivery. Pinned comment remains prepared locally.

## Article and dated production history

Article PR #26 was merged while retaining `draft: true`. [PR #27](https://github.com/Frostdev7506/new-portfolio/pull/27) adds the scheduled YouTube Short through the existing portrait player. Lint, production build and all 94 tests passed; the local preview targets the correct video. Public playback remains unavailable until the scheduled release. Notes below describe earlier stages and are retained as history; preview-only and slower R2 pace statements do not describe the current delivered film.

# Agent-browser — article and voice-over plan

**7 November 2026 · explainer revision 7 · cover v1 · voice-over script r2 · production preview r1 · draft PR #26**

The user selected agent-browser for **Claude Skill of the Week**, primarily Instagram Reels and YouTube Shorts. The article and cover are in [draft PR #26](https://github.com/Frostdev7506/new-portfolio/pull/26). [Voiceover revision 2](voiceover.txt), [teaching plan](script.md), [visual plan](visual-plan.md), and [brief](BRIEF.md) drive the current production preview. Historical notes below describe earlier stages.

## Historical production preview · revision 2

The user requested a dark cyan remake with less on-screen text and chose **full narration, longer video**. The current cut is **55.267 seconds**, 1080 × 1920 at 60 fps, with **26 beats** and approximately **140 WPM**. The approved Neeraj voice uses an episode-only pace adjustment; the shared voice profile is unchanged.

- [Interactive preview](http://localhost:3099/#project/agent-browser-short).
- [Current narration](voiceover.txt), [measured visual plan](visual-plan.md), [publishing drafts](publishing.md), [brief](BRIEF.md).
- Project: `output/agent-browser-short/`; source revision 1 is archived in `revisions/r1-source.tar.gz`.
- [Technical claim check](../../../docs/research/agent-browser-video-r2-claims-2026-11-07.md).
- Human listening and preview acceptance remain pending. **No MP4 or upload.**

## Article handoff

- Article PR: `feature/agent-browser-article` → `main`, commit `c1b418716d2bda497f6596d911628458d295ddb4`, based on `8309dc6`.
- PR checkout: `/Users/neeraj/.codex/worktrees/agent-browser-article/Porfolio_blog_Site`. Only the article, PNG and SVG are committed. The primary checkout's other edits remain outside this PR.
- Article remains `draft: true`; merging this PR alone does not publish the article.
- Written narration stays in this episode directory in the primary checkout. It is a separate deliverable from the article PR. The estimated length is not a measured recording duration.
- Clean-branch checks: parser, lint, existing Node tests and production build passed. Production route/asset checks confirmed draft exclusion from lists, RSS, sitemap and its public route. [PR and script receipt](evidence/pr-and-script-verification.json).

## Article editorial direction

The user asked for direct language, clarity and less repetition. Revision 6 cut the article from 1,823 to 936 words; revision 7 adds a clear switching verdict informed by the requested Reddit user reports, bringing it to 1,035 words. Keep a working Playwright MCP setup unless agent-browser solves a specific problem or shows an actual task improvement. The article retains one form example, a compact table and the scoped token benefit. [Company research](../../../docs/research/agent-browser-company-workflows-2026-11-07.md) limits the adoption claims; [community research](../../../docs/research/agent-browser-switching-verdict-2026-11-07.md) distinguishes anecdotes, one-task measurements and inaccessible X posts. Benchmark tables remain outside the article.

- [Article draft](../../../blog/posts/agent-browser-explained.md), kept `draft: true`.
- [Sources and evidence limits](../../../docs/research/agent-browser-article-sources.md).
- [Broader comparison research](../../../docs/research/agent-browser-comparison-2026-11-07.md), retained as background rather than mixed into the article.
- [Local reader/editor preview](http://127.0.0.1:3091/dev/blog?article=agent-browser-explained).

## Teaching path

1. A code change alone does not establish that the running form works.
2. Define agent-browser once and distinguish the tool from its skill instructions.
3. Follow the same form: observe the controls, enter test input, then inspect the result.
4. Explain what the evidence establishes. A click, a visible confirmation and delivered mail are different outcomes.
5. Expand to a few other uses, explain setup, then discuss limitations.
6. Compare practical differences and shared Playwright capabilities in one late table, then return to the selection rule.

The form, control references and output remain explicitly illustrative. No Claude/browser workflow or head-to-head tool benchmark has been run. Parent checked installed CLI **0.27.0** and its core instructions; that is version/help evidence only. Online documentation and installed instructions can differ.

## Historical voice-over script revision 1

[The 155-word script](voiceover.txt) carries one form through **problem → tool/skill → read/action/result → browser helper and separate sessions → Playwright selection rule → follow line**. Setup commands and company comparisons stay in the article. The example remains illustrative until a real demonstration is captured. The user requested written copy first; no narration audio was generated.

Later production follows the [approved voice, format and preview-before-render rules](../../video-production.md). This series uses episode numbering rather than the earlier AI Engineering Day sequence.

## Verification history

- Initial explainer: [checks](evidence/article-verification.json), 1,793 words and 11 headings; 90 tests, lint and build passed.
- Rejected comparison-r2: [checks and source hash](evidence/comparison-verification-r2.json), 2,250 words and 13 headings; 90 tests, lint and build passed. Those checks establish technical validity, not editorial coherence.
- Explainer-r3: **1,381 words**, **10 headings**; the Playwright section was 84 words near the end. Parser, lint and build passed. The reader preview showed the new title, Draft label and 7-minute estimate. [Checks and source hash](evidence/explainer-verification-r3.json).
- Explainer-r4: **1,690 words**, **10 headings**, with six comparison rows in the late Playwright section. Parser, lint, build and route checks passed; the reader preview showed the table and working horizontal scrolling at the existing narrow viewport. [Checks and source hash](evidence/explainer-verification-r4.json).
- Explainer-r5: **1,823 words**, **10 headings**, with seven comparison rows including token/context efficiency. Parser, lint, build and route checks passed; CUA verified the token row and scoped explanation. [Checks and source hash](evidence/explainer-verification-r5.json); [token source check](../../../docs/research/agent-browser-token-claim-2026-11-07.md).
- Explainer-r6: **936 words**, **10 headings**, seven shorter comparison rows and sourced company examples. Parser, lint and build passed; CUA verified the refreshed opening, 5-minute estimate and company section. [Checks and source hash](evidence/explainer-verification-r6.json).
- Current explainer-r7: **1,035 words**, **11 headings**, with a direct switching verdict and linked Reddit user reports. Parser, lint and build passed; CUA verified the complete conclusion in the refreshed preview. [Current text checks and source hash](evidence/explainer-verification-r7.json). The article remains a draft and the form is illustrative.
- Cover v1 replaces the notebook placeholder with an article-specific browser/terminal illustration, 1,200 × 630. [PNG](../../../public/illustrations/articles/agent-browser.png), [editable SVG](../../../public/illustrations/articles/agent-browser.svg). Frontmatter includes the image dimensions and descriptive alt text. Full-resolution image and in-article rendering checked; lint and build passed. [Cover checks](evidence/cover-verification-v1.json).
