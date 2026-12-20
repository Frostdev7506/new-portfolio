# Day 6 — Local voice-model research

**17 October 2026 · research and first local generation**

The user explicitly continued the local own-voice narration experiment on an Apple Silicon Mac with 16 GB unified memory. The selected baseline is **Qwen3-TTS-12Hz-0.6B-Base-8bit through MLX Audio**. Both model weight files passed SHA-256 verification, and the first complete synthetic narration is generated. A **14.69-second reference from the user's Day 5 recording**, with a matching transcript, conditions the voice locally. Reference audio and transcript remain local; neither is reproduced here. Existing approved narration and exports remain protected. The alternatives below were researched without downloading their weights.

## What the quality evidence supports

Qwen's original, developer-reported Base-model results are mixed:

| English evaluation | 12Hz 0.6B Base | 12Hz 1.7B Base | Direction |
| --- | ---: | ---: | --- |
| Seed-TTS word error rate | 1.32 | 1.24 | Lower is better |
| Multilingual test: word error rate | 0.836 | 0.934 | Lower is better |
| Multilingual test: speaker similarity | 0.829 | 0.775 | Higher is better |

The larger model improves Seed intelligibility but loses on the other English measures. These tests used **bfloat16**, not our MLX 8-bit conversion. They do not establish likeness, naturalness or Indian English performance for this speaker. Treat **1.7B as a comparison candidate, not a guaranteed quality upgrade**. [Official evaluation](https://github.com/QwenLM/Qwen3-TTS#evaluation)

Use the **Base** model for reference-voice cloning, with accurate reference text. Qwen warns that speaker-embedding-only mode can reduce cloning quality. CustomVoice supplies preset voices. Qwen's original Base weights are Apache-2.0. [Model and cloning instructions](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base)

## Two alternatives

- **Chatterbox Turbo:** English-focused, 350M, reference-voice cloning and expressive tags. Its published preference/naturalness comparisons do not establish superiority over Qwen or likeness for this speaker. Original weights are **MIT**. A [documented MLX conversion](https://huggingface.co/mlx-community/chatterbox-turbo-fp16) makes it a useful contrasting candidate; preserve upstream provenance despite differing conversion licence metadata. [Official model](https://huggingface.co/ResembleAI/chatterbox-turbo)
- **F5-TTS:** flow-matching synthesis with reference audio/text and chunked inference. The upstream-linked [MLX implementation](https://github.com/lucasnewman/f5-tts-mlx) supports 4/8-bit models. Code is MIT, but official pretrained weights are **CC-BY-NC-4.0**; therefore this is not the default for potentially commercial videos. [Official implementation and licence](https://github.com/SWivid/F5-TTS#license)

MLX availability establishes an implementation route, not measured speed or memory fit. The [1.7B 8-bit conversion](https://huggingface.co/mlx-community/Qwen3-TTS-12Hz-1.7B-Base-8bit) lists about 3.1 GB of files; runtime memory also includes working state and other applications.

## Newer releases checked

Checked **17 October 2026**: [Fish Drama 3](https://arxiv.org/abs/2610.18010), released 13 October, adds directed performances and revisions with 35B total/3B active parameters. Its [unofficial MLX conversion author](https://huggingface.co/mlx-community/fish-audio-drama-3-4bit) reports about **26 GB peak memory**: this route does not fit 16 GB, despite the smaller active count. [Fish S2 Pro](https://huggingface.co/fishaudio/s2-pro), March 2026, offers expressive control at roughly 5B parameters, but commercial use requires a separate licence. [MOSS-TTS-Nano](https://github.com/OpenMOSS/MOSS-TTS-Nano), released 10 April with MLX support announced 6 May, prioritizes 100M size and CPU deployment; those efficiency claims do not establish superior voice likeness. These checks leave Qwen as a practical baseline, **not an exhaustive or proven best-quality choice**. No additional models or user audio were downloaded/uploaded for this check.

## Measured local result

The five sections total **64.960 seconds** after four 180 ms joins. Generation took approximately **78.6 seconds**, excluding model loading and download, with a reported **8.72 GB peak MLX allocation**. No section reached its token limit. The assembled preview measures **−20.5 LUFS**, **4.1 LU loudness range** and **−1.0 dB true peak**, with no clipped samples. A 5 ms endpoint taper addresses one measured discontinuity; no speed or pitch adjustment was applied. See the [episode record](README.md) for the current audio and verification files.

These results establish that this model runs locally on this Mac. They do not establish optimal quality, voice likeness or accent fidelity. Compare likeness/accent, exact words, cadence and artifacts separately; review voice alone at comparable loudness. ASR accuracy cannot establish naturalness. Subjective listening remains pending. Muted visuals and narration/motion synchronization are not applicable to this audio-only preview.
