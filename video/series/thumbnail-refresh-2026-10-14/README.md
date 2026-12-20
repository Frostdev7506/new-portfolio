# Day 1–3 thumbnail refresh — 14 October 2026

The user requested thorough study/tech/coding Shorts research in Chrome, replacement of the generic glossy covers, and **five research/review rounds before updating all three existing videos**. All three final covers were saved in YouTube Studio, reopened successfully, and visibly confirmed on the public channel grid. Titles, descriptions and Public visibility matched the before-edit baseline. No video, audio, title, description, tags, playlist or related-video controls were edited.

## Final covers

| Day / video | Hook | Final PNG / editable SVG | PNG SHA-256 |
| --- | --- | --- | --- |
| [1 — KV cache](https://youtube.com/shorts/fdulpDUOA_E) | WHY REDO WORK? | [PNG](day-1-kv-cache.png) · [SVG](day-1-kv-cache.svg) | `d994dd78e1d9392ed47bb6236c6c6aafc497e09b93ba9fd72979e391f285a036` |
| [2 — Prefill/decode](https://youtube.com/shorts/5rKn3R9MxU8) | WHY THE WAIT? | [PNG](day-2-prefill-decode.png) · [SVG](day-2-prefill-decode.svg) | `e49beaa4775f5efb9f1ee55431bdbe4267de1ec3e110143fd37566039fb3848e` |
| [3 — Prompt caching](https://youtube.com/shorts/vNJjm7b1QDU) | SAME CONTEXT. NEW QUESTION. | [PNG](day-3-prompt-caching.png) · [SVG](day-3-prompt-caching.svg) | `6a4aa64ceb1abc2ac38124cc16964fdb4fd0ba04862a0c3d05f92b3ed8a20963` |

All final PNGs are **2160×3840 / 9:16**, under 313 KB each. They are original code-native graphics: off-white paper, crisp black Arial/Arial Black type, a restrained blue/yellow palette and specific causal comparisons. Reference creators' artwork, faces, branding and fonts were not copied. The source uses the locally available Arial families; PNG delivery is independent of later font rendering.

![Final covers](contact-sheet.png)

## Research and five iterations

- [12 identifiable Shorts with sources and visual evidence](thumbnail-reference-research.md): ByteByteGo, Piyush Garg and Justin Sung. Chrome additionally showed coding comparisons, study desks/handwritten before-after covers and a Redis explainer opening. [Chrome evidence](chrome-research/bytebytego-shorts.jpg) · [study covers](chrome-research/study-shorts.jpg).
- [Current official platform guidance](thumbnail-platform-research.md): verified desktop accounts can upload existing Shorts covers; native thumbnail A/B testing excludes Shorts; cover impressions and feed opening metrics must be distinguished.
- [Independent five-round review and source rechecks](design-review.md). Round 1 identified a tiny lesson-sheet layout; Round 2 simplified copy and enlarged diagrams; Round 3 corrected first-token attribution and prefix reuse; Round 4 fixed clipped hooks/card bounds and connector arrival; Round 5 enlarged Day 2's direction arrow and rechecked all three final files. Day 1 and Day 3 passed Round 4 and retained that artwork in Round 5. Five sequential sets were actually rendered and reviewed; not every episode needed an edit in every round.

The design borrows short questions, tangible teaching examples and restrained emphasis from observed covers. Whether a reference creator uploaded a custom thumbnail, selected a video frame, or used AI is unknown. Their view counts do not establish that the cover caused performance.

## Verification

- **Muted comprehension:** all three final full-size PNGs, 120-pixel-wide previews and the three-cover contact sheet were reviewed. Day 1 separates prior computed K/V from a new result; Day 2 shows the first token after prefill and adds later output in decode; Day 3 links identical leading portions while question tails differ. [Phone-size proof](phone-contact.png).
- **Crop QA:** [actual central 4:5 test crops](crop-contact.png) retain hooks, topic names and diagrams. This is a robustness test, not a claim that YouTube universally center-crops 9:16 artwork. The actual public channel grid was also visually checked.
- **Repository checks:** `npm run lint` and `npm run build` passed; all 32 static pages generated. The ES module renderer reproduced the three final PNG hashes. [Verification record](repository-verification.json).
- **Files:** [format/dimension/size/hash checks](file-verification.json) passed for 15 round PNGs and expected final wording. [Asset-copy manifest](asset-copies.json) records episode/project/output/Downloads copies. The [renderer](render.mjs) reproduces the rounds locally with the existing Sharp installation; final SVGs are directly editable.
- **YouTube:** exact uploaded filenames were observed before saving. Each Studio page was reloaded; the new preview and disabled Save state persisted. Title and description strings and Public visibility matched the captured baseline. [Upload receipts](upload-receipts.json) and [public channel proof](channel-after.jpg) confirm the results. Full Studio baseline/reopen proof stays in the task workspace, not this repository.
- **Narration/motion/audio:** not changed or re-rendered in this cover-only task. No new synchronization or listening acceptance is claimed; earlier episode verification limits remain.

![All three replacements on the public channel](channel-after.jpg)

## Recovery and limits

Episode copies are `thumbnail/thumbnail-2026-10-14.png` and `.svg` in each episode folder. Sibling dated copies also exist in each production project's `thumbnail/` folder. Downloads contains `day-1-kv-cache-thumbnail-2026-10-14.png`, `day-2-prefill-decode-thumbnail-2026-10-14.png` and `day-3-prompt-caching-thumbnail-2026-10-14.png`. Original covers and approved videos/recordings are retained. The complete five-round artifacts, source and account verification remain at `/Users/neeraj/.codex/visualizations/2026/10/14/01a13833-8ea1-7c73-8955-ad0519dd036c/`.

No analytics, stayed-to-watch or retention study was performed. Covers improve topic presentation; no increase in views or causal explanation for prior low views is established. No follow-up automation was created. A later comparison should use thumbnail impressions/CTR by traffic surface alongside feed opening and retention, with publication age and sample sizes recorded.

## Subsequent creative feedback and selection previews

The user later judged the live covers too basic and requested **five different variations, shown before selecting one for upload**. They also rejected the first generated brush headlines as generic/AI-looking. The revised five families use actual Instrument Serif, IBM Plex, Space Grotesk, Manrope and DM Sans glyph outlines over text-free generated artwork. Fifteen covers and phone previews are saved at `/Users/neeraj/.codex/visualizations/2026/10/14/01a13833-8ea1-7c73-8955-ad0519dd036c/thumbnail-variations/typography-final/`; that task directory's `README.md`, `preview-review.md`, `fonts/` and source-still provenance preserve the new process.

The earlier geometry and technical QA did not establish creative appeal. Avoid repeating generated brush lettering across concepts; review actual typography, visual identity and phone-size composition, rather than judging distinctness from font names alone. These are selection previews, not replacements: the three covers above remain live until the user chooses a direction. No later analytics or audience-performance conclusion has been added.

## Selection and upload — 15 October 2026

The user selected **Option 3, Print collage**, for Days 1–3. All three original real-font PNG masters were uploaded without modification, saved, reopened and visually confirmed on the public channel grid. The earlier unselected-preview status above is historical. [Current upload receipts and checks](../thumbnail-print-collage-2026-10-15/verification.json) · [Public grid proof](../thumbnail-print-collage-2026-10-15/print-collage-public-channel.jpg). Titles, descriptions, tags and Public visibility matched each baseline. Day 4–5 covers remain as they were. No reach improvement has been measured.
