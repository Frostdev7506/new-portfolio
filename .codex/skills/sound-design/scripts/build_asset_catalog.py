#!/usr/bin/env python3
"""Build output/shared/ASSETS.md from live shared manifests and folders.

Creates one compact, copy-paste-ready catalog so a director or worker agent can
reference exact SFX, music, meme GIFs, voice profile, fonts, brand/tech SVG logos,
and standing production rules without guessing paths.
"""

from __future__ import annotations

import json
from collections import defaultdict
from pathlib import Path

ROOT = Path("output/shared")
TECH_LOGOS = Path("public/technology-logos")
OUT = ROOT / "ASSETS.md"


def _add_file_row(lines: list[str], path: Path, role: str) -> None:
    if path.exists():
        lines.append(f"| `{path.as_posix()}` | {role} |")


def main() -> None:
    lines: list[str] = [
        "# Shared video asset catalog",
        "",
        "Paste this file into a director or worker agent when planning or building a short-form video. Every path below was verified on disk in this repo so agents can execute directly without guessing.",
        "",
        "Regenerate with: `python3 .codex/skills/sound-design/scripts/build_asset_catalog.py`",
        "",
        "## Quick rules for the agent",
        "",
        "- **Exact paths only:** reference assets by exact path from the tables below (never invent filenames).",
        "- **Canvas & safe zone:** `1080×1920` @ `30fps` (`60fps` only for fast UI/gameplay motion or when requested). Keep essential visuals inside `top: 140px`, `left: 84px`, `right: 162px`, `bottom: 420px`.",
        "- **Palette tokens:** `--bg: #101820`, `--paper: #F5F5F0`, `--cyan: #48D7E8`, `--panel: #18232D`, `--panel-soft: #223240`, `--line: #334A59`, `--muted: #A6B9C4`.",
        "- **Fonts & captions:** `Archivo Black` (display, sparingly), `Outfit` (body/captions), `IBM Plex Mono` (labels/code). Captions: `Outfit` `56px` / `700`, `#F5F5F0`, active word `#48D7E8`, transparent bg, `text-shadow: 0 3px 12px #101820`, `left: 108px`, `width: 810px`, `top: 1160px`, max 2 lines (strip punctuation only in display).",
        "- **Anti-AI-slop typography:** zero pills (`border-radius: 999px`), zero floating boxed text cards (frame only authentic screenshots), zero neon blur glows or emoji badges, zero rubbery spring overshoot. Use `cubic-bezier(0.16, 1, 0.3, 1)`, left-aligned `72px` safe margin, and directional dark scrims over B-roll.",
        "- **Brand logo cues:** display clean transparent `.svg` marks **2–3 frames (~35–50 ms) before** the spoken brand name, bare over plate/text (no pill, circle, frosted card, or halo).",
        "- **Standing media rules:** include at least **1 meme/reaction clip** and **1 B-roll shot** per video. Whenever a script cites a Reddit or social comment, show an **actual highlighted screenshot** (no mocked/retyped quote cards).",
        "- **Audio hierarchy & mastering:** **Narration > Key SFX > Music bed**. Master to **`-14.0 LUFS` (±0.5)** / **`≤ -1.0 dBTP`** / **`48 kHz` stereo** via two-pass `loudnorm`. Don't spam SFX on every cut; use `0.2–0.6s` silence drops before big reveals.",
        "- **Rights:** `sfx/` WAVs are generated locally (royalty-free). `memes/` GIF reuse rights are **unverified** (public availability ≠ license). `public/technology-logos/` are unmodified Devicon SVGs (MIT repo license; trademarks remain owners' property).",
        "- **Retention:** preserve all of `output/shared/` during episode cleanup.",
        "",
    ]

    # 1. Music
    music_prov = ROOT / "music/sleepy-cat-provenance.json"
    lines.append("## Music (`output/shared/music/`)")
    lines.append("")
    if music_prov.exists():
        mp = json.loads(music_prov.read_text())
        fmt = mp.get("ffprobe", {}).get("format", {})
        stream = (mp.get("ffprobe", {}).get("streams") or [{}])[0]
        bpm = fmt.get("tags", {}).get("TBPM", "—")
        sr = stream.get("sample_rate", "—")
        ch = "stereo" if stream.get("channels") == 2 else stream.get("channels", "—")
        sha = mp.get("source_sha256", "—")
        lines.append("| Path | Title | Artist | Duration | BPM | Format | License |")
        lines.append("| --- | --- | --- | --- | --- | --- | --- |")
        lines.append(
            f"| `output/shared/music/sleepy-cat-source.mp3` | {mp.get('title')} | {mp.get('artist')} "
            f"| {mp.get('actual_duration_s')}s | {bpm} | {sr} Hz {ch} | {mp.get('license_name')} |"
        )
        lines.append("")
        lines.append(f"- **SHA-256:** `{sha}`")
        if mp.get("observed_source_url"):
            lines.append(f"- **Recovery URL:** {mp['observed_source_url']} (license: {mp.get('license_url', '—')})")
        if mp.get("vocal_status"):
            lines.append(f"- **Note:** {mp['vocal_status']}")
        companion_files = [
            (ROOT / "music/sleepy-cat-license.txt", "Saved Mixkit license text"),
            (ROOT / "music/sleepy-cat-provenance.json", "Download URL, ffprobe, SHA-256, and full-decode provenance"),
        ]
        existing_companions = [(p, r) for p, r in companion_files if p.exists()]
        if existing_companions:
            lines.append("- **Metadata files:** " + ", ".join(f"`{p.as_posix()}` ({r})" for p, r in existing_companions) + ".")
    else:
        lines.append("_Missing `output/shared/music/sleepy-cat-provenance.json`._")
    lines.append("")

    # 2. Voices
    lines.append("## Voices (`output/shared/voices/`)")
    lines.append("")
    voice_prof = ROOT / "voices/neeraj-2026-10-25/profile.json"
    if voice_prof.exists():
        vp = json.loads(voice_prof.read_text())
        tempo = vp.get("delivery_settings", {}).get("tempo_from_unprocessed_take", 0.918)
        lines.append(
            f"Default narration model: `{vp.get('model')}` (`{vp.get('runtime', '—')}`). "
            f"Generate at natural speed, then apply **`{tempo}×`** pitch-preserving tempo **once** to the raw take."
        )
        lines.append("")
    lines.append("| Path | Role |")
    lines.append("| --- | --- |")
    voice_entries = [
        (ROOT / "voices/neeraj-2026-10-25/profile.json", "Approved Neeraj voice profile, generation settings, and `0.918×` delivery spec"),
        (ROOT / "voices/neeraj-2026-10-25/reference.wav", "Conditioning input audio (`24 kHz`) for voice cloning"),
        (ROOT / "voices/neeraj-2026-10-25/approved-sample.wav", "Approved voice identity reference sample"),
        (ROOT / "voices/neeraj-2026-10-25/approved-pace-2026-11-07.wav", "Approved `0.918×` delivery pace target (lossless WAV)"),
        (ROOT / "voices/neeraj-2026-10-25/approved-pace-2026-11-07.mp3", "Approved `0.918×` delivery pace target (listening MP3)"),
        (ROOT / "voices/neeraj-2026-10-25/provenance.json", "Original recording provenance and SHA-256 records"),
        (ROOT / "voices/rag-pronunciation-2026-10-21/reference-word-24k.wav", "Contextual pronunciation reference for spoken `RAG` (`24 kHz`)"),
        (ROOT / "voices/rag-pronunciation-2026-10-21/recording-0843-cleaned-2.wav", "Full cleaned source recording for `RAG` pronunciation"),
        (ROOT / "voices/rag-pronunciation-2026-10-21/repair-plan.json", "Edit plan for `RAG` pronunciation splice reference"),
        (ROOT / "voices/rag-pronunciation-2026-10-21/repair-report.json", "Verification report for `RAG` pronunciation reference"),
    ]
    for path, role in voice_entries:
        _add_file_row(lines, path, role)
    lines.append("")

    # 3. Fonts
    lines.append("## Fonts (`output/shared/fonts/`)")
    lines.append("")
    lines.append("Copy font files and OFL licenses into each episode's `assets/fonts/` for deterministic offline export.")
    lines.append("")
    font_dir = ROOT / "fonts"
    if font_dir.exists():
        lines.append("| Path | Role |")
        lines.append("| --- | --- |")
        font_roles = {
            "ArchivoBlack-Regular.ttf": "Display / short high-impact titles",
            "Outfit-Variable.ttf": "Body text and captions (variable weight)",
            "IBMPlexMono-Regular.ttf": "Monospace code / labels (400)",
            "IBMPlexMono-Medium.ttf": "Monospace uppercase labels (500)",
            "IBMPlexMono-SemiBold.ttf": "Monospace emphasis / commands (600)",
            "IBMPlexMono-Bold.ttf": "Monospace strong emphasis (700)",
            "archivoblack-OFL.txt": "SIL OFL license — Archivo Black",
            "outfit-OFL.txt": "SIL OFL license — Outfit",
            "ibmplexmono-OFL.txt": "SIL OFL license — IBM Plex Mono",
        }
        for p in sorted(font_dir.iterdir()):
            if p.is_file():
                lines.append(f"| `{p.as_posix()}` | {font_roles.get(p.name, 'Font asset')} |")
    lines.append("")

    # 4. SFX
    sfx_manifest = ROOT / "sfx/manifest.json"
    lines.append("## Sound effects (`output/shared/sfx/`)")
    lines.append("")
    if sfx_manifest.exists():
        sm = json.loads(sfx_manifest.read_text())
        sr = sm.get("sample_rate", 48000)
        ch = "mono" if sm.get("channels", 1) == 1 else f"{sm.get('channels')}ch"
        lines.append(
            f"{len(sm['assets'])} deterministic `{sr // 1000} kHz` {ch} WAVs (royalty-free, phone-speaker tuned). "
            "Manifest: `output/shared/sfx/manifest.json`. Place SFX roughly `-10 dB` to `-18 dB` below voice peak."
        )
        lines.append("")
        lines.append("| Category | File | Dur | Peak | Use for |")
        lines.append("| --- | --- | --- | --- | --- |")
        for item in sm["assets"]:
            peak = item.get("peak_dbfs")
            peak_str = f"{peak:.1f} dBFS" if isinstance(peak, (int, float)) else "—"
            lines.append(
                f"| {item['category']} | `{item['file']}` | {item['duration_seconds']:.2f}s | {peak_str} | {item['use_for']} |"
            )
    else:
        lines.append("_Missing `output/shared/sfx/manifest.json`. Run `generate_sfx.py`._")
    lines.append("")

    # 5. Memes
    memes_manifest = ROOT / "memes/manifest.json"
    lines.append("## Memes / reaction GIFs (`output/shared/memes/`)")
    lines.append("")
    if memes_manifest.exists():
        mm = json.loads(memes_manifest.read_text())
        assets = mm.get("assets", [])
        lines.append(
            f"{len(assets)} animated GIFs grouped by viral-wave year and category "
            f"(updated {mm.get('updated_on', '—')}; public availability ≠ reuse license)."
        )
        lines.append("")
        lines.append("Browse & provenance files:")
        lines.append("")
        meme_meta = [
            (ROOT / "memes/README.md", "Library overview, year guide, and retention notes"),
            (ROOT / "memes/manifest.json", "Full machine-readable inventory (URLs, dates, frames, SHA-256)"),
            (ROOT / "memes/catalog.csv", "Spreadsheet-friendly filterable catalog"),
            (ROOT / "memes/verification.json", "Integrity, animation, and full-decode verification"),
            (ROOT / "memes/contact-sheet-dogs-cats.jpg", "Visual contact sheet — dog & cat reactions"),
            (ROOT / "memes/contact-sheet-2022-2025.jpg", "Visual contact sheet — 2022–2025 pack"),
            (ROOT / "memes/2026/contact-sheet.jpg", "Visual contact sheet — 2026 pack"),
            (ROOT / "memes/source-research-2022-2025.md", "Chronology and source notes (2022–2025)"),
            (ROOT / "memes/source-research-dogs-cats.md", "Identities and source notes (dog & cat GIFs)"),
            (ROOT / "memes/2026/source-research.md", "Chronology and source notes (2026)"),
        ]
        for path, desc in meme_meta:
            if path.exists():
                lines.append(f"- `{path.as_posix()}` — {desc}")
        lines.append("- Still previews: `output/shared/memes/<year>/previews/<slug>.jpg` (matching each GIF basename).")
        lines.append("")
        by_cat: dict[str, list[dict]] = defaultdict(list)
        for a in assets:
            by_cat[a.get("category", "uncategorized")].append(a)
        lines.append("| Category | Year | File | Size | Dur | Tags |")
        lines.append("| --- | --- | --- | --- | --- | --- |")
        for cat in sorted(by_cat):
            for a in sorted(by_cat[cat], key=lambda x: (x.get("meme_wave_year", 0), x.get("file", ""))):
                tags = ", ".join(a.get("tags", [])) or "—"
                size = f"{a.get('width', '?')}×{a.get('height', '?')}"
                dur = f"{float(a.get('duration_seconds', 0)):.1f}s"
                lines.append(
                    f"| {cat} | {a.get('meme_wave_year', '?')} | `output/shared/memes/{a['file']}` | {size} | {dur} | {tags} |"
                )
    else:
        lines.append("_Missing `output/shared/memes/manifest.json`._")
    lines.append("")

    # 6. Shared technology SVG logos (public/technology-logos/)
    lines.append("## Technology SVG logos (`public/technology-logos/`)")
    lines.append("")
    if TECH_LOGOS.exists():
        svgs = sorted(TECH_LOGOS.glob("*.svg"))
        lines.append(
            f"{len(svgs)} transparent Devicon SVGs tracked in the repo (MIT repository license in "
            "`public/technology-logos/LICENSE.devicon.txt`; source hashes in `public/technology-logos/sources.json`). "
            "Trademarks remain property of their respective owners."
        )
        lines.append("")
        lines.append("| Logo | Path |")
        lines.append("| --- | --- |")
        for svg in svgs:
            lines.append(f"| `{svg.stem}` | `{svg.as_posix()}` |")
    else:
        lines.append("_Missing `public/technology-logos/`._")
    lines.append("")

    # 7. Episode-local brand SVGs (reference only)
    ep_logos = sorted(Path("output").glob("*/assets/logos/*.svg"))
    if ep_logos:
        lines.append("## Episode-local brand SVGs (not in `output/shared/`)")
        lines.append("")
        lines.append("Currently present in episode folders. Copy into the target episode's `assets/logos/` if reused, and verify retention (not guaranteed permanent like `output/shared/`).")
        lines.append("")
        lines.append("| Path |")
        lines.append("| --- |")
        for svg in ep_logos:
            lines.append(f"| `{svg.as_posix()}` |")
        lines.append("")

    # 8. Production scripts & playbook references
    lines.append("## Production scripts & playbook references")
    lines.append("")
    lines.append("| Path | Purpose |")
    lines.append("| --- | --- |")
    refs = [
        (Path(".codex/skills/sound-design/scripts/build_asset_catalog.py"), "Regenerate this `output/shared/ASSETS.md` catalog"),
        (Path(".codex/skills/sound-design/scripts/generate_sfx.py"), "Regenerate all 24 deterministic SFX WAVs + `manifest.json`"),
        (Path(".codex/skills/sound-design/scripts/master_audio.py"), "Two-pass EBU R128 `loudnorm` mastering (`-14.0 LUFS` / `-1.0 dBTP`)"),
        (Path(".codex/skills/sound-design/SKILL.md"), "Sound design, ducking, and phone-speaker mixing rules"),
        (Path("video/video-production.md"), "Single source of video defaults, typography rules, and verification gates"),
        (Path("video/README.md"), "Playbook entry point and skill routing table"),
    ]
    for path, desc in refs:
        _add_file_row(lines, path, desc)
    lines.append("")

    OUT.write_text("\n".join(lines))
    print(f"wrote {OUT} ({len(lines)} lines)")


if __name__ == "__main__":
    main()
