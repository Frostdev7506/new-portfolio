# Independent four-pass editorial review

User instruction, **8 November 2026**: once all articles are done, create a separate agent to review clarity, SEO and understanding for a technical audience, edit the articles toward publication readiness, and repeat recursively three to four times. This batch uses **four complete passes**.

## Start condition and files

Start only after all five writing agents have finished. Read [writing-brief.md](writing-brief.md), the [series plan](../claude-skills-five-week-plan-2026-11-08.md), all five articles and each topic's `sources.md` and `voiceover.txt`.

Own these article files for revision:

- `blog/posts/rea-reverse-engineer-anything.md`
- `blog/posts/ui-ux-pro-max-explained.md`
- `blog/posts/claude-motion-explained.md`
- `blog/posts/matt-pocock-claude-skills.md`
- `blog/posts/die-a-rea-hardening-explained.md`

You may correct a companion voice-over or source note when necessary to keep it aligned with an article's corrected claim. Own `review.md` for the complete review evidence. Do not modify the existing combined REA/die-a-rea article, app code, global skills or other agents' work. Preserve `draft: true` on the five articles. Editorial readiness is not publication authorization.

## Skills and source standard

Read Voice Builder, Viral Short-Form and Humanizer as linked in the writing brief. Use the already-approved conversational, playful storytelling target, adapted for blog reading. No fabricated personal voice fingerprint or personal experience. Apply primary-source verification to technical claims. Skill examples and product READMEs do not establish that the author personally ran an experiment.

SEO review follows the site's actual parser, heading renderer and metadata conventions, and these primary sources:

- [Google: useful content for people](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: descriptive, concise title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google: useful, distinct descriptions and automatic snippets](https://developers.google.com/search/docs/appearance/snippet)

No invented search volumes, keyword-density targets, ranking guarantees or arbitrary minimum word counts. A concrete task and correct explanation are more useful than a feature catalogue.

## Four recursive passes

Every pass rereads **all five revised articles in full** and checks all the criteria below. A focus helps attention; it does not replace a complete review. Apply edits, then reread the changed sections with their surrounding paragraphs before moving on. Keep objective evidence and distinguish your editorial judgment from executed tests.

1. **Reader and narrative:** can a developer new to this exact tool identify the problem, what the tool is, how it works, what to try and what conclusion is justified? Replace vague openings, repeated definitions, unexplained acronyms, abrupt transitions and forced jokes. Keep one example connected from start to finish.
2. **Technical correctness and practical understanding:** verify important claims and exact commands against original sources. Inspect examples and expected calculations independently. Distinguish skill instructions, tools, bundles and product features. Keep actual lab measurements separate from synthetic walkthroughs and from later replays. Correct flawed or ambiguous examples instead of covering them with broad disclaimers.
3. **Search intent, metadata and structure:** make each title and description accurately explain its distinct payoff. Check readable slugs, tags, takeaway, heading sequence, source links, meaningful diagram JSON, alt text and unique existing covers. The H1 comes from frontmatter; body starts at H2. Do not link unpublished internal articles as live pages. Focus REA and die-a-rea on their different reader questions to avoid duplicative articles.
4. **Cold reread and publication decision:** reread the revised batch with the original reader question in mind. Run a Humanizer pass across whole prose, inspect for introduced contradictions or lost qualifications, and ensure titles, article, takeaway, illustration and companion script agree. Apply remaining fixes. State what is editorially ready and what still needs real product evidence, audio/video work or a future availability recheck.

## Evidence and completion

Create `review.md` with four dated pass sections. For every pass, record each article's SHA-256 before and after, concrete findings and exact changes (or an explicit no-change result), plus what you checked after editing. State any unresolved issue clearly; do not invent changes or call a checklist a completed reread. A hash may remain unchanged when the reread found no further edit. Concise per-article entries are sufficient.

Review notes should make the corrections inspectable. At the end, give one sentence per article answering what the reader learns and one readiness verdict. List any source-access limits and unperformed practical checks. Do not assert that lint/build/tests, product runs, human reading tests or audio listening passed; the reviewer performs editorial work and cheap static checks only. The parent performs the final consolidated parser/content/render, SEO, lint and production-build checks after your edits finish.
