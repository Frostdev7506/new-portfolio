# Claude Skill of the Week — five-week upload plan

Planned **8 November 2026**, Asia/Kolkata. The user selected **REA / Reverse Engineer Anything** for the next episode and requested a five-week plan. The current lineup is REA, UI/UX Pro Max, Claude Motion, Matt Pocock's skills and die-a-rea. Week ranges are planning windows, not scheduled uploads. The existing agent-browser episode remains the first series topic; its publication is not established by this plan.

**Design-slot revision, 8 November:** the user requested a different design skill in place of frontend-design. The replacement recommendation is **UI/UX Pro Max**, with a design-system-to-interface demonstration.

**Current lineup revision, 8 November:** the user replaced the last three topics with **Claude Motion, Matt Pocock's skills and die-a-rea**, in that order. The standalone TDD, code-review and skill-creator episodes are superseded. Matt Pocock's collection can demonstrate testing and review inside its one episode. “Claude Motion” is provisionally interpreted as Anthropic's built-in animation feature; the similarly named independent tools and open-source skills are separate projects.

## Proposed calendar

**Writing and review completed, 8 November:** one subagent per topic prepared an article and companion written voice-over using the shared approved writing skills. A separate agent reviewed and edited the complete batch through four recursive passes for clarity, technical understanding and SEO. All five are editorially ready and remain drafts; final content/SEO, tests, lint, build and local HTTP checks passed. See the [draft/review index](claude-skills-articles-2026-11-08/README.md) for artifacts and actual verification evidence. The rest of this document records the planning decisions.

One 60–75-second vertical episode per week for YouTube Shorts and Instagram Reels, following the existing series direction. Each episode needs one task, an actual demonstration and a visible result. Retain the series name while accurately identifying each subject as an individual skill, collection, product feature or tool.

| Week / upload window | Topic and original source | Proposed opening / title angle | Concrete demonstration and payoff |
| --- | --- | --- | --- |
| 1 · 9–15 Nov | **REA — Reverse Engineer Anything** ([project](https://github.com/morluto/rea)) — selected | “Can an AI recover this app's rules from compiled files?” / **REA Tested: Can AI Rebuild a Compiled App?** | Focus on the original-artifact arm of Dispatch Lab: compiled files → REA evidence → agent reconstruction → observed behavior and 312/312 dispatch cases. Distinguish investigation guidance, analysis tools and agent-written implementation. Reserve the hardening comparison for week five. |
| 2 · 16–22 Nov | **ui-ux-pro-max — nextlevelbuilder** ([project](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [workflow](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/skill-content.md)) — proposed replacement | “Can Claude give this dashboard a consistent design system?” / **UI/UX Pro Max: From Design System to Dashboard** | Start with one inconsistent fictional analytics dashboard. Use the skill's searchable design guidance to propose a palette, typography and component rules, then apply the system to the same screen. Show the generated recommendations and actual desktop/mobile before-and-after; check contrast and focus states rather than promising an automatic accessibility pass. |
| 3 · 23–29 Nov | **Claude Motion — Anthropic feature** ([official guide](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion)) — selected topic | “Can these three numbers become an animated explainer?” / **Claude Motion: From Static Data to Animation** | Give Motion a small fictional dataset and a 15–20-second animation brief. Show the actual preview, change one number or scene timing, then demonstrate the reviewed MP4. Current official availability is Team/Enterprise beta; confirm access during preparation. This is a product feature, not an installable Claude Code skill. |
| 4 · 30 Nov–6 Dec | **Matt Pocock's skills — collection** ([original repository](https://github.com/mattpocock/skills)) — selected | “Can a repeatable workflow help Claude fix this bug?” / **Matt Pocock's Claude Skills: One Bug, Tested and Reviewed** | Introduce the collection, then follow one reproducible checkout bug through diagnosis, a failing behavior test, a minimal fix, a passing rerun and a review against the written requirement. Spotlight diagnosing-bugs, tdd and code-review without turning the episode into a catalogue. Verify individual skill instructions and versions before the run. |
| 5 · 7–13 Dec | **die-a-rea — hardening tool** ([original repository](https://github.com/danihelenterprises/die-a-rea)) — selected | “Does obfuscation make this app harder to reconstruct?” / **die-a-rea vs REA: Did Hardening Help?** | Return to week one's app. Show original versus hardened artifacts, confirm the actual hardened original preserves tested behavior, then show the recorded reconstruction comparison: 312/312 versus 258/312 dispatch cases. Explain the 54 failed plans, the size/effort tradeoffs and the distinction between a resistance score and recovered behavior. One reconstruction per variant; no claim that recovery is impossible. |

Why this order: REA introduces recovery using an experiment already prepared; UI/UX Pro Max shows a design system applied to an interface; Claude Motion animates a concrete idea; Matt Pocock's skills demonstrate an engineering workflow; die-a-rea returns to the first app with the hardening question. This follows the user's requested lineup, not a measured popularity ranking.

## Next week's REA episode

**Viewer question:** can an agent reconstruct the behavior of a compiled app from its files and analysis evidence?

**Working title:** REA Tested: Can AI Rebuild a Compiled App?

**Series framing:** retain “Claude Skill of the Week.” Explain that REA supplies an investigation skill plus CLI/MCP tools; installing instructions alone does not install all analysis capabilities. The existing recovery experiment was performed by another coding-agent harness, not a recorded Claude Code run. Its numbers must be labelled as the existing lab results. A Claude-branded demonstration requires a real Claude run with its own retained output before implying those are Claude's results.

**Available material:** [article draft](../../blog/posts/rea-die-a-rea-nextjs-experiment.md), [episode record](../videos/2026-11-06-rea-hardening-short/README.md), [companion app](https://github.com/Frostdev7506/rea-hardening-lab), [full-app evidence](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/README.md).

**Story outline, not an approved script:**

1. **0–5 seconds:** show the working reconstructed app beside the compiled files supplied to the analyst.
2. **5–15 seconds:** name REA, show its skill/tool relationship and state that the analyst received compiled files from our own app.
3. **15–35 seconds:** show actual inspection evidence and how the agent used it to reconstruct the app; distinguish a scanner report from an implementation.
4. **35–55 seconds:** change a dispatch constraint and compare original versus reconstructed behavior. Show **312/312** dispatch cases for the recorded original-artifact reconstruction, labelled as the existing lab result.
5. **55–70 seconds:** explain what the supplied artifacts made possible and link the code/evidence. Tease the later question: what changes when those artifacts are hardened?

**Claim boundaries shared by weeks one and five:** one complete-app attempt per build, not 312 independent reconstruction attempts. Both reconstructions passed the 84 other selected HTTP/state checks. Recovery used copied compiled artifacts, including server artifacts; it was not remote recovery of a website's private backend. Both in-trial REA scans emitted usable JSON but had a shared unsupported-Node/cleanup issue; later supported-environment scans exited zero. Keep this limitation in the article/description, and avoid presenting attempt time as a clean tool benchmark. Earlier planner-only results are a separate experiment. The later full-app findings supersede the initial 42-case quote-calculation story. Week one focuses on original-artifact recovery; week five owns the protected-arm comparison and its 54 failed plans.

**Opening alternatives to test against the eventual footage:**

- Result first: “This app was rebuilt from compiled files.”
- Curiosity: “What can an AI recover from compiled app files?”
- Direct call-out: “Lost the source, but still have the build?”
- Question: “Can Claude recover the rules inside this compiled app?”
- Stakes: “A matching screen doesn't prove you've recovered the rules.”
- In the action: “Close this bridge. Does the rebuilt app choose the same route?”

The Claude-specific opening is conditional on capturing a real Claude run. Do not manufacture a lost-source backstory or imply the existing experiment used Claude.

### Proposed preparation for 9–15 November

- **Monday–Tuesday:** review the current article/evidence and prepare a real Claude + REA demonstration against our own app. Verify current installation/invocation and retain the input, command and output. A rerun on published cases is a reproduction, not a new blind recovery trial.
- **Wednesday:** write and review the 60–75-second voice-over. Finalize the title around what the recorded run actually shows. If Claude footage is unavailable, use **REA Tested: Can AI Rebuild a Compiled App?** and explicitly label the existing agent experiment.
- **Thursday–Friday:** capture the decisive UI/code/result beats, produce narration using the approved original voice and build the interactive preview.
- **Weekend:** review the preview before rendering, verify the export and prepare platform copy with repo/article links. Upload timing and publication remain to be set when that stage is requested.

## Research and status

Original project/skill sources were checked on **8 November 2026**. REA's README documents an investigation skill alongside MCP registration and tool setup. The current lineup includes individual skills, a skills collection, a product feature and a hardening tool; do not describe every item as an installable skill. No installations, coding experiments, narration, compositions or uploads were performed for this planning request.

The replacement's original README and current workflow template were checked on **8 November 2026**. UI/UX Pro Max documents local searchable guidance and a design-system workflow, with Claude Code among its supported agents. The repository already contains an older local copy; this plan does not install or update it. “Replacement” means a new series pick, not a claim that the project launched this week.

For the revised last three slots, Anthropic's [official Motion announcement](https://claude.com/resources/articles/dashboards-and-motion) and help guide document editable code-based animations and MP4 export. Current access is Team/Enterprise beta; the user's access has not been checked. The independent [open-source motion skill](https://github.com/abhimahamkali/claude-motion-skill) is a separate possible implementation if the user intended a Claude Code skill; do not silently present it as the official feature. Matt Pocock's README identifies a collection covering diagnosis, testing and review. die-a-rea's README describes artifact hardening, decoys and resistance scoring; use the retained app experiment to assess outcomes rather than adopting its marketing claims.

Use the [7 November research](topic-research-2026-11-07/README.md) as background for broad Claude Code interest. That research does not measure relative demand for this revised lineup. No new per-topic Google Trends comparison or YouTube Studio audience check was performed in this planning pass. The user selected the topics; demo scope and footage still need preparation.

Future production follows the [shared workflow](../video-production.md), including the standing interactive-preview-before-render gate.
