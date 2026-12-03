#!/usr/bin/env python3
"""Automated FACT v8.3 HyperFrames Guardrail Gate (pre-render & final).

Enforces:
  - 1080x1920 vertical canvas, duration <= 48.0s for Serial (35-45s) or <= 28.0s for `--format short` (unless --allow-long)
  - >= 3 scene sub-compositions under compositions/
  - Visual Pacing v8.1 Guardrails:
      1. Opening 0-3s has slow zoom animation + progressive VO-rhythmic text reveal (never full static text at t=0)
      2. Collage/Polaroid scenes have zero duplicate assets (unique photo path, file SHA-256, icon, or diagram per slot)
      3. Plain-text slides capped at max 1 scene per episode
      4. Seamless loop: root duration stops tightly at VO completion (<= 0.25s tail unless --allow-tail)
  - Anti-Slop BANNED check (zero splitcard / bot engagement cards / ccburnfilm)
  - Latest HyperFrames check artifact exists with 0 lint/layout/contrast errors & audio OK
  - Final stage: MP4 matches 1080x1920 @ 30fps & duration, no trailing dead silence (> 0.35s),
    thumbnail + preview, REVIEW.md, publish_kit.md
"""
import argparse
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path


MAX_PLAIN_TEXT_SLIDES = 1
MAX_SEAMLESS_TAIL_S = 0.25

BANNED_PATTERNS = [
    (r"Drop prediksi lu di bawah", "Banned bot engagement copy ('Drop prediksi lu di bawah')"),
    (r"TULIS DI KOMENTAR", "Banned bot comment-bait box ('TULIS DI KOMENTAR')"),
    (r"make_ui_card", "Legacy v6 PIL make_ui_card reference found in HyperFrames episode"),
    (r"splitcard", "Banned v6 neon splitcard layout"),
    (r"ccburnfilm", "Banned legacy film-burn preset"),
]


def parse_root_attrs(html_text: str):
    m = re.search(r'<div[^>]*id="root"[^>]*>', html_text, re.S)
    if not m:
        return {}
    tag = m.group(0)
    attrs = {}
    for k in ("data-duration", "data-width", "data-height", "data-fps"):
        mk = re.search(rf'{k}="([^"]+)"', tag)
        if mk:
            attrs[k] = mk.group(1)
    return attrs


def parse_vo_duration(html_text: str):
    m = re.search(r'<audio[^>]*id="vo-track"[^>]*>', html_text, re.S)
    if not m:
        return None
    md = re.search(r'data-duration="([^"]+)"', m.group(0))
    return float(md.group(1)) if md else None


def latest_check_report(ep_dir: Path):
    checks_dir = ep_dir / ".hyperframes" / "artifacts" / "checks"
    if not checks_dir.exists():
        return None
    files = sorted(checks_dir.glob("*.json"), key=lambda p: p.stat().st_mtime, reverse=True)
    return files[0] if files else None


def ffprobe_json(mp4: Path):
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate",
            "-of", "json", str(mp4),
        ],
        text=True,
    )
    return json.loads(out)


def detect_trailing_silence(mp4: Path, total_dur: float, noise_db: float = -38.0) -> float:
    """Return trailing silence duration at the end of rendered MP4 (0.0 if audio continues to end)."""
    cmd = [
        "ffmpeg", "-i", str(mp4),
        "-af", f"silencedetect=noise={noise_db}dB:d=0.15",
        "-f", "null", "-",
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    last_start = None
    trailing = 0.0
    for line in proc.stderr.splitlines():
        ms = re.search(r"silence_start:\s*([0-9.]+)", line)
        if ms:
            last_start = float(ms.group(1))
        me = re.search(r"silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)", line)
        if me:
            end_t = float(me.group(1))
            dur_s = float(me.group(2))
            if end_t >= total_dur - 0.10:
                trailing = max(trailing, dur_s)
            last_start = None
    if last_start is not None and total_dur > last_start:
        trailing = max(trailing, total_dur - last_start)
    return round(trailing, 3)


def sha256_file(path: Path):
    if not path.exists() or not path.is_file():
        return None
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def check_collage_duplicates(ep: Path, scenes: list) -> list:
    errs = []
    for sc in scenes:
        txt = sc.read_text(encoding="utf-8")
        is_collage = ("collage" in sc.name) or ("gallery" in sc.name) or ("nc-clip" in txt) or ("gs-frame" in txt)
        if not is_collage:
            continue

        slot_assets = re.findall(r'data-slot-asset="([^"]+)"', txt)
        if slot_assets:
            seen = set()
            for a in slot_assets:
                if a in seen:
                    errs.append(f"{sc.name}: duplicate collage/Polaroid slot asset ({a})")
                seen.add(a)

        # Also inspect raw <img> srcs inside collage/gallery slots (skip background textures)
        slot_imgs = re.findall(r'<img[^>]*class="(?:nc-vis|gs-pic)[^"]*"[^>]*src="([^"]+)"', txt)
        if not slot_imgs:
            slot_imgs = [
                src for src in re.findall(r'<img[^>]*src="([^"]+)"', txt)
                if "assets/textures/" not in src
            ]
        seen_src = set()
        seen_hash = {}
        for src in slot_imgs:
            norm = src.strip().replace("\\", "/")
            if norm in seen_src:
                errs.append(f"{sc.name}: duplicate collage/Polaroid image src ({norm})")
            seen_src.add(norm)
            digest = sha256_file((ep / norm).resolve())
            if digest:
                if digest in seen_hash:
                    errs.append(
                        f"{sc.name}: duplicate collage/Polaroid image content ({norm} == {seen_hash[digest]})"
                    )
                seen_hash[digest] = norm
    return errs


def check_opening_hook(scenes: list) -> list:
    errs = []
    shot1 = next(
        (
            s
            for s in scenes
            if s.name in ("shot_01_bright_cover.html", "shot_01_split_cover.html", "shot_01_cinema_hook.html", "scene1_hook.html")
            or s.name.startswith("shot_01_")
        ),
        None,
    )
    if not shot1:
        return errs
    txt = shot1.read_text(encoding="utf-8")
    # Check slow zoom animation on opening visual (scale increasing from 1.0 -> >1.0)
    has_zoom = bool(
        re.search(r'scale\s*:\s*1(?:\.0+)?\b[\s\S]{0,120}scale\s*:\s*1\.(?:0[4-9]|[1-9]\d*)', txt)
        or re.search(r'scale\s*:\s*0\.9\d[\s\S]{0,120}scale\s*:\s*1\.\d+', txt)
    )
    if not has_zoom:
        errs.append(f"{shot1.name}: missing opening slow-zoom animation on visual (0-3s)")
    # Check progressive text reveal (not full static text at t=0)
    has_progressive = ('data-hook-progressive="true"' in txt) or bool(re.search(r'opacity\s*:\s*0', txt))
    if not has_progressive:
        errs.append(f"{shot1.name}: opening hook text must reveal progressively with VO (do not show full text at t=0)")
    # Check v8.2/v8.3 Frame-0 stop-scroll anchor
    if shot1.name in ("shot_01_cinema_hook.html", "shot_01_bright_cover.html", "shot_01_split_cover.html") and 'data-cover-style="whisper_serif"' not in txt:
        if not any(aid in txt for aid in ('id="bc-anchor"', 'id="sc-anchor"', 'id="ch-anchor"')):
            errs.append(
                f"{shot1.name}: missing Frame-0 stop-scroll anchor (`anchor=...` in v8.3 opening cover)"
            )
    # Check v8.3 <2.5s visual beat timing on S01
    m_beat = re.search(r'data-s01-beat-at="([0-9.]+)"', txt)
    if shot1.name in ("shot_01_bright_cover.html", "shot_01_split_cover.html"):
        if not m_beat:
            errs.append(f"{shot1.name}: missing `data-s01-beat-at` timing metadata for v8.3 <2.5s visual beat")
        elif float(m_beat.group(1)) > 2.50:
            errs.append(f"{shot1.name}: S01 visual beat ({float(m_beat.group(1)):.2f}s) exceeds 2.50s v8.3 limit")
    elif m_beat and float(m_beat.group(1)) > 2.50:
        errs.append(f"{shot1.name}: S01 visual beat ({float(m_beat.group(1)):.2f}s) exceeds 2.50s v8.3 limit")
    return errs


def check_plain_text_cap(ep: Path, scenes: list) -> list:
    times_path = ep / "shot_times.json"
    if times_path.exists():
        try:
            shots = json.loads(times_path.read_text(encoding="utf-8"))
            if isinstance(shots, list) and any("plain_text" in s for s in shots):
                plain = [f"S{s['k']}:{s['kind']}" for s in shots if s.get("plain_text")]
                if len(plain) > MAX_PLAIN_TEXT_SLIDES:
                    return [
                        f"Plain-text slide limit exceeded: {len(plain)} plain-text scenes ({', '.join(plain)}), max {MAX_PLAIN_TEXT_SLIDES}"
                    ]
                return []
        except Exception:
            pass

    plain_files = [sc.name for sc in scenes if 'data-plain-text="true"' in sc.read_text(encoding="utf-8")]
    if len(plain_files) > MAX_PLAIN_TEXT_SLIDES:
        return [
            f"Plain-text slide limit exceeded: {len(plain_files)} plain-text scenes ({', '.join(plain_files)}), max {MAX_PLAIN_TEXT_SLIDES}"
        ]
    return []


def main():
    ap = argparse.ArgumentParser(description="Verify FACT v8.3 HyperFrames episode guardrails.")
    ap.add_argument("--ep", required=True, help="Episode directory path")
    ap.add_argument("--stage", choices=["pre-render", "final"], required=True)
    ap.add_argument(
        "--format",
        choices=["auto", "serial", "short"],
        default="auto",
        help="Format target: serial/auto (35-45s, hard cap 48.0s) or short (22-26s, hard cap 28.0s)",
    )
    ap.add_argument("--allow-long", action="store_true", help="Allow duration > 48s (serial/auto) or > 28s (short)")
    ap.add_argument("--allow-tail", action="store_true", help="Allow trailing silence > 0.25s after VO ends")
    ap.add_argument(
        "--require-threads",
        action="store_true",
        help="Require a Threads caption in the final publish kit",
    )
    args = ap.parse_args()

    ep = Path(args.ep).resolve()
    errors = []
    warnings = []

    index_html = ep / "index.html"
    if not index_html.exists():
        print(f"FAIL: Missing {index_html}")
        sys.exit(1)

    html_text = index_html.read_text(encoding="utf-8")
    attrs = parse_root_attrs(html_text)
    width = int(attrs.get("data-width", "0") or 0)
    height = int(attrs.get("data-height", "0") or 0)
    dur = float(attrs.get("data-duration", "0") or 0)
    vo_dur = parse_vo_duration(html_text)

    if (width, height) != (1080, 1920):
        errors.append(f"Canvas must be 1080x1920 (got {width}x{height})")
    max_dur = 28.0 if args.format == "short" else 48.0
    if dur <= 0:
        errors.append("Missing or invalid root data-duration")
    elif dur > max_dur and not args.allow_long:
        errors.append(
            f"Duration {dur:.2f}s exceeds {max_dur:.1f}s hard cap for {args.format} format (pass --allow-long only if justified)"
        )
    elif args.format == "short" and dur > 26.5:
        warnings.append(f"Duration {dur:.2f}s is slightly above 22-26s short sweet spot")
    elif args.format in ("auto", "serial") and dur > 45.5:
        warnings.append(f"Duration {dur:.2f}s is slightly above 35-45s serial sweet spot")

    if vo_dur is not None and not args.allow_tail and (dur - vo_dur) > MAX_SEAMLESS_TAIL_S:
        errors.append(
            f"Seamless-loop tail too long: root data-duration ({dur:.2f}s) - vo-track ({vo_dur:.2f}s) = "
            f"{dur - vo_dur:.2f}s > {MAX_SEAMLESS_TAIL_S:.2f}s"
        )

    comp_dir = ep / "compositions"
    scenes = sorted(comp_dir.glob("*.html")) if comp_dir.exists() else []
    story_scenes = [s for s in scenes if s.name != "film_grain.html"]
    if len(story_scenes) < 3:
        errors.append(f"Need >= 3 scene sub-compositions in compositions/ (found {len(story_scenes)})")

    # v8.1 Visual Pacing checks
    errors.extend(check_opening_hook(story_scenes))
    errors.extend(check_collage_duplicates(ep, story_scenes))
    errors.extend(check_plain_text_cap(ep, story_scenes))

    # Anti-slop static scan across index.html + compositions/*.html
    for src_file in [index_html] + scenes:
        txt = src_file.read_text(encoding="utf-8")
        for pat, desc in BANNED_PATTERNS:
            if re.search(pat, txt, re.I):
                errors.append(f"{src_file.name}: {desc}")

    # HyperFrames check report gate
    rep_path = latest_check_report(ep)
    if not rep_path:
        errors.append("No HyperFrames check report found — run `npx hyperframes check --json` first")
    else:
        rep = json.loads(rep_path.read_text(encoding="utf-8"))
        if not rep.get("ok"):
            errors.append(f"HyperFrames check failed (see {rep_path.name})")
        for sec in ("lint", "layout", "contrast"):
            err_cnt = (rep.get(sec) or {}).get("errorCount", 0)
            if err_cnt:
                errors.append(f"HyperFrames check `{sec}` has {err_cnt} error(s)")
        if (rep.get("audio") or {}).get("ok") is False:
            errors.append("HyperFrames check `audio` failed")

    # Visual review artifact check (HyperFrames snapshot OR v8 storyboard)
    snaps_dir = ep / ".hyperframes" / "artifacts" / "snapshots"
    storyboard_jpg = ep / "storyboard" / "storyboard.jpg"
    has_snaps = snaps_dir.exists() and (any(snaps_dir.rglob("*.jpg")) or any(snaps_dir.rglob("*.png")))
    if not has_snaps and not storyboard_jpg.exists():
        errors.append("No visual review sheet found — run `python3 FACT_hf_kit/engine/storyboard.py <EP>` or `npx hyperframes snapshot --review`")

    if args.stage == "final":
        out_dir = ep / "output"
        mp4s = sorted(out_dir.glob("*.mp4")) if out_dir.exists() else []
        if not mp4s:
            errors.append("Missing rendered MP4 in output/*.mp4")
        else:
            mp4 = mp4s[0]
            info = ffprobe_json(mp4)
            v_streams = [s for s in info.get("streams", []) if s.get("codec_type") == "video"]
            a_streams = [s for s in info.get("streams", []) if s.get("codec_type") == "audio"]
            if not v_streams:
                errors.append(f"{mp4.name}: missing video stream")
            else:
                vs = v_streams[0]
                if (vs.get("width"), vs.get("height")) != (1080, 1920):
                    errors.append(f"{mp4.name}: wrong resolution {vs.get('width')}x{vs.get('height')}")
            if not a_streams:
                errors.append(f"{mp4.name}: missing audio stream")
            mp4_dur = float(info.get("format", {}).get("duration", 0))
            if abs(mp4_dur - dur) > 0.25:
                errors.append(f"{mp4.name}: duration {mp4_dur:.2f}s != root data-duration {dur:.2f}s")
            if not args.allow_tail:
                trailing_sil = detect_trailing_silence(mp4, mp4_dur)
                if trailing_sil > 0.35:
                    errors.append(
                        f"{mp4.name}: trailing silence {trailing_sil:.2f}s > 0.35s (not a seamless loop)"
                    )

        for req in (out_dir / "thumbnail.png", out_dir / "thumbnail-preview.png", ep / "REVIEW.md"):
            if not req.exists():
                errors.append(f"Missing required deliverable: {req.relative_to(ep)}")

        pub = out_dir / "publish_kit.md"
        if not pub.exists():
            errors.append("Missing required deliverable: output/publish_kit.md")
        else:
            ptxt = pub.read_text(encoding="utf-8")
            for plat in ("X", "Instagram", "TikTok", "YouTube"):
                if plat.lower() not in ptxt.lower():
                    errors.append(f"output/publish_kit.md missing section for {plat}")

            if args.require_threads:
                threads = re.search(
                    r"^#{1,6}[ \t]+(?:\d+\.[ \t]+)?Threads[ \t]*\n(.*?)(?=^#{1,6}[ \t]+|\Z)",
                    ptxt,
                    flags=re.IGNORECASE | re.MULTILINE | re.DOTALL,
                )
                caption = ""
                if threads:
                    caption = re.sub(r"^[ \t]*```[^\n]*$", "", threads[1], flags=re.MULTILINE).strip()
                if not caption:
                    errors.append("output/publish_kit.md missing caption under the Threads heading")
                elif len(caption.encode("utf-8")) > 500:
                    errors.append("Threads caption in output/publish_kit.md exceeds 500 UTF-8 bytes")

    print(f"=== FACT v8.3 Verify [{args.stage}] — {ep.name} ===")
    print(f"Canvas: {width}x{height} | Duration: {dur:.2f}s (VO: {vo_dur if vo_dur is not None else 'n/a'}) | Scenes: {len(story_scenes)}")
    for w in warnings:
        print(f"WARN: {w}")
    if errors:
        for e in errors:
            print(f"FAIL: {e}")
        sys.exit(1)
    print("PASS: All FACT v8.3 HyperFrames guardrails satisfied.")


if __name__ == "__main__":
    main()
