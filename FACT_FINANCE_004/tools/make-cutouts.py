#!/usr/bin/env python3
"""Build transparent PNG cutouts from cream-background studio shots.

Method: background-likeness mask (distance to FACT Warm Cream), morphological
opening to break thin leak paths through pale subject areas, flood-fill from
background corners only (guarded: seed must be background-like), then fill
any enclosed transparent holes left inside the subject. Soft-feathered edge,
tight crop with margin.

Usage: python tools/make-cutouts.py <src.webp> <dst.png> [threshold]
"""
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

CREAM = (246, 241, 231)  # FACT Warm Cream #F6F1E7

def cutout(src, dst, thresh=14):
    img = Image.open(src).convert('RGB')
    solid = Image.new('RGB', img.size, CREAM)
    diff = ImageChops.difference(img, solid).convert('L')
    # bg-like mask: 255 where near cream
    mask = diff.point(lambda v: 255 if v < thresh else 0)
    # Morphological opening on the bg mask: breaks thin pale leak paths
    # (e.g. the white strip of a banknote touching the background).
    opened = mask.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(7))
    # Flood fill from background corners ONLY (guard: seed must be bg-like).
    # An unguarded seed on the subject would flood-fill the subject itself.
    for xy in [(0, 0), (opened.width - 1, 0),
               (0, opened.height - 1), (opened.width - 1, opened.height - 1)]:
        if opened.getpixel(xy) == 255:
            ImageDraw.floodfill(opened, xy, 128, thresh=0)
    # alpha: 0 where flood-filled background, 255 elsewhere
    alpha = opened.point(lambda v: 0 if v == 128 else 255)
    # Fill enclosed transparent holes (subject areas that leaked): flood the
    # transparent region from the border; whatever is not reached is a hole.
    hole = alpha.point(lambda v: 255 if v == 0 else 0)
    for xy in [(0, 0), (hole.width - 1, 0),
               (0, hole.height - 1), (hole.width - 1, hole.height - 1)]:
        if hole.getpixel(xy) == 255:
            ImageDraw.floodfill(hole, xy, 128, thresh=0)
    alpha = alpha.point(lambda v: v)  # copy
    # C-speed hole fill: holes (still 255 in `hole`) become opaque.
    holes = hole.point(lambda v: 255 if v == 255 else 0)
    alpha = ImageChops.lighter(alpha, holes)
    # Morphological opening on alpha: kills 1-4px speckle islands left by the
    # threshold edge (they read as dirt on dark backgrounds), restores edges.
    alpha = alpha.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5))
    alpha = alpha.filter(ImageFilter.GaussianBlur(1.0))
    out = img.copy()
    out.putalpha(alpha)
    bbox = alpha.getbbox()
    if bbox:
        m = 16
        box = (max(0, bbox[0] - m), max(0, bbox[1] - m),
               min(img.width, bbox[2] + m), min(img.height, bbox[3] + m))
        out = out.crop(box)
    out.save(dst, 'PNG')
    print(f'{dst}: {out.size[0]}x{out.size[1]} from {src}')

if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    thresh = int(sys.argv[3]) if len(sys.argv) > 3 else 14
    cutout(src, dst, thresh)
