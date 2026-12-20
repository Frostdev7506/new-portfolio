# Blog revision — 20 October 2026

The user requested more depth without padding, redundant wording or an artificial voice, then explicitly requested the published YouTube video like the other series articles. This supersedes the initial 556-word brief for the companion article.

[Updated PR #18](https://github.com/Frostdev7506/new-portfolio/pull/18), commit `c49f5785a1e17a463e795bf2275afb92b0160422`. The update changes only `blog/posts/production-rag-pipeline.md`; the whole PR still contains that article and its existing SVG/PNG cover. Worktree: `/Users/neeraj/.codex/worktrees/rag-pipeline-blog/Porfolio_blog_Site`. Local working tree was clean after push; GitHub's file blob matches local `023515228210304b6e3186a663a92dce4708469b`.

The roughly 2,200-word / 11-minute guide follows one fictional versioned support question through chunk metadata and revisions, parent retrieval, dense/BM25 fusion and RRF, exact identifiers, authenticated scope, cache invalidation, cross-encoder ordering/truncation, context budget, citations, abstention, failures and evaluation. Examples and candidate counts are labelled illustrative. The article uses the existing YouTubeVideo component through `youtubeId: "sbBbtV1DqYQ"`; no runtime component or dependency changes.

Three independent GPT-5.6 Sol reviews covered technical/source/spec accuracy, naturalness/redundancy and reader/repository integration. No blockers remained. Applied compact parent/embedding explanations, removed a repeated relevance warning, clarified offline source preparation and made failure policy more direct. The parent inspected the full final diff and verified current primary documentation.

Verification:

- Fresh lint, all 92 tests and production build passed; retained logs are alongside this note. Existing module-type warnings do not fail the checks.
- Home, blog, article, both required APIs, RSS, sitemap, Markdown bundle and article Markdown returned 200. Canonical, update date, video ID/link, diagram label and current pseudocode checked in [runtime-verification.json](runtime-verification.json).
- Desktop at 1280 px and mobile at 390 px reviewed. Tables, section navigation and source/pseudocode blocks are readable. No broken images, missing heading targets or page overflow. Both final code blocks fit their 340 px container without horizontal scrolling; [mobile checks](mobile-layout.json).
- The actual privacy-enhanced YouTube iframe loaded and played the published Day 8 Short, with a Pause control and visible elapsed time. [Embed proof](youtube-embedded.png). Playback check does not claim a new complete subjective audiovisual review.
- Repository-local web-design-guidelines and its current upstream source were consulted for content accessibility, hierarchy, media controls and overflow. Existing renderer/components were reused.

The PR title/body describe the final detailed guide and video rather than the superseded short draft. GitHub readback confirmed the new title, matching commit and video reference. Netlify deploy-preview, header and redirect checks passed; Pages changed completed neutral; CodeRabbit succeeded with no inline findings on this commit. [CI/readback](pr-verification.json).

The [deployed PR preview](https://deploy-preview-18--neerajbutola.netlify.app/blog/production-rag-pipeline) was opened after successful deployment. It shows the updated article, 11-minute reading time, offline-preparation label and matching YouTube link; clicking the player loads the correct privacy-enhanced embed. No browser errors were recorded. The earlier local embedded player visibly advanced to 0:02 with the approved footage. PR remains open; no merge or production deployment was requested.
