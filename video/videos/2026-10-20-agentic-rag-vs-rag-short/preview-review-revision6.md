# Revision 6 — preview for review

21 October 2026, Asia/Kolkata. **Interactive preview only; user review pending. No render/export of this revision is authorized.**

Open [Day 9 in Remotion Studio](http://localhost:3149/Day9AgenticRAG). The editable project is [output/day9-agentic-rag-video](/Users/neeraj/neeraj/projects/Porfolio_blog_Site/output/day9-agentic-rag-video/README.md). Current narration/mix is **157.69 seconds**, 373 canonical word captions, 16 scenes, 1080×1920 at 60 fps. The composition rounds up to 9,462 frames.

## Requested changes

- Short **RAAG**, one word, replaces all seven spoken RAG occurrences. Canonical writing remains RAG. The final synthesis alias is `raag`; no vowel stretch, playback acceleration or pitch change is applied. The [4.38-second actual pronunciation sample](/Users/neeraj/neeraj/projects/Porfolio_blog_Site/output/day9-agentic-rag-video/public/audio/pronunciation-review.wav) is available for listening.
- Graphic copy is sparse: shorter headings, fewer status/footer labels, no repeated source paragraphs under the Slack answer, and one active Dropbox lookup stage at a time. Essential source quotations remain readable; full narration captions remain in their own transparent lane.
- Exact FAQ, Slack, support and Dropbox queries stay in the illustration while narration introduces their purpose instead of reading them verbatim. Slack's typed query has about 1.97 seconds of settled reading time; Dropbox's has about 4.02 seconds before the date operation.
- The ending explicitly says to avoid agentic RAG everywhere and use fixed RAG for a simple policy lookup. It begins at **145.08s**; the original anime sword/rocket-launcher gag starts at **150.98s**, with the launcher reveal near **152.65s**. The separate voiced Day 10 card starts at **155.49s**.
- Four selected 2026-origin sourced reactions remain, plus the original 21 October 2026 rocket/sword artwork. The cow cost callback is superseded. The Pattinson cut now sits on the brief “harder case” setup and ends before the headphones, fault and 45-day clue are spoken.

## Actual checks

- Project `npm run lint` (ESLint and TypeScript), `npm run build` (JS bundle only) and `npm run verify` passed. Verification checks the current canonical word sequence, short pronunciation aliases, original take/source hashes, positive monotonic captions, contiguous scenes, cue order, media ranges and the protected headphone/45-day explanation.
- Repository lint and Next.js production build passed after the final source edits; all 57 pages generated. Generated video bundle/review folders were excluded from lint, while source remained included. `git diff --check` passed.
- Captured 133 actual timeline still samples with zero browser errors, then refreshed the affected question/reaction, Dropbox transition and Slack caption frames after focused fixes. Reviewed phone-size sheets and full frames. The citation pointer lands on `[2]` and opens Devon's exact message; the source holds before the access boundary. Dropbox's date constrains the meeting and its attachment leads to existing notes. The returned warranty crosses the application boundary toward the model. The rocket bearer’s face, launcher and one sword are visible together.
- Independent visual review found the reaction covering the spoken 45-day clue; corrected and added a verifier assertion to prevent that overlap. A half-second blank date transition was removed. Approximate DTW timings that extended beyond p09's waveform were remapped within its measured duration; the current timeline uses the corrected data.
- Nonsequential seek-frame hashes match. Local assets load for preview. The existing preview URL was opened, and the user continued reviewing that exact route. A complete continuous audiovisual watch-through and subjective pronunciation acceptance are not claimed.

Audio evidence is in [audio-production.md](audio-production.md) and the project's `data/verification.json`. Exactly eight takes changed and sixteen retained their hashes. Current mix SHA-256: `34c42aa93b1aa8f8b324ea1e9bbe01aa6b7141b7d638014a54b08d6e52747b0c`. The mixed preview measures -20.4 LUFS integrated and -3.3 dBFS true peak. These are source-preview audio measurements, not encoded-video results.

## Limits and next action

The user must review the live preview and voice before explicitly requesting a video render. Unhinted ASR recognizes six RAG occurrences as RAG/rag; p19 remains ambiguous as `FixedRug` after two bounded retries. The preserved p17 `notes` take also remains ambiguous in ASR as `nodes`. ASR does not establish what a listener hears; the actual sample and full preview are provided for that review.

No new MP4, publication or encoded-video QA was performed. The historical revision 4 MP4 remains unchanged at 11,517,393 bytes, SHA-256 `1805097f23d75359d68eb92ed14a1b3f2b5372420dce051500b14a47d2543328`. It does not include these changes. Third-party clip availability is not publication-rights clearance. The company screens are labeled illustrations; the store example remains fictional.

The standing preview-before-render default is saved in [AGENTS.md](/Users/neeraj/neeraj/projects/Porfolio_blog_Site/AGENTS.md), the [production workflow](../../video-production.md#short-form-defaults) and the [brief checklist](../../templates/video-brief.md#defaults-check). The latest pronunciation and query/narration rules are recorded in the workflow as well.
