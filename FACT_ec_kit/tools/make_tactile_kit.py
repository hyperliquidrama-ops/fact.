#!/usr/bin/env python3
"""Generate reusable tactile paper textures & hand-drawn stop-motion overlays for a FACT episode.

Usage:
  python3 FACT_ec_kit/tools/make_tactile_kit.py --out <episode>/assets --tag "TECH / 009"
"""
import argparse
import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_FONTS = REPO_ROOT / 'FACT_template_v3' / 'assets' / 'fonts'


def load_font(fonts_dir: Path, name: str, size: int):
    return ImageFont.truetype(str(fonts_dir / name), size)


def make_paper_texture(path: Path, base_rgb, grain_amp, fiber_amp, vignette_strength, seed):
    rng = np.random.default_rng(seed)
    W, H = 1080, 1920
    coarse = rng.normal(0, 1, (H // 16, W // 16)).astype(np.float32)
    coarse_img = Image.fromarray(np.clip(coarse * 40 + 128, 0, 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
    coarse_arr = (np.asarray(coarse_img, dtype=np.float32) - 128.0) / 40.0

    fine = rng.normal(0, 1, (H // 2, W // 2)).astype(np.float32)
    fine_img = Image.fromarray(np.clip(fine * 45 + 128, 0, 255).astype(np.uint8)).resize((W, H), Image.BILINEAR)
    fine_arr = (np.asarray(fine_img, dtype=np.float32) - 128.0) / 45.0

    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    rad = np.sqrt(((xx - W * 0.5) / (W * 0.55)) ** 2 + ((yy - H * 0.45) / (H * 0.58)) ** 2)
    vig = 1.0 - vignette_strength * np.clip((rad - 0.35) / 1.15, 0, 1.4) ** 1.6
    flecks = (rng.random((H, W)) > 0.9985).astype(np.float32) * -14.0

    img = np.zeros((H, W, 3), dtype=np.float32)
    for c in range(3):
        img[:, :, c] = np.clip((base_rgb[c] + coarse_arr * fiber_amp + fine_arr * grain_amp + flecks) * vig, 0, 255)
    Image.fromarray(img.astype(np.uint8), 'RGB').save(path, optimize=True)


def make_marker_oval(path: Path, color_rgb, w=660, h=330, seed=101):
    rng = np.random.default_rng(seed)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    cx, cy, rx, ry = w * 0.5, h * 0.52, w * 0.43, h * 0.39
    for strand in range(5):
        pts = []
        drx, dry = rng.uniform(-5, 5), rng.uniform(-4, 4)
        for i in range(135):
            ang = -math.pi * 0.85 + (i / 134.0) * math.pi * 2.15
            wob = math.sin(ang * 3.0 + strand) * 4.5 + math.cos(ang * 5.0) * 2.5
            pts.append((cx + (rx + drx + wob) * math.cos(ang), cy + (ry + dry + wob * 0.7) * math.sin(ang)))
        draw.line(pts, fill=(*color_rgb, int(rng.uniform(165, 245))), width=int(rng.uniform(5, 9)), joint='curve')
    arr = np.asarray(im, dtype=np.uint8).copy()
    mask = (rng.random((h, w)) > 0.12).astype(np.float32)
    arr[:, :, 3] = (arr[:, :, 3].astype(np.float32) * (0.75 + 0.25 * mask)).astype(np.uint8)
    Image.fromarray(arr, 'RGBA').save(path)


def make_tape(path: Path, w=230, h=58, seed=201):
    rng = np.random.default_rng(seed)
    arr = np.zeros((h, w, 4), dtype=np.float32)
    arr[:, :, 0] = 236 + rng.normal(0, 4.5, (h, w))
    arr[:, :, 1] = 223 + rng.normal(0, 4.5, (h, w))
    arr[:, :, 2] = 191 + rng.normal(0, 4.5, (h, w))
    arr[:, :, :3] = np.clip(arr[:, :, :3] + rng.normal(0, 3.0, (h, 1))[:, :, None], 0, 255)
    alpha = np.full((h, w), 218.0, dtype=np.float32)
    for y in range(h):
        alpha[y, :max(0, int(10 + 7 * math.sin(y * 0.55) + rng.uniform(-2, 2)))] = 0
        alpha[y, min(w, int(w - 10 + 7 * math.cos(y * 0.48) + rng.uniform(-2, 2))):] = 0
    arr[:, :, 3] = alpha
    Image.fromarray(arr.astype(np.uint8), 'RGBA').save(path)


def make_header(path: Path, fonts_dir: Path, tag: str, ink_rgb):
    w, h = 1080, 180
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    f_b = load_font(fonts_dir, 'inter-800.woff2', 40)
    f_t = load_font(fonts_dir, 'inter-600.woff2', 22)
    draw.text((72, 74), 'FACT', font=f_b, fill=(*ink_rgb, 255))
    bx = draw.textbbox((72, 74), 'FACT', font=f_b)[2]
    draw.ellipse([bx + 4, 99, bx + 15, 110], fill=(255, 99, 43, 255))
    tb = draw.textbbox((0, 0), tag, font=f_t)
    tw = tb[2] - tb[0]
    px0 = 1008 - tw - 46
    draw.rounded_rectangle([px0, 74, 1008, 118], radius=22, outline=(*ink_rgb, 230), width=3)
    draw.text((px0 + 23, 84), tag, font=f_t, fill=(*ink_rgb, 240))
    im.save(path)


def make_underline(path: Path):
    w, h = 660, 96
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw.line([(20 + i * 6.2, 28 + 5 * math.sin(i * 0.08)) for i in range(100)], fill=(246, 241, 231, 245), width=11, joint='curve')
    draw.line([(60 + i * 5.4, 62 + 4 * math.cos(i * 0.09)) for i in range(100)], fill=(255, 99, 43, 245), width=9, joint='curve')
    im.save(path)


def make_highlighter(path: Path):
    w, h = 620, 100
    rng = np.random.default_rng(505)
    arr = np.zeros((h, w, 4), dtype=np.float32)
    arr[:, :, 0], arr[:, :, 1], arr[:, :, 2] = 255, 104, 43
    alpha = np.full((h, w), 108.0, dtype=np.float32)
    for y in range(h):
        alpha[y, :max(0, int(18 - y * 0.14 + rng.uniform(-2, 2)))] = 0
        alpha[y, min(w, int(w - 10 - y * 0.12 + rng.uniform(-2, 2))):] = 0
    arr[:, :, 3] = alpha
    Image.fromarray(arr.astype(np.uint8), 'RGBA').save(path)


def make_compare_arrows(path: Path):
    w, h = 820, 130
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    pts = [(120 + (i / 80.0) * 580, 96 - 68 * math.sin(math.pi * i / 80.0)) for i in range(81)]
    draw.line(pts, fill=(165, 121, 227, 250), width=9, joint='curve')
    draw.line([(146, 62), (114, 98), (160, 108)], fill=(255, 99, 43, 255), width=9, joint='curve')
    draw.line([(674, 62), (706, 98), (660, 108)], fill=(255, 99, 43, 255), width=9, joint='curve')
    im.save(path)


def make_torn_scrap(path: Path, color_rgb=(244, 238, 224), w=420, h=260, seed=606):
    """Organic hand-torn paper scrap for out-of-focus foreground 3D parallax."""
    rng = np.random.default_rng(seed)
    arr = np.zeros((h, w, 4), dtype=np.float32)
    grain = rng.normal(0, 5.0, (h, w))
    for c in range(3):
        arr[:, :, c] = np.clip(color_rgb[c] + grain, 0, 255)
    alpha = np.full((h, w), 255.0, dtype=np.float32)
    # Jagged deckled tear along all 4 sides
    for y in range(h):
        lx = int(28 + 14 * math.sin(y * 0.09) + 6 * math.cos(y * 0.27) + rng.uniform(-3, 3))
        rx = int(w - 28 + 14 * math.cos(y * 0.08) + 6 * math.sin(y * 0.24) + rng.uniform(-3, 3))
        alpha[y, :max(0, lx)] = 0
        alpha[y, min(w, rx):] = 0
    for x in range(w):
        ty = int(26 + 12 * math.cos(x * 0.07) + 5 * math.sin(x * 0.22) + rng.uniform(-3, 3))
        by = int(h - 26 + 12 * math.sin(x * 0.08) + 5 * math.cos(x * 0.21) + rng.uniform(-3, 3))
        alpha[:max(0, ty), x] = 0
        alpha[min(h, by):, x] = 0
    arr[:, :, 3] = alpha
    Image.fromarray(arr.astype(np.uint8), 'RGBA').save(path)


def make_underline_single(path: Path, color_rgb=(255, 99, 43)):
    w, h = 640, 64
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    pts = [(24 + i * 5.9, 34 + 4.2 * math.sin(i * 0.075)) for i in range(100)]
    draw.line(pts, fill=(*color_rgb, 245), width=13, joint='curve')
    im.save(path)


def make_cross_red(path: Path):
    w, h = 420, 200
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    p1 = [(36 + i * 3.48, 34 + i * 1.32 + 3.5 * math.sin(i * 0.14)) for i in range(100)]
    p2 = [(384 - i * 3.48, 36 + i * 1.28 + 3.5 * math.cos(i * 0.13)) for i in range(100)]
    draw.line(p1, fill=(235, 58, 42, 245), width=15, joint='curve')
    draw.line(p2, fill=(235, 58, 42, 245), width=15, joint='curve')
    im.save(path)


def make_box_highlight(path: Path, color_rgb=(255, 99, 43)):
    w, h = 680, 210
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw.rounded_rectangle([14, 14, w - 14, h - 14], radius=22, outline=(*color_rgb, 245), width=10)
    im.save(path)


def make_arrow_down(path: Path, color_rgb=(255, 99, 43)):
    w, h = 220, 260
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    shaft = [(92 + 24 * math.sin(i / 60.0 * math.pi), 22 + i * 3.2) for i in range(61)]
    draw.line(shaft, fill=(*color_rgb, 250), width=11, joint='curve')
    tip_x, tip_y = shaft[-1]
    draw.line([(tip_x - 30, tip_y - 26), (tip_x, tip_y + 4), (tip_x + 30, tip_y - 26)],
              fill=(*color_rgb, 250), width=11, joint='curve')
    im.save(path)


def make_split_divider(path: Path):
    w, h = 28, 1920
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw.rectangle([10, 0, 18, h], fill=(255, 99, 43, 255))
    im.save(path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True, help='Episode assets/ directory')
    ap.add_argument('--tag', required=True, help='Top-right topic badge text, e.g. "TECH / 009"')
    ap.add_argument('--fonts', default=str(DEFAULT_FONTS), help='Fonts directory with inter-*.woff2')
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    fonts_dir = Path(args.fonts)

    make_paper_texture(out / 'paper-cream.png', (245, 240, 229), 4.2, 4.5, 0.11, 801)
    make_paper_texture(out / 'paper-dark.png', (11, 11, 16), 3.4, 2.6, 0.22, 802)
    make_marker_oval(out / 'fx-oval-orange.png', (255, 99, 43), 660, 330, 101)
    make_marker_oval(out / 'fx-oval-black.png', (20, 19, 25), 580, 260, 102)
    make_tape(out / 'fx-tape.png')
    make_underline(out / 'fx-underline.png')
    make_underline_single(out / 'fx-underline-single.png')
    make_cross_red(out / 'fx-cross-red.png')
    make_box_highlight(out / 'fx-box-highlight.png')
    make_arrow_down(out / 'fx-arrow-down.png')
    make_split_divider(out / 'fx-split-divider.png')
    make_highlighter(out / 'fx-highlighter.png')
    make_compare_arrows(out / 'fx-compare-arrows.png')
    make_torn_scrap(out / 'fx-scrap-cream.png', (244, 238, 224), 420, 260, 606)
    make_torn_scrap(out / 'fx-scrap-orange.png', (255, 99, 43), 340, 220, 607)
    make_header(out / 'fx-header-dark-ink.png', fonts_dir, args.tag, (20, 19, 25))
    make_header(out / 'fx-header-light-ink.png', fonts_dir, args.tag, (246, 241, 231))
    print(f'Tactile stop-motion kit (v6) generated in {out} (tag={args.tag})')


if __name__ == '__main__':
    main()
