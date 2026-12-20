# Rocket launcher / sword-fight ending gag

Created **21 October 2026 (Asia/Kolkata)** as original Day 9 artwork. This is not reused anime footage, an older meme, or a claim about a 2026 viral trend.

## Editorial beat

- Hold on the two adult swordsmen while the narration says fixed RAG is enough for a simple policy lookup.
- On “rocket launcher,” pan hard to the third adult character smugly shouldering an absurdly oversized, literal launcher.
- Hold the reveal through “sword fight” so the object mismatch and both swords remain readable.
- The launcher is angled safely upward. Nothing fires; there is no explosion, impact, injury, blood, or gore.

## Implementation

- Scene module: `output/day9-agentic-rag-video/src/RocketSword.tsx`
- Original art: `output/day9-agentic-rag-video/public/art/rocket-sword-scene-2026.png`
- Provenance: `output/day9-agentic-rag-video/assets/rocket-sword-provenance.json`
- Interface: `RocketSword({t, duration, reveal = 0.8})`; all values are seconds. The parent should pass its frame-derived local `t` and set `reveal` from the actual narration cue for “rocket launcher.”
- Safe frame: artwork stays inside x `84–996`, y `250–1380`; the caption lane beginning around y `1490` remains clear.

## Review state and limits

- Artwork was visually inspected at its native 1536 × 1024 size. The first crop contains the two swordsmen. The reveal eases to a slightly wider, letterboxed crop so the launcher bearer’s full face, the oversized launcher and one sword remain visible together.
- The generated swordsmen already glance toward the right side, which helps the reveal but makes the pre-reveal pose read as wary circling rather than direct eye contact.
- Motion is deterministic and driven only by `t`; no CSS transitions or free-running animation are used.
- Still-frame checks may be generated for review. No video render/export or public upload is authorized by this record.
