#!/usr/bin/env python3
"""Two-pass EBU R128 loudness mastering (and optional music ducking) using FFmpeg.

Targets YouTube Shorts / Reels specs by default: -14.0 LUFS, -1.0 dBTP, LRA 7.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

LOUDNORM_RE = re.compile(r"\{[^{}]*\"input_i\"[^{}]*\}", re.S)


def run(cmd: list[str]) -> subprocess.CompletedProcess[str]:
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        sys.stderr.write(result.stderr or result.stdout)
        raise SystemExit(result.returncode)
    return result


def parse_loudnorm_json(stderr: str) -> dict[str, str]:
    matches = LOUDNORM_RE.findall(stderr)
    if not matches:
        raise ValueError("Could not locate FFmpeg loudnorm JSON output.")
    return json.loads(matches[-1])


def measure(path: Path, target_i: float, target_tp: float, target_lra: float) -> dict[str, str]:
    af = f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:print_format=json"
    res = run([
        "ffmpeg", "-hide_banner", "-nostats", "-i", str(path),
        "-af", af, "-f", "null", "-",
    ])
    return parse_loudnorm_json(res.stderr)


def build_voice_music_mix(
    voice: Path,
    music: Path,
    out_wav: Path,
    music_volume: float,
    highpass: float,
) -> None:
    voice_chain = f"highpass=f={highpass},aresample=48000,aformat=channel_layouts=stereo" if highpass > 0 else "aresample=48000,aformat=channel_layouts=stereo"
    filter_complex = (
        f"[0:a]{voice_chain},asplit=2[v_main][v_sc];"
        f"[1:a]aresample=48000,aformat=channel_layouts=stereo,volume={music_volume}[m_bed];"
        f"[m_bed][v_sc]sidechaincompress=threshold=0.03:ratio=6:attack=25:release=260:makeup=1[m_duck];"
        f"[v_main][m_duck]amix=inputs=2:duration=first:dropout_transition=0.2:normalize=0[mix]"
    )
    run([
        "ffmpeg", "-y", "-hide_banner", "-nostats",
        "-i", str(voice),
        "-stream_loop", "-1", "-i", str(music),
        "-filter_complex", filter_complex,
        "-map", "[mix]",
        "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le",
        str(out_wav),
    ])


def main() -> None:
    parser = argparse.ArgumentParser(description="Two-pass FFmpeg audio mastering for Shorts.")
    parser.add_argument("--input", required=True, type=Path, help="Input voiceover or finished mix.")
    parser.add_argument("--output", required=True, type=Path, help="Output mastered audio file.")
    parser.add_argument("--music", type=Path, help="Optional background music track to loop and sidechain-duck.")
    parser.add_argument("--music-volume", type=float, default=0.20, help="Pre-duck music bed linear gain (default: 0.20).")
    parser.add_argument("--highpass", type=float, default=0.0, help="Optional high-pass cutoff Hz on --input voice (e.g. 80).")
    parser.add_argument("--lufs", type=float, default=-14.0, help="Target integrated LUFS (default: -14.0).")
    parser.add_argument("--tp", type=float, default=-1.0, help="Target true peak dBTP (default: -1.0).")
    parser.add_argument("--lra", type=float, default=7.0, help="Target loudness range LU (default: 7.0).")
    args = parser.parse_args()

    if not args.input.exists():
        raise SystemExit(f"Missing input file: {args.input}")
    if args.music and not args.music.exists():
        raise SystemExit(f"Missing music file: {args.music}")

    args.output.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        source = args.input
        if args.music:
            source = Path(tmp) / "pre_master.wav"
            build_voice_music_mix(args.input, args.music, source, args.music_volume, args.highpass)
        elif args.highpass > 0:
            source = Path(tmp) / "highpassed.wav"
            run([
                "ffmpeg", "-y", "-hide_banner", "-nostats",
                "-i", str(args.input),
                "-af", f"highpass=f={args.highpass}",
                "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le",
                str(source),
            ])

        pass1 = measure(source, args.lufs, args.tp, args.lra)
        loudnorm_pass2 = (
            f"loudnorm=I={args.lufs}:TP={args.tp}:LRA={args.lra}:"
            f"measured_I={pass1['input_i']}:measured_TP={pass1['input_tp']}:"
            f"measured_LRA={pass1['input_lra']}:measured_thresh={pass1['input_thresh']}:"
            f"offset={pass1['target_offset']}:linear=true:print_format=json"
        )
        run([
            "ffmpeg", "-y", "-hide_banner", "-nostats",
            "-i", str(source),
            "-af", loudnorm_pass2,
            "-ar", "48000", "-ac", "2",
            str(args.output),
        ])

    after = measure(args.output, args.lufs, args.tp, args.lra)
    report = {
        "output": str(args.output),
        "target": {"lufs": args.lufs, "tp_dbtp": args.tp, "lra_lu": args.lra},
        "measured_before": {
            "i_lufs": pass1["input_i"],
            "tp_dbtp": pass1["input_tp"],
            "lra_lu": pass1["input_lra"],
        },
        "measured_after": {
            "i_lufs": after["input_i"],
            "tp_dbtp": after["input_tp"],
            "lra_lu": after["input_lra"],
        },
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
