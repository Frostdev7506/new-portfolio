# Voice reference comparison — 25 October 2026

User supplied `/Users/neeraj/Downloads/recording-1400-cleaned.wav` to improve own-voice cloning. Source is 229.38s, mono 48kHz PCM16, peak -1.50 dBFS. File decoded successfully. These measurements do not establish audible cleanliness or likeness.

Local whisper.cpp small.en CPU transcription is in `transcript.txt` and `transcript.json`; it is an unreviewed machine transcript. The Metal transcription attempt failed to allocate a buffer; CPU fallback completed.

`new-reference.wav` is an unprocessed 18.40–37.44s excerpt, resampled to 24kHz, with its corresponding machine transcript in `compare.py`. Acoustic sentence boundaries and exact reference transcription still need listening review.

`compare.py` generated the same 25-word test with the retained Qwen3-TTS 1.7B Base 8-bit model and MLX Audio environment, once with the existing Day 5 reference and once with the new excerpt. Same seed 4200 and sampling settings. This is reference conditioning, not model training. All audio remained local. Model/generated hashes, reference transcripts and output durations are in `comparison.json`. Existing episode files were not edited.

Listen to `old-reference-matched.wav` and `new-reference-matched.wav`. `match_levels.py` applies constant gain to match active-speech RMS at -20dBFS; no pitch or speed processing. `level-checks.json` confirms finite samples and zero clipped samples. Durations differ because the model chose different delivery timing.

User review must judge speaker likeness, accent, cadence, naturalness and pronunciation. No subjective listening or likeness improvement is claimed. No video was rendered or exported.
