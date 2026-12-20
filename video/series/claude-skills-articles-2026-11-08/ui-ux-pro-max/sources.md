# UI/UX Pro Max article and companion narration

Checked: **8 November 2026**. Article remains a draft. No product demonstration, installation, publishing, audio generation, video creation or performance measurement was performed.

## Primary-source record

Upstream `main` resolved to commit [`4f2dbb67e64969a9a30ab00742f2d55d66ddec2b`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/commit/4f2dbb67e64969a9a30ab00742f2d55d66ddec2b), committed 7 November 2026 at 19:05:11 UTC. Verified with GitHub's read-only commit API. Article links use upstream `main` for discoverability; the commit records the reviewed snapshot.

| Source | Confirmed scope |
| --- | --- |
| [Original README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/4f2dbb67e64969a9a30ab00742f2d55d66ddec2b/README.md) | Claude Code marketplace commands; existing-app theme migration through semantic tokens and small batches. Search guidance does not automatically rewrite an app. |
| [Actual Claude skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/4f2dbb67e64969a9a30ab00742f2d55d66ddec2b/.claude/skills/ui-ux-pro-max/SKILL.md) | Current plugin script path; actual-stack detection; design-system versus targeted query selection; verifying match fit before persistence; master and page override retrieval. |
| [Search CLI source](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/4f2dbb67e64969a9a30ab00742f2d55d66ddec2b/src/ui-ux-pro-max/scripts/search.py) | `--design-system`, `-p`, `--format markdown`, `--domain ux`, `--stack nextjs`, `--persist` and explicit `--output-dir`; warning that stack guidance is ignored in design-system mode. |
| [Search core](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/4f2dbb67e64969a9a30ab00742f2d55d66ddec2b/src/ui-ux-pro-max/scripts/core.py) | CSV-backed local guidance, configured domains and BM25 text ranking. No quality, speed or retrieval-accuracy benchmark inferred. |
| [Generator implementation](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/4f2dbb67e64969a9a30ab00742f2d55d66ddec2b/src/ui-ux-pro-max/scripts/design_system.py) | Product/category reasoning and multi-domain recommendations; semantic color roles and optional spacing dials exist. No generated output represented as our run. |
| [Web-oriented review reference](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/4f2dbb67e64969a9a30ab00742f2d55d66ddec2b/.claude/skills/ui-ux-pro-max/references/quick-reference.md) | Review guidance includes keyboard, focus, contrast, text scaling and color-independent meaning. These instructions establish review topics, not compliance of an implementation. |

## Local copy versus current upstream

Read `.codex/skills/ui-ux-pro-max/SKILL.md` only to inspect the installed snapshot, not to run it. It describes an older dataset and workflow: it always starts with design-system generation, shows `skills/ui-ux-pro-max/scripts/search.py`, and describes `design-system/MASTER.md` without a project slug. Current upstream distinguishes targeted concerns, uses the plugin-root path for its Claude plugin, and documents `design-system/<project-slug>/MASTER.md` plus explicit `--output-dir`. The article follows the upstream snapshot above. No update or installation was attempted.

Current upstream's `references/pro-rules.md` explicitly scopes its tables to native/mobile; the article cites `quick-reference.md` for the web dashboard review instead.

## Verified facts versus illustrative material

- The CSV search, Python script flags, workflow and file hierarchy were verified by reading source. Commands were not executed. `${CLAUDE_PLUGIN_ROOT}` is the upstream Claude Code plugin environment variable; the path is not promised for arbitrary local or CLI installations. `/absolute/path/to/ledger` is a placeholder readers must replace.
- Ledger, its business owner, revenue dashboard, inconsistent styling, prompt, query choices, proposed rules, color role assignments, typography hierarchy, spacing values and validation tasks are illustrative. No existing user app, screenshot, generated design system, successful implementation or before/after result is implied.
- The table's 8/16/24px values are an editorial proposal. They are not a quoted density preset or search result. They still need evaluation in a real interface.
- Persistence is shown only after reviewing the query's recommendations. A real project should read and preserve existing master/page decisions; no `--force` command is proposed.
- No claim of guaranteed design quality, accessibility compliance, speed, conversion improvement, benchmark result or audience retention is supported or made.
- The parent owns creation and validation of the planned unique editorial cover, `/illustrations/articles/ui-ux-pro-max-explained.png`, at 1200×630. The article points to that agreed delivery path. The cover is an editorial illustration, not a UI/UX Pro Max screenshot or demo asset; the writing subagent has not created or verified it.
- The article's supported `diagram` JSON fence depicts this proposed workflow. It is explanatory artwork, not execution evidence.

## Writing direction and editorial pass

Applied Voice Builder's requirement for genuine evidence of a personal voice: no personal fingerprint or invented autobiographical incident is claimed. Used the approved target of playful conversational storytelling from the shared writing brief and production workflow.

Applied Viral Short-Form to one fictional problem and a causal path from guidance to reviewed rules, implementation and browser checks. Applied Humanizer to the full article and narration, removing artificial contrast slogans, inflated claims, decorative emphasis and repetitive closers. The situational joke belongs to the fictional inconsistent dashboard. Text review cannot establish synthesized delivery quality or timing.

### Six opening alternatives

1. Situational story, selected: "Imagine a dashboard where every card has its own shade of purple. Even the export button has started its own brand."
2. Direct audience: "If every new dashboard card arrives with a new font, give Claude some shared design rules."
3. Task-first: "The owner wants to compare revenue. The dashboard wants them to admire six different button styles."
4. Curiosity: "How does Claude choose a dashboard's colors before it starts changing components?"
5. Consequence: "A dashboard can make you work to understand numbers that are already on the screen."
6. Mid-action: "Keep the revenue data. Give the cards a shared set of rules."

The chosen hook is clearly introduced as imagined and promises an explanation of consistency. Alternatives are writing options, not audience-tested claims.

## Remaining checks before any later production

- Parent performs consolidated frontmatter, Markdown, draft visibility, lint/build and cover checks; writing subagent ran no tests, lint, build or coverage.
- Recheck upstream commands before publication if the skill changes. If installation is demonstrated, use the actual installed location and record its version.
- A real demo would need a retained starting app, recorded query output, reviewed recommendations, actual implementation and browser verification before making any transformation claim.
- Needed footage for any later authorized video: an explicitly labelled illustrative dashboard, the real search output if captured, agreed design rules, changed token/component code and actual interaction checks. Do not stage a generated result as a measured tool run.
- Narration is written-only: **155 words** by whitespace count. The count is a planning aid for the 60–75-second slot; no audio or runtime measurement exists.
