# Day 9 revision 9 audio production

21 October 2026. **Canonical script revision 9, full natural audio revision 10.** This is the current audio record for the exact approved 20-paragraph narration in `script.md` (`eac636d7d4387df14c194a269bb265c98a53c9a312747f8d33f845fcee341a60`).

## Current delivery

- **250 canonical words, 20 fresh continuous takes and nine contextual RAG occurrences.** Every paragraph was regenerated; no prior take appears in the current manifest.
- Actual duration **121.350s**, body **119.150s**, separate Day 10 card **119.150–121.350s**.
- Local `mlx-community/Qwen3-TTS-12Hz-0.6B-Base-8bit` in the approved series voice, model revision `50f45ef0047cde7e84c2ef04326acb8ada2436a7`.
- Fresh deterministic seeds **2910–2929**, temperature **0.7**, receipts recording effective repetition penalty **1.5**, speed **1**, and no pitch processing or time stretching. Generation ran locally with Hugging Face and Transformers offline modes enabled.
- Generation mode is `continuous-tts`, `fullRegeneration` is `true`, and `outputWordSplices` is `false`. No take contains `baseTake`, `alignmentOverride` or pronunciation-edit metadata.
- The supplied `recording-0843-cleaned-2.wav` (`b4134ec84ce2161691aac806975936b89dad7e046062f4adf5ce5940783708ce`) is used only as pronunciation conditioning. The approved series reference and isolated RAG guide are joined with 0.3s silence for the prompt (`ae8f8ba5ad43e9a21e3d5a2b844907534436bda41bde82353b025d751ad19b64`). Contextual synthesis uses lowercase `rag`; canonical writing and captions remain **RAG**. No samples from the guide appear in the output.
- Current generation manifest SHA-256: `0754800bb16a23cdf183f81b46ab0882b819d6d49f042e5c1e3c801d3b01d0e6`.

| Asset | Duration | Format | SHA-256 |
| --- | ---: | --- | --- |
| `public/audio/narration.wav` | 121.350s | 24000 Hz / mono PCM16 | `dd8f7e719b56bd64027f29b174bcc1b51ec9d974d154ddf49c0c30eb3ffb4770` |
| `public/audio/narration-body.wav` | 119.150s | 24000 Hz / mono PCM16 | `d980b60ff0ca1c9936f20f86d9d020805ce4010e17e792861057392715082ed3` |
| `public/audio/cta-day10.wav` | 2.200s | 24000 Hz / mono PCM16 | `35dca7ed65b540731be2cfa0c129f30762c266a1e0218b9344f7287d5ea1c742` |
| `public/audio/rag-context-review.wav` | 36.520s | 24000 Hz / mono PCM16 | `cfc691a7fc72b7b7a073d96a2324b383ca2afe585cbe164a60b081f0a3e5115f` |
| `public/audio/music.wav` | 121.350s | 48000 Hz / stereo PCM16 | `0cf51dabf2d73d485fb7e2ad68c073fa5e173cacbbe93cc13b85350323234234` |
| `public/audio/mix-preview.wav` | 121.350s | 48000 Hz / stereo PCM16 | `711703e430924af178912a0c2557c8f95ac20f0596595ab8642652285a457fe6` |

The normal paragraph gap is **0.24s**. Reaction holds add 2.2s after paragraphs 1, 5, 6 and 11, producing measured **2.44s** gaps. The hold after paragraph 15 adds 2.5s, producing a measured **2.74s** gap. These pauses accommodate the five reaction cuts without changing narration speed.

The Sleepy Cat bed is rebuilt to the full 121.350s duration with 10ms RMS voice detection, 0.046 speech gain, 0.085 gap gain, a 0.7s fade-in and 1.1s fade-out. Objective measurements are:

| Track | Integrated loudness | Loudness range | True peak |
| --- | ---: | ---: | ---: |
| Narration | −22.1 LUFS | 7.6 LU | −1.6 dBFS |
| Mixed preview | −22.9 LUFS | 7.6 LU | −4.6 dBFS |

## Alignment and verification

Local unhinted whisper.cpp small.en with DTW maps recognition to all 250 canonical words. The mapped intervals are positive and monotonic, but remain approximate acoustic guidance rather than sample-accurate phoneme boundaries. Raw ASR and its exact-token ratios are diagnostics only; they do not establish pronunciation quality, speaker likeness or naturalness.

The mean exact-token ratio is **0.927** and the minimum is **0.636**. Priority points for human listening are:

- p12: ASR heard “drawbox … all hands nodes” for “Dropbox Dash … all-hands notes.”
- p00 and p03: ASR heard “Agenic” for “Agentic.”
- p15: ASR heard “authentic” for “agentic.”
- p17: ASR heard “a genetic” for “agentic.”

`RAG` itself was generally recognized in these diagnostics. The substitutions above must not be treated as audio failures without listening to the source takes.

`data/verification.json` reports **passed-listening-pending**. It verifies revision 9 canonical parity, 20 unique fresh take hashes, seeds 2910–2929, 250 captions, nine natural-context RAG timings, audio headers and durations, the five exact reaction gaps, the protected music source, timeline parity, and the no-splice/no-pitch/no-time-stretch contract. Timeline input SHA-256 is `12bf8bbb4e02cba10830f25e12f7fbdc02f4838fe5de0c1be800804c89ea285b`.

**Human listening and user acceptance remain pending.** Review p12 and the agentic pronunciations in p00, p03, p15 and p17 in both the raw narration and mixed preview. No video has been rendered or exported; the user must review the interactive preview and explicitly request a render.

## Historical revision 8 / audio revision 9

The superseded revision used 18 fresh takes, 223 words, seven RAG occurrences and a 108.910s mix with seeds 1910–1927. Its complete generation manifest is preserved at `output/day9-agentic-rag-video/audio/manifest-history/generation-manifest-canonical-8-audio-9-b4cbb41ede13.json`. Revision 8 narration, timings, captions and hashes must not be presented as the current delivery.
