#!/usr/bin/env python3
"""Extract 1080x1920 poster cover (thumbnail.png) and 360px feed-size preview (thumbnail-preview.png)."""
import argparse
import subprocess
from pathlib import Path
from PIL import Image


def main():
    ap = argparse.ArgumentParser(description="Generate thumbnail.png & 360px thumbnail-preview.png for FACT v7.")
    src = ap.add_mutually_exclusive_group(required=True)
    src.add_argument("--video", help="Rendered MP4 path to extract cover frame from")
    src.add_argument("--image", help="Existing 1080x1920 PNG/JPG snapshot to use as cover")
    ap.add_argument("--at", type=float, default=0.5, help="Timestamp in seconds when extracting from --video")
    ap.add_argument("--out", required=True, help="Output directory, e.g. <EP>/output")
    args = ap.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    thumb_path = out_dir / "thumbnail.png"
    preview_path = out_dir / "thumbnail-preview.png"

    if args.video:
        subprocess.run(
            [
                "ffmpeg", "-y", "-ss", str(args.at),
                "-i", str(args.video),
                "-frames:v", "1",
                str(thumb_path),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    else:
        im = Image.open(args.image).convert("RGB")
        im.save(thumb_path, optimize=True)

    im = Image.open(thumb_path)
    # Create clean 360px-wide mobile grid preview (keeps 9:16 ratio -> 360x640)
    pw = 360
    ph = round(im.height * (pw / im.width))
    im.resize((pw, ph), Image.Resampling.LANCZOS).save(preview_path, optimize=True)
    print(f"Saved {thumb_path} ({im.size}) and {preview_path} ({pw}x{ph})")


if __name__ == "__main__":
    main()
