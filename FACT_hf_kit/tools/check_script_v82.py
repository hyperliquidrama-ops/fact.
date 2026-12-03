#!/usr/bin/env python3
"""Automated FACT v8.3 Script & Pre-VO Gate (Gate 1 before ElevenLabs / Google AI Studio TTS).

Enforces:
  - All 5 pre-production files exist (`script.md`, `review.md`, `vo-studio.md`, `vo_copypaste.txt`, `image-prompts.md`)
  - OPSI A VO text word count fits either:
      * Serial format (`35-45s`, hard cap `<= 48s`): `85-135` hard bounds, `90-130` sweet spot
      * Short format (`20-26s`, hard cap `<= 28s`): `45-75` hard bounds, `55-70` sweet spot
      * Auto (`auto`, default): accepts both Serial (`90-130`) and Short (`55-70`) sweet spots
  - Zero TV-news / press-release openers
  - Zero Block-2 early answer spoilers (`Jawabannya:`)
  - Max 1 `"diduga"` legal attribution in VO text
  - Zero ambiguous English abbreviations for Indonesian TTS (`COO`, `CEO`, `CFO`, `CTO`, `CMO`)
  - Beachhead niche guard (rejects paused daily-tip topics unless `--allow-off-beachhead`)
  - Zero banned soft/flat TTS style instructions (`pembawaan ramah`, `jelasin santai`, `penutup kalem`, `tenang dan meyakinkan`)
"""
import argparse
import re
import sys
from pathlib import Path
from typing import List, Tuple


REQUIRED_FILES = (
    "script.md",
    "review.md",
    "vo-studio.md",
    "vo_copypaste.txt",
    "image-prompts.md",
)

TV_OPENER_RE = re.compile(
    r"^(?:baru-baru ini|bareskrim resmi|kementerian\b.*\bmeluncurkan|hari ini diumumkan|perusahaan\b.*\bmengumumkan)",
    re.I,
)
SPOILER_RE = re.compile(r"\bjawabannya\s*:", re.I)
DIDUGA_RE = re.compile(r"\bdiduga\b", re.I)
AMBIGUOUS_ABBR_RE = re.compile(r"\b(?:COO|CEO|CFO|CTO|CMO)\b")
FILLER_TOPIC_RE = re.compile(r"\b(?:wi-?fi|cashback|toilet|kasir)\b", re.I)
BANNED_STYLE_PATTERNS = (
    (r"pembawaan\s+ramah", "Banned soft TTS style ('pembawaan ramah')"),
    (r"jelasin\s+santai", "Banned soft TTS style ('jelasin santai')"),
    (r"penutup\s+kalem", "Banned soft TTS style ('penutup kalem')"),
    (r"tenang\s+dan\s+meyakinkan", "Banned soft TTS style ('tenang dan meyakinkan')"),
)


def extract_opsi_a_text(copypaste_txt: str) -> str:
    """Extract the standalone OPSI A `[TEXT]` paragraph from vo_copypaste.txt."""
    m = re.search(
        r"OPSI A[\s\S]*?\[TEXT\]\s*\n+([\s\S]*?)(?=\n\s*(?:={3,}|-{3,}|OPSI B)|\Z)",
        copypaste_txt,
    )
    if m:
        return m.group(1).strip()
    m2 = re.search(r"\[TEXT\]\s*\n+([^\n]+(?:\n[^\n\[=-][^\n]*)*)", copypaste_txt)
    return m2.group(1).strip() if m2 else ""


def extract_style_blocks(vo_studio_txt: str, copypaste_txt: str) -> str:
    """Collect only Style directives from vo_copypaste.txt and the Style column of vo-studio.md."""
    parts: List[str] = []
    for m in re.finditer(
        r"\[STYLE(?:\s+INSTRUCTION)?\]\s*\n+([\s\S]*?)(?=\n\s*(?:\[TEXT\]|={3,}|-{3,})|\Z)",
        copypaste_txt,
    ):
        parts.append(m.group(1).strip())

    for line in vo_studio_txt.splitlines():
        s = line.strip()
        if not s.startswith("|") or s.startswith("| ---"):
            continue
        cells = [c.strip() for c in s.strip("|").split("|")]
        if len(cells) >= 2 and cells[1].lower() != "style":
            parts.append(cells[1])
    return "\n".join(parts)


def validate_vo_content(
    vo_text: str,
    style_text: str,
    allow_off_beachhead: bool = False,
    fmt: str = "auto",
) -> Tuple[List[str], List[str], int, str]:
    """Validate VO text and Style directives; returns (errors, warnings, word_count, resolved_fmt)."""
    errors: List[str] = []
    warnings: List[str] = []

    words = [w for w in re.split(r"\s+", vo_text.strip()) if w]
    wc = len(words)
    if wc == 0:
        errors.append("Missing OPSI A [TEXT] content in vo_copypaste.txt")
        return errors, warnings, 0, fmt

    resolved_fmt = fmt
    if fmt == "short":
        if wc < 45 or wc > 75:
            errors.append(f"VO word count {wc} outside short hard bounds (45-75 words for 20-26s @ 165-175 WPM)")
        elif wc < 55 or wc > 70:
            warnings.append(f"VO word count {wc} is slightly outside short 55-70 word sweet spot")
    elif fmt == "serial":
        if wc < 85 or wc > 135:
            errors.append(f"VO word count {wc} outside serial hard bounds (85-135 words for 35-45s <=48s @ 160-175 WPM)")
        elif wc < 90 or wc > 130:
            warnings.append(f"VO word count {wc} is slightly outside serial 90-130 word sweet spot")
    else:
        if wc < 45 or wc > 135:
            errors.append(
                f"VO word count {wc} outside hard bounds (45-75 words for short, 90-130 target / 85-135 bounds for serial)"
            )
        elif wc <= 75:
            resolved_fmt = "short"
            if wc < 55 or wc > 70:
                warnings.append(f"VO word count {wc} is slightly outside short 55-70 word sweet spot")
        elif wc < 90:
            resolved_fmt = "serial"
            warnings.append(
                f"VO word count {wc} falls in the gap between short (55-70) and serial (90-130) sweet spots"
            )
        else:
            resolved_fmt = "serial"
            if wc > 130:
                warnings.append(f"VO word count {wc} is slightly above serial 90-130 word sweet spot")

    first_sentence = re.split(r"[.!?]+", vo_text.strip(), maxsplit=1)[0].strip()
    if TV_OPENER_RE.search(first_sentence):
        errors.append(f"TV-news / press-release opener forbidden in Blok 1: '{first_sentence}'")

    if SPOILER_RE.search(vo_text):
        errors.append("Block-2 early spoiler forbidden ('Jawabannya:' found in VO text — hold main answer until 18-20s)")

    diduga_hits = DIDUGA_RE.findall(vo_text)
    if len(diduga_hits) > 1:
        errors.append(f"Press-release repetition: 'diduga' appears {len(diduga_hits)} times (max 1 natural attribution)")

    abbr_hits = AMBIGUOUS_ABBR_RE.findall(vo_text)
    if abbr_hits:
        uniq = ", ".join(sorted(set(abbr_hits)))
        errors.append(
            f"Ambiguous English abbreviation for Indonesian TTS ({uniq}) — replace with natural Indonesian word (e.g. 'petinggi'/'bos')"
        )

    if not allow_off_beachhead:
        filler_hits = FILLER_TOPIC_RE.findall(vo_text)
        if filler_hits:
            uniq = ", ".join(sorted({h.lower() for h in filler_hits}))
            errors.append(
                f"Off-Beachhead paused daily-tip keyword ({uniq}) — focus on money/policy/stocks/high-stakes tech RI, or pass --allow-off-beachhead"
            )

    for pat, msg in BANNED_STYLE_PATTERNS:
        if re.search(pat, style_text, re.I):
            errors.append(msg)

    return errors, warnings, wc, resolved_fmt


def main():
    ap = argparse.ArgumentParser(description="Gate 1: Verify FACT v8.3 pre-VO script, VO style, and handoff files.")
    ap.add_argument("--ep", required=True, help="Episode directory path")
    ap.add_argument(
        "--format",
        choices=["auto", "serial", "short"],
        default="auto",
        help="Format target: serial (90-130 words, 35-45s), short (55-70 words, 22-26s), or auto (default)",
    )
    ap.add_argument("--allow-off-beachhead", action="store_true", help="Allow paused daily-tip topics")
    args = ap.parse_args()

    ep = Path(args.ep).resolve()
    errors: List[str] = []
    warnings: List[str] = []

    for req in REQUIRED_FILES:
        if not (ep / req).exists():
            errors.append(f"Missing required pre-VO handoff file: {req}")

    vo_text = ""
    style_text = ""
    wc = 0
    resolved_fmt = args.format
    if (ep / "vo_copypaste.txt").exists():
        cp_txt = (ep / "vo_copypaste.txt").read_text(encoding="utf-8")
        vo_text = extract_opsi_a_text(cp_txt)
        vs_txt = (ep / "vo-studio.md").read_text(encoding="utf-8") if (ep / "vo-studio.md").exists() else ""
        style_text = extract_style_blocks(vs_txt, cp_txt)
        v_errs, v_warns, wc, resolved_fmt = validate_vo_content(
            vo_text,
            style_text,
            allow_off_beachhead=args.allow_off_beachhead,
            fmt=args.format,
        )
        errors.extend(v_errs)
        warnings.extend(v_warns)

    target_desc = "90-130 @ 35-45s (<=48s)" if resolved_fmt == "serial" else "55-70 @ 20-26s (<=28s)"
    print(f"=== FACT v8.3 Script Gate [pre-vo] — {ep.name} ===")
    print(f"Format: {resolved_fmt} | Words: {wc} (target {target_desc}) | Beachhead guard: {'off' if args.allow_off_beachhead else 'on'}")
    for w in warnings:
        print(f"WARN: {w}")
    if errors:
        for e in errors:
            print(f"FAIL: {e}")
        sys.exit(1)
    print("PASS: All FACT v8.3 pre-VO script & TTS guardrails satisfied.")


if __name__ == "__main__":
    main()
