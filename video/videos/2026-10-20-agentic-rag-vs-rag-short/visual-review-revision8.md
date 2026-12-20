# Revision 8 visual/content review

Reviewed 21 October 2026 against the revision 8 canonical narration, `company-visual-cues.md`, the planned 13-scene map, repository video rules and the current Web Interface Guidelines. This is a source review before the fresh natural narration timeline and review stills exist. Known interim timing/audio mismatches are excluded.

## Actionable findings

### `output/day9-agentic-rag-video/src/SupportScenes.tsx`

- **P1 — line 50:** The definition scene shortens the policy to “Normal-use faults reported within 90 days,” dropping the required **“of delivery”** condition. This is a materially different policy rule and appears before the complete wording in the remedy scene. Use the exact condition: “Normal-use faults reported within 90 days of delivery.”
- **P1 — lines 132–136:** The safety scene does not visibly demonstrate either narrated safeguard. “Missing evidence?” shows only a user request, without an empty/insufficient result or “Abstain or escalate” outcome. “Approval first” then presents “Issue refund,” which reads like an enabled action even though the narration says business rules and approval are still required. Show missing evidence leading to **Abstain / Escalate**, then show the refund action blocked or pending with **Rules + approval required**.
- **P2 — lines 67, 122, 128–129:** Revision 8 consistently teaches **Standard RAG**, but later visual headings/cards switch to **Fixed RAG**. Keep the primary label “Standard RAG” throughout; “fixed retrieval path” can remain supporting language if needed. This avoids making viewers infer a third architecture.

### `output/day9-agentic-rag-video/src/CompanyScenes.tsx`

- **P1 — lines 699–702 and 740–788:** Application validation first appears in the final recap, after date, meeting and attachment operations have already run visually. The narration and `company-visual-cues.md:48–53` require the application to validate before execution. Add a compact **Application validates** gate before the date operation, then let the final recap summarize the same boundary rather than introducing it after the results.
- **P2 — lines 57–69, 713–717 and 740–981:** After the opening prompt, the Dropbox evidence label changes from “Illustrative UI · sample data” to only “Dropbox Engineering · Apr 2025,” while invented dates, meeting details and note contents remain on screen. Preserve both facts, for example **Published engineering example · illustrative sample data**, so the fictional specifics are not presented as a captured company trace. The evidence text is also only 21 px (and the Slack footer is 20 px at lines 572–581), which is too small for reliable phone-size reading on a 1080-wide Short; raise essential provenance labels to roughly 28–32 px and verify in the actual preview.

## Review-still checks after the fresh timeline lands

- Definition: all of `/r/` pronunciation review is audio-only; visually verify search → result → next lookup remains readable without showing the later policy as the current answer too early.
- Slack: pause on the answer and opened citation; verify `[2]` still opens Devon’s exact “Hold the launch” message and captions do not cover the source.
- Dropbox: pause before each operation; verify the validation gate precedes date resolution and the date visibly persists into the meeting lookup.
- Remedy and safety: verify every visible 90-day condition includes **of delivery**, and no refund/replacement action looks executed or approved.
- Evaluation: with no `logs` cue, verify the scene transitions directly from budgets to Accuracy/Citations/Latency/Cost and never flashes the source-log card.

## Final still verification

Verified 21 October 2026 against the revision 9 natural-audio timeline and captured stills. `review/frame-manifest.json` reports 131 frames, 13 scenes, audio ready, and no capture errors. The reviewed stills and contact sheets resolve all five findings above:

- **Resolved — definition policy:** `definition-answer-0.2.png` presents “Warranty terms” as the lookup result, without prematurely showing a shortened policy rule. `remedy-coverage-0.8.png` later shows the complete condition, “Normal-use hardware faults reported within 90 days of delivery.”
- **Resolved — safety behavior:** `cut-safety-after.png` explicitly shows “Warranty terms missing” leading to “Abstain / escalate.” `safety-action-0.8.png` shows “Refund pending” with “Rules + approval required,” so the action does not read as executed.
- **Resolved — terminology:** the reviewed definition, comparison, evaluation and contact-sheet states consistently use “Standard RAG.”
- **Resolved — validation order:** `dropbox-gate-0.2.png` and `dropbox-gate-0.8.png` visibly place “App validates the plan” before the Dropbox operations. The gate remains above the caption lane without overlap.
- **Resolved — sample-data provenance:** the Dropbox scene keeps “Dropbox Engineering example · sample data” visible at a phone-readable size in the reviewed gate and operation states.

`evaluation-checks-0.8.png` transitions to Accuracy, Citations, Latency and Cost without a source-log card. `contact-all-00.jpg` and `contact-all-03.jpg` show no new blocking overlap, hierarchy or content issue. This disposition is based on deterministic stills and contact sheets; it does not claim full-playback or subjective audio review.
