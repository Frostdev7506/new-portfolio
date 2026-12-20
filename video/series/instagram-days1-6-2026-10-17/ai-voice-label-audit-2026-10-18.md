# Day 6 AI voice and label audit — 18 October 2026

## Question and conclusion

This note checks whether the exact Day 6 narration has a documented Qwen/MLX watermark or provenance marker, and whether an audio detector could reliably establish that it is human or AI-generated.

The Day 6 narration is known to be synthetic from the retained first-party production record: it was generated locally by cloning the creator's voice with `mlx-community/Qwen3-TTS-12Hz-0.6B-Base-8bit`, model revision `50f45ef0047cde7e84c2ef04326acb8ada2436a7`, through `mlx-audio==0.5.9`. The current v4 narration used by the published v5 edit is an 88.480-second, mono, 24 kHz PCM WAV with SHA-256 `df5b5cc4aba01277d6aa2774c7e951e9c21e3d9c690a300ad281431c1ddbf497`. This provenance establishes how the audio was made without relying on a detector.

No watermark or C2PA/provenance mechanism was found in the official Qwen3-TTS documentation, technical report, exact converted-model repository files, or the relevant Qwen/output paths in the official MLX Audio 0.5.9 source distribution reviewed on 18 October 2026. That finding means **no watermark is documented in the reviewed sources**. It does **not** prove that the output is unwatermarked, fingerprint-free or undetectable. A learned signal or model-specific acoustic fingerprint could exist without being described by those terms or exposed as an explicit post-processing step.

No available detector can turn this clip into proof of human or synthetic origin. A detector can return a score under its own model and test conditions. NIST reports that synthetic-audio detection varies with detector, evaluation set, preprocessing and generator; performance degrades in open-set conditions involving generators the detector did not see and with real-world noise. For this clip, the retained generation record is stronger evidence than a detector prediction.

## Exact generation and file evidence

- The original generation manifest identifies the exact model, revision and runtime, records `scope: Local inference; no voice sample upload`, and marks the assembled narration `synthetic: true`.
- The v4 generator uses the same local model path and voice-cloning workflow. The final narration file is `day6-context-remotion/public/audio/day6-narration-v4.wav` under the retained Day 6 workspace.
- The final WAV contains a normal RIFF `fmt ` chunk and `data` chunk only, with no trailing bytes. `ffprobe` reports no tags.
- The local wrapper calls the model's generation API and writes PCM audio. The generator, assembler and mixer contain no explicit watermark, C2PA, content-credential or provenance-embedding operation.
- These container observations rule out an obvious WAV metadata tag in the retained narration. They cannot rule out an imperceptible signal-level watermark or statistical model fingerprint.
- The exact MP4 uploaded to Instagram was removed after verified publication under the approved cleanup workflow, so its current binary payload cannot be inspected. Historical export inspection found generic Remotion/encoder metadata, not Qwen attribution, but that is not a substitute for inspecting the deleted upload file.
- Instagram's live label information identified the Day 6 label as creator-added rather than as a platform detection result. The label's presence therefore does not demonstrate that Instagram detected Qwen audio. Account/UI state after any later edit belongs in the publication record and is intentionally not inferred here.

## What the official Qwen and MLX sources establish

The [Qwen3-TTS technical report](https://arxiv.org/abs/2601.15621) and [official Qwen3-TTS repository](https://github.com/QwenLM/Qwen3-TTS) describe the 0.6B Base model as a voice-cloning model. The official model documentation says the Base checkpoint can rapidly clone a voice from supplied audio. These sources document synthesis and voice cloning; they do not document a watermark, content credential, C2PA assertion or detector for generated output.

The exact [MLX-converted model revision](https://huggingface.co/mlx-community/Qwen3-TTS-12Hz-0.6B-Base-8bit/tree/50f45ef0047cde7e84c2ef04326acb8ada2436a7) contains the model weights, generation/model configuration, tokenizer files and model card. A review of its text/configuration files found no watermark, C2PA, content-credential or provenance setting. Weight files cannot be meaningfully cleared of an undisclosed learned watermark merely by searching their filenames or surrounding configuration, so this is limited evidence.

The official [MLX Audio 0.5.9 package](https://pypi.org/project/mlx-audio/0.5.9/) was checked from PyPI's source distribution, SHA-256 `ad2862464d2d5b8ab4b9394a226d044e7022da594329427ef16ca8e93c08e6b5`. The Qwen3-TTS implementation, audio writer and package README contain no explicit watermark, C2PA, content-credential or provenance implementation. This source review covers the runtime's visible generation and file-writing path, not every possible behavior encoded in model weights.

## Why a detector cannot provide proof

NIST's September 2024 [overview of technical approaches to synthetic-content transparency](https://www.nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content) states that synthetic-audio detection performance varies by method, dataset, preprocessing and generation method. It highlights open-set failures on previously unseen generators and degradation from real-world conditions; reported accuracy ranged from roughly 50% to above 90% depending on the evaluation. That range describes classifiers, not a universal authenticity test.

Meta's [February 2024 labeling announcement](https://about.fb.com/news/2024/02/labeling-ai-generated-images-on-facebook-instagram-and-threads/) stated that audio and video generators did not yet include detectable industry signals at the same scale as image generators and that it was not possible to identify all AI-generated content. Meta therefore introduced self-disclosure for realistic-sounding digitally created or altered audio. Meta's [current 2026 description](https://about.fb.com/news/2026/02/meta-prepares-for-2026-us-midterms/) says it uses industry standards and technology to help identify AI-created or edited content while still requiring disclosure for realistic-sounding synthetic audio. Neither source offers a public detector that can certify an individual clip as human or synthetic.

No detector was run in this audit. Uploading the private narration or voice reference to an external detection service was outside scope and would not have produced ground truth. A local detector result would still need a documented operating threshold, Qwen3-TTS coverage, false-positive/false-negative rates and robustness after mixing and Instagram transcoding before it could support even a limited probabilistic claim.

## Practical interpretation

1. The audio is synthetic because the retained production process generated it with a voice-cloning TTS model. The fact that it imitates the creator's own voice does not make the waveform a human recording.
2. The reviewed official sources provide no documented Qwen/MLX watermark that explains or guarantees platform detection.
3. `No documented watermark` must not be restated as `proven unwatermarked`, `undetectable`, or `safe from automated labeling`.
4. A detector score cannot reverse the known provenance or establish a policy exemption. Meta's published rule is based on realistic-sounding audio being digitally created or altered, not on whether a detector succeeds.
5. The creator-added Instagram label and the locally retained truthful caption are separate disclosure surfaces. Any decision about the current Instagram switch should be recorded as a user-directed platform edit, not as evidence that the audio was human or that Meta classified it incorrectly.

## Source provenance and review limits

Sources were accessed on **18 October 2026**. Primary sources used were Qwen's official repository/model report, the exact Hugging Face model revision, the official PyPI source distribution for MLX Audio 0.5.9, NIST's synthetic-content report and Meta's own labeling policy announcements. No model was installed, no private audio was uploaded, no account setting was changed and no evasion or metadata-stripping procedure was tested or documented.


## Parent live verification and requested edits — 18 October 2026

The signed-in Day 6 Reel [DemKc1lAbcM](https://www.instagram.com/reel/DemKc1lAbcM/) explicitly attributed its label to the creator: “jareenforthewin added an AI label to this content.” The user then requested no visible AI label and explicitly requested removing the generated-voice sentence from the caption. The parent switched **Add AI label** off, saved, and reloaded the permalink. It no longer showed an AI content label. Reopening Edit confirmed the switch remained off.

The parent removed only “Voice-over generated locally from my own voice.” from the caption, saved and reloaded again. The refreshed page retained the technical explanation, music/B-roll credits and hashtags, while neither the AI label nor the sentence was present. The media itself was not changed. The exact current caption is [saved separately](day6-caption-current-2026-10-18.txt); [publication.json](publication.json) records this dated amendment while preserving prior state in its edit history.

This is a verified user-directed metadata edit, not an inference that the audio is human, an exemption from Meta’s published disclosure wording, or a guarantee against future labeling. No detector was run and no private audio was uploaded. Proof remains outside the repository at `/Users/neeraj/.codex/visualizations/2026/10/17/01a14ae0-3bee-7303-894d-ef4dae882db0/instagram/day6-caption-updated-2026-10-18.png`.
