#!/usr/bin/env python3
"""Universal Studio Cutout & Stop-Motion Paper Sticker Generator for FACT episodes (v6).

Converts any folder of raw studio images on clean white/off-white OR chroma-key
backgrounds (#00FF00 green / #0000FF blue / #FF00FF magenta) into:
  - <stem>.png          (clean transparent RGBA cutout — recommended for dark mode & real objects)
  - <stem>-sticker.png  (hand-cut irregular warm-ivory paper sticker border — optional for light mode)
  - cutouts_verify.png  (dark-slate visual QA sheet showing clean + sticker previews)

Usage:
  python3 FACT_ec_kit/tools/cutout_props.py --in assets/raw_props --out assets/props [--bg-mode auto] [--luma 236] [--sat 18]
"""
import argparse
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage


def _detect_chroma_bg(bg_rgb: np.ndarray):
    """Return ('green'|'blue'|'magenta', bg_rgb) if border median is a vivid chroma key."""
    r, g, b = float(bg_rgb[0]), float(bg_rgb[1]), float(bg_rgb[2])
    sat = max(r, g, b) - min(r, g, b)
    if sat < 55:
        return None
    if g > r + 45 and g > b + 45:
        return 'green'
    if b > r + 45 and b > g + 45:
        return 'blue'
    if r > g + 45 and b > g + 45:
        return 'magenta'
    return None


def _despill(arr: np.ndarray, chroma: str, fg_alpha: np.ndarray) -> np.ndarray:
    """Suppress chroma spill around foreground edges without shifting interior colors."""
    out = arr.copy()
    edge = (fg_alpha > 0.02) & (fg_alpha < 0.995)
    # Also gently despill 3px inward from mask boundary
    inner_edge = ndimage.binary_dilation(fg_alpha < 0.5, iterations=3) & (fg_alpha >= 0.5)
    zone = edge | inner_edge
    if chroma == 'green':
        limit = np.maximum(out[:, :, 0], out[:, :, 2])
        excess = np.maximum(0.0, out[:, :, 1] - limit)
        out[:, :, 1] = np.where(zone, out[:, :, 1] - excess * 0.85, out[:, :, 1])
    elif chroma == 'blue':
        limit = np.maximum(out[:, :, 0], out[:, :, 1])
        excess = np.maximum(0.0, out[:, :, 2] - limit)
        out[:, :, 2] = np.where(zone, out[:, :, 2] - excess * 0.85, out[:, :, 2])
    elif chroma == 'magenta':
        limit = out[:, :, 1]
        for ch in (0, 2):
            excess = np.maximum(0.0, out[:, :, ch] - limit)
            out[:, :, ch] = np.where(zone, out[:, :, ch] - excess * 0.5, out[:, :, ch])
    return np.clip(out, 0, 255)


def extract_cutout(src_path: Path, luma_thr: float, sat_thr: float, seed: int, bg_mode: str = 'auto', use_rembg: bool = False):
    im = Image.open(src_path).convert('RGB')
    arr = np.asarray(im, dtype=np.float32)
    h, w, _ = arr.shape

    border = np.concatenate([arr[0, :], arr[-1, :], arr[:, 0], arr[:, -1]], axis=0)
    bg_rgb = np.median(border, axis=0)

    chroma = None
    if bg_mode == 'chroma':
        chroma = _detect_chroma_bg(bg_rgb) or 'green'
    elif bg_mode == 'auto':
        chroma = _detect_chroma_bg(bg_rgb)

    alpha = None
    if use_rembg and chroma is None:
        try:
            from rembg import remove  # type: ignore
            rem_img = remove(im).convert('RGBA')
            rem_arr = np.asarray(rem_img, dtype=np.float32)
            arr = rem_arr[:, :, :3]
            alpha = rem_arr[:, :, 3] / 255.0
        except Exception:
            alpha = None

    if alpha is None:
        diff = np.linalg.norm(arr - bg_rgb[None, None, :], axis=2)
        if chroma is not None:
            r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
            if chroma == 'green':
                bg_cand = ((g - np.maximum(r, b)) > 26) & (diff <= 135)
            elif chroma == 'blue':
                bg_cand = ((b - np.maximum(r, g)) > 26) & (diff <= 135)
            else:
                bg_cand = ((np.minimum(r, b) - g) > 26) & (diff <= 135)
        else:
            luma = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
            sat = np.max(arr, axis=2) - np.min(arr, axis=2)
            bg_cand = (luma >= luma_thr) & (sat <= sat_thr) & (diff <= (255 - luma_thr) * 2.2 + 14)

        # Border-seeded flood-fill keeps interior whites/greens intact!
        labeled, _ = ndimage.label(bg_cand)
        edge_labels = set()
        edge_labels.update(np.unique(labeled[0, :]))
        edge_labels.update(np.unique(labeled[-1, :]))
        edge_labels.update(np.unique(labeled[:, 0]))
        edge_labels.update(np.unique(labeled[:, -1]))
        edge_labels.discard(0)

        fg_mask = ~np.isin(labeled, list(edge_labels))
        fg_mask = ndimage.binary_fill_holes(fg_mask)

        fg_labeled, num_fg = ndimage.label(fg_mask)
        if num_fg > 1:
            sizes = ndimage.sum(fg_mask, fg_labeled, range(1, num_fg + 1))
            keep = [i + 1 for i, sz in enumerate(sizes) if sz >= 0.012 * h * w]
            if keep:
                fg_mask = np.isin(fg_labeled, keep)

        fg_eroded = ndimage.binary_erosion(fg_mask, iterations=1)
        alpha = ndimage.gaussian_filter(fg_eroded.astype(np.float32), sigma=0.85)
        alpha = np.clip((alpha - 0.15) / 0.72, 0.0, 1.0)
        if chroma is not None:
            arr = _despill(arr, chroma, alpha)

    ys, xs = np.where(alpha > 0.05)
    if len(ys) == 0:
        raise RuntimeError(f'Empty foreground mask for {src_path} — lower --luma or check background.')

    pad = 42
    y0, y1 = max(0, ys.min() - pad), min(h, ys.max() + pad)
    x0, x1 = max(0, xs.min() - pad), min(w, xs.max() + pad)

    clean_rgba = np.dstack([arr[y0:y1, x0:x1], alpha[y0:y1, x0:x1] * 255.0]).astype(np.uint8)
    clean_img = Image.fromarray(clean_rgba, 'RGBA')
    clean_img.thumbnail((1100, 1100), Image.LANCZOS)

    # Organic scissor-cut stop-motion paper sticker border
    cw, ch = clean_img.size
    a_np = np.asarray(clean_img, dtype=np.float32)[:, :, 3] / 255.0
    rgb_np = np.asarray(clean_img, dtype=np.float32)[:, :, :3]

    dist = ndimage.distance_transform_edt(a_np < 0.35)
    rng = np.random.default_rng(seed)
    wob_small = rng.normal(0, 1, (max(8, ch // 28), max(8, cw // 28))).astype(np.float32)
    wob_img = Image.fromarray(np.clip(wob_small * 45 + 128, 0, 255).astype(np.uint8)).resize((cw, ch), Image.BICUBIC)
    wob = (np.asarray(wob_img, dtype=np.float32) - 128.0) / 45.0

    paper_mask = np.clip((12.5 + wob * 2.6 - dist) * 1.4, 0.0, 1.0)
    grain = rng.normal(0, 3.2, (ch, cw)).astype(np.float32)
    paper_rgb = np.stack([
        np.clip(250 + grain, 0, 255),
        np.clip(246 + grain, 0, 255),
        np.clip(237 + grain, 0, 255),
    ], axis=2)

    out_rgb = rgb_np * a_np[:, :, None] + paper_rgb * (1.0 - a_np[:, :, None])
    out_a = np.maximum(a_np, paper_mask)
    sticker_img = Image.fromarray(np.dstack([out_rgb, out_a * 255.0]).astype(np.uint8), 'RGBA')
    mode_tag = f'chroma:{chroma}' if chroma else ('rembg' if use_rembg else 'white')
    return clean_img, sticker_img, mode_tag


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--in', dest='src_dir', required=True, help='Folder with raw white-bg or chroma-bg studio images')
    ap.add_argument('--out', dest='out_dir', required=True, help='Output folder for cutout PNGs')
    ap.add_argument('--bg-mode', choices=['auto', 'white', 'chroma'], default='auto',
                    help='Background detection mode (default auto: detects vivid green/blue/magenta chroma, else white)')
    ap.add_argument('--rembg', action='store_true', help='Use rembg ML segmentation for non-chroma images if installed')
    ap.add_argument('--luma', type=float, default=236.0, help='White-bg luminance threshold (default 236; use 214 for off-white sweeps)')
    ap.add_argument('--sat', type=float, default=18.0, help='White-bg max saturation (default 18)')
    args = ap.parse_args()

    src_dir = Path(args.src_dir)
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    exts = {'.jpg', '.jpeg', '.png', '.webp'}
    files = sorted(p for p in src_dir.iterdir() if p.is_file() and p.suffix.lower() in exts)
    if not files:
        raise SystemExit(f'No images found in {src_dir}')

    thumbs = []
    for idx, fp in enumerate(files):
        clean, sticker, mode_tag = extract_cutout(
            fp, args.luma, args.sat, seed=900 + idx, bg_mode=args.bg_mode, use_rembg=args.rembg
        )
        stem = fp.stem
        clean.save(out_dir / f'{stem}.png', optimize=True)
        sticker.save(out_dir / f'{stem}-sticker.png', optimize=True)
        print(f'Cutout {stem} [{mode_tag}]: {clean.size}')

        # Verify tile shows CLEAN cutout on dark slate (left) + STICKER on cream (right)
        tile = Image.new('RGB', (440, 260), (18, 18, 24))
        tile.paste((242, 236, 224), (220, 0, 440, 260))
        c_prev = clean.copy()
        c_prev.thumbnail((196, 224), Image.LANCZOS)
        tile.paste(c_prev, ((220 - c_prev.width) // 2, (260 - c_prev.height) // 2), c_prev)
        s_prev = sticker.copy()
        s_prev.thumbnail((196, 224), Image.LANCZOS)
        tile.paste(s_prev, (220 + (220 - s_prev.width) // 2, (260 - s_prev.height) // 2), s_prev)
        thumbs.append(tile)

    cols = min(2, len(thumbs))
    rows = (len(thumbs) + cols - 1) // cols
    sheet = Image.new('RGB', (440 * cols, 260 * rows), (12, 12, 16))
    for i, t in enumerate(thumbs):
        sheet.paste(t, ((i % cols) * 440, (i // cols) * 260))
    verify_path = out_dir / 'cutouts_verify.png'
    sheet.save(verify_path)
    print(f'Saved QA sheet (left=clean dark, right=sticker cream): {verify_path}')


if __name__ == '__main__':
    main()
