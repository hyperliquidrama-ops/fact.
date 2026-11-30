"""FACT v8 Vertical 9:16 Motion-Graphics Shot Kinds.

Inspired by Mohcen56/ytb-edit-kit's declarative shot architecture, rebuilt
from the ground up for vertical 1080x1920 Shorts/Reels/TikTok with FACT's
Print-Cinema Editorial design system:
  - ONE dominant visual focus per shot (zero stacked PowerPoint web cards)
  - Fast 2-4s beat cadence with real camera drift / push-in focus
  - Snappy elastic/expo physics (back.out, expo.out) + selective tactile 12fps accents
  - Every reveal & micro-SFX locked to real word timestamps from words_trimmed.json
  - 100% HyperFrames-contract compliant (gsap.set outside tl, >=30px text, safe zone y=184..1310)
"""
import html as H
import math
from typing import Callable, Dict, List, Tuple

from theme import PALETTES, base_css, top_bar_html


def _esc(text: str) -> str:
    return H.escape(str(text))


def _accent_span(text: str, accent_word: str, cls: str = "accent-txt") -> str:
    if not accent_word:
        return _esc(text)
    raw = str(text)
    idx = raw.lower().find(accent_word.lower())
    if idx < 0:
        return _esc(raw)
    before = raw[:idx]
    hit = raw[idx : idx + len(accent_word)]
    after = raw[idx + len(accent_word) :]
    return f'{_esc(before)}<span class="{cls}">{_esc(hit)}</span>{_esc(after)}'


# Each kind handler signature:
#   fn(shot, local_dur, W, tag, idx) -> (extra_css, body_html, setup_js, tl_js, sfx_list)
# where:
#   W(word_or_offset, default_local_t) -> local float timestamp in seconds
#   sfx_list = list of (local_t, sfx_kind, amp, note)


def kind_photo_hook(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Full-bleed 35mm documentary photo + instant Frame-0 giant headline + underline + optional callout."""
    p = PALETTES["dark"]
    photo = s["photo"]
    pos = s.get("object_position", "50% 56%")
    source = s.get("source", "")
    lines = s["lines"]  # list of strings, e.g. ["Rp386 TRILIUN", "BOCOR?"]
    accent_word = s.get("accent", "")
    underline_at = W(s.get("underline_at"), min(d * 0.48, 2.2)) if s.get("underline_at") is not None else None
    chip = s.get("chip", "")
    chip_at = W(s.get("chip_at"), min(d * 0.62, 2.4)) if chip else None
    show_header = s.get("header", True)

    css = f"""
    .ph-wrap {{ position: absolute; inset: 0; overflow: hidden; }}
    .ph-img {{ width: 1080px; height: 1920px; object-fit: cover; object-position: {pos}; display: block; }}
    .ph-scrim {{
      position: absolute; inset: 0;
      background: linear-gradient(180deg,
        rgba(10,11,15,0.92) 0%,
        rgba(10,11,15,0.82) 32%,
        rgba(10,11,15,0.22) 52%,
        rgba(10,11,15,0.36) 66%,
        rgba(10,11,15,0.90) 86%,
        rgba(10,11,15,0.97) 100%);
    }}
    .ph-hero {{ position: absolute; top: 274px; left: 88px; width: 880px; }}
    .ph-source {{
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.04em; color: {p["muted"]}; margin-bottom: 18px;
    }}
    .ph-hl {{
      font-weight: 900; font-size: {s.get("font_size", 98)}px; line-height: 1.02;
      letter-spacing: -0.045em; color: {p["ink"]};
    }}
    .accent-txt {{ color: {p["accent"]}; }}
    .ph-ul {{ display: block; margin-top: 10px; width: 460px; height: 22px; overflow: visible; }}
    .ph-chip-wrap {{ position: absolute; top: 1126px; left: 88px; width: 880px; }}
    .ph-chip {{
      display: inline-flex; align-items: center; gap: 16px;
      padding: 18px 30px; border-radius: 12px;
      background: rgba(16, 18, 26, 0.92);
      border: 2px solid {p["accent"]};
      font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700;
      letter-spacing: 0.03em; color: {p["ink"]};
      box-shadow: 0 18px 40px rgba(0,0,0,0.55);
    }}
    .ph-chip-dot {{ width: 14px; height: 14px; border-radius: 50%; background: {p["accent"]}; flex-shrink: 0; }}
    """

    hl_lines_html = []
    for li, ln in enumerate(lines):
        hl_lines_html.append(f'<div id="ph-ln-{li}" class="ph-ln">{_accent_span(ln, accent_word)}</div>')
    hl_html = "".join(hl_lines_html)
    ul_html = ""
    if underline_at is not None:
        ul_html = (
            '<svg class="ph-ul" viewBox="0 0 460 22" data-layout-ignore>'
            '<path id="ph-ul-path" d="M 6 15 Q 150 5, 295 14 T 448 9" '
            f'fill="none" stroke="{p["accent"]}" stroke-width="9" stroke-linecap="round" />'
            "</svg>"
        )
    chip_html = ""
    if chip:
        chip_html = (
            '<div class="ph-chip-wrap">'
            f'<div id="ph-chip" class="ph-chip"><span class="ph-chip-dot" data-layout-ignore></span><span>{_esc(chip)}</span></div>'
            "</div>"
        )

    body = f"""
    <div class="ph-wrap" data-hook-progressive="true" data-layout-ignore>
      <img id="ph-img" class="ph-img" src="{_esc(photo)}" alt="" />
    </div>
    <div class="ph-scrim" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div class="ph-hero">
      {f'<div id="ph-source" class="ph-source">{_esc(source)}</div>' if source else ''}
      <div id="ph-hl" class="ph-hl">{hl_html}</div>
      {ul_html}
    </div>
    {chip_html}
    """

    setup = ['gsap.set("#ph-img", { scale: 1.0, y: 0 });']
    tl = [
        f'tl.fromTo("#ph-img", {{ scale: 1.0, y: 0 }}, {{ scale: 1.12, y: -12, duration: {max(d - 0.05, 0.5):.2f}, ease: "none" }}, 0.0);'
    ]
    sfx = []

    if source:
        setup.append('gsap.set("#ph-source", { opacity: 0, y: 12 });')
        tl.append('tl.fromTo("#ph-source", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }, 0.08);')

    last_ln_t = 0.14
    for li, ln in enumerate(lines):
        first_tok = next((tok for tok in str(ln).split() if len(tok) >= 3), None)
        fallback_t = min(0.14 + li * 0.65, max(d - 1.25, 0.20))
        ln_t = W(first_tok, fallback_t) if first_tok else fallback_t
        ln_t = max(0.12 if li == 0 else last_ln_t + 0.22, min(ln_t, max(d - 1.15, 0.25)))
        last_ln_t = ln_t
        setup.append(f'gsap.set("#ph-ln-{li}", {{ opacity: 0, y: 22 }});')
        tl.append(f'tl.fromTo("#ph-ln-{li}", {{ opacity: 0, y: 22 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, {ln_t:.3f});')
        sfx.append((ln_t, "thud" if li == 0 else "click", 0.18, f"hook line {li}"))

    if underline_at is not None:
        ul_t = max(underline_at, last_ln_t + 0.12)
        ul_t = min(ul_t, max(d - 0.50, 0.25))
        setup.append('gsap.set("#ph-ul-path", { strokeDasharray: 460, strokeDashoffset: 460 });')
        tl.append(
            f'tl.fromTo("#ph-ul-path", {{ strokeDashoffset: 460 }}, {{ strokeDashoffset: 0, duration: 0.34, ease: "steps(5)" }}, {ul_t:.2f});'
        )
        sfx.append((ul_t, "brush", 0.22, "hook underline sweep"))

    if chip:
        setup.append('gsap.set("#ph-chip", { opacity: 0, y: 34, scale: 0.92 });')
        tl.append(
            f'tl.fromTo("#ph-chip", {{ opacity: 0, y: 34, scale: 0.92 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.34, ease: "back.out(1.7)" }}, {chip_at:.2f});'
        )
        sfx.append((chip_at, "thud", 0.22, "hook chip land"))

    return css, body, setup, tl, sfx


def kind_words(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Pure full-stage kinetic typography! Giant words pop in synced to spoken words, zero boxes."""
    tone = s.get("tone", "dark")
    p = PALETTES[tone]
    # items: list of (text, cue_word_or_None, style) where style in ("normal", "accent", "italic", "hl")
    items = s["items"]
    kicker = s.get("kicker", "")
    fsize = s.get("font_size", 104)
    show_header = s.get("header", False)

    css = f"""
    .kw-stage {{
      position: absolute; top: 320px; left: 88px; width: 880px; height: 920px;
      display: flex; flex-direction: column; justify-content: center; gap: 18px;
    }}
    .kw-kicker {{ margin-bottom: 12px; }}
    .kw-line {{
      font-weight: 900; font-size: {fsize}px; line-height: 1.03;
      letter-spacing: -0.045em; color: {p["ink"]};
    }}
    .kw-line.accent {{ color: {p["accent"]}; }}
    .kw-line.italic {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: {int(fsize * 0.92)}px; letter-spacing: -0.02em; color: {p["muted"]};
    }}
    .kw-hl-wrap {{ position: relative; display: inline-block; padding: 0 12px; }}
    .kw-hl-bar {{
      position: absolute; left: 0; right: 0; bottom: 8px; height: 34px;
      background: {p["hl_bg"]}; border-radius: 6px;
    }}
    .kw-hl-txt {{ position: relative; color: {p["accent"]}; }}
    """

    rows = []
    setup = ['gsap.set("#cam", { scale: 0.98 });']
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.98 }}, {{ scale: 1.03, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);'
    ]
    sfx = []

    if kicker:
        rows.append(f'<div class="kicker-it kw-kicker">{_esc(kicker)}</div>')

    last_t = 0.0
    for q, item in enumerate(items):
        txt = item[0]
        cue = item[1] if len(item) > 1 else None
        style = item[2] if len(item) > 2 else "normal"
        el_id = f"kw-{q}"

        if style == "hl":
            bar_id = f"kw-bar-{q}"
            rows.append(
                f'<div id="{el_id}" class="kw-line">'
                f'<span class="kw-hl-wrap"><span id="{bar_id}" class="kw-hl-bar" data-layout-ignore></span>'
                f'<span class="kw-hl-txt">{_esc(txt)}</span></span></div>'
            )
        else:
            rows.append(f'<div id="{el_id}" class="kw-line {style}">{_esc(txt)}</div>')

        if q == 0 and cue is None:
            # First line is live at local 0.00s for crisp cut
            if style == "hl":
                setup.append(f'gsap.set("#{bar_id}", {{ scaleX: 0, transformOrigin: "left center" }});')
                tl.append(f'tl.fromTo("#{bar_id}", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.36, ease: "steps(6)" }}, 0.18);')
                sfx.append((0.18, "brush", 0.20, "kinetic hl"))
        else:
            at = max(W(cue, last_t + 0.42), last_t + 0.14) if q > 0 else W(cue, 0.05)
            at = min(at, max(d - 0.35, 0.05))
            last_t = at
            setup.append(f'gsap.set("#{el_id}", {{ opacity: 0, y: 42, scale: 0.92 }});')
            tl.append(
                f'tl.fromTo("#{el_id}", {{ opacity: 0, y: 42, scale: 0.92 }}, '
                f'{{ opacity: 1, y: 0, scale: 1.0, duration: 0.32, ease: "back.out(1.6)" }}, {at:.2f});'
            )
            sfx.append((at, "click" if style != "accent" else "thud", 0.22, f"word {txt[:16]}"))
            if style == "hl":
                setup.append(f'gsap.set("#{bar_id}", {{ scaleX: 0, transformOrigin: "left center" }});')
                tl.append(f'tl.fromTo("#{bar_id}", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.36, ease: "steps(6)" }}, {at + 0.10:.2f});')

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="kw-stage">{"".join(rows)}</div>
    </div>
    """
    return css, body, setup, tl, sfx


def kind_fork(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Editorial binary tension shot (Option A vs Option B) — A lands first, then B punches in with contrast while A recedes."""
    tone = s.get("tone", "dark")
    p = PALETTES[tone]
    kicker = s.get("kicker", "")
    a_label, a_text = s["a"]
    b_label, b_text = s["b"]
    b_at = W(s.get("b_at"), d * 0.48)
    b_at = min(max(b_at, 0.25), max(d - 0.55, 0.30))
    show_header = s.get("header", False)

    css = f"""
    .fk-wrap {{
      position: absolute; top: 310px; left: 88px; width: 880px; height: 920px;
      display: flex; flex-direction: column; justify-content: center; gap: 34px;
    }}
    .fk-box {{
      padding: 44px 44px; border-radius: 22px;
      background: {p["surface"]}; border: 2px solid {p["border"]};
      box-shadow: 0 24px 54px rgba(0,0,0,0.34);
    }}
    .fk-box-b {{
      padding: 48px 44px; border-radius: 22px;
      background: {p["accent"]}; border: 2px solid {p["accent"]};
      box-shadow: 0 26px 60px rgba(0,0,0,0.44);
    }}
    .fk-lbl {{
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.06em; color: {p["muted"]}; margin-bottom: 14px;
    }}
    .fk-lbl-b {{
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.06em; color: {p["accent_ink"]}; margin-bottom: 14px;
    }}
    .fk-txt {{
      font-weight: 900; font-size: 64px; line-height: 1.06; letter-spacing: -0.04em; color: {p["ink"]};
    }}
    .fk-txt-b {{
      font-weight: 900; font-size: 68px; line-height: 1.05; letter-spacing: -0.04em; color: {p["accent_ink"]};
    }}
    .fk-or {{
      align-self: center;
      font-family: "EB Garamond", serif; font-style: italic; font-size: 52px; color: {p["muted"]};
    }}
    """

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="fk-wrap">
        {f'<div class="kicker-it">{_esc(kicker)}</div>' if kicker else ''}
        <div id="fk-a" class="fk-box">
          <div class="fk-lbl">{_esc(a_label)}</div>
          <div class="fk-txt">{_esc(a_text)}</div>
        </div>
        <div id="fk-or" class="fk-or">atau</div>
        <div id="fk-b" class="fk-box-b">
          <div class="fk-lbl-b">{_esc(b_label)}</div>
          <div class="fk-txt-b">{_esc(b_text)}</div>
        </div>
      </div>
    </div>
    """

    setup = [
        'gsap.set("#cam", { scale: 0.99 });',
        'gsap.set("#fk-a", { y: 18 });',
        'gsap.set("#fk-or", { opacity: 0, scale: 0.8 });',
        'gsap.set("#fk-b", { opacity: 0, y: 56, scale: 0.90, rotation: -1.8 });',
    ]
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.99 }}, {{ scale: 1.03, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#fk-a", { y: 18 }, { y: 0, duration: 0.30, ease: "expo.out" }, 0.0);',
        f'tl.fromTo("#fk-or", {{ opacity: 0, scale: 0.8 }}, {{ opacity: 1, scale: 1, duration: 0.24, ease: "back.out(1.8)" }}, {max(b_at - 0.16, 0.10):.2f});',
        f'tl.to("#fk-a", {{ scale: 0.95, duration: 0.30, ease: "power2.out" }}, {b_at:.2f});',
        f'tl.fromTo("#fk-b", {{ opacity: 0, y: 56, scale: 0.90, rotation: -1.8 }}, {{ opacity: 1, y: 0, scale: 1.0, rotation: -0.6, duration: 0.34, ease: "back.out(1.7)" }}, {b_at:.2f});',
    ]
    sfx = [
        (0.02, "whoosh", 0.18, "fork enter"),
        (b_at, "stamp", 0.25, "fork option B punch"),
    ]
    return css, body, setup, tl, sfx


def kind_quote_hl(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Cream archival editorial statement with animated highlighter sweep + tactile angled stamp."""
    tone = s.get("tone", "cream")
    p = PALETTES[tone]
    kicker = s.get("kicker", "")
    prefix = s.get("prefix", "")
    hl_word = s["highlight"]
    suffix = s.get("suffix", "")
    hl_at = W(s.get("hl_at"), min(0.45, d * 0.25))
    stamp = s.get("stamp", "")
    stamp_at = W(s.get("stamp_at"), d * 0.62) if stamp else None
    show_header = s.get("header", True)

    css = f"""
    .qh-wrap {{
      position: absolute; top: 340px; left: 88px; width: 880px; height: 860px;
      display: flex; flex-direction: column; justify-content: center; gap: 26px;
    }}
    .qh-main {{
      font-weight: 900; font-size: {s.get("font_size", 104)}px; line-height: 1.04;
      letter-spacing: -0.045em; color: {p["ink"]};
    }}
    .qh-hl-wrap {{ position: relative; display: inline-block; padding: 0 14px; }}
    .qh-hl-bar {{
      position: absolute; left: 0; right: 0; bottom: 8px; height: 38px;
      background: {p["hl_bg"]}; border-radius: 6px;
    }}
    .qh-hl-txt {{ position: relative; color: {p["accent"]}; }}
    .qh-stamp-row {{ margin-top: 26px; }}
    .qh-stamp {{
      display: inline-block; padding: 18px 34px; border-radius: 12px;
      background: {p["stamp_bg"]}; color: {p["stamp_ink"]};
      font-family: "Space Mono", monospace; font-size: 34px; font-weight: 700;
      letter-spacing: 0.04em;
      box-shadow: 0 16px 36px rgba(18,19,25,0.22);
    }}
    """

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="qh-wrap">
        {f'<div class="kicker-it">{_esc(kicker)}</div>' if kicker else ''}
        <div id="qh-main" class="qh-main">
          {_esc(prefix)} <span class="qh-hl-wrap"><span id="qh-bar" class="qh-hl-bar" data-layout-ignore></span><span class="qh-hl-txt">{_esc(hl_word)}</span></span> {_esc(suffix)}
        </div>
        {f'<div class="qh-stamp-row"><div id="qh-stamp" class="qh-stamp">{_esc(stamp)}</div></div>' if stamp else ''}
      </div>
    </div>
    """

    setup = [
        'gsap.set("#cam", { scale: 0.99 });',
        'gsap.set("#qh-bar", { scaleX: 0, transformOrigin: "left center" });',
    ]
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.99 }}, {{ scale: 1.03, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        f'tl.fromTo("#qh-bar", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.40, ease: "steps(6)" }}, {hl_at:.2f});',
    ]
    sfx = [(hl_at, "brush", 0.22, "highlighter sweep")]

    if stamp:
        stamp_t = min(max(stamp_at, hl_at + 0.35), max(d - 0.45, 0.2))
        setup.append('gsap.set("#qh-stamp", { opacity: 0, scale: 1.24, rotation: -4.2 });')
        tl.append(
            f'tl.fromTo("#qh-stamp", {{ opacity: 0, scale: 1.24, rotation: -4.2 }}, '
            f'{{ opacity: 1, scale: 1.0, rotation: -1.4, duration: 0.26, ease: "steps(4)" }}, {stamp_t:.2f});'
        )
        sfx.append((stamp_t, "stamp", 0.26, "tactile stamp hit"))

    return css, body, setup, tl, sfx


def kind_ratio_bar(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Full-stage giant proportional bar (e.g. 30% of 100%) with smooth surge + kinetic percentage counter."""
    tone = s.get("tone", "cream")
    p = PALETTES[tone]
    pct = float(s["pct"])  # 0..100
    label = s["label"]  # e.g. "ANGGARAN PENGADAAN"
    total_label = s.get("total", "100%")
    callout = s.get("callout", f"{int(pct)}%")
    sub = s.get("sub", "")
    bar_at = W(s.get("bar_at"), 0.20)
    note_at = W(s.get("note_at"), min(bar_at + 0.75, d * 0.60))
    slice_w = max(int(round(880 * pct / 100.0)), 44)
    show_header = s.get("header", False)

    css = f"""
    .rb-wrap {{
      position: absolute; top: 300px; left: 88px; width: 880px; height: 940px;
      display: flex; flex-direction: column; justify-content: center; gap: 28px;
    }}
    .rb-big-pct {{
      font-weight: 900; font-size: 168px; line-height: 0.94;
      letter-spacing: -0.055em; color: {p["accent"]};
    }}
    .rb-meta {{
      display: flex; justify-content: space-between; align-items: baseline; margin-top: 8px;
    }}
    .rb-lbl {{
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: {p["muted"]};
    }}
    .rb-tot {{
      font-family: "Space Mono", monospace; font-size: 34px; font-weight: 700; color: {p["ink"]};
    }}
    .rb-track {{
      position: relative; width: 880px; height: 184px;
      background: {p["surface"]}; border-radius: 18px; overflow: hidden;
      border: 2.5px solid {p["border"]};
      box-shadow: 0 18px 40px rgba(0,0,0,0.12);
    }}
    .rb-ticks {{
      position: absolute; inset: 0;
      background-image: repeating-linear-gradient(90deg, transparent 0px, transparent 86px, {p["border"]} 86px, {p["border"]} 88px);
    }}
    .rb-fill {{
      position: absolute; top: 0; left: 0; width: {slice_w}px; height: 184px;
      background: {p["accent"]}; border-right: 5px solid {p["ink"]};
    }}
    .rb-sub {{
      font-weight: 800; font-size: 46px; line-height: 1.15; letter-spacing: -0.03em; color: {p["ink"]};
    }}
    """

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="rb-wrap">
        <div id="rb-pct" class="rb-big-pct">{_esc(callout)}</div>
        <div class="rb-meta">
          <div class="rb-lbl">{_esc(label)}</div>
          <div class="rb-tot">{_esc(total_label)}</div>
        </div>
        <div class="rb-track">
          <div class="rb-ticks" data-layout-ignore></div>
          <div id="rb-fill" class="rb-fill" data-layout-ignore></div>
        </div>
        {f'<div id="rb-sub" class="rb-sub">{_esc(sub)}</div>' if sub else ''}
      </div>
    </div>
    """

    setup = [
        'gsap.set("#cam", { scale: 0.99 });',
        'gsap.set("#rb-fill", { scaleX: 0, transformOrigin: "left center" });',
        'gsap.set("#rb-pct", { scale: 0.88 });',
    ]
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.99 }}, {{ scale: 1.035, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        f'tl.fromTo("#rb-pct", {{ scale: 0.88 }}, {{ scale: 1.0, duration: 0.36, ease: "back.out(1.7)" }}, {bar_at:.2f});',
        f'tl.fromTo("#rb-fill", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.65, ease: "expo.out" }}, {bar_at:.2f});',
    ]
    sfx = [(bar_at, "whoosh", 0.22, "ratio bar surge")]

    if sub:
        setup.append('gsap.set("#rb-sub", { opacity: 0, y: 26 });')
        tl.append(
            f'tl.fromTo("#rb-sub", {{ opacity: 0, y: 26 }}, {{ opacity: 1, y: 0, duration: 0.32, ease: "expo.out" }}, {note_at:.2f});'
        )
        sfx.append((note_at, "click", 0.18, "ratio sub note"))

    return css, body, setup, tl, sfx


def kind_big_num(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Dramatic full-canvas hero number reveal + optional caveat stamp slam."""
    tone = s.get("tone", "dark")
    p = PALETTES[tone]
    label = s.get("label", "")
    num = s["num"]
    unit = s.get("unit", "")
    hit_at = W(s.get("hit_at"), 0.18)
    stamp = s.get("stamp", "")
    stamp_at = W(s.get("stamp_at"), d * 0.58) if stamp else None
    show_header = s.get("header", False)

    css = f"""
    .bn-wrap {{
      position: absolute; top: 300px; left: 88px; width: 880px; height: 920px;
      display: flex; flex-direction: column; justify-content: center; gap: 18px;
    }}
    .bn-rule {{ width: 100%; height: 4px; background: {p["accent"]}; border-radius: 2px; margin-bottom: 12px; }}
    .bn-num {{
      font-weight: 900; font-size: {s.get("font_size", 156)}px; line-height: 0.95;
      letter-spacing: -0.055em; color: {p["accent"]};
    }}
    .bn-unit {{
      font-weight: 900; font-size: 76px; line-height: 1.02;
      letter-spacing: -0.04em; color: {p["ink"]};
    }}
    .bn-stamp-row {{ margin-top: 30px; }}
    .bn-stamp {{
      display: inline-block; padding: 18px 34px; border-radius: 12px;
      background: {p["stamp_bg"]}; color: {p["stamp_ink"]};
      font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700;
      letter-spacing: 0.04em; box-shadow: 0 20px 44px rgba(0,0,0,0.45);
    }}
    """

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="bn-wrap">
        <div id="bn-rule" class="bn-rule" data-layout-ignore></div>
        {f'<div class="mono-label">{_esc(label)}</div>' if label else ''}
        <div id="bn-num" class="bn-num">{_esc(num)}</div>
        {f'<div id="bn-unit" class="bn-unit">{_esc(unit)}</div>' if unit else ''}
        {f'<div class="bn-stamp-row"><div id="bn-stamp" class="bn-stamp">{_esc(stamp)}</div></div>' if stamp else ''}
      </div>
    </div>
    """

    setup = [
        'gsap.set("#cam", { scale: 0.97 });',
        'gsap.set("#bn-rule", { scaleX: 0, transformOrigin: "left center" });',
        'gsap.set("#bn-num", { scale: 0.84, y: 26 });',
    ]
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.97 }}, {{ scale: 1.04, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#bn-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.42, ease: "expo.out" }, 0.04);',
        f'tl.fromTo("#bn-num", {{ scale: 0.84, y: 26 }}, {{ scale: 1.0, y: 0, duration: 0.36, ease: "back.out(1.7)" }}, {hit_at:.2f});',
    ]
    sfx = [(hit_at, "thud", 0.25, "big num hit")]

    if unit:
        setup.append('gsap.set("#bn-unit", { opacity: 0, y: 20 });')
        tl.append(
            f'tl.fromTo("#bn-unit", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "expo.out" }}, {hit_at + 0.14:.2f});'
        )
    if stamp:
        st_t = min(max(stamp_at, hit_at + 0.45), max(d - 0.45, 0.25))
        setup.append('gsap.set("#bn-stamp", { opacity: 0, scale: 1.24, rotation: -3.5 });')
        tl.append(
            f'tl.fromTo("#bn-stamp", {{ opacity: 0, scale: 1.24, rotation: -3.5 }}, '
            f'{{ opacity: 1, scale: 1.0, rotation: -1.2, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});'
        )
        sfx.append((st_t, "stamp", 0.26, "big num stamp"))

    return css, body, setup, tl, sfx


def kind_photo_strip(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Clean 2-zone visual: crisp 16:9 35mm documentary photo on top + single giant punchy statement below."""
    tone = s.get("tone", "dark")
    p = PALETTES[tone]
    photo = s["photo"]
    badge = s.get("badge", "")
    headline = s["headline"]
    accent_word = s.get("accent", "")
    sub = s.get("sub", "")
    hl_at = W(s.get("hl_at"), 0.22)
    show_header = s.get("header", False)

    css = f"""
    .ps-frame {{
      position: absolute; top: 260px; left: 88px; width: 880px; height: 520px;
      border-radius: 20px; overflow: hidden;
      border: 2px solid {p["border"]};
      box-shadow: 0 28px 60px rgba(0,0,0,0.48);
    }}
    .ps-img {{ width: 880px; height: 520px; object-fit: cover; display: block; }}
    .ps-badge {{
      position: absolute; top: 24px; left: 24px;
      padding: 10px 24px; border-radius: 10px;
      background: #F4EFE4; color: #121319;
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.05em;
    }}
    .ps-copy {{
      position: absolute; top: 830px; left: 88px; width: 880px;
      display: flex; flex-direction: column; gap: 18px;
    }}
    .ps-hl {{
      font-weight: 900; font-size: {s.get("font_size", 86)}px; line-height: 1.04;
      letter-spacing: -0.04em; color: {p["ink"]};
    }}
    .accent-txt {{ color: {p["accent"]}; }}
    .ps-sub {{
      font-family: "EB Garamond", serif; font-style: italic; font-size: 46px; color: {p["muted"]};
    }}
    """

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div class="ps-frame">
      <img id="ps-img" class="ps-img" src="{_esc(photo)}" alt="" />
      {f'<div class="ps-badge">{_esc(badge)}</div>' if badge else ''}
    </div>
    <div class="ps-copy">
      <div id="ps-hl" class="ps-hl">{_accent_span(headline, accent_word)}</div>
      {f'<div id="ps-sub" class="ps-sub">{_esc(sub)}</div>' if sub else ''}
    </div>
    """

    setup = [
        'gsap.set("#ps-img", { scale: 1.09 });',
        'gsap.set("#ps-hl", { opacity: 0, y: 34 });',
    ]
    tl = [
        f'tl.fromTo("#ps-img", {{ scale: 1.09 }}, {{ scale: 1.0, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);',
        f'tl.fromTo("#ps-hl", {{ opacity: 0, y: 34 }}, {{ opacity: 1, y: 0, duration: 0.36, ease: "expo.out" }}, {hl_at:.2f});',
    ]
    sfx = [(hl_at, "thud", 0.20, "photo strip headline")]
    if sub:
        setup.append('gsap.set("#ps-sub", { opacity: 0, y: 20 });')
        tl.append(
            f'tl.fromTo("#ps-sub", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {hl_at + 0.25:.2f});'
        )
    return css, body, setup, tl, sfx


def kind_spectrum(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Full-stage kinetic price/variance spectrum (e.g. 1 OBAT -> 15 HARGA) with rising staggered bars & punch-in."""
    tone = s.get("tone", "dark")
    p = PALETTES[tone]
    title = s["title"]
    accent_word = s.get("accent", "")
    count = int(s.get("count", 15))
    low_lbl = s.get("low_label", "RENDAH")
    high_lbl = s.get("high_label", "TINGGI")
    burst_at = W(s.get("burst_at"), 0.16)
    show_header = s.get("header", False)

    css = f"""
    .sp-wrap {{
      position: absolute; top: 270px; left: 88px; width: 880px; height: 980px;
      display: flex; flex-direction: column; justify-content: center; gap: 36px;
    }}
    .sp-title {{
      font-weight: 900; font-size: 92px; line-height: 1.02;
      letter-spacing: -0.045em; color: {p["ink"]};
    }}
    .accent-txt {{ color: {p["accent"]}; }}
    .sp-chart {{
      width: 880px; height: 470px; display: flex; align-items: flex-end;
      justify-content: space-between; gap: 12px;
      padding: 24px 0 18px 0; border-bottom: 3px solid {p["border"]};
    }}
    .sp-bar {{
      flex: 1; border-radius: 10px 10px 4px 4px; position: relative;
    }}
    .sp-low {{ background: {p["accent_alt"]}; }}
    .sp-mid {{ background: {p["ink"]}; }}
    .sp-high {{ background: {p["accent"]}; }}
    .sp-axis {{
      display: flex; justify-content: space-between; align-items: center;
    }}
    .sp-ax-l {{ font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700; color: {p["accent_alt"]}; }}
    .sp-ax-r {{ font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700; color: {p["accent"]}; }}
    """

    bars = []
    bar_ids = []
    for i in range(count):
        frac = i / max(count - 1, 1)
        h_px = int(86 + frac * 350)
        cls = "sp-low" if frac < 0.28 else ("sp-mid" if frac < 0.65 else "sp-high")
        bid = f"sp-b-{i}"
        bar_ids.append(f"#{bid}")
        bars.append(f'<div id="{bid}" class="sp-bar {cls}" style="height:{h_px}px"></div>')

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="sp-wrap">
        <div id="sp-title" class="sp-title">{_accent_span(title, accent_word)}</div>
        <div class="sp-chart" data-layout-ignore>{"".join(bars)}</div>
        <div class="sp-axis">
          <span class="sp-ax-l">{_esc(low_lbl)}</span>
          <span class="sp-ax-r">{_esc(high_lbl)}</span>
        </div>
      </div>
    </div>
    """

    ids_js = "[" + ", ".join(f'"{x}"' for x in bar_ids) + "]"
    setup = [
        'gsap.set("#cam", { scale: 0.98 });',
        f'gsap.set({ids_js}, {{ scaleY: 0, transformOrigin: "bottom center" }});',
    ]
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.98 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        f'tl.fromTo({ids_js}, {{ scaleY: 0 }}, {{ scaleY: 1, duration: 0.36, ease: "back.out(1.4)", stagger: 0.032 }}, {burst_at:.2f});',
    ]
    sfx = [
        (burst_at, "whoosh", 0.22, "spectrum cascade"),
        (min(burst_at + count * 0.032, max(d - 0.25, 0.1)), "click", 0.20, "spectrum peak"),
    ]
    return css, body, setup, tl, sfx


def kind_nodes(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Animated hub-and-spoke network diagram — visually shows fragmentation / connections instead of bullet text!"""
    tone = s.get("tone", "cream")
    p = PALETTES[tone]
    title = s["title"]
    accent_word = s.get("accent", "")
    center = s["center"]  # e.g. "1 OBAT"
    satellites = s["satellites"]  # list of (label, sublabel), 4..6 items
    start_at = W(s.get("start_at"), 0.14)
    show_header = s.get("header", False)

    cx, cy = 440, 390  # inside 880x780 diagram box at top:470, left:88 -> ends at y=1250 (safe!)
    n = len(satellites)
    rx, ry = 310, 255

    css = f"""
    .nd-head {{
      position: absolute; top: 244px; left: 88px; width: 880px;
      font-weight: 900; font-size: 64px; line-height: 1.08;
      letter-spacing: -0.04em; color: {p["ink"]};
    }}
    .accent-txt {{ color: {p["accent"]}; }}
    .nd-canvas {{
      position: absolute; top: 454px; left: 88px; width: 880px; height: 800px;
    }}
    .nd-svg {{ position: absolute; inset: 0; width: 880px; height: 800px; overflow: visible; }}
    .nd-hub {{
      position: absolute; left: {cx - 114}px; top: {cy - 76}px; width: 228px; height: 152px;
      border-radius: 26px; background: {p["ink"]}; color: {p["bg"]};
      display: flex; align-items: center; justify-content: center; text-align: center;
      font-weight: 900; font-size: 42px; line-height: 1.05; letter-spacing: -0.03em;
      box-shadow: 0 22px 48px rgba(0,0,0,0.34);
    }}
    .nd-sat {{
      position: absolute; width: 228px; padding: 16px 18px; border-radius: 18px;
      background: {p["surface2"]}; border: 2.5px solid {p["accent"]};
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px;
      box-shadow: 0 14px 32px rgba(0,0,0,0.22);
    }}
    .nd-sat-lbl {{
      font-weight: 900; font-size: 32px; line-height: 1.05; color: {p["ink"]};
    }}
    .nd-sat-sub {{
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: {p["accent"]};
    }}
    """

    lines_svg = []
    sat_html = []
    setup = [
        'gsap.set("#cam", { scale: 0.98 });',
        'gsap.set("#nd-hub", { scale: 0.72 });',
    ]
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.98 }}, {{ scale: 1.04, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#nd-hub", { scale: 0.72 }, { scale: 1.0, duration: 0.34, ease: "back.out(1.8)" }, 0.02);',
    ]
    sfx = [(0.04, "thud", 0.22, "hub node land")]

    for q, (slbl, ssub) in enumerate(satellites):
        ang = -math.pi / 2 + (2 * math.pi * q / max(n, 1))
        sx = int(round(cx + math.cos(ang) * rx))
        sy = int(round(cy + math.sin(ang) * ry))
        dist = int(round(math.hypot(sx - cx, sy - cy)))
        lid = f"nd-l-{q}"
        sid = f"nd-s-{q}"
        lines_svg.append(
            f'<line id="{lid}" x1="{cx}" y1="{cy}" x2="{sx}" y2="{sy}" '
            f'stroke="{p["accent"]}" stroke-width="5" stroke-dasharray="{dist}" stroke-dashoffset="{dist}" />'
        )
        sat_html.append(
            f'<div id="{sid}" class="nd-sat" style="left:{sx - 114}px;top:{sy - 56}px">'
            f'<div class="nd-sat-lbl">{_esc(slbl)}</div>'
            f'<div class="nd-sat-sub">{_esc(ssub)}</div>'
            "</div>"
        )
        at_q = min(start_at + q * 0.18, max(d - 0.40, 0.15))
        setup.append(f'gsap.set("#{sid}", {{ opacity: 0, scale: 0.65 }});')
        tl.append(f'tl.to("#{lid}", {{ strokeDashoffset: 0, duration: 0.26, ease: "power2.out" }}, {at_q:.2f});')
        tl.append(
            f'tl.fromTo("#{sid}", {{ opacity: 0, scale: 0.65 }}, {{ opacity: 1, scale: 1.0, duration: 0.30, ease: "back.out(1.8)" }}, {at_q + 0.08:.2f});'
        )
        if q in (0, 2, n - 1):
            sfx.append((at_q + 0.08, "click", 0.18, f"node {slbl}"))

    title_html = "<br />".join(_accent_span(ln, accent_word) for ln in str(title).split("\n"))
    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="nd-head">{title_html}</div>
      <div class="nd-canvas">
        <svg class="nd-svg" viewBox="0 0 880 800" data-layout-ignore>{"".join(lines_svg)}</svg>
        <div id="nd-hub" class="nd-hub">{_esc(center)}</div>
        {"".join(sat_html)}
      </div>
    </div>
    """
    return css, body, setup, tl, sfx


def kind_verdict_split(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Crisp two-beat editorial verdict (e.g. ANGKANYA ILUSTRASI -> CONTOHNYA KONKRET) with big bold contrast."""
    tone = s.get("tone", "cream")
    p = PALETTES[tone]
    a_kicker, a_word, a_sub = s["a"]
    b_kicker, b_word, b_sub = s["b"]
    b_at = W(s.get("b_at"), d * 0.50)
    b_at = min(max(b_at, 0.30), max(d - 0.55, 0.35))
    show_header = s.get("header", True)

    css = f"""
    .vs-wrap {{
      position: absolute; top: 300px; left: 88px; width: 880px; height: 940px;
      display: flex; flex-direction: column; justify-content: center; gap: 40px;
    }}
    .vs-card-a {{
      padding: 40px 44px; border-radius: 20px;
      background: {p["surface"]}; border-left: 12px solid {p["muted"]};
    }}
    .vs-card-b {{
      padding: 44px 44px; border-radius: 20px;
      background: {p["ink"]}; color: {p["bg"]}; border-left: 12px solid {p["accent"]};
      box-shadow: 0 24px 54px rgba(18,19,25,0.28);
    }}
    .vs-k-a {{ font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: {p["muted"]}; margin-bottom: 10px; }}
    .vs-w-a {{ font-weight: 900; font-size: 74px; line-height: 1.02; letter-spacing: -0.04em; color: {p["ink"]}; }}
    .vs-s-a {{ font-family: "Space Mono", monospace; font-size: 30px; color: {p["muted"]}; margin-top: 12px; }}

    .vs-k-b {{ font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #FF6B35; margin-bottom: 10px; }}
    .vs-w-b {{ font-weight: 900; font-size: 80px; line-height: 1.02; letter-spacing: -0.04em; color: #F4EFE4; }}
    .vs-s-b {{ font-family: "Space Mono", monospace; font-size: 30px; color: #C7CAD4; margin-top: 12px; }}
    """

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="vs-wrap">
        <div id="vs-a" class="vs-card-a">
          <div class="vs-k-a">{_esc(a_kicker)}</div>
          <div class="vs-w-a">{_esc(a_word)}</div>
          {f'<div class="vs-s-a">{_esc(a_sub)}</div>' if a_sub else ''}
        </div>
        <div id="vs-b" class="vs-card-b">
          <div class="vs-k-b">{_esc(b_kicker)}</div>
          <div class="vs-w-b">{_esc(b_word)}</div>
          {f'<div class="vs-s-b">{_esc(b_sub)}</div>' if b_sub else ''}
        </div>
      </div>
    </div>
    """

    setup = [
        'gsap.set("#cam", { scale: 0.99 });',
        'gsap.set("#vs-a", { y: 20 });',
        'gsap.set("#vs-b", { opacity: 0, y: 54, scale: 0.92, rotation: 1.0 });',
    ]
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.99 }}, {{ scale: 1.03, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#vs-a", { y: 20 }, { y: 0, duration: 0.30, ease: "expo.out" }, 0.0);',
        f'tl.fromTo("#vs-b", {{ opacity: 0, y: 54, scale: 0.92, rotation: 1.0 }}, {{ opacity: 1, y: 0, scale: 1.0, rotation: 0, duration: 0.34, ease: "back.out(1.6)" }}, {b_at:.2f});',
    ]
    sfx = [
        (0.02, "paper_land", 0.20, "verdict A land"),
        (b_at, "stamp", 0.26, "verdict B punch"),
    ]
    return css, body, setup, tl, sfx


def kind_chat(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Vertical phone chat UI (WA/App simulation) with message bubbles popping on spoken words + optional stamp."""
    tone = s.get("tone", "dark")
    p = PALETTES[tone]
    title = s.get("title", "WHATSAPP")
    messages = s["messages"]  # list of (side: "out"|"in", text, cue_word_or_None)
    stamp = s.get("stamp", "")
    stamp_at = W(s.get("stamp_at"), d * 0.72) if stamp else None
    show_header = s.get("header", False)

    css = f"""
    .ch-phone {{
      position: absolute; top: 250px; left: 88px; width: 880px; height: 1020px;
      border-radius: 28px; background: #12151E; border: 2.5px solid {p["border"]};
      overflow: hidden; box-shadow: 0 32px 72px rgba(0,0,0,0.55);
      display: flex; flex-direction: column;
    }}
    .ch-top {{
      padding: 26px 34px; background: #191D29; border-bottom: 1.5px solid {p["border"]};
      font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700; color: #F4EFE4;
    }}
    .ch-body {{
      flex: 1; padding: 36px 34px; display: flex; flex-direction: column; gap: 24px;
      justify-content: flex-start;
    }}
    .ch-row-out {{ display: flex; justify-content: flex-end; }}
    .ch-row-in {{ display: flex; justify-content: flex-start; }}
    .ch-bub-out {{
      max-width: 720px; padding: 22px 30px; border-radius: 22px 22px 6px 22px;
      background: #0F4C45; color: #F4EFE4;
      font-weight: 700; font-size: 38px; line-height: 1.2;
    }}
    .ch-bub-in {{
      max-width: 720px; padding: 22px 30px; border-radius: 22px 22px 22px 6px;
      background: #232838; color: #F4EFE4;
      font-weight: 700; font-size: 38px; line-height: 1.2;
    }}
    .ch-stamp {{
      margin-top: 18px; align-self: flex-start;
      padding: 18px 34px; border-radius: 12px; background: #C4380B; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-size: 36px; font-weight: 700; letter-spacing: 0.05em;
    }}
    """

    rows = []
    setup = ['gsap.set("#cam", { scale: 0.99 });']
    tl = [
        f'tl.fromTo("#cam", {{ scale: 0.99 }}, {{ scale: 1.03, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);'
    ]
    sfx = []
    last_t = 0.0

    for q, (side, txt, cue) in enumerate(messages):
        rid = f"ch-m-{q}"
        rcls = "ch-row-out" if side == "out" else "ch-row-in"
        bcls = "ch-bub-out" if side == "out" else "ch-bub-in"
        rows.append(f'<div id="{rid}" class="{rcls}"><div class="{bcls}">{_esc(txt)}</div></div>')
        if q > 0 or cue is not None:
            at = max(W(cue, last_t + 0.55), last_t + 0.18) if q > 0 else W(cue, 0.05)
            at = min(at, max(d - 0.35, 0.05))
            last_t = at
            setup.append(f'gsap.set("#{rid}", {{ opacity: 0, y: 28, scale: 0.92 }});')
            tl.append(
                f'tl.fromTo("#{rid}", {{ opacity: 0, y: 28, scale: 0.92 }}, '
                f'{{ opacity: 1, y: 0, scale: 1.0, duration: 0.28, ease: "back.out(1.6)" }}, {at:.2f});'
            )
            sfx.append((at, "click", 0.20, f"chat bubble {q}"))

    if stamp:
        rows.append(f'<div id="ch-stamp" class="ch-stamp">{_esc(stamp)}</div>')
        st_t = min(max(stamp_at, last_t + 0.35), max(d - 0.40, 0.20))
        setup.append('gsap.set("#ch-stamp", { opacity: 0, scale: 1.24, rotation: -3.2 });')
        tl.append(
            f'tl.fromTo("#ch-stamp", {{ opacity: 0, scale: 1.24, rotation: -3.2 }}, '
            f'{{ opacity: 1, scale: 1.0, rotation: -1.2, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});'
        )
        sfx.append((st_t, "stamp", 0.26, "chat stamp"))

    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="cam" class="cam-stage">
      <div class="ch-phone">
        <div class="ch-top">{_esc(title)}</div>
        <div class="ch-body">{"".join(rows)}</div>
      </div>
    </div>
    """
    return css, body, setup, tl, sfx


def kind_finale(s: dict, d: float, W: Callable, tag: str, idx: int):
    """Dead-still museum-grade closing punchline/question with data-hold (>= 2.2s completely still at end)."""
    tone = s.get("tone", "dark")
    p = PALETTES[tone]
    lead = s.get("lead", "")
    lines = s["lines"]  # list of 1-3 short lines
    accent_word = s.get("accent", "")
    q_at = W(s.get("q_at"), 0.25)
    # Seamless loop pacing: settle before VO ends without requiring dead silence tail
    max_anim_start = max(d - 0.85, 0.05)
    q_at = min(q_at, max_anim_start)
    show_header = s.get("header", True)

    css = f"""
    .fn-wrap {{
      position: absolute; top: 340px; left: 88px; width: 880px; height: 860px;
      display: flex; flex-direction: column; justify-content: center; gap: 22px;
    }}
    .fn-q {{
      font-weight: 900; font-size: {s.get("font_size", 88)}px; line-height: 1.05;
      letter-spacing: -0.045em; color: {p["ink"]};
    }}
    .accent-txt {{ color: {p["accent"]}; }}
    .fn-ul {{ display: block; margin-top: 12px; width: 640px; height: 22px; overflow: visible; }}
    """

    q_html = "<br />".join(_accent_span(ln, accent_word) for ln in lines)
    body = f"""
    <div class="bg-grid" data-layout-ignore></div>
    {top_bar_html(tag, show_header)}
    <div id="fn-hold" class="fn-wrap" data-hold>
      {f'<div id="fn-lead" class="kicker-it">{_esc(lead)}</div>' if lead else ''}
      <div id="fn-q" class="fn-q">{q_html}</div>
      <svg class="fn-ul" viewBox="0 0 640 22" data-layout-ignore>
        <path id="fn-ul-path" d="M 4 14 Q 200 4, 410 13 T 628 9" fill="none" stroke="{p["accent"]}" stroke-width="8" stroke-linecap="round" />
      </svg>
    </div>
    """

    setup = [
        'gsap.set("#fn-q", { opacity: 0, y: 34 });',
        'gsap.set("#fn-ul-path", { strokeDasharray: 640, strokeDashoffset: 640 });',
    ]
    tl = [
        f'tl.fromTo("#fn-q", {{ opacity: 0, y: 34 }}, {{ opacity: 1, y: 0, duration: 0.34, ease: "expo.out" }}, {q_at:.2f});',
        f'tl.fromTo("#fn-ul-path", {{ strokeDashoffset: 640 }}, {{ strokeDashoffset: 0, duration: 0.36, ease: "steps(5)" }}, {q_at + 0.08:.2f});',
    ]
    sfx = [(q_at, "brush", 0.22, "finale underline")]
    return css, body, setup, tl, sfx


KIND_REGISTRY: Dict[str, Callable] = {
    "photo_hook": kind_photo_hook,
    "words": kind_words,
    "fork": kind_fork,
    "quote_hl": kind_quote_hl,
    "ratio_bar": kind_ratio_bar,
    "big_num": kind_big_num,
    "photo_strip": kind_photo_strip,
    "spectrum": kind_spectrum,
    "nodes": kind_nodes,
    "verdict_split": kind_verdict_split,
    "chat": kind_chat,
    "finale": kind_finale,
}


def render_shot_html(shot: dict, comp_id: str, local_dur: float, W: Callable, tag: str, idx: int) -> Tuple[str, List[tuple]]:
    kind = shot["kind"]
    if kind not in KIND_REGISTRY:
        raise ValueError(f"Unknown shot kind '{kind}'. Valid: {sorted(KIND_REGISTRY)}")

    tone = shot.get("tone", "dark" if kind in ("photo_hook", "big_num", "photo_strip", "spectrum", "chat", "finale") else "cream")
    extra_css, body_html, setup_js, tl_js, sfx_list = KIND_REGISTRY[kind](shot, local_dur, W, tag, idx)

    html_doc = f"""<template>
  <style>
{base_css(tone)}
{extra_css}
  </style>

  <div id="root" data-composition-id="{comp_id}" data-width="1080" data-height="1920">
{body_html}
  </div>

  <script>
    {" ".join(setup_js)}
    const tl = gsap.timeline({{ paused: true }});
    {chr(10).join("    " + line for line in tl_js)}
    window.__timelines["{comp_id}"] = tl;
    tl.seek(0);
  </script>
</template>
"""
    return html_doc, sfx_list
