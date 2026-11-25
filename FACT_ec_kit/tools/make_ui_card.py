#!/usr/bin/env python3
"""Pixel-sharp Indonesian UI & Editorial Hero Card Generator for FACT v6 (EffectCraft).

Generates 0%-typo transparent RGBA PNGs for EffectCraft multi-state sequences
(EC.addStateSwitch / EC.addHeroFocus / EC.addSplitScreen):
  - phone     : Clean Android phone mockup (header, status banner, photo/card grid, tap ring)
  - pricetag  : Bold tactile price tag (ala FACT_FINANCE_002) with discount badge & strikethrough
  - receipt   : Crisp Indonesian thermal receipt (items, subtotal, total, highlight row)
  - splitcard : High-contrast status/conflict card for Frame 0 Split-Screen

Usage:
  python3 FACT_ec_kit/tools/make_ui_card.py --spec ui_spec.json --out <EP>/assets/ui
"""
import argparse
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_FONTS = REPO_ROOT / 'FACT_template_v3' / 'assets' / 'fonts'

PALETTE = {
    'ink': (18, 19, 26),
    'cream': (246, 241, 231),
    'white': (255, 255, 255),
    'muted': (110, 108, 118),
    'orange': (255, 99, 43),
    'red': (225, 49, 49),
    'green': (24, 168, 92),
    'teal': (18, 148, 138),
    'dark': (18, 20, 28),
    'slate': (36, 40, 52),
    'tag_yellow': (248, 196, 108),
    'violet': (165, 121, 227),
}


def _color(val, default=(18, 19, 26)):
    if val is None:
        return default
    if isinstance(val, str):
        if val in PALETTE:
            return PALETTE[val]
        if val.startswith('#') and len(val) == 7:
            return tuple(int(val[i:i + 2], 16) for i in (1, 3, 5))
    return tuple(val)


def _font(fonts_dir: Path, weight: str, size: int):
    fmap = {
        'regular': 'inter-400.woff2',
        'medium': 'inter-500.woff2',
        'semibold': 'inter-600.woff2',
        'bold': 'inter-700.woff2',
        'extrabold': 'inter-800.woff2',
    }
    return ImageFont.truetype(str(fonts_dir / fmap.get(weight, 'inter-700.woff2')), size)


def _fit_font(draw: ImageDraw.ImageDraw, fonts_dir: Path, weight: str, text: str, max_w: int, max_size: int, min_size: int = 18):
    sz = max_size
    while sz > min_size:
        f = _font(fonts_dir, weight, sz)
        if draw.textbbox((0, 0), text, font=f)[2] <= max_w:
            return f
        sz -= 2
    return _font(fonts_dir, weight, min_size)


def render_phone(spec: dict, fonts_dir: Path) -> Image.Image:
    w, h = spec.get('width', 520), spec.get('height', 940)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    # Phone chassis & screen
    pad = 16
    d.rounded_rectangle([pad, pad, w - pad, h - pad], radius=56, fill=(24, 26, 34, 255), outline=(66, 70, 84, 255), width=4)
    scr = [pad + 16, pad + 18, w - pad - 16, h - pad - 18]
    dark_ui = spec.get('dark', False)
    bg = (22, 24, 30, 255) if dark_ui else (250, 250, 252, 255)
    fg = (246, 246, 250) if dark_ui else (22, 24, 32)
    d.rounded_rectangle(scr, radius=42, fill=bg)

    # Top notch / status bar
    sx0, sy0, sx1, sy1 = scr
    cx = (sx0 + sx1) // 2
    d.rounded_rectangle([cx - 56, sy0 + 14, cx + 56, sy0 + 30], radius=8, fill=(20, 22, 28, 255))
    f_sm = _font(fonts_dir, 'semibold', 22)
    f_md = _font(fonts_dir, 'bold', 28)
    f_lg = _font(fonts_dir, 'extrabold', 44)
    f_reg = _font(fonts_dir, 'medium', 23)

    d.text((sx0 + 28, sy0 + 14), spec.get('time', '09:41'), font=f_sm, fill=fg)
    if spec.get('device_label'):
        badge_col = _color(spec.get('device_color', 'ink'))
        tw = d.textbbox((0, 0), spec['device_label'], font=f_sm)[2]
        d.rounded_rectangle([sx1 - tw - 48, sy0 + 48, sx1 - 20, sy0 + 88], radius=14, fill=(*badge_col, 255))
        d.text((sx1 - tw - 34, sy0 + 56), spec['device_label'], font=f_sm, fill=(255, 255, 255))

    y = sy0 + 54
    if spec.get('app_title'):
        d.text((sx0 + 28, y), spec['app_title'], font=f_md, fill=fg)
        y += 50

    # Optional status banner (e.g. QRIS Berhasil / Terhapus)
    if spec.get('banner_title'):
        b_col = _color(spec.get('banner_color', 'green'))
        bh = 190 if spec.get('banner_value') else 120
        d.rounded_rectangle([sx0 + 24, y, sx1 - 24, y + bh], radius=24, fill=(*b_col, 255))
        d.text((sx0 + 46, y + 24), spec['banner_title'], font=f_md, fill=(255, 255, 255))
        if spec.get('banner_value'):
            d.text((sx0 + 46, y + 74), spec['banner_value'], font=f_lg, fill=(255, 255, 255))
        if spec.get('banner_sub'):
            d.text((sx0 + 46, y + 136), spec['banner_sub'], font=f_reg, fill=(242, 248, 244))
        y += bh + 24

    # Optional photo/item tiles (e.g. Google Foto 2x2 grid with deleted state)
    tiles = spec.get('tiles', [])
    if tiles:
        cols = 2
        gap = 16
        tw = (sx1 - sx0 - 48 - gap) // cols
        th = 165
        for i, tile in enumerate(tiles):
            r, c = divmod(i, cols)
            tx0 = sx0 + 24 + c * (tw + gap)
            ty0 = y + r * (th + gap)
            deleted = tile.get('deleted', False)
            tcol = (232, 232, 236) if deleted else _color(tile.get('color', 'teal'))
            if deleted:
                d.rounded_rectangle([tx0, ty0, tx0 + tw, ty0 + th], radius=18, fill=(*tcol, 140),
                                    outline=(195, 60, 60, 230), width=4)
                d.text((tx0 + 18, ty0 + th // 2 - 14), tile.get('label', 'HILANG'), font=f_sm, fill=(200, 45, 45))
            else:
                d.rounded_rectangle([tx0, ty0, tx0 + tw, ty0 + th], radius=18, fill=(*tcol, 255))
                d.text((tx0 + 18, ty0 + th - 42), tile.get('label', f'Foto {i + 1}'), font=f_sm, fill=(255, 255, 255))
            if tile.get('selected'):
                d.rounded_rectangle([tx0 - 4, ty0 - 4, tx0 + tw + 4, ty0 + th + 4], radius=20,
                                    outline=(255, 99, 43, 255), width=6)
        rows = (len(tiles) + cols - 1) // cols
        y += rows * (th + gap) + 12

    # Optional action buttons at bottom (with optional active highlight + tap ring)
    buttons = spec.get('buttons', [])
    if buttons:
        by = sy1 - 24 - len(buttons) * 78
        for btn in buttons:
            active = btn.get('active', False)
            bcol = _color(btn.get('color', 'orange' if active else 'slate'))
            fill = (*bcol, 255) if active else ((46, 50, 62, 255) if dark_ui else (234, 236, 242, 255))
            tcol = (255, 255, 255) if active else fg
            rect = [sx0 + 24, by, sx1 - 24, by + 64]
            d.rounded_rectangle(rect, radius=18, fill=fill)
            max_btn_w = (sx1 - sx0 - 156) if btn.get('tap') else (sx1 - sx0 - 92)
            f_btn = _fit_font(d, fonts_dir, 'bold', btn['label'], max_btn_w, 27, 18)
            bh_txt = d.textbbox((0, 0), btn['label'], font=f_btn)
            d.text((sx0 + 42, by + (64 - (bh_txt[3] - bh_txt[1])) // 2 - bh_txt[1]), btn['label'], font=f_btn, fill=tcol)
            if btn.get('tap'):
                rx, ry = sx1 - 62, by + 32
                d.ellipse([rx - 24, ry - 24, rx + 24, ry + 24], outline=(255, 255, 255, 240), width=5)
                d.ellipse([rx - 11, ry - 11, rx + 11, ry + 11], fill=(255, 255, 255, 210))
            by += 78
    return im


def render_pricetag(spec: dict, fonts_dir: Path) -> Image.Image:
    w, h = spec.get('width', 820), spec.get('height', 460)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    bg = _color(spec.get('color', 'tag_yellow'))
    ink = _color(spec.get('ink', 'ink'))
    d.rounded_rectangle([24, 36, w - 24, h - 24], radius=34, fill=(*bg, 255), outline=(*ink, 45), width=3)
    # Tag punch hole
    d.ellipse([64, 72, 108, 116], fill=(20, 20, 26, 255), outline=(255, 255, 255, 210), width=5)

    f_kicker = _font(fonts_dir, 'bold', 28)
    f_price = _font(fonts_dir, 'extrabold', 102)
    f_old = _font(fonts_dir, 'bold', 42)
    f_sub = _font(fonts_dir, 'medium', 30)

    if spec.get('kicker'):
        d.text((134, 76), spec['kicker'].upper(), font=f_kicker, fill=(*ink, 195))
    if spec.get('old_price'):
        op = spec['old_price']
        d.text((76, 152), op, font=f_old, fill=(*ink, 130))
        ob = d.textbbox((76, 152), op, font=f_old)
        mid_y = (ob[1] + ob[3]) // 2
        d.line([(ob[0] - 6, mid_y), (ob[2] + 6, mid_y)], fill=(225, 49, 49, 255), width=6)
    d.text((76, 204), spec.get('price', 'Rp100.000'), font=f_price, fill=(*ink, 255))
    if spec.get('subtitle'):
        d.text((78, 344), spec['subtitle'], font=f_sub, fill=(*ink, 210))

    if spec.get('badge'):
        bcol = _color(spec.get('badge_color', 'orange'))
        f_b = _font(fonts_dir, 'extrabold', 42)
        bw = d.textbbox((0, 0), spec['badge'], font=f_b)[2] + 56
        bx0 = w - bw - 16
        d.rounded_rectangle([bx0, 12, w - 16, 100], radius=24, fill=(*bcol, 255))
        d.text((bx0 + 28, 30), spec['badge'], font=f_b, fill=(255, 255, 255))
    return im


def render_receipt(spec: dict, fonts_dir: Path) -> Image.Image:
    items = spec.get('items', [])
    w = spec.get('width', 640)
    h = 250 + len(items) * 62 + (110 if spec.get('total') else 0)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    # Paper body + zigzag bottom edge
    body_h = h - 24
    d.rectangle([20, 16, w - 20, body_h], fill=(252, 249, 242, 255))
    zig = []
    step = 24
    for x in range(20, w - 20 + 1, step):
        zig.append((x, body_h))
        if x + step // 2 <= w - 20:
            zig.append((x + step // 2, body_h + 16))
    zig.extend([(w - 20, body_h - 4), (20, body_h - 4)])
    d.polygon(zig, fill=(252, 249, 242, 255))

    f_hdr = _font(fonts_dir, 'extrabold', 38)
    f_sub = _font(fonts_dir, 'medium', 24)
    f_row = _font(fonts_dir, 'semibold', 28)
    f_tot = _font(fonts_dir, 'extrabold', 46)

    d.text((54, 48), spec.get('store', 'STRUK BELANJA'), font=f_hdr, fill=PALETTE['ink'])
    if spec.get('meta'):
        d.text((54, 98), spec['meta'], font=f_sub, fill=PALETTE['muted'])
    d.line([(54, 146), (w - 54, 146)], fill=(195, 190, 180, 255), width=3)

    y = 170
    for it in items:
        hl = it.get('highlight', False)
        if hl:
            d.rounded_rectangle([42, y - 8, w - 42, y + 46], radius=10, fill=(255, 99, 43, 48))
        val_txt = str(it.get('value', ''))
        vw = d.textbbox((0, 0), val_txt, font=f_row)[2]
        tcol = PALETTE['orange'] if hl else PALETTE['ink']
        d.text((54, y), str(it.get('label', '')), font=f_row, fill=tcol)
        d.text((w - 54 - vw, y), val_txt, font=f_row, fill=tcol)
        y += 62

    if spec.get('total'):
        d.line([(54, y + 4), (w - 54, y + 4)], fill=PALETTE['ink'], width=4)
        d.text((54, y + 24), spec.get('total_label', 'TOTAL'), font=f_row, fill=PALETTE['muted'])
        tw = d.textbbox((0, 0), spec['total'], font=f_tot)[2]
        d.text((w - 54 - tw, y + 18), spec['total'], font=f_tot, fill=PALETTE['ink'])
    return im


def render_splitcard(spec: dict, fonts_dir: Path) -> Image.Image:
    w, h = spec.get('width', 480), spec.get('height', 420)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    bg = _color(spec.get('bg', 'dark'))
    accent = _color(spec.get('accent', 'orange'))
    fg = _color(spec.get('fg', 'white'))
    d.rounded_rectangle([12, 12, w - 12, h - 12], radius=28, fill=(*bg, 255), outline=(*accent, 255), width=6)

    f_tag = _font(fonts_dir, 'extrabold', 26)
    f_val = _fit_font(d, fonts_dir, 'extrabold', spec.get('title', ''), w - 76, 60, 28)
    f_sub = _fit_font(d, fonts_dir, 'semibold', spec.get('subtitle', ''), w - 76, 30, 20)

    if spec.get('tag'):
        d.rounded_rectangle([36, 36, w - 36, 90], radius=14, fill=(*accent, 255))
        d.text((54, 48), spec['tag'].upper(), font=f_tag, fill=(255, 255, 255))
    d.text((38, 138), spec.get('title', ''), font=f_val, fill=(*fg, 255))
    if spec.get('subtitle'):
        d.text((38, 224), spec['subtitle'], font=f_sub, fill=(*fg, 215))
    if spec.get('footer'):
        d.text((38, h - 76), spec['footer'], font=f_tag, fill=(*accent, 255))
    return im


RENDERERS = {
    'phone': render_phone,
    'pricetag': render_pricetag,
    'receipt': render_receipt,
    'splitcard': render_splitcard,
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--spec', required=True, help='JSON file with list of UI card specs (or single spec dict)')
    ap.add_argument('--out', required=True, help='Output folder, e.g. <EP>/assets/ui')
    ap.add_argument('--fonts', default=str(DEFAULT_FONTS), help='Fonts directory with inter-*.woff2')
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    fonts_dir = Path(args.fonts)
    raw = json.loads(Path(args.spec).read_text(encoding='utf-8'))
    specs = raw if isinstance(raw, list) else raw.get('cards', [raw])

    for i, sp in enumerate(specs):
        kind = sp.get('type', 'splitcard')
        if kind not in RENDERERS:
            raise SystemExit(f'Unknown card type "{kind}". Supported: {", ".join(RENDERERS)}')
        name = sp.get('name', f'{kind}_{i + 1}')
        img = RENDERERS[kind](sp, fonts_dir)
        dest = out / f'{name}.png'
        img.save(dest, optimize=True)
        print(f'Rendered UI card [{kind}] -> {dest} ({img.size})')


if __name__ == '__main__':
    main()
