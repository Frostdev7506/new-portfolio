# Agent-browser — voice-over and visual plan revision 2

7 November 2026. Canonical spoken copy: [voiceover.txt](voiceover.txt). Written script for a YouTube Short and Instagram Reel; no audio or video generated. Duration will be measured from the recording. The revised copy targets roughly 65–80 seconds depending on delivery.

The full vertical shot plan, motion directions, palette, meme policy and reusable assets are in [visual-plan.md](visual-plan.md).
The build handoff is in [production-prompt.md](production-prompt.md).

## Teaching plan

| Beat | What the viewer learns | Suggested visual |
| --- | --- | --- |
| Browser access | The viewer needs a concrete reason for the tool. | Open with the question: how do you give an AI agent access to a browser with your user session? |
| Installation | The CLI and the Claude skill are separate pieces. | Real terminal capture: `npm install -g agent-browser`, `agent-browser install`, then `npx skills add vercel-labs/agent-browser`. |
| Tool and skill | The tool operates the browser; the skill supplies instructions. | A terminal-to-browser bridge animation and a compact instruction card. |
| Read, act, check | Claude reads named controls, fills the form and checks the displayed result. | Carry the same form through `@e1`, `@e2`, `@e3`, input and confirmation. |
| Browser helper | A subagent handles browser details and returns a short report. | Split-screen helper clicks collapse into a concise result card. |
| Parallel checks | Named sessions prevent workers from changing each other's browser state. | Two helpers, `session-a` and `session-b`, with separate cursors. |
| Selection rule | Playwright overlaps; choose a tool for a specific benefit. | Both lanes complete the same form task, then resolve to “keep what works.” End with the spoken follow line. |

The form is illustrative until an actual demonstration is captured. An on-screen confirmation does not prove email delivery. Session isolation does not isolate records in the application's database. Subagent context isolation does not by itself establish a lower total token bill.

## Sources checked

- [agent-browser quick start](https://agent-browser.dev/quick-start): snapshot, reference, interaction and result-checking loop.
- [Skills](https://agent-browser.dev/skills): skill instructions and the separate CLI.
- [Sessions](https://agent-browser.dev/sessions): named browser instances with separate cookies, storage and history.
- [Claude Code subagents](https://code.claude.com/docs/en/sub-agents): separate context, result summaries and independent token usage; MCP tools can also be scoped to a browser subagent.
- [Playwright MCP](https://github.com/microsoft/playwright-mcp) and [Playwright CLI](https://github.com/microsoft/playwright-cli): overlapping browser actions, snapshots and isolation options.

## Recording notes

Use the approved original Neeraj voice and delivery settings from [the production workflow](../../video-production.md#approved-voice-for-future-videos) if audio is requested. Speak “agent-browser” as “agent browser.” Keep the paragraphs as coherent passages; do not splice isolated words. Build caption timing from the actual recording. No MP4 render or upload is authorized by this script task.
