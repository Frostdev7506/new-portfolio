# Day 5 live-preview revision 4

Approved scope: review the full video using a better online motion skill, then make warranted changes. Do not export an MP4 until the user reviews the preview.

Pre-edit review: parent inspected the full existing v3 export as one-second contact sheets; three agent perspectives independently reviewed explanation, motion continuity and cue ownership. Findings agreed on the rejected Closing section, the reset from README to a generic request, the premature miniature two-design overview, missing output in the pre-call/cascade comparison, and lost A/B lane identity. Metrics, full captions, opening footage, one-router title and separate CTA remain appropriate and are retained.

Ownership:
- Parent: Caution/Misses, full integration, preview-frame checks, playbook.
- motion_plan: Choose/Tasks only, then cross review another author's scenes.
- technical_review: Designs/PreCall/Cascade/output helper only, then cue/caption preservation checks.
- illustrations: Validation/Baseline only, then cross review Closing.

Frozen inputs: original audio, mastered mix, timeline, word timings and SRT. Backup source in `before/`. No current export is claimed for revised source; previous v2/v3 MP4s are historical previews and remain available.

## Current implementation and verification

The parent inspected 60 new phone-size preview frames. Lint/TypeScript and preview bundling passed. The test artifact uses “Not covered,” and both call blocks use neutral styling to avoid implying every extra call uses a stronger model. Pre-call output settles at 38.867s and holds 2.87s. Cascade retains the recorded failure at 48.78s, settles at 49.11s and holds through the 49.60s cut. A/B headings and traffic remain anchored across 60.067s.

A first type-check attempt included raw source backups under the broad TypeScript glob; renaming them to `.tsx.snapshot` excluded the snapshots without changing project configuration. The subsequent lint/build/capture chain passed.

No new MP4 export was run. Verification remains sampled visual/source review, with user playback review pending.
