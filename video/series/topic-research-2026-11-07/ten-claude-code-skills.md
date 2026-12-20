# Ten Claude Code skill picks — 7 November 2026

User requested an internet-searched list of ten picks before committing to the video subject. Checked original current `SKILL.md` files and maintainers' repositories. Ranking is editorial: usefulness to developer viewers and a visible, teachable demonstration. It is **not** a popularity ranking, measured per-skill YouTube demand, or a controlled evaluation of model improvement. No skill was installed and no Claude Code run or video was produced in this selection step.

Claude Code's [official skills documentation](https://code.claude.com/docs/en/skills) describes direct invocation and automatic use of compatible skills. Supporting software is still needed for browser automation, Playwright testing and Remotion; installing a skill alone does not install those runtimes.

| Rank | Individual skill and original source | Documented purpose | Proposed video demonstration (not executed) |
| --- | --- | --- | --- |
| 1 | [frontend-design — Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Deliberate visual direction, typography, layout and critique for UI work | Redesign one landing page with a fixed brief and show the actual before/after; no claim that every output improves |
| 2 | [agent-browser — Vercel Labs](https://github.com/vercel-labs/agent-browser/blob/main/skills/agent-browser/SKILL.md) | Browser navigation, form filling, screenshots and extraction using the agent-browser CLI | Drive a local demo website, complete a form and verify the confirmation |
| 3 | [remotion-create — Remotion](https://github.com/remotion-dev/skills/blob/main/skills/remotion-create/SKILL.md) | Scaffold a Remotion project/composition and open its editable preview | Turn a short prompt into a small editable animated explainer; a skill guides video code rather than generating arbitrary footage itself |
| 4 | [tdd — Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md) | Agree the tested public boundary, then implement one failing test and minimal passing change per cycle | Prove a bug with a failing test, implement the fix, rerun it. Current source explicitly separates refactoring from this red–green loop |
| 5 | [webapp-testing — Anthropic](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md) | Playwright-based local web-app interactions, screenshots and browser logs | Catch a real broken submit flow and show the browser result before and after a fix |
| 6 | [vercel-react-best-practices — Vercel](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) | React/Next.js performance guidance including waterfalls, bundles and rendering | Inspect one request waterfall, parallelize independent fetches and measure the same fixture again |
| 7 | [code-review — Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) | Separate repository-standards review from implementation-versus-spec review | Demonstrate code that passes tests but omits an explicit requirement; inspect the two review axes |
| 8 | [diagnosing-bugs — Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) | Build a reproducing feedback loop, minimize the issue and test hypotheses | Follow one reproducible bug from symptom through a confirmed fix |
| 9 | [skill-creator — Anthropic](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) | Create and iteratively evaluate reusable skills | Turn a repeated review checklist into a skill, then compare results on the same held-out prompts |
| 10 | [brainstorming — obra/superpowers](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) | Clarify intent and compare approaches before implementing meaningful new work | Convert “build a dashboard” into a concrete task, alternatives and an agreed design |

## Recommendation

For an immediately understandable visual video, select **frontend-design**. Suggested hook: **“Why do AI-built websites all look the same?”** Fix the brief, project and acceptance criteria before the run, retain actual outputs, and show tradeoffs. It remains an experiment, not a guaranteed win over a baseline.

For the most surprising demonstration, select **agent-browser**. For an engineering-focused series lesson, select **tdd**. Remotion is the strongest meta angle: a video about using Claude Code to create an editable video.

The previous channel research supports broad Claude Code interest; it does not measure the relative search demand of these ten individual skills. Exact installation and invocation should be verified against the selected repository/version when production begins. The current task stops at the requested shortlist; original voice, aspect and preview-before-render preferences remain for any subsequent video work.
