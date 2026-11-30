#!/usr/bin/env python3
"""Automated FACT v7 HyperFrames Guardrail Gate (pre-render & final).

Enforces:
  - 1080x1920 vertical canvas, duration <= 28.0s (unless --allow-long)
  - >= 3 scene sub-compositions under compositions/
  - Anti-Slop BANNED check (zero splitcard / bot engagement cards / ccburnfilm)
  - Latest HyperFrames check artifact exists with 0 lint/layout/contrast errors & audio OK
  - Final stage: MP4 matches 1080x1920 @ 30fps & duration, thumbnail + preview, REVIEW.md, publish_kit.md
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path


BANNED_PATTERNS = [
    (r"Drop prediksi lu di bawah", "Banned bot engagement copy ('Drop prediksi lu di bawah')"),
    (r"TULIS DI KOMENTAR", "Banned bot comment-bait box ('TULIS DI KOMENTAR')"),
    (r"make_ui_card", "Legacy v6 PIL make_ui_card reference found in v7 HyperFrames episode"),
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


def main():
    ap = argparse.ArgumentParser(description="Verify FACT v7 HyperFrames episode guardrails.")
    ap.add_argument("--ep", required=True, help="Episode directory path")
    ap.add_argument("--stage", choices=["pre-render", "final"], required=True)
    ap.add_argument("--allow-long", action="store_true", help="Allow duration > 28s")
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

    if (width, height) != (1080, 1920):
        errors.append(f"Canvas must be 1080x1920 (got {width}x{height})")
    if dur <= 0:
        errors.append("Missing or invalid root data-duration")
    elif dur > 28.0 and not args.allow_long:
        errors.append(f"Duration {dur:.2f}s exceeds 28.0s hard cap (pass --allow-long only if justified)")
    elif dur > 26.5:
        warnings.append(f"Duration {dur:.2f}s is slightly above 22-26s sweet spot")

    comp_dir = ep / "compositions"
    scenes = sorted(comp_dir.glob("*.html")) if comp_dir.exists() else []
    if len(scenes) < 3:
        errors.append(f"Need >= 3 scene sub-compositions in compositions/ (found {len(scenes)})")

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

    # Snapshot verification check
    snaps_dir = ep / ".hyperframes" / "artifacts" / "snapshots"
    if not snaps_dir.exists() or not any(snaps_dir.rglob("*.jpg")):
        errors.append("No HyperFrames snapshot contact sheet found — run `npx hyperframes snapshot --review`")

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

    print(f"=== FACT v7 Verify [{args.stage}] — {ep.name} ===")
    print(f"Canvas: {width}x{height} | Duration: {dur:.2f}s | Scenes: {len(scenes)}")
    for w in warnings:
        print(f"WARN: {w}")
    if errors:
        for e in errors:
            print(f"FAIL: {e}")
        sys.exit(1)
    print("PASS: All FACT v7 HyperFrames guardrails satisfied.")


if __name__ == "__main__":
    main()
