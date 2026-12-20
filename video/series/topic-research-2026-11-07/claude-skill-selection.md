# Claude Code skill candidates — verified 7 November 2026

Latest user steering is to **search and list ten picks**. This note contributes five specific Anthropic skills for the parent shortlist, plus the previously requested Matt Pocock TDD comparison. No skill has been selected for production, installed, or run through Claude Code here. Demo ideas below are proposals, not recorded outcomes.

## Five official individual skills

Verified actual `SKILL.md` files from `anthropics/skills` at main commit **`2c5958ecac7cee2b583967a2c4981d0f4a75c579`**, whose repository commit timestamp is **6 November 2026, 22:32:28 UTC**. That timestamp describes repository main, not the last edit of every skill. Exact immutable source links are provided for reproducibility.

| Pick | What the actual skill does | Proposed on-screen demo | Suitability / limits |
| --- | --- | --- | --- |
| [frontend-design](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/frontend-design/SKILL.md) | Guides subject-specific palette, type, layout, planning, implementation and visual critique. | Redesign one deliberately plain fictional bakery landing page, then show desktop and mobile screenshots. | **Best immediate visual payoff.** Provide real content and a concrete brief. A prettier result is subjective; show an actual run and avoid promising it eliminates generic design. |
| [webapp-testing](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/webapp-testing/SKILL.md) | Uses native Python Playwright scripts to inspect local web apps, interact with rendered elements, capture screenshots and browser logs. Includes a server-lifecycle helper. | On a tiny local checkout form, reproduce a deliberately introduced validation bug, inspect the real browser, fix it, and rerun the check. | **Best browser-based engineering proof.** Requires Python, Playwright/browser dependencies and a running or launchable app. Actual assertions establish only the behavior tested. |
| [skill-creator](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/skill-creator/SKILL.md) | Creates or improves skills and measures their behavior with test cases, baseline comparisons and evaluation workflows. | Turn a repeated changelog-formatting task into a small reusable skill; show its file, invocation and one held-out example. | **Best explanation of what skills are.** Full evaluation workflow can exceed a short video; a single favorable example is not evidence of general improvement. |
| [mcp-builder](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/mcp-builder/SKILL.md) | Guides MCP-server research, tool design, implementation, review, testing and evaluations, with Python or TypeScript references. | Build a small local notes-search MCP server and verify one real tool call returns a known note. | **Good deeper developer tutorial.** SDK/runtime and client setup add production overhead. Adjacent to existing Day 10: focus on building a server rather than repeating MCP basics. |
| [doc-coauthoring](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/doc-coauthoring/SKILL.md) | Structures collaborative documentation through context gathering, section refinement and reader testing. | Convert rough feature notes into a concise technical spec, then show a fresh reader finding an unanswered question. | **Practical for everyday engineering.** Less visual than UI/testing; contextual questions and iterations are part of the workflow. It is not merely a DOCX-export tool. |

All five appear individually in the [official `example-skills` plugin manifest](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/.claude-plugin/marketplace.json). **`example-skills` is the bundle; these rows are individual skills.** The folder trees and source responses were checked directly through GitHub's first-party API/raw endpoints, without an authenticated session.

Skill-local `LICENSE.txt` files for [frontend-design](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/frontend-design/LICENSE.txt), [webapp-testing](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/webapp-testing/LICENSE.txt), [mcp-builder](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/mcp-builder/LICENSE.txt) and [skill-creator](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/skill-creator/LICENSE.txt) identify Apache License 2.0. No skill-local license file was found for doc-coauthoring at that revision; no specific license is asserted for it here.

## Documented installation and invocation — not executed

Anthropic's [repository instructions](https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/README.md) provide these Claude Code session commands:

```text
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills
```

The [Claude Code plugin documentation](https://code.claude.com/docs/en/plugins) specifies plugin-skill namespacing as `/plugin-name:skill-name`. Thus this bundle's commands follow this pattern:

```text
/example-skills:frontend-design
/example-skills:webapp-testing
/example-skills:skill-creator
/example-skills:mcp-builder
/example-skills:doc-coauthoring
```

Those invocations are derived from the verified manifest names and documented namespace rule; they were not tested in a Claude session. Installation brings the bundle, not only the selected row. Scope is a separate install choice; these are source-documented instructions for a future demonstration, not an instruction to change this machine globally. Plugin loading may require restart/reload. A skill is instructions and resources; a successful install alone does not establish a successful demo.

## Previously requested TDD comparison

[Matt Pocock's actual TDD skill](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/SKILL.md), checked at main **`4ae2317ddb22b046e26455e4f9c9b3aaaf62212d`** (31 October 2026, 14:23:30 UTC), is a stronger choice than frontend-design when the goal is objective terminal evidence. A suitable proposed example is one agreed public `calculateTotal` interface, a known input with an independently worked expected value, an actual failing assertion, then minimal implementation and an actual passing rerun. Add one boundary behavior in the next cycle.

**Current-source correction:** this skill specifies **red → green**, one vertical slice at a time. It explicitly places refactoring in the later review stage rather than inside the implementation loop. It requires agreeing public test seams with the user before writing tests. Therefore do not describe the latest skill as blindly writing a full test suite first or attribute a literal red-green-refactor loop to its current text. Tests check specified behavior and do not guarantee bug-free code.

The [README](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/README.md) documents this shell installation command and a once-per-repository setup step:

```sh
claude plugin install mattpocock-skills@claude-plugins-official
```

```text
/mattpocock-skills:setup-matt-pocock-skills
/mattpocock-skills:tdd
```

The README abbreviates the setup name as `/setup-matt-pocock-skills`; the fully qualified forms above follow Claude Code's documented namespace rule. Plugin version **1.3.2** and its skill list are confirmed in [plugin.json](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/.claude-plugin/plugin.json). Its [license](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/LICENSE) is MIT.

**Editorial comparison:** TDD offers crisp red/green evidence for a developer audience; frontend-design offers the strongest visual transformation; webapp-testing connects an observable UI problem to repeatable verification. These are judgments about demonstrability, not benchmark results. Under the latest user request, retain them as options in the ten-item list and do not start production.
