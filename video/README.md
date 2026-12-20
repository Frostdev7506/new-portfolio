# Video production playbook

For video work, use the [production workflow](video-production.md) as the single source of defaults. Updated **21 December 2026**. Current user requests and approved episode decisions take precedence; dated episode history is evidence, not another set of defaults.

## Start here

1. **New video:** read the workflow's [defaults](video-production.md#short-form-defaults), [script patterns](video-production.md#structure-technical-explainer-scripts) and [motion rules](video-production.md#asset-led-motion-graphics). Create a short [brief](templates/video-brief.md) from known decisions. Use the [series register](series/ai-engineering-interview-series.md) to resolve the day and topic.
2. **Specific edit:** read the current episode README/brief and only the affected workflow or [troubleshooting](troubleshooting.md) sections. Preserve approved script, narration recording, media and renderer outside the change.
3. **Preview/export:** run the [preview review](preview-review.md) (full independent pass for new cuts or timing/audio edits; scoped frame check for small visual/text tweaks). Follow the [preview-before-render gate](video-production.md#preview-before-rendering) and record [verification evidence](video-production.md#7-verify-the-export).
4. **Topic research, performance analysis or publishing:** read only the matching reference below. These are distinct tasks, not mandatory preliminary work for an already selected script.

## Skills to check

The skills below are vendored in this repository under [`.codex/skills`](../.codex/skills); use those copies rather than global installations (provenance: [`sources.json`](../.codex/skills/sources.json)). Host tools such as `node`, `python3`, `ffmpeg`, and the project's pinned CLI still come from the environment.

| Stage | Read |
| --- | --- |
| Script | [Required script-writing skills](video-production.md#script-writing-skills), then conversational narration and script patterns |
| Layout/motion | [frontend-design](../.codex/skills/frontend-design/SKILL.md) for UI mockups, then the runtime's relevant animation guidance ([hyperframes-animation](../.codex/skills/hyperframes-animation/SKILL.md) or [remotion-best-practices](../.codex/skills/remotion-best-practices/SKILL.md)) |
| HyperFrames | [hyperframes](../.codex/skills/hyperframes/SKILL.md) entry skill, then only the selected [creative](../.codex/skills/hyperframes-creative/SKILL.md) / [core](../.codex/skills/hyperframes-core/SKILL.md) / [animation](../.codex/skills/hyperframes-animation/SKILL.md) / [media-use](../.codex/skills/media-use/SKILL.md) / [audio](../.codex/skills/hyperframes-audio/SKILL.md) / [CLI](../.codex/skills/hyperframes-cli/SKILL.md) stage |
| Sound/SFX/mastering | Repository-local [sound-design](../.codex/skills/sound-design/SKILL.md) (`output/shared/sfx/`, two-pass `-14 LUFS` mastering) |
| Remotion | [remotion-best-practices](../.codex/skills/remotion-best-practices/SKILL.md) router and the relevant markup, media, captions or Studio reference |
| Review | [Verification](video-production.md#7-verify-the-export); retain evidence and limitations |

## References by task

- **Shared asset catalog (for director/worker LLMs):** [`output/shared/ASSETS.md`](../output/shared/ASSETS.md) — exact paths for 24 SFX, music, 57 meme GIFs, voice assets, fonts, 19 tech SVG logos, and current production rules.
- **Self-contained editing guide (for online agents):** [`output/shared/VIDEO-EDITING-GUIDE.md`](../output/shared/VIDEO-EDITING-GUIDE.md) — all video editing rules, visual/audio specs, review gates, and brief checklist in one portable file.
- **Topic/keyword research:** [Research workflow](topic-trend-research.md).
- **Performance analysis:** [Dated Days 1–8 audit](series/social-reach-audit-2026-10-21/README.md), [observed metrics database](data/README.md). Required only when analyzing performance or using that evidence for a packaging experiment.
- **Covers:** [Thumbnail direction and review](video-production.md#current-thumbnail-style), [primary-source reach research and proposed concepts, 8 November 2026](series/thumbnail-research-2026-11-08/README.md).
- **Publication/retention:** [YouTube and social verification](video-production.md#8-prepare-the-youtube-draft), [cleanup and retention exceptions](video-production.md#10-clean-up-after-every-verified-upload).
- **Runtime selection/integration:** [Tool references](video-editing-skills.md).

## Maintain this playbook

Put reusable rules in the workflow, diagnostic fixes in troubleshooting, and dates/revisions/measurements in the episode record. Update rules in place and keep the current revision above dated history.
