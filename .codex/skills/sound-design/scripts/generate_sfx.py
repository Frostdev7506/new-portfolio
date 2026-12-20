#!/usr/bin/env python3
"""Generate a deterministic, phone-speaker-friendly 24-sound SFX pack (48 kHz WAV).

Pure Python stdlib — zero external dependencies. Also writes output/shared/sfx/manifest.json.
"""

from __future__ import annotations

import json
import math
import random
import struct
import wave
from pathlib import Path

SAMPLE_RATE = 48000
OUT_DIR = Path("output/shared/sfx")


def clamp(value: float, lo: float = -1.0, hi: float = 1.0) -> float:
    return max(lo, min(hi, value))


def soft_clip(value: float, drive: float = 1.35) -> float:
    return math.tanh(value * drive) / math.tanh(drive)


def write_wav(path: Path, samples: list[float], peak_dbfs: float = -3.0) -> None:
    peak = max((abs(s) for s in samples), default=0.0)
    target = 10.0 ** (peak_dbfs / 20.0)
    gain = (target / peak) if peak > 1e-9 else 1.0

    fade_samples = min(int(0.004 * SAMPLE_RATE), len(samples) // 4)
    pcm = bytearray()
    n = len(samples)
    for i, raw in enumerate(samples):
        env = 1.0
        if fade_samples > 0:
            if i < fade_samples:
                env = i / fade_samples
            elif i >= n - fade_samples:
                env = (n - 1 - i) / fade_samples
        s = clamp(raw * gain * env)
        pcm += struct.pack("<h", int(round(s * 32767.0)))

    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm)


class BiquadBandpass:
    """Constant-skirt bandpass filter for noise shaping and sweeps."""

    def __init__(self) -> None:
        self.x1 = self.x2 = self.y1 = self.y2 = 0.0

    def process(self, x: float, freq: float, q: float) -> float:
        freq = max(40.0, min(freq, SAMPLE_RATE * 0.45))
        w0 = 2.0 * math.pi * freq / SAMPLE_RATE
        alpha = math.sin(w0) / (2.0 * q)
        cos_w0 = math.cos(w0)
        b0 = alpha
        b1 = 0.0
        b2 = -alpha
        a0 = 1.0 + alpha
        a1 = -2.0 * cos_w0
        a2 = 1.0 - alpha

        y = (b0 * x + b1 * self.x1 + b2 * self.x2 - a1 * self.y1 - a2 * self.y2) / a0
        self.x2, self.x1 = self.x1, x
        self.y2, self.y1 = self.y1, y
        return y


# --- UI & Interface ---

def gen_ui_click(rng: random.Random) -> list[float]:
    dur = 0.06
    n = int(dur * SAMPLE_RATE)
    bp = BiquadBandpass()
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        tone = math.sin(2.0 * math.pi * 2100.0 * t) * math.exp(-t * 140.0)
        noise = bp.process(rng.uniform(-1.0, 1.0), 3400.0, 2.2) * math.exp(-t * 220.0)
        out.append(soft_clip(0.7 * tone + 0.55 * noise))
    return out


def gen_ui_toggle() -> list[float]:
    dur = 0.09
    n = int(dur * SAMPLE_RATE)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        if t < 0.035:
            val += math.sin(2.0 * math.pi * 520.0 * t) * math.exp(-t * 110.0)
        if t >= 0.03:
            dt = t - 0.03
            val += 1.15 * math.sin(2.0 * math.pi * 880.0 * dt) * math.exp(-dt * 85.0)
        out.append(soft_clip(val))
    return out


def gen_typing_burst(rng: random.Random) -> list[float]:
    dur = 0.36
    n = int(dur * SAMPLE_RATE)
    hits = [0.0, 0.055, 0.115, 0.175, 0.225, 0.295]
    out = [0.0] * n
    bp = BiquadBandpass()
    for h_idx, h in enumerate(hits):
        start = int(h * SAMPLE_RATE)
        base_f = 1650.0 + (h_idx % 3) * 320.0 + rng.uniform(-90.0, 90.0)
        amp = 0.8 + rng.uniform(-0.15, 0.2)
        for j in range(int(0.038 * SAMPLE_RATE)):
            idx = start + j
            if idx >= n:
                break
            t = j / SAMPLE_RATE
            clack = math.sin(2.0 * math.pi * base_f * t) * math.exp(-t * 220.0)
            body = math.sin(2.0 * math.pi * 340.0 * t) * math.exp(-t * 180.0) * 0.45
            noise = bp.process(rng.uniform(-1.0, 1.0), 2800.0, 2.0) * math.exp(-t * 260.0) * 0.7
            out[idx] += amp * (clack * 0.55 + body + noise)
    return [soft_clip(x, drive=1.4) for x in out]


def gen_notif_ping() -> list[float]:
    dur = 0.28
    n = int(dur * SAMPLE_RATE)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.004) * math.exp(-t * 11.5)
        f1 = 1046.5  # C6
        f2 = 1568.0  # G6 subtle shimmer
        val = (
            0.78 * math.sin(2.0 * math.pi * f1 * t)
            + 0.28 * math.sin(2.0 * math.pi * f2 * t) * math.exp(-t * 9.0)
        )
        out.append(soft_clip(val * env, drive=1.2))
    return out


def gen_camera_shutter(rng: random.Random) -> list[float]:
    dur = 0.11
    n = int(dur * SAMPLE_RATE)
    bp1 = BiquadBandpass()
    bp2 = BiquadBandpass()
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        # Curtain open snap
        val += bp1.process(rng.uniform(-1.0, 1.0), 2600.0, 1.2) * math.exp(-t * 140.0)
        val += 0.5 * math.sin(2.0 * math.pi * 1250.0 * t) * math.exp(-t * 190.0)
        # Curtain close click
        if t >= 0.042:
            dt = t - 0.042
            val += 0.85 * bp2.process(rng.uniform(-1.0, 1.0), 1900.0, 1.5) * math.exp(-dt * 165.0)
        out.append(soft_clip(val, drive=1.6))
    return out


# --- Pops & Reveals ---

def gen_pop(start_hz: float, end_hz: float, dur: float) -> list[float]:
    n = int(dur * SAMPLE_RATE)
    phase = 0.0
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / dur
        freq = start_hz * ((end_hz / start_hz) ** (p ** 0.7))
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        attack = min(1.0, t / 0.005)
        decay = math.exp(-t * (18.0 / (dur / 0.11)))
        body = math.sin(phase) + 0.25 * math.sin(2.0 * phase)
        out.append(soft_clip(body * attack * decay))
    return out


def gen_bubble_bloop() -> list[float]:
    dur = 0.13
    n = int(dur * SAMPLE_RATE)
    phase = 0.0
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / dur
        freq = 240.0 * ((760.0 / 240.0) ** (p ** 0.65))
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        env = min(1.0, t / 0.007) * math.exp(-t * 16.0)
        out.append(soft_clip(math.sin(phase) * env, drive=1.2))
    return out


def gen_slide_tick(rng: random.Random) -> list[float]:
    dur = 0.05
    n = int(dur * SAMPLE_RATE)
    bp = BiquadBandpass()
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        snap = bp.process(rng.uniform(-1.0, 1.0), 4200.0, 2.8) * math.exp(-t * 240.0)
        ping = math.sin(2.0 * math.pi * 1500.0 * t) * math.exp(-t * 190.0) * 0.55
        out.append(soft_clip(snap + ping, drive=1.3))
    return out


# --- Transitions ---

def gen_whoosh(rng: random.Random, dur: float, f_low: float, f_high: float, q: float, peak_pos: float) -> list[float]:
    n = int(dur * SAMPLE_RATE)
    bp1 = BiquadBandpass()
    bp2 = BiquadBandpass()
    out = []
    for i in range(n):
        p = i / (n - 1)
        if p < peak_pos:
            env = math.sin((p / peak_pos) * (math.pi / 2.0)) ** 1.6
        else:
            env = math.cos(((p - peak_pos) / (1.0 - peak_pos)) * (math.pi / 2.0)) ** 2.0
        freq = f_low * ((f_high / f_low) ** (p ** 0.9))
        noise = rng.uniform(-1.0, 1.0)
        air = bp1.process(noise, freq, q)
        mid = bp2.process(noise, freq * 0.45, q * 0.8) * 0.55
        out.append(soft_clip((air + mid) * env, drive=1.5))
    return out


def gen_swish_reverse(rng: random.Random) -> list[float]:
    # Sharp pull-in ending right at peak for snappy rewind/transition-in
    samples = gen_whoosh(rng, 0.24, 300.0, 3800.0, 1.7, 0.86)
    return samples


# --- Tension & Impacts ---

def gen_riser(rng: random.Random, dur: float) -> list[float]:
    n = int(dur * SAMPLE_RATE)
    bp = BiquadBandpass()
    phase = 0.0
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / dur
        env = (p ** 2.2) * (1.0 if p < 0.94 else (1.0 - p) / 0.06)
        freq = 160.0 * ((1400.0 / 160.0) ** p)
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        sheen = bp.process(rng.uniform(-1.0, 1.0), 420.0 * ((4800.0 / 420.0) ** p), 3.0)
        tonal = 0.45 * math.sin(phase) + 0.18 * math.sin(1.5 * phase)
        out.append(soft_clip((tonal + 0.9 * sheen) * env, drive=1.4))
    return out


def gen_impact(rng: random.Random, dur: float, f_start: float, f_end: float, decay_low: float, boom: float) -> list[float]:
    n = int(dur * SAMPLE_RATE)
    bp = BiquadBandpass()
    phase = 0.0
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = f_end + (f_start - f_end) * math.exp(-t * 24.0)
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        low_body = math.sin(phase) * math.exp(-t * decay_low)
        mid_punch = math.sin(2.0 * phase) * (0.45 + 0.1 * boom) * math.exp(-t * (decay_low * 1.55))
        harmonic = math.sin(3.0 * phase) * 0.18 * math.exp(-t * (decay_low * 2.1))
        transient = bp.process(rng.uniform(-1.0, 1.0), 1150.0, 1.25) * 0.9 * math.exp(-t * 50.0)
        attack = min(1.0, t / 0.002)
        out.append(soft_clip((low_body + mid_punch + harmonic + transient) * attack, drive=1.85))
    return out


# --- Feedback & Comedy / Meme Accents ---

def gen_chime_success() -> list[float]:
    dur = 0.45
    n = int(dur * SAMPLE_RATE)
    notes = [(0.0, 659.25), (0.095, 987.77)]  # E5 -> B5
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        for start, freq in notes:
            dt = t - start
            if dt >= 0.0:
                env = min(1.0, dt / 0.006) * math.exp(-dt * 8.5)
                val += env * (
                    0.72 * math.sin(2.0 * math.pi * freq * dt)
                    + 0.22 * math.sin(2.0 * math.pi * freq * 2.0 * dt) * math.exp(-dt * 6.0)
                    + 0.08 * math.sin(2.0 * math.pi * freq * 3.0 * dt) * math.exp(-dt * 10.0)
                )
        out.append(soft_clip(val * 0.8, drive=1.2))
    return out


def gen_ding_idea() -> list[float]:
    dur = 0.52
    n = int(dur * SAMPLE_RATE)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.003) * math.exp(-t * 6.5)
        f = 1318.5  # E6 bell
        val = (
            0.70 * math.sin(2.0 * math.pi * f * t)
            + 0.28 * math.sin(2.0 * math.pi * f * 2.01 * t) * math.exp(-t * 8.0)
            + 0.14 * math.sin(2.0 * math.pi * f * 3.02 * t) * math.exp(-t * 14.0)
        )
        out.append(soft_clip(val * env, drive=1.2))
    return out


def gen_error_buzz() -> list[float]:
    dur = 0.24
    n = int(dur * SAMPLE_RATE)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        gate = 1.0 if (t < 0.095 or 0.125 <= t < 0.23) else 0.0
        env = gate * math.exp(-((t % 0.125) * 8.0))
        # Saw-like low-mid buzz audible on phone speakers
        f = 155.0 if t < 0.125 else 138.0
        val = (
            0.6 * math.sin(2.0 * math.pi * f * t)
            + 0.4 * math.sin(2.0 * math.pi * f * 2.0 * t)
            + 0.25 * math.sin(2.0 * math.pi * f * 3.0 * t)
            + 0.15 * math.sin(2.0 * math.pi * f * 4.0 * t)
        )
        out.append(soft_clip(val * env, drive=1.6))
    return out


def gen_record_scratch(rng: random.Random) -> list[float]:
    dur = 0.28
    n = int(dur * SAMPLE_RATE)
    bp = BiquadBandpass()
    phase = 0.0
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / dur
        # Quick wobble up then sharp brake down
        if p < 0.25:
            freq = 520.0 + 980.0 * (p / 0.25)
        else:
            q = (p - 0.25) / 0.75
            freq = 1500.0 * ((95.0 / 1500.0) ** (q ** 0.85))
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        scrape = bp.process(rng.uniform(-1.0, 1.0), max(220.0, freq * 1.4), 2.5)
        tone = math.sin(phase) + 0.35 * math.sin(2.0 * phase)
        env = min(1.0, t / 0.008) * (1.0 - p ** 2.6)
        out.append(soft_clip((0.65 * tone + 0.75 * scrape) * env, drive=2.0))
    return out


def gen_drum_rimshot(rng: random.Random) -> list[float]:
    dur = 0.52
    n = int(dur * SAMPLE_RATE)
    bp = BiquadBandpass()
    out = [0.0] * n
    hits = [
        (0.0, "snare"),
        (0.145, "snare"),
        (0.28, "crash"),
    ]
    for start_s, kind in hits:
        start = int(start_s * SAMPLE_RATE)
        length = int((0.12 if kind == "snare" else 0.24) * SAMPLE_RATE)
        for j in range(length):
            idx = start + j
            if idx >= n:
                break
            t = j / SAMPLE_RATE
            if kind == "snare":
                tone = math.sin(2.0 * math.pi * (210.0 * math.exp(-t * 16.0) + 120.0) * t) * math.exp(-t * 32.0)
                snap = bp.process(rng.uniform(-1.0, 1.0), 2300.0, 1.2) * math.exp(-t * 45.0)
                out[idx] += 0.85 * (tone * 0.75 + snap * 0.85)
            else:
                shimmer = bp.process(rng.uniform(-1.0, 1.0), 5400.0, 0.75) * math.exp(-t * 10.5)
                ring = math.sin(2.0 * math.pi * 440.0 * t) * math.exp(-t * 18.0) * 0.25
                out[idx] += 0.9 * (shimmer + ring)
    return [soft_clip(x, drive=1.6) for x in out]


# --- Tech & Glitch ---

def gen_glitch_short(rng: random.Random) -> list[float]:
    dur = 0.18
    n = int(dur * SAMPLE_RATE)
    out = []
    hold = 0.0
    step = 18
    freq = 640.0
    for i in range(n):
        t = i / SAMPLE_RATE
        if i % 1200 == 0:
            freq = rng.choice([220.0, 410.0, 680.0, 1180.0, 1920.0])
            step = rng.choice([8, 16, 28, 42])
        if i % step == 0:
            raw = math.sin(2.0 * math.pi * freq * t) + 0.45 * rng.uniform(-1.0, 1.0)
            hold = round(clamp(raw) * 5.0) / 5.0  # bitcrush steps
        gate = 0.0 if (0.075 < t < 0.095) else 1.0
        out.append(soft_clip(hold * gate * (1.0 - (t / dur) ** 3.0), drive=1.5))
    return out


def gen_cyber_scan(rng: random.Random) -> list[float]:
    dur = 0.34
    n = int(dur * SAMPLE_RATE)
    bp = BiquadBandpass()
    phase = 0.0
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / dur
        lfo = math.sin(2.0 * math.pi * 24.0 * t)
        freq = 380.0 + 1850.0 * p + 220.0 * lfo
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        env = math.sin(math.pi * p) ** 0.75
        air = bp.process(rng.uniform(-1.0, 1.0), max(240.0, freq), 3.2) * 0.45
        out.append(soft_clip((0.6 * math.sin(phase) + air) * env, drive=1.3))
    return out


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    rng = random.Random(20261220)

    specs: list[tuple[str, str, str, list[float], float]] = [
        # (filename, category, use_for, samples, peak_dbfs)
        ("ui-click.wav", "UI", "Button press, toggle tap, cursor click", gen_ui_click(rng), -6.0),
        ("ui-toggle.wav", "UI", "Mode switch, setting on/off", gen_ui_toggle(), -5.5),
        ("typing-burst.wav", "UI", "Prompt/code/terminal typing moment", gen_typing_burst(rng), -5.0),
        ("notif-ping.wav", "UI", "Notification, incoming message, alert", gen_notif_ping(), -5.0),
        ("camera-shutter.wav", "UI", "Real screenshot, Reddit comment, receipt reveal", gen_camera_shutter(rng), -4.5),

        ("pop-soft.wav", "Pop / Reveal", "Card, label, or icon pop-in", gen_pop(540.0, 180.0, 0.11), -4.5),
        ("pop-bright.wav", "Pop / Reveal", "Badge, stat, or highlight reveal", gen_pop(880.0, 320.0, 0.09), -4.5),
        ("bubble-bloop.wav", "Pop / Reveal", "Thought bubble or small diagram node", gen_bubble_bloop(), -5.0),
        ("slide-tick.wav", "Pop / Reveal", "Counter step, list item, bullet reveal", gen_slide_tick(rng), -6.0),

        ("whoosh-soft.wav", "Transition", "Smooth slide or gentle scene swap", gen_whoosh(rng, 0.28, 320.0, 2600.0, 1.8, 0.48), -5.0),
        ("whoosh-fast.wav", "Transition", "Whip cut, fast zoom, kinetic move", gen_whoosh(rng, 0.18, 420.0, 4200.0, 1.6, 0.42), -4.0),
        ("whoosh-deep.wav", "Transition", "Heavy full-screen chapter/section change", gen_whoosh(rng, 0.38, 180.0, 1900.0, 1.4, 0.46), -3.5),
        ("swish-reverse.wav", "Transition", "Pull-in, rewind, or flash-back snap", gen_swish_reverse(rng), -4.5),

        ("riser-tension.wav", "Tension / Impact", "0.9s build-up leading into a big reveal", gen_riser(rng, 0.90), -5.0),
        ("riser-short.wav", "Tension / Impact", "0.45s quick lift into a stat or punchline", gen_riser(rng, 0.45), -5.0),
        ("impact-punch.wav", "Tension / Impact", "Phone-tuned reveal landing or verdict hit", gen_impact(rng, 0.32, 195.0, 58.0, 11.5, 0.0), -2.5),
        ("impact-boom.wav", "Tension / Impact", "Heavier twist, warning, or dramatic problem hit", gen_impact(rng, 0.55, 165.0, 46.0, 7.0, 1.0), -2.5),

        ("chime-success.wav", "Feedback / Comedy", "Solution works, correct answer, takeaway landed", gen_chime_success(), -4.5),
        ("ding-idea.wav", "Feedback / Comedy", "Lightbulb moment, clever trick or insight", gen_ding_idea(), -4.5),
        ("error-buzz.wav", "Feedback / Comedy", "Bug, wrong approach, hallucination, fail", gen_error_buzz(), -4.5),
        ("record-scratch.wav", "Feedback / Comedy", "Wait-a-second twist or joke interruption", gen_record_scratch(rng), -4.0),
        ("drum-rimshot.wav", "Feedback / Comedy", "Ba-dum comedic punchline or meme beat", gen_drum_rimshot(rng), -4.0),

        ("glitch-short.wav", "Tech / Glitch", "Broken output, crash, AI glitch stutter", gen_glitch_short(rng), -4.5),
        ("cyber-scan.wav", "Tech / Glitch", "Searching, RAG lookup, scanning docs", gen_cyber_scan(rng), -5.0),
    ]

    manifest_items = []
    for name, category, use_for, samples, peak_db in specs:
        path = OUT_DIR / name
        write_wav(path, samples, peak_dbfs=peak_db)
        dur = round(len(samples) / SAMPLE_RATE, 3)
        manifest_items.append({
            "file": f"output/shared/sfx/{name}",
            "category": category,
            "duration_seconds": dur,
            "peak_dbfs": peak_db,
            "use_for": use_for,
        })
        print(f"wrote {path} ({dur:.3f}s, {category})")

    manifest_path = OUT_DIR / "manifest.json"
    manifest_path.write_text(json.dumps({
        "collection": "starter-sfx-pack",
        "sample_rate": SAMPLE_RATE,
        "channels": 1,
        "license": "Generated in-repo (zero third-party rights risk)",
        "assets": manifest_items,
    }, indent=2) + "\n")
    print(f"wrote {manifest_path} ({len(manifest_items)} sounds)")


if __name__ == "__main__":
    main()
