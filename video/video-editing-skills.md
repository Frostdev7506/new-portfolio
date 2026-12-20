# Video tools and skill references

Use the repository-local skills in [`.codex/skills`](../.codex/skills) (provenance: [`sources.json`](../.codex/skills/sources.json)), the current project's package scripts/lockfile, and the relevant CLI help as the source of capabilities. Host tools such as `node`, `python3`, `ffmpeg`, and the project's pinned CLI still come from the environment. This page is a router and historical research index, not installation instructions or a production preset.

## Current routing

| Work | Guidance |
| --- | --- |
| Existing Remotion edit | Keep its renderer and pinned dependencies; read [remotion-best-practices](../.codex/skills/remotion-best-practices/SKILL.md) and affected references. All animation follows the frame clock. |
| Existing HyperFrames edit | Read [hyperframes](../.codex/skills/hyperframes/SKILL.md) and the requested stage's guidance. Keep its seekable timeline and project build scripts. |
| New video | Use the entry skill ([hyperframes](../.codex/skills/hyperframes/SKILL.md) or [remotion-best-practices](../.codex/skills/remotion-best-practices/SKILL.md)) to select the workflow from the brief. Add a runtime only when the project needs it. |
| Media, voice or music | Use [media-use](../.codex/skills/media-use/SKILL.md), [sound-design](../.codex/skills/sound-design/SKILL.md), [voice-builder](../.codex/skills/voice-builder/SKILL.md), or [music-to-video](../.codex/skills/music-to-video/SKILL.md) as needed, plus [approved production defaults](video-production.md#short-form-defaults). |
| Preview or export | Follow the [preview-before-render gate](video-production.md#preview-before-rendering), then the current project's preview/check/export commands. |

Read the relevant version's documentation before a runtime integration.
