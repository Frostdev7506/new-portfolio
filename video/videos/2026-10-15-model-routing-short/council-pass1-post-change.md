# Pass 1: timing fix and Closing integration

15 October 2026. Follow-up to the superseded timing audit. The generator now supplies 29 named cues in real elapsed seconds. All 209 word centers increase strictly; the 55 caption pages, source cuts, 3191 frames, SRT and audio hashes are unchanged. Regeneration is deterministic.

The two failureWord cues use the particular corrected “fails” occurrence minus 180ms: cascade 48.780s (local 7.046667) and Hybrid 94.640s (local 6.606667). Unlike condition-caption cues, they do not reveal failure at “if” or “when.” They are approximate onset estimates, not manual phoneme alignment.

Composition passes raw elapsed seconds and cues; the joined validation block receives 10.466667s and Hybrid receives 18.333333s through the goal and CTA. It no longer interpolates to design time or fades whole scenes at every boundary. One unchanged mastered audio file plays at unity.

Closing source/SSR checks:

- Caution's last frame and Misses' first frame have identical title and PaymentCheck markup. Additional Misses groups begin at opacity 0.
- Misses reveals the missed case at 81.700–82.100, the extra call at 83.133–83.533, and cost/time at 84.800–85.200; these are caption-clause starts.
- Hybrid first routes 89.800–90.300. An output-check placeholder appears 91.633–91.983, and the inactive more-capable destination appears 92.500–92.850. The actual failure cross starts 94.640 and completes 94.890; actual red escalation begins 94.890 and reaches the model 95.340. This is the only active escalation route.
- The final diagram is static from the first fully completed sample 95.367 through 106.333, including the goal beginning 95.433 and visual-only CTA 103.867. SVG markup at the start and end of that hold is identical. The pose shows a route/check decision, without a guaranteed-correctness badge.

Saved exact hashes/assertions: [cue-timing-verification.json](cue-timing-verification.json) and [council-pass1-post-change.json](council-pass1-post-change.json).

This is code/threshold/static-markup evidence. Phone-frame, muted motion and narration-synchronized playback checks of the integrated revision remain pending. No source recording, mix, caption page or media was edited, and no further ASR was run.
