# Day 9 reference pronunciation analysis

Measured locally on **21 October 2026** from the user-provided pronunciation reference. This pass did not upload the recording, alter narration takes, change the canonical script, or render/export video.

## Source and method

- Preserved source: `output/day9-agentic-rag-video/audio/reference-rag-20261021/recording-0843-cleaned-2.wav`
- Source SHA-256: `b4134ec84ce2161691aac806975936b89dad7e046062f4adf5ce5940783708ce`
- Container: 48 kHz, mono, PCM-16, 6.720 seconds
- Local ASR: whisper.cpp 1.8.6, `small.en`, unhinted, CPU. Its hypothesis was **“Bragg.”** This establishes only that one short speech event was detected; it does not identify the intended spelling or establish pronunciation quality.
- Boundary method: 5 ms-hop waveform energy, spectral centroid/ratios, zero-crossing rate, spectral flux, zoomed waveform and spectrogram review. No subjective playback/listening was available in this agent environment.

## Recommended donor bounds

Use the **conservative extraction, 2.330–2.950 s** (`111840–141600` at 48 kHz, 620 ms), as the production source. It has about 25 ms before the measured active onset and 20 ms after the measured release, allowing safe gain ramps and contextual trimming.

The measured active word is **2.355–2.930 s** (`113040–140640`, 575 ms). Estimated internal regions are:

| Region | Source time | Duration | Evidence/use |
| --- | ---: | ---: | --- |
| Rhotic onset and transition | 2.355–2.425 s | 70 ms | Low-energy approach rises into stable voicing; retain it so the initial /r/ is not clipped. |
| Vowel nucleus | 2.425–2.700 s | 275 ms | Stable periodic voicing and strongest low-frequency energy. |
| /g/ closure | 2.700–2.810 s | 110 ms | Energy drops sharply but low-frequency voicing remains; this is part of the word, not trailing silence. |
| /g/ burst | 2.810–2.850 s | 40 ms | Abrupt transient and higher zero-crossing/spectral centroid. |
| /g/ release tail | 2.850–2.930 s | 80 ms | Decaying aperiodic energy; keep through the return toward the noise floor. |

Boundary uncertainty is approximately **5–15 ms**. The most consequential uncertainty is the exact rhotic/vowel transition; it does not affect the recommended whole-word donor. The final closure, burst and release are acoustically distinct enough that a cut near 2.70 s would clearly clip the /g/.

Analysis-only donor files:

- `audio/reference-rag-20261021/analysis/donor-conservative.wav`: 620 ms, SHA-256 `39ea352c502ee0dfdeffdbee0e2d311501bfc137e851927224eeed4d1b919592`
- `audio/reference-rag-20261021/analysis/donor-active-word.wav`: 575 ms, SHA-256 `e01268b0aed6e99cfe7bb9b4392332c781b1a6b74955d816c2588adaf2022040`

The conservative file is the safer splice source; the active-word file is a boundary-review convenience.

## Acoustic fit against revision 6

The reference active word measures **-21.8 dBFS RMS**, **-5.7 dBFS peak**, with an autocorrelation pitch median of **99.1 Hz** (10th–90th percentile **94.5–103.4 Hz**) across the voiced portion. The 0–2 s pre-word noise measures **-87.7 dBFS RMS**.

The prior revision 6 mapped occurrences vary from roughly **95.6–114.0 Hz** median pitch where enough periodic frames were available, so the donor sits inside or close to the existing voice range. Their mapped/context RMS values vary from about **-17.5 to -24.4 dBFS**. The p19 DTW window is invalid for level comparison: it lands mostly on low energy, agrees with the existing zero-confidence `FixedRug` ASR result, and should be re-bounded acoustically before replacement. Opening noise in the five retained takes is roughly **-77 to -91 dBFS RMS**, similar to the donor's quiet background.

The reference is longer than every old DTW-mapped RAG span (old diagnostic spans: 90–370 ms). Revision 6 contained seven occurrences; the current closing revision reduces the implementation target to six. The old spans are not sample-accurate and p19 is demonstrably misplaced, so duration change must be measured from the completed splices rather than inferred from DTW. Rebuild paragraph durations, full narration, captions, cue timing, music ducking and the interactive preview after substitution.

## Production recommendation

Use **direct recorded-word substitution** for all six current occurrences when the priority is guaranteeing the user's recorded phonemes. Start from the conservative donor and find each target's real onset/release in its take; do not use the old DTW interval as a literal cut. Apply short equal-power ramps inside the donor margins and match gain to the surrounding phrase per occurrence. Preserve the donor's pitch and duration on the first pass. If duration must be reduced after human review, compress only the vowel sustain and keep the rhotic onset plus the complete /g/ closure, burst and release unchanged.

Reference-conditioned synthesis may improve sentence prosody, but it does not guarantee the recorded word and must not fall back to another spelling alias. If tried, compare it against the direct donor in a pronunciation review sample and retain the waveform substitution when the generated phonemes differ.

All measurement data and plots are under `output/day9-agentic-rag-video/audio/reference-rag-20261021/analysis/`, including `reference-measurements.json`, `features-5ms.json`, waveform/spectrogram images and local ASR output. Human listening and acceptance remain required before any render/export.
