#!/usr/bin/env python3
"""Fetch authentic non-AI documentary stock photos for FACT episodes.

Supports:
  - Unsplash API (`UNSPLASH_ACCESS_KEY` via env or repo-root `.env`)
  - Wikimedia Commons API (0 API key required — great for Indonesian landmarks/institutions)

Usage:
  python FACT_hf_kit/tools/fetch_stock_photo.py \
    --query "Jakarta skyscrapers dusk night city" \
    --orientation portrait --ratio 9:16 \
    --out FACT_FINANCE_029/assets/images/jakarta-financial-dusk.jpg
"""
import argparse
import io
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Dict, List, Optional, Tuple

from PIL import Image, ImageOps


REPO_ROOT = Path(__file__).resolve().parents[2]
USER_AGENT = "FACT-Editorial-Stock/1.0 (https://github.com/hyperliquidrama-ops/fact.)"

TARGET_SIZES: Dict[str, Optional[Tuple[int, int]]] = {
    "9:16": (1080, 1920),
    "4:3": (1440, 1080),
    "1:1": (1080, 1080),
    "none": None,
}

SAFE_WIKIMEDIA_LICENSE_RE = re.compile(
    r"(cc0|public domain|pd|cc[\s-]*by(?:\s*[-a-z0-9.]*)?)",
    re.I,
)


def load_unsplash_key() -> str:
    env_key = os.environ.get("UNSPLASH_ACCESS_KEY", "").strip()
    if env_key:
        return env_key
    env_path = REPO_ROOT / ".env"
    if env_path.exists():
        for line in env_path.read_text(encoding="utf-8", errors="ignore").splitlines():
            s = line.strip()
            if not s or s.startswith("#") or "=" not in s:
                continue
            k, v = s.split("=", 1)
            if k.strip() == "UNSPLASH_ACCESS_KEY":
                val = v.strip().strip('"').strip("'")
                if val and "your_" not in val:
                    return val
    return ""


def http_get_json(url: str, headers: Optional[Dict[str, str]] = None) -> dict:
    req_headers = {"User-Agent": USER_AGENT}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return json.loads(resp.read().decode("utf-8"))


def http_get_bytes(url: str, headers: Optional[Dict[str, str]] = None) -> bytes:
    req_headers = {"User-Agent": USER_AGENT}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=35) as resp:
        return resp.read()


def search_unsplash(query: str, orientation: str, access_key: str) -> List[dict]:
    params = urllib.parse.urlencode({
        "query": query,
        "orientation": orientation,
        "per_page": 10,
        "content_filter": "high",
    })
    url = f"https://api.unsplash.com/search/photos?{params}"
    headers = {
        "Authorization": f"Client-ID {access_key}",
        "Accept-Version": "v1",
    }
    data = http_get_json(url, headers=headers)
    results = []
    for item in data.get("results", []):
        urls = item.get("urls", {})
        img_url = urls.get("regular") or urls.get("full") or urls.get("raw")
        if not img_url:
            continue
        user = item.get("user", {})
        results.append({
            "source": "Unsplash",
            "image_url": img_url,
            "download_location": item.get("links", {}).get("download_location", ""),
            "page_url": item.get("links", {}).get("html", ""),
            "author": user.get("name") or user.get("username") or "Unsplash Photographer",
            "license": "Unsplash License",
            "title": item.get("alt_description") or item.get("description") or query,
            "width": int(item.get("width") or 0),
            "height": int(item.get("height") or 0),
        })
    return results


def trigger_unsplash_download(download_location: str, access_key: str) -> None:
    if not download_location:
        return
    try:
        http_get_json(
            download_location,
            headers={
                "Authorization": f"Client-ID {access_key}",
                "Accept-Version": "v1",
            },
        )
    except Exception:
        pass


def _strip_html(val: str) -> str:
    return re.sub(r"<[^>]+>", "", val or "").strip()


def search_wikimedia(query: str, orientation: str) -> List[dict]:
    params = urllib.parse.urlencode({
        "action": "query",
        "generator": "search",
        "gsrsearch": f"{query} filetype:bitmap",
        "gsrnamespace": 6,
        "gsrlimit": 15,
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": 1600,
        "format": "json",
    })
    url = f"https://commons.wikimedia.org/w/api.php?{params}"
    data = http_get_json(url)
    pages = (data.get("query") or {}).get("pages") or {}
    candidates = []
    for _, page in pages.items():
        infos = page.get("imageinfo") or []
        if not infos:
            continue
        info = infos[0]
        mime = (info.get("mime") or "").lower()
        if mime not in ("image/jpeg", "image/png"):
            continue
        w = int(info.get("width") or 0)
        h = int(info.get("height") or 0)
        if w < 800 or h < 800:
            continue
        meta = info.get("extmetadata") or {}
        lic_short = _strip_html((meta.get("LicenseShortName") or {}).get("value", ""))
        if lic_short and not SAFE_WIKIMEDIA_LICENSE_RE.search(lic_short):
            continue
        if "nc" in lic_short.lower() or "nd" in lic_short.lower():
            continue
        img_url = info.get("thumburl") or info.get("url")
        if not img_url:
            continue
        author = _strip_html((meta.get("Artist") or {}).get("value", "")) or "Wikimedia Commons Contributor"
        author = " ".join(author.split())[:80]
        orient_score = 0
        if orientation == "portrait" and h >= w:
            orient_score = 2
        elif orientation == "landscape" and w >= h:
            orient_score = 2
        elif orientation == "squarish" and abs(w - h) <= max(w, h) * 0.25:
            orient_score = 2
        candidates.append({
            "_score": orient_score,
            "source": "Wikimedia Commons",
            "image_url": img_url,
            "download_location": "",
            "page_url": info.get("descriptionurl") or "",
            "author": author,
            "license": lic_short or "Wikimedia Free License",
            "title": (page.get("title") or query).replace("File:", ""),
            "width": w,
            "height": h,
        })
    candidates.sort(key=lambda c: (c["_score"], c["width"] * c["height"]), reverse=True)
    return candidates


def save_cropped_jpeg(raw_bytes: bytes, out_path: Path, ratio: str) -> Tuple[int, int]:
    im = Image.open(io.BytesIO(raw_bytes))
    im = ImageOps.exif_transpose(im).convert("RGB")
    target = TARGET_SIZES.get(ratio)
    if target is not None:
        im = ImageOps.fit(im, target, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    else:
        max_dim = 1920
        if max(im.size) > max_dim:
            im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    im.save(out_path, format="JPEG", quality=88, optimize=True)
    return im.size


def resolve_credit_path(out_path: Path, credit_arg: Optional[str]) -> Optional[Path]:
    if credit_arg:
        return Path(credit_arg).resolve()
    parts = out_path.parts
    if len(parts) >= 3 and parts[-2] == "images" and parts[-3] == "assets":
        return out_path.parents[2] / "photo_credits.md"
    return out_path.parent / "photo_credits.md"


def append_credit(credit_path: Path, out_path: Path, item: dict, query: str) -> None:
    credit_path.parent.mkdir(parents=True, exist_ok=True)
    header = "# Photo Credits (Zero-AI Authentic Stock)\n\n| File | Source | Photographer / Author | License | Query | URL |\n| --- | --- | --- | --- | --- | --- |\n"
    if not credit_path.exists():
        credit_path.write_text(header, encoding="utf-8")
    row = (
        f"| `{out_path.name}` | {item['source']} | {item['author']} | {item['license']} | "
        f"`{query}` | {item['page_url']} |\n"
    )
    existing = credit_path.read_text(encoding="utf-8")
    if f"| `{out_path.name}` |" in existing:
        lines = [ln for ln in existing.splitlines(keepends=True) if not ln.startswith(f"| `{out_path.name}` |")]
        credit_path.write_text("".join(lines) + row, encoding="utf-8")
    else:
        with credit_path.open("a", encoding="utf-8") as fh:
            fh.write(row)


def main():
    ap = argparse.ArgumentParser(description="Fetch authentic non-AI stock photo via Unsplash or Wikimedia Commons.")
    ap.add_argument("--query", required=True, help="Search keywords (English recommended for Unsplash/Wikimedia)")
    ap.add_argument("--out", required=True, help="Output .jpg path")
    ap.add_argument("--source", choices=["auto", "unsplash", "wikimedia"], default="auto")
    ap.add_argument("--orientation", choices=["portrait", "landscape", "squarish"], default="portrait")
    ap.add_argument("--ratio", choices=["9:16", "4:3", "1:1", "none"], default="9:16")
    ap.add_argument("--index", type=int, default=0, help="Candidate index (default 0)")
    ap.add_argument("--credit-file", default=None, help="Optional markdown file to record photo attribution")
    args = ap.parse_args()

    out_path = Path(args.out).resolve()
    access_key = load_unsplash_key()

    results: List[dict] = []
    if args.source in ("auto", "unsplash"):
        if access_key:
            try:
                results = search_unsplash(args.query, args.orientation, access_key)
            except urllib.error.HTTPError as exc:
                print(f"! Unsplash HTTP {exc.code}: {exc.reason}", file=sys.stderr)
                if args.source == "unsplash":
                    sys.exit(1)
            except Exception as exc:
                print(f"! Unsplash error: {exc}", file=sys.stderr)
                if args.source == "unsplash":
                    sys.exit(1)
        elif args.source == "unsplash":
            print("FAIL: UNSPLASH_ACCESS_KEY not found in environment or .env", file=sys.stderr)
            sys.exit(1)

    if not results and args.source in ("auto", "wikimedia"):
        results = search_wikimedia(args.query, args.orientation)

    if not results:
        print(f"FAIL: No suitable stock photo found for query {args.query!r}", file=sys.stderr)
        sys.exit(1)

    pick_idx = min(max(args.index, 0), len(results) - 1)
    chosen = results[pick_idx]
    raw_bytes = http_get_bytes(chosen["image_url"])
    if chosen["source"] == "Unsplash" and access_key:
        trigger_unsplash_download(chosen.get("download_location", ""), access_key)

    w, h = save_cropped_jpeg(raw_bytes, out_path, args.ratio)
    size_kb = out_path.stat().st_size / 1024.0
    credit_path = resolve_credit_path(out_path, args.credit_file)
    if credit_path is not None:
        append_credit(credit_path, out_path, chosen, args.query)

    print(
        f"Saved [{chosen['source']}] {out_path.name} ({w}x{h}, {size_kb:.1f} KB) | "
        f"by {chosen['author']} ({chosen['license']}) | {chosen['page_url']}"
    )


if __name__ == "__main__":
    main()
