"""Generate bespoke tactile print/paper graphic elements for EffectCraft Stop-Motion v2."""
from pathlib import Path
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT = Path('/home/snelli5/Videos/fact./FACT_AI_008_effectcraft/assets')
OUT.mkdir(parents=True, exist_ok=True)
FONTS = Path('/home/snelli5/Videos/fact./FACT_AI_008_benchmark/assets/fonts')

def load_font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)

def add_paper_grain(rgba_arr, amp=5.5, seed=10):
    rng = np.random.default_rng(seed)
    h, w, _ = rgba_arr.shape
    noise = rng.normal(0, amp, (h, w, 1)).astype(np.float32)
    out = rgba_arr.astype(np.float32)
    out[:, :, :3] = np.clip(out[:, :, :3] + noise, 0, 255)
    return out.astype(np.uint8)

# ---------------------------------------------------------
# 1. Dry-brush Hand-Drawn Editorial Marker Ovals (Orange & Ink)
# ---------------------------------------------------------
def make_marker_oval(filename, color_rgb, w=660, h=320, seed=101):
    rng = np.random.default_rng(seed)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    cx, cy = w * 0.5, h * 0.52
    rx, ry = w * 0.43, h * 0.39
    # Draw multi-strand dry-brush marker stroke
    for strand in range(5):
        pts = []
        drx = rng.uniform(-5, 5)
        dry = rng.uniform(-4, 4)
        for i in range(135):
            ang = -math.pi * 0.85 + (i / 134.0) * math.pi * 2.15
            wob = math.sin(ang * 3.0 + strand) * 4.5 + math.cos(ang * 5.0) * 2.5
            x = cx + (rx + drx + wob) * math.cos(ang)
            y = cy + (ry + dry + wob * 0.7) * math.sin(ang)
            pts.append((x, y))
        alpha = int(rng.uniform(165, 245))
        width = int(rng.uniform(5, 9))
        draw.line(pts, fill=(*color_rgb, alpha), width=width, joint='curve')
    arr = np.asarray(im, dtype=np.uint8)
    # Subtle dry-brush speckle dropouts
    mask = (rng.random((h, w)) > 0.12).astype(np.float32)
    arr = arr.copy()
    arr[:, :, 3] = (arr[:, :, 3].astype(np.float32) * (0.75 + 0.25 * mask)).astype(np.uint8)
    Image.fromarray(arr, 'RGBA').save(OUT / filename)

make_marker_oval('fx-oval-orange.png', (255, 99, 43), 660, 330, seed=101)
make_marker_oval('fx-oval-black.png', (20, 19, 25), 580, 260, seed=102)

# ---------------------------------------------------------
# 2. Translucent Torn Masking Tape Strip
# ---------------------------------------------------------
def make_tape(filename, w=240, h=64, seed=201):
    rng = np.random.default_rng(seed)
    arr = np.zeros((h, w, 4), dtype=np.float32)
    # Base warm cream tape color
    arr[:, :, 0] = 236 + rng.normal(0, 4.5, (h, w))
    arr[:, :, 1] = 223 + rng.normal(0, 4.5, (h, w))
    arr[:, :, 2] = 191 + rng.normal(0, 4.5, (h, w))
    # Horizontal subtle crepe fibers
    fibers = rng.normal(0, 3.0, (h, 1))
    arr[:, :, :3] = np.clip(arr[:, :, :3] + fibers[:, :, None], 0, 255)
    # Jagged serrated torn left & right ends
    alpha = np.full((h, w), 218.0, dtype=np.float32)
    for y in range(h):
        left_cut = int(10 + 7 * math.sin(y * 0.55) + rng.uniform(-2, 2))
        right_cut = int(w - 10 + 7 * math.cos(y * 0.48) + rng.uniform(-2, 2))
        alpha[y, :max(0, left_cut)] = 0
        alpha[y, min(w, right_cut):] = 0
    arr[:, :, 3] = alpha
    Image.fromarray(arr.astype(np.uint8), 'RGBA').save(OUT / filename)

make_tape('fx-tape.png', 230, 58, seed=201)

# ---------------------------------------------------------
# 3. Distressed Ink Rubber Stamp: "DIIKUTIN ✓"
# ---------------------------------------------------------
def make_rubber_stamp(filename):
    w, h = 420, 140
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    # Filled FACT Orange stamp plate with crisp cream inner border
    draw.rounded_rectangle([8, 8, w - 8, h - 8], radius=14, fill=(255, 99, 43, 245), outline=(255, 245, 236, 250), width=6)
    draw.rounded_rectangle([20, 20, w - 20, h - 20], radius=8, outline=(255, 245, 236, 210), width=3)
    f = load_font('inter-800.woff2', 44)
    txt = 'DIIKUTIN'
    bbox = draw.textbbox((0, 0), txt, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = (w - tw - 54) / 2
    ty = (h - th) / 2 - 8
    draw.text((tx, ty), txt, font=f, fill=(255, 252, 247, 255))
    # Crisp hand-drawn vector checkmark right beside text
    cx = tx + tw + 16
    cy = h / 2 + 2
    draw.line([(cx, cy), (cx + 12, cy + 13), (cx + 34, cy - 16)], fill=(255, 252, 247, 255), width=8, joint='curve')
    # Distressed rubber ink grain
    rng = np.random.default_rng(301)
    arr = np.asarray(im, dtype=np.float32)
    grunge = rng.random((h, w))
    speckle = np.where(grunge > 0.93, 0.58, 1.0)
    arr[:, :, 3] *= speckle
    Image.fromarray(arr.astype(np.uint8), 'RGBA').save(OUT / filename)

make_rubber_stamp('fx-stamp-diikutin.png')

# ---------------------------------------------------------
# 4. Physical Cardstock Chat Slips (Scene 2) & Dossier (Scene 5)
# ---------------------------------------------------------
def make_slip(filename, bg_rgb, border_rgb, tag_text, tag_rgb, body_lines, body_rgb, seed=401):
    w, h = 520, 210
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw.rectangle([4, 4, w - 4, h - 4], fill=(*bg_rgb, 255), outline=(*border_rgb, 255), width=5)
    f_tag = load_font('inter-800.woff2', 26)
    f_body = load_font('inter-700.woff2', 36)
    draw.text((34, 28), tag_text, font=f_tag, fill=(*tag_rgb, 255))
    y = 74
    for line in body_lines:
        draw.text((34, y), line, font=f_body, fill=(*body_rgb, 255))
        y += 46
    arr = add_paper_grain(np.asarray(im), amp=4.0, seed=seed)
    Image.fromarray(arr, 'RGBA').save(OUT / filename)

make_slip(
    'fx-slip1.png',
    bg_rgb=(251, 248, 241), border_rgb=(24, 22, 30),
    tag_text='TANYA AI', tag_rgb=(112, 102, 92),
    body_lines=['“Gaji 5 juta,', 'investasi apa ya?”'], body_rgb=(20, 19, 24),
    seed=401
)
make_slip(
    'fx-slip2.png',
    bg_rgb=(27, 23, 40), border_rgb=(165, 121, 227),
    tag_text='SARAN AI', tag_rgb=(165, 121, 227),
    body_lines=['“Coba reksa dana', 'pasar uang…”'], body_rgb=(246, 241, 231),
    seed=402
)

# Editorial Dossier Cardstock (Scene 5)
def make_dossier(filename):
    w, h = 940, 560
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw.rectangle([4, 4, w - 4, h - 4], fill=(252, 249, 242, 255), outline=(22, 21, 28, 255), width=5)
    # Top registration hairline & subtle index lines
    draw.line([(44, 106), (w - 44, 106)], fill=(22, 21, 28, 45), width=2)
    draw.rectangle([44, 38, 430, 88], fill=(20, 19, 25, 255))
    f_pill = load_font('inter-800.woff2', 26)
    draw.text((66, 48), 'UOB ACSS · JUNI 2026', font=f_pill, fill=(246, 241, 231, 255))
    arr = add_paper_grain(np.asarray(im), amp=4.5, seed=405)
    Image.fromarray(arr, 'RGBA').save(OUT / filename)

make_dossier('fx-dossier.png')

# ---------------------------------------------------------
# 5. Stepped 100-Dot Punch-Card Matrix Frames (83% -> 21%)
# ---------------------------------------------------------
def make_dot_matrix(filename, lit_violet, lit_orange):
    w, h = 900, 620
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw.rectangle([2, 2, w - 2, h - 2], fill=(246, 241, 231, 14), outline=(246, 241, 231, 46), width=3)
    f_hd = load_font('inter-700.woff2', 26)
    draw.text((34, 24), 'PER 100 RESPONDEN', font=f_hd, fill=(214, 207, 194, 235))
    status = '83% PERNAH IKUT' if lit_orange == 0 else '83%  /  21%'
    s_col = (165, 121, 227, 255) if lit_orange == 0 else (255, 99, 43, 255)
    bbox = draw.textbbox((0, 0), status, font=f_hd)
    draw.text((w - 34 - (bbox[2] - bbox[0]), 24), status, font=f_hd, fill=s_col)

    # 10x10 grid centered
    cols, rows = 10, 10
    cell = 50
    gx0 = (w - cols * cell) // 2 + 6
    gy0 = 84
    for idx in range(100):
        r, c = divmod(idx, 10)
        cx = gx0 + c * cell + 19
        cy = gy0 + r * cell + 19
        if idx < lit_orange:
            # Blazing FACT Orange dot
            rad = 19
            draw.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(255, 99, 43, 255))
        elif idx < lit_violet:
            rad = 17
            draw.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(165, 121, 227, 245))
        else:
            rad = 11
            draw.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(255, 255, 255, 34))
    im.save(OUT / filename)

# 6 stepped stop-motion stages: 83 violet -> wave drop -> 21 orange!
make_dot_matrix('fx-dots-0.png', lit_violet=83, lit_orange=0)
make_dot_matrix('fx-dots-1.png', lit_violet=70, lit_orange=21)
make_dot_matrix('fx-dots-2.png', lit_violet=56, lit_orange=21)
make_dot_matrix('fx-dots-3.png', lit_violet=42, lit_orange=21)
make_dot_matrix('fx-dots-4.png', lit_violet=30, lit_orange=21)
make_dot_matrix('fx-dots-5.png', lit_violet=21, lit_orange=21)

# ---------------------------------------------------------
# 6. Double Marker Scribble Underline, Highlighter, Arrows, Badges
# ---------------------------------------------------------
def make_double_underline(filename):
    w, h = 660, 96
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    pts1 = [(20 + i * 6.2, 28 + 5 * math.sin(i * 0.08)) for i in range(100)]
    pts2 = [(60 + i * 5.4, 62 + 4 * math.cos(i * 0.09)) for i in range(100)]
    draw.line(pts1, fill=(246, 241, 231, 245), width=11, joint='curve')
    draw.line(pts2, fill=(255, 99, 43, 245), width=9, joint='curve')
    im.save(OUT / filename)

make_double_underline('fx-underline.png')

def make_highlighter(filename):
    w, h = 620, 100
    rng = np.random.default_rng(505)
    arr = np.zeros((h, w, 4), dtype=np.float32)
    arr[:, :, 0] = 255
    arr[:, :, 1] = 104
    arr[:, :, 2] = 43
    alpha = np.full((h, w), 108.0, dtype=np.float32)
    for y in range(h):
        # Slanted chisel-tip highlighter edges
        lx = int(18 - y * 0.14 + rng.uniform(-2, 2))
        rx = int(w - 10 - y * 0.12 + rng.uniform(-2, 2))
        alpha[y, :max(0, lx)] = 0
        alpha[y, min(w, rx):] = 0
    arr[:, :, 3] = alpha
    Image.fromarray(arr.astype(np.uint8), 'RGBA').save(OUT / filename)

make_highlighter('fx-highlighter.png')

def make_compare_arrows(filename):
    w, h = 820, 130
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    pts = [(120 + (i / 80.0) * 580, 96 - 68 * math.sin(math.pi * i / 80.0)) for i in range(81)]
    draw.line(pts, fill=(165, 121, 227, 250), width=9, joint='curve')
    draw.line([(146, 62), (114, 98), (160, 108)], fill=(255, 99, 43, 255), width=9, joint='curve')
    draw.line([(674, 62), (706, 98), (660, 108)], fill=(255, 99, 43, 255), width=9, joint='curve')
    im.save(OUT / filename)

make_compare_arrows('fx-compare-arrows.png')

# Minimal Editorial Top Header Plates (Cream & Dark)
def make_header(filename, ink_rgb):
    w, h = 1080, 180
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    f_b = load_font('inter-800.woff2', 40)
    f_t = load_font('inter-600.woff2', 22)
    draw.text((72, 74), 'FACT', font=f_b, fill=(*ink_rgb, 255))
    bx = draw.textbbox((72, 74), 'FACT', font=f_b)[2]
    draw.ellipse([bx + 4, 99, bx + 15, 110], fill=(255, 99, 43, 255))
    # Pill tag right
    draw.rounded_rectangle([872, 74, 1008, 118], radius=22, outline=(*ink_rgb, 230), width=3)
    draw.text((898, 84), 'AI / 008', font=f_t, fill=(*ink_rgb, 240))
    im.save(OUT / filename)

make_header('fx-header-dark-ink.png', (20, 19, 25))
make_header('fx-header-light-ink.png', (246, 241, 231))

# Paper strip plates for badges ("orang", "01 · KOMPARASI", "02 · DOKUMEN", "03 · BUDGETING")
def make_badge(filename, text, bg_rgb, txt_rgb, shadow_rgb=None, font_size=30, pad_x=28, pad_y=14):
    f = load_font('inter-800.woff2', font_size)
    tmp = Image.new('RGBA', (10, 10))
    d0 = ImageDraw.Draw(tmp)
    bb = d0.textbbox((0, 0), text, font=f)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    sh = 14 if shadow_rgb else 0
    w, h = tw + pad_x * 2 + sh, th + pad_y * 2 + sh + 8
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    if shadow_rgb:
        draw.rectangle([sh, sh, w, h], fill=(*shadow_rgb, 240))
    draw.rectangle([0, 0, w - sh, h - sh], fill=(*bg_rgb, 255))
    draw.text((pad_x - bb[0], pad_y - bb[1] + 2), text, font=f, fill=(*txt_rgb, 255))
    im.save(OUT / filename)

make_badge('fx-strip-orang.png', 'orang', (18, 18, 24), (246, 241, 231), shadow_rgb=(255, 99, 43), font_size=84, pad_x=30, pad_y=14)
make_badge('fx-badge-01.png', '01 · KOMPARASI', (255, 99, 43), (255, 255, 255), font_size=30)
make_badge('fx-badge-02.png', '02 · DOKUMEN', (20, 19, 25), (246, 241, 231), font_size=30)
make_badge('fx-badge-03.png', '03 · BUDGETING', (165, 121, 227), (11, 10, 16), font_size=30)
make_badge('fx-note-s1.png', 'SURVEI FINANSIAL · INDONESIA', (245, 224, 211), (43, 35, 29), font_size=26, pad_x=22, pad_y=12)
make_badge('fx-meta-s5.png', 'ASEAN Consumer Sentiment · n = 1.000', (20, 19, 25), (246, 241, 231), shadow_rgb=(165, 121, 227), font_size=26, pad_x=24, pad_y=16)

print('All EffectCraft tactile assets generated cleanly in', OUT)
