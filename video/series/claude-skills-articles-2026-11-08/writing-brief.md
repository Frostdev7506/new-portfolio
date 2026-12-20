# Shared brief: five articles and companion voice-over drafts

Requested **8 November 2026**: one subagent per topic in the [current five-week plan](../claude-skills-five-week-plan-2026-11-08.md), using our voice-over writing skills for the blogs too.

**Additional user direction:** after all five writing agents finish, a separate review agent must review and edit all five articles recursively **four times** for clarity, SEO and understanding by a technical audience. Each pass rereads the revised batch, records concrete findings and fixes, and checks for new problems. The parent then verifies the integrated files. Publication readiness refers to editorial quality; retain `draft: true` until publication is separately requested.

## Deliverables and ownership

Each agent owns one new draft article under `blog/posts/` and its named topic folder here, containing `voiceover.txt` and `sources.md`. The parent owns this brief, the index, series register updates and consolidated verification. All agents share the checkout; preserve existing work and do not edit another topic's files.

| Topic | Article | Companion folder | Scope |
| --- | --- | --- | --- |
| REA | `blog/posts/rea-reverse-engineer-anything.md` | `rea/` | Investigating and recovering behavior from compiled artifacts; original-artifact Dispatch Lab arm |
| UI/UX Pro Max | `blog/posts/ui-ux-pro-max-explained.md` | `ui-ux-pro-max/` | Searchable design guidance → a coherent dashboard design system; label proposed demo |
| Claude Motion | `blog/posts/claude-motion-explained.md` | `claude-motion/` | Anthropic's official animation feature; distinguish community tools and plan availability |
| Matt Pocock's skills | `blog/posts/matt-pocock-claude-skills.md` | `matt-pocock/` | One engineering workflow using the collection; diagnosis, behavior test, fix and review |
| die-a-rea | `blog/posts/die-a-rea-hardening-explained.md` | `die-a-rea/` | Hardening and its measured tradeoffs; protected-arm Dispatch Lab comparison |

## Required writing skills

Read these actual files and the references needed for the task:

- `/Users/neeraj/.codex/skills/voice-builder/SKILL.md`
- `/Users/neeraj/.codex/skills/viral-short-form/SKILL.md`
- `/Users/neeraj/.codex/skills/humanizer/SKILL.md`
- Engineering source research: `/Users/neeraj/.codex/plugins/cache/mattpocock/mattpocock-skills/1.3.2/skills/engineering/research/SKILL.md`

Follow the [shared production workflow](../../video-production.md#3-make-the-narration-fit-a-person) and [8 November writing direction](../script-voice-research-2026-11-08.md). Voice Builder requires genuine samples for a claimed personal voice fingerprint. No verified personal `voice.md` or brand profile was found in this task. **Use the user-approved target style of conversational, playful storytelling; do not invent a personal voice analysis or treat earlier AI-written scripts as authentic writing samples.** A new voice interview is unnecessary for these already-directed drafts. The approved synthesized voice identity and pace remain production settings; no audio generation is part of this task.

For both formats: begin with one concrete problem, keep the same example through action and outcome, explain the mechanism in familiar language, and let a small situational joke earn its place. No forced slang, invented personal incidents, slogans, fake testimonials or claims of guaranteed improvement. Apply Humanizer to the complete draft, preserving technical facts and citations.

For the **blog**, adapt the storytelling rather than pasting a transcript. Use useful headings, short connected paragraphs, working examples, exact sourced commands when useful, and a practical takeaway. Target roughly 700–1,100 words when the subject supports it; clarity determines length. Keep nuanced methods/limits where they change the reader's decision. Avoid repetitive FAQ sections and padding.

For the **written voice-over**, target roughly 140–170 words for the planned 60–75-second slot. This is a length estimate, not a measured recording duration. It must make sense without visuals and end with “Follow for the next Claude skill.” Save only the spoken text in `voiceover.txt`; no timing markup or production directions. Put hook alternatives, word count, claim notes and necessary footage in `sources.md`, not inside the spoken script. Explore six opening alternatives if useful, keeping the chosen hook in the canonical script.

## Sources and accuracy

Use primary sources: original repository, actual current SKILL.md, official help pages and the retained experiment evidence. Browse to verify current technical claims, installation paths and access limits. Cite consequential claims inline in the article. In `sources.md`, record checked date, source URLs, what was confirmed, illustrative/unexecuted examples and remaining checks. Do not add unsupported statistics, popularity claims or first-person test results.

REA and die-a-rea use the existing [combined lab article](../../../blog/posts/rea-die-a-rea-nextjs-experiment.md) and [full-app evidence](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/README.md). Preserve the original combined draft unchanged. REA analysis and the recovery agent's implementation are separate. Existing recovery runs did not use Claude Code; label them as existing agent lab results. Copied build inputs included server artifacts; no claim of extracting a remote website's private server. There was one complete-app reconstruction per variant, not 312 independent attempts. Keep the shared in-trial Node/cleanup limitation when reporting the lab. REA's article emphasizes the original-artifact recovery; die-a-rea owns the 312/312 versus 258/312 hardening comparison.

Claude Motion means the official feature provisionally, as in the series plan. Current official source: `https://support.claude.com/en/articles/17454997-get-started-with-claude-motion`. Verify Team/Enterprise beta access, editable code animation and MP4 export. Do not confuse the official feature with a community `/motion` skill.

## Article format and stopping point

Use existing frontmatter conventions, including `title`, `seoTitle`, `description`, `seoDescription`, quoted `date: '2026-11-08'`, `category: Practical AI`, nonempty `tags`, `cover`, `coverAlt`, `takeaway` and **`draft: true`**. Keep SEO title concise and descriptions roughly 140–165 characters when natural. Use a single document title via frontmatter, followed by H2/H3 body headings. Do not link to unpublished local articles as if they have public routes; use public primary sources.

Each article has its own parent-created editorial illustration at `/illustrations/articles/<article-slug>.png`, with matching SVG source and verified dimensions **1200×630**. Use that path, dimensions and a descriptive alt longer than 30 characters. These explain the topic; they are not product screenshots. Include at least one meaningful supported `diagram` JSON fence in the body and four useful H2/H3 headings, matching existing published-content checks. No missing cover paths or invented screenshots.

Write complete, reviewable drafts. Do not publish, commit, install software, run product demonstrations, generate narration/audio, build compositions or render videos. Do not run lint, build, tests or coverage in writing subagents. The parent will perform one consolidated verification pass after integrating all drafts. Lightweight reads, source fetches and scoped syntax/word checks are allowed. Report exact files written, principal verified sources, important limits and recommended checks.
