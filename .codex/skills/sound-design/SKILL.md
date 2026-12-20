---
name: sound-design
description: Local, zero-dependency sound design and loudness mastering for short-form videos. Use when adding SFX, mixing voiceover with music, fixing quiet/muddy/flat audio, or mastering exports to YouTube Shorts / Reels targets (-14 LUFS, -1.0 dBTP) with FFmpeg.
---

# Sound design & mastering

Repo-local workflow for punchy, phone-speaker-ready short-form audio. No external APIs or paid assets required.

## Hierarchy & targets

Always mix in this priority order: **Voiceover > Key SFX > Music bed > Ambience**.

| Metric | Target | Why |
| --- | --- | --- |
| Integrated loudness | **`-14.0 LUFS` (±0.5)** | YouTube Shorts / Reels turns loud videos down, never turns quiet ones up |
| True peak ceiling | **`-1.0 dBTP`** | Prevents inter-sample clipping after AAC/Opus transcoding |
| Loudness range (LRA) | **`4–9 LU`** | Keeps narration audible on phones without exhausting compression |
| Format | **`48 kHz` stereo** | Matches video delivery cleanly without resampling artifacts |

## Sound design rules for Shorts

1. **Phone-speaker rule:** small speakers roll off below `80–100 Hz`. Never rely on sub-bass alone—pair low thuds with mid-range punch (`180 Hz–3 kHz`).
2. **Restraint over spam:** place SFX on meaningful reveals, state changes, and transitions—not on every single cut or caption word.
3. **Layer reveals:** for a big moment, stack `riser-tension` (leading in) → `whoosh-fast` (on the move) → `impact-punch` (exact reveal frame).
4. **Use silence:** drop music completely for `0.2–0.6s` right before a punchline or key takeaway so attention resets.
5. **Voice-first ducking:** dip music `-4 dB` to `-7 dB` under speech with smooth attack/release. Keep music subtle enough that every consonant stays crisp on a phone at 50% volume.
6. **Avoid double-processing:** generate/keep clean raw narration; apply high-pass (`80 Hz`) and cleanup only if rumble or noise is present.

## Shared starter SFX (`output/shared/sfx/`)

24 deterministic `48 kHz` mono WAVs across UI, Pop/Reveal, Transition, Tension/Impact, Feedback/Comedy, and Tech/Glitch. See [`output/shared/ASSETS.md`](../../../output/shared/ASSETS.md) for the complete list of SFX, music, memes, voice, and fonts.

Regenerate SFX or the master catalog anytime with:

```bash
python3 .codex/skills/sound-design/scripts/generate_sfx.py
python3 .codex/skills/sound-design/scripts/build_asset_catalog.py
```

Place SFX roughly **`-10 dB` to `-18 dB` below voice peak** depending on intensity (UI clicks quieter, reveal impacts punchier).

## Two-pass FFmpeg mastering

Always use **two-pass** EBU R128 `loudnorm`—single-pass mode pumps on short clips.

### Master a finished mix (voice + music + SFX)

```bash
python3 .codex/skills/sound-design/scripts/master_audio.py \
  --input path/to/mix.wav \
  --output path/to/master.wav
```

### Mix voiceover + ducked background music, then master

```bash
python3 .codex/skills/sound-design/scripts/master_audio.py \
  --input path/to/voice.wav \
  --music output/shared/music/sleepy-cat-source.mp3 \
  --music-volume 0.20 \
  --highpass 80 \
  --output path/to/master.wav
```

The script runs pass 1 to measure exact `I / TP / LRA / thresh / offset`, applies linear pass 2 `loudnorm`, and prints the **verified output measurements** as JSON to paste into the episode README.

## Verification

- Record actual measured `I` (LUFS), `TP` (dBTP), and `LRA` (LU) from the final encoded file—not just the pre-encode WAV.
- Check first/last word clipping and ensure the final audio tail isn't cut off.
- If the environment has no audio playback, mark subjective listening checks as `Unverified — no audio playback` and keep the objective measurements above.
