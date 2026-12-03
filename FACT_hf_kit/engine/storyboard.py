#!/usr/bin/env python3
"""FACT v8 Vertical Storyboard Contact Sheet Generator (1 still per shot + spoken VO caption).

Usage:
  python3 FACT_hf_kit/engine/storyboard.py <EPISODE_DIR>

Reads:  <EP>/shot_times.json
Writes: <EP>/storyboard/storyboard.jpg (+ single frames under <EP>/storyboard/frames/)
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont


def load_font(size: int):
    for candidate in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "C:/Windows/Fonts/arialbd.ttf",
        "C:/Windows/Fonts/segoeuib.ttf",
    ):
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size)
    return ImageFont.load_default()


def main():
    if len(sys.argv) < 2:
        print("Usage: python3 FACT_hf_kit/engine/storyboard.py <EPISODE_DIR>")
        sys.exit(1)

    ep = Path(sys.argv[1]).resolve()
    times_path = ep / "shot_times.json"
    if not times_path.exists():
        print(f"FAIL: Missing {times_path}. Run build.py first.")
        sys.exit(1)

    shots = json.loads(times_path.read_text(encoding="utf-8"))
    out = ep / "storyboard"
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True, exist_ok=True)

    # Prepend 0.50s stop-scroll check + <=2.35s beat check before each shot's settled peak (~80% through)
    ats = [0.50]
    tiles = [{
        "label": "F0 STOP-SCROLL (0.50s)",
        "line1": "0.5s full paradox & hook check",
        "line2": "",
    }]
    if shots and shots[0]["d"] >= 2.5:
        f1_t = round(min(2.45, max(shots[0]["e"] - 0.25, 1.40)), 2)
        ats.append(f1_t)
        tiles.append({
            "label": f"F1 BEAT CHECK ({f1_t:.2f}s)",
            "line1": "v8.3 <2.5s visual beat check",
            "line2": "",
        })
    for s in shots:
        sample_t = min(s["e"] - 0.16, max(s["t"] + s["d"] * 0.80, s["t"] + 0.65))
        sample_t = max(sample_t, s["t"] + 0.08)
        ats.append(round(sample_t, 2))
        spoken = s.get("spoken") or s.get("at") or ""
        tiles.append({
            "label": f"S{s['k']} {s['kind']} ({s['t']:.1f}-{s['e']:.1f}s)",
            "line1": f'"{spoken[:34]}"',
            "line2": spoken[34:68],
        })

    npx = shutil.which("npx") or "npx"
    cmd = [
        npx, "--yes", "hyperframes", "snapshot", str(ep),
        "--at", ",".join(map(str, ats)),
        "--no-end",
        "-o", str(out / "frames"),
    ]
    subprocess.run(cmd, check=True)

    frames = sorted((out / "frames").glob("*.png"))
    if len(frames) != len(tiles):
        print(f"! warning: got {len(frames)} frames for {len(tiles)} storyboard tiles")

    # Vertical 9:16 thumbnails in 5-column grid (324 x 576 per tile)
    tw, th = 324, 576
    cols = min(5, max(1, len(frames)))
    rows = (len(frames) + cols - 1) // cols
    pad = 20
    footer_h = 84

    sheet = Image.new(
        "RGB",
        (cols * (tw + pad) + pad, rows * (th + footer_h + pad) + pad),
        (16, 17, 22),
    )
    dr = ImageDraw.Draw(sheet)
    f_head = load_font(15)
    f_sub = load_font(14)

    for q, (frame_path, tile) in enumerate(zip(frames, tiles)):
        x = pad + (q % cols) * (tw + pad)
        y = pad + (q // cols) * (th + footer_h + pad)
        im = Image.open(frame_path).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        sheet.paste(im, (x, y))
        dr.rectangle([x, y, x + tw - 1, y + th - 1], outline=(56, 60, 72), width=2)
        dr.text(
            (x + 2, y + th + 8),
            tile["label"],
            fill=(255, 130, 75),
            font=f_head,
        )
        dr.text((x + 2, y + th + 32), tile["line1"], fill=(235, 232, 224), font=f_sub)
        if tile["line2"]:
            dr.text((x + 2, y + th + 52), tile["line2"], fill=(185, 188, 198), font=f_sub)

    dest = out / "storyboard.jpg"
    sheet.save(dest, quality=90)
    print(f"Storyboard saved -> {dest} ({len(frames)} shots)")


if __name__ == "__main__":
    main()
