# Pass 1: recorded audio and picture timing

15 October 2026. Read-only audit preceded the council-approved timing-generator fix. Times below describe the **superseded piecewise motionTime map**, not the revised picture. Audio, caption pages and scene cuts are protected.

The old map changed motion speeds between cue anchors. At its fastest, an entire latency-stage fill occupied only 6.3 frames. Some actions finished before their explanatory clause; others reached their completed pose immediately before a fade. New timing data now supplies real elapsed cue offsets. Scene authors still need to apply and review those cues.

| Scene | Old mapped action | Spoken clause / consequence | Corrective anchor |
| --- | --- | --- | --- |
| Hook 0–7.167 | Input 2.060–2.857; coins 4.800–5.392 | Consistent with expensive model and money clauses | Keep input simple; cost 4.800 |
| Identity 7.167–10.133 | Reveal 7.167–7.845 | No material cue error; separate branding reset is editorial | Avoid extra animation |
| Typo 10.133–14.967 | Return 11.680–12.228; corrected word 12.324–12.679 | Correction finishes 18 frames before fixing clause 13.267; begins 28 frames early | fix 13.267 |
| Choose 14.967–19.700 | Route 16.306–17.021; check 17.289–17.735 | Fits tested-capability clause 16.300 | select 16.300 |
| Tasks 19.700–29.967 | Debug footage 23.220; actual debug question 25.740 | Complex clause 23.233 precedes concrete question by 75 frames | debug 23.233; capable 25.833 |
| Designs 29.967–33.800 | Two mini pipelines 30.530–33.459 | Repeats later explanation before either method is named | Static introduction; no preview pipeline |
| Pre-call 33.800–41.733 | Select 36.820–37.472; route 37.531–38.521; reply 39.781–40.635 | Causal, but multiple movements compete with definition | decide 36.000; rules 38.467 |
| Cascade 41.733–49.600 | Fail 46.477; escalate 47.500–47.944; reply fully visible 49.356 | Failure 44 frames before condition 47.933. Completed result has 1.3-frame hold before 49.400 wrapper fade | cheap 43.767; check 45.633; failed 47.933; escalation must follow failure |
| Validation 49.600–60.067 | A/B 53.042; first traffic 53.473 | Test introduced 55.333: A/B 69 frames early, traffic 56 frames early | test 55.333; traffic 56.600 |
| Baseline 60.067–67.300 | First result fully visible 62.685; swap starts 62.682. Second result fully visible 67.097; fade 67.100 | Neither completed result gets a meaningful hold | always 62.433; simplify into fixed comparison |
| Metrics 67.300–76.333 | Quality check complete 68.837; clock stages 6.3 frames each 74.262–75.832 | Quality clause 70.133 is 39 frames later | list 68.633; quality 70.133; cost 71.867; latency 74.133 |
| Caution 76.333–79.500 | Warning 77.818–78.609 | Fits caution; same patch vanishes at next cut | Preserve patch across cut |
| Misses 79.500–88.033 | Failure 81.517–82.381; attempt 83.130; cost/clock 84.863 | Fits misses 81.700, extra 83.133, cost 84.800. Multiple transfers can be reduced | missed 81.700; extra 83.133; cost 84.800 |
| Hybrid 88.033–end | Initial 89.790; fail 91.311–91.713; escalation 91.770–93.471; reply 94.192–94.923 | Fail 70 frames before condition 93.633. Model/output already progress during condition. Final hold 94.923–106.367 has no reset and should remain | initial 89.800; failed 93.633; causal escalation after failed check; goal 95.433 |

All non-hook/non-hybrid scene wrappers added 0.2 s fade-out +0.25 s fade-in (6+7.5 frames), even at Caution→Misses where the same patch should persist. This is a continuity issue separate from cue placement.

## Caption and speech verification

Two repeated-word acoustic overrides incorrectly targeted every occurrence in a part: `router` at source 48.24 was assigned 40.22 instead of 61.01; final `latency` at source 26.28 was assigned 86.83 instead of 99.74. All correction entries now require part, word and source-center identity; each must match exactly one occurrence. Strictly increasing word centers are asserted.

Both affected tokens occur inside caption phrases. All **55 caption pages (54 spoken, one visual-only CTA), 209 caption word entries, scene cuts, 3191 frames and the SRT remain otherwise unchanged**. No additional caption-start defect was found by generator/data inspection. First-word centers are approximate, with starts 180 ms early and nearest-frame rounding; this is not manual acoustic onset verification.

Whole edited-track local ASR recognized every kept clause, and did not recognize the removed prompt-length paragraph. Its lexical differences were `train`/`trained` and `H`/`edge`; captions use contextual spelling. ASR also appended “Follow for day 6,” but that is not reliable evidence of speech: the appended voice tail 103.85–106.35 contains exactly 120,000 zero samples and raw Part 3 recognition ended at “cost.” No added/synthesized CTA audio is present. Native join-adjacent phrases remained recognizable at 14.69, 22.58, 29.44/29.74, 49.35, 75.92/76.22, 95.26 and 103.85. Recognition is not proof of natural-sounding consonant joins or subjective listening acceptance.

## Saved evidence and scope

- Before-state hashes and old mapping: [timing-before-council-fix.json](timing-before-council-fix.json).
- Actual cue offsets, global frames, phrase sources, protected hashes and assertions: [cue-timing-verification.json](cue-timing-verification.json).
- Source word timing: `audio/transcripts/recording-{0915,0920,0924}-cleaned-word-centers.json` from CPU small.en DTW with flash attention disabled (`-nfa`).
- Source-to-edited mapping: `audio/edit-manifest.json`; native 48 kHz slices, 5 ms edge fades, 0.30 s part gaps, 2.5 s CTA silence.
- Edited-track recognition: `audio/transcripts/edited-check.{json,txt,srt}` and tail diagnostics. No extra transcription was run for this timing fix.

Source WAVs and all three public audio WAV hashes were rechecked. No picture source, audio or media was changed by this pass. Generator/data verification does not establish revised motion clarity or synchronized playback; those reviews remain with the integrated scene revision.
