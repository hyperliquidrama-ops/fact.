"""FACT v8 Cinema-Collage Editorial Shot Kinds (12 declarative kinds -> HyperFrames).

Built from boutique After Effects cinema-collage grammar:
  - ZERO rounded CSS UI cards, ZERO persistent dashboard headers, ZERO flat hex slides
  - Real physical surfaces (cotton paper, emerald cutting mat, vintage newspaper, museum spotlight)
  - Quiet editorial serif typography (EB Garamond) + archival typewriter + word-locked subtitles
  - Physical transitions between scenes (paper_wipe, zoom_in, veil, cut)
  - Global 12fps 35mm film grain overlay mounted automatically by build.py
"""
import html as H
from typing import Callable, Dict, List, Tuple


def _esc(text: str) -> str:
    return H.escape(str(text))


def _accent_span(text: str, accent_word: str, cls: str) -> str:
    raw = str(text)
    if not accent_word:
        return _esc(raw)
    i0 = raw.lower().find(accent_word.lower())
    if i0 < 0:
        return _esc(raw)
    return f'{_esc(raw[:i0])}<span class="{cls}">{_esc(raw[i0:i0+len(accent_word)])}</span>{_esc(raw[i0+len(accent_word):])}'


def _transition_js(transition: str, root_wrap: str = "#tr-wrap") -> Tuple[List[str], List[str], List[tuple]]:
    """Return (setup_js, tl_js, sfx) for physical entrance transition on the scene container."""
    if transition == "paper_wipe":
        return (
            [f'gsap.set("{root_wrap}", {{ y: 150, opacity: 0.01 }});'],
            [f'tl.fromTo("{root_wrap}", {{ y: 150, opacity: 0.01 }}, {{ y: 0, opacity: 1, duration: 0.34, ease: "expo.out" }}, 0.0);'],
            [(0.02, "paper_land", 0.22, "paper wipe transition")],
        )
    if transition == "zoom_in":
        return (
            [f'gsap.set("{root_wrap}", {{ scale: 1.09, opacity: 0.01 }});'],
            [f'tl.fromTo("{root_wrap}", {{ scale: 1.09, opacity: 0.01 }}, {{ scale: 1.0, opacity: 1, duration: 0.28, ease: "power2.out" }}, 0.0);'],
            [(0.02, "whoosh", 0.18, "camera zoom transition")],
        )
    if transition == "veil":
        return (
            [f'gsap.set("{root_wrap}", {{ opacity: 0.01 }});'],
            [f'tl.fromTo("{root_wrap}", {{ opacity: 0.01 }}, {{ opacity: 1, duration: 0.26, ease: "power1.out" }}, 0.0);'],
            [],
        )
    return [], [], []


def _base_cinema_css(bg: str = "#0D0C0B") -> str:
    return f"""
    #root {{
      position: absolute; inset: 0; overflow: hidden;
      background: {bg}; font-family: "EB Garamond", serif;
    }}
    .tr-wrap {{
      position: absolute; inset: 0; width: 1080px; height: 1920px; overflow: hidden;
    }}
    .full-img {{
      position: absolute; inset: 0; width: 1080px; height: 1920px;
      object-fit: cover; display: block;
    }}
    """


def kind_cinema_hook(s: dict, d: float, W: Callable, idx: int):
    """Full-bleed 35mm documentary photo + instant Frame-0 italic serif title + swapping whisper subtitles."""
    photo = s["photo"]
    pos = s.get("object_position", "50% 56%")
    whisper = s.get("whisper", "")
    hero = s["hero"]
    hero_color = s.get("hero_color", "#E35D36")
    hero_size = s.get("hero_size", 112)
    underline_at = W(s.get("underline_at"), min(d * 0.45, 2.1)) if s.get("underline_at") is not None else None
    subtitles = s.get("subtitles", [])

    css = f"""
    .ch-photo {{ object-position: {pos}; }}
    .ch-scrim {{
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 70% 42% at 50% 54%, rgba(255,205,150,0.08) 0%, rgba(12,10,9,0.0) 65%),
        linear-gradient(180deg,
          rgba(12,10,9,0.90) 0%,
          rgba(12,10,9,0.68) 28%,
          rgba(12,10,9,0.16) 52%,
          rgba(12,10,9,0.34) 68%,
          rgba(12,10,9,0.90) 88%,
          rgba(12,10,9,0.97) 100%);
    }}
    .ch-head {{
      position: absolute; top: 274px; left: 96px; width: 888px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px;
    }}
    .ch-whisper {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 500;
      font-size: 48px; color: #EFE7D8; text-shadow: 0 4px 20px rgba(0,0,0,0.90);
    }}
    .ch-hero {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: {hero_size}px; line-height: 0.98; letter-spacing: -0.02em;
      color: {hero_color}; text-shadow: 0 8px 34px rgba(0,0,0,0.92);
    }}
    .ch-ink {{ display: block; width: 500px; height: 22px; margin-top: 4px; overflow: visible; }}
    .ch-sub-wrap {{
      position: absolute; top: 1120px; left: 96px; width: 888px; text-align: center;
    }}
    .ch-sub {{
      position: absolute; top: 0; left: 0; width: 888px; text-align: center;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 600;
      font-size: 54px; line-height: 1.14; color: #FFFFFF;
      text-shadow: 0 4px 24px rgba(0,0,0,0.96), 0 1px 6px rgba(0,0,0,0.96);
    }}
    """

    ul_html = ""
    if underline_at is not None:
        ul_html = (
            '<svg class="ch-ink" viewBox="0 0 500 22" data-layout-ignore>'
            f'<path id="ch-ink-path" d="M 10 14 Q 165 5, 330 13 T 490 9" fill="none" stroke="{hero_color}" stroke-width="4.5" stroke-linecap="round" />'
            "</svg>"
        )

    sub_divs = [f'<div id="ch-sub-{q}" class="ch-sub">{_esc(txt)}</div>' for q, (txt, _) in enumerate(subtitles)]

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <img id="ch-photo" class="full-img ch-photo" src="{_esc(photo)}" alt="" data-layout-ignore />
      <div class="ch-scrim" data-layout-ignore></div>
      <div class="ch-head">
        {f'<div class="ch-whisper">{_esc(whisper)}</div>' if whisper else ''}
        <div class="ch-hero">{_esc(hero)}</div>
        {ul_html}
      </div>
      <div class="ch-sub-wrap">{"".join(sub_divs)}</div>
    </div>
    """

    setup = ['gsap.set("#ch-photo", { scale: 1.11, y: 12 });']
    tl = [f'tl.fromTo("#ch-photo", {{ scale: 1.11, y: 12 }}, {{ scale: 1.0, y: 0, duration: {max(d - 0.04, 0.5):.2f}, ease: "power1.out" }}, 0.0);']
    sfx = []

    if underline_at is not None:
        setup.append('gsap.set("#ch-ink-path", { strokeDasharray: 500, strokeDashoffset: 500 });')
        tl.append(f'tl.fromTo("#ch-ink-path", {{ strokeDashoffset: 500 }}, {{ strokeDashoffset: 0, duration: 0.42, ease: "power2.out" }}, {underline_at:.2f});')
        sfx.append((underline_at, "brush", 0.20, "hook ink stroke"))

    for q, (_, cue) in enumerate(subtitles):
        at = W(cue, 0.4 + q * 1.4)
        setup.append(f'gsap.set("#ch-sub-{q}", {{ opacity: 0, y: 16 }});')
        if q > 0:
            tl.append(f'tl.to("#ch-sub-{q - 1}", {{ opacity: 0, y: -10, duration: 0.14, ease: "power2.in" }}, {max(at - 0.16, 0.05):.2f});')
        tl.append(f'tl.fromTo("#ch-sub-{q}", {{ opacity: 0, y: 16 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {at:.2f});')
        sfx.append((at, "click", 0.16, f"subtitle {q}"))

    return _base_cinema_css("#0D0C0B") + css, body, setup, tl, sfx


def kind_paper_intertitle(s: dict, d: float, W: Callable, idx: int):
    """Vast real cotton paper negative space + quiet serif (supports character typewriter!)."""
    line1 = s.get("line1", "")
    line2 = s.get("line2", "")
    accent_at = W(s.get("accent_at"), min(d * 0.42, 0.65))
    typewriter = bool(s.get("typewriter", False))
    transition = s.get("transition", "paper_wipe")

    css = """
    .pi-center {
      position: absolute; top: 610px; left: 100px; width: 880px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px;
    }
    .pi-l1 {
      font-family: "EB Garamond", serif; font-weight: 500;
      font-size: 56px; line-height: 1.15; color: #1D1A17;
    }
    .pi-l1 .ch { opacity: 0; }
    .pi-l2 {
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 86px; line-height: 1.04; color: #A62B17;
    }
    .pi-stroke { display: block; width: 320px; height: 20px; overflow: visible; }
    """

    l1_html = "".join(f'<span class="ch">{_esc(c)}</span>' for c in line1) if (typewriter and line1) else _esc(line1)

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <img id="pi-paper" class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
      <div class="pi-center">
        {f'<div id="pi-l1" class="pi-l1">{l1_html}</div>' if line1 else ''}
        {f'<div id="pi-l2" class="pi-l2">{_esc(line2)}</div>' if line2 else ''}
        {('<svg class="pi-stroke" viewBox="0 0 320 20" data-layout-ignore>'
          '<path id="pi-ink" d="M 8 12 Q 115 4, 312 10" fill="none" stroke="#A62B17" stroke-width="4" stroke-linecap="round" />'
          '</svg>') if line2 else ''}
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#pi-paper", { scale: 1.0 });')
    tl.append(f'tl.fromTo("#pi-paper", {{ scale: 1.0 }}, {{ scale: 1.04, duration: {max(d, 0.4):.2f}, ease: "none" }}, 0.0);')

    if typewriter and line1:
        nchars = max(len(line1), 1)
        span_dur = min(max(accent_at - 0.14, 0.35), 0.90)
        step = span_dur / nchars
        tl.append(f'document.querySelectorAll("#pi-l1 .ch").forEach((el, i) => tl.set(el, {{ opacity: 1 }}, 0.08 + i * {step:.4f}));')
        sfx.append((0.12, "typewriter", 0.16, "typewriter burst"))

    if line2:
        setup.append('gsap.set("#pi-l2", { opacity: 0, y: 14 });')
        setup.append('gsap.set("#pi-ink", { strokeDasharray: 320, strokeDashoffset: 320 });')
        tl.append(f'tl.fromTo("#pi-l2", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }}, {accent_at:.2f});')
        tl.append(f'tl.fromTo("#pi-ink", {{ strokeDashoffset: 320 }}, {{ strokeDashoffset: 0, duration: 0.30, ease: "steps(5)" }}, {accent_at + 0.10:.2f});')
        sfx.append((accent_at + 0.05, "brush", 0.22, "intertitle crimson ink"))

    return _base_cinema_css("#E8E1D2") + css, body, setup, tl, sfx


def kind_spotlight_intro(s: dict, d: float, W: Callable, idx: int):
    """Warm museum gallery spotlight wall revealing a single hero subject + date/meta line."""
    lead = s.get("lead", "")
    hero = s["hero"]
    accent_word = s.get("accent", "")
    sub = s.get("sub", "")
    hero_at = W(s.get("hero_at"), 0.35)
    sub_at = W(s.get("sub_at"), min(d * 0.50, hero_at + 1.2))
    transition = s.get("transition", "veil")

    css = """
    .si-veil {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 76% 52% at 50% 42%, rgba(12,10,8,0.58) 0%, rgba(12,10,8,0.22) 100%);
    }
    .si-center {
      position: absolute; top: 570px; left: 100px; width: 880px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px;
    }
    .si-lead {
      font-family: "EB Garamond", serif; font-style: italic; font-size: 50px;
      color: #EFE7D8; text-shadow: 0 4px 18px rgba(0,0,0,0.90);
    }
    .si-hero {
      font-family: "EB Garamond", serif; font-weight: 700;
      font-size: 102px; line-height: 1.0; color: #FFFFFF;
      text-shadow: 0 8px 34px rgba(0,0,0,0.94);
    }
    .si-em { font-style: italic; color: #FF8E5E; }
    .si-rule { width: 320px; height: 3px; background: #FF8E5E; margin-top: 8px; }
    .si-sub {
      margin-top: 8px; font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.05em; color: #F0E8DA; text-shadow: 0 3px 14px rgba(0,0,0,0.95);
    }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <img id="si-bg" class="full-img" src="assets/textures/dark-spotlight.jpg" alt="" data-layout-ignore />
      <div class="si-veil" data-layout-ignore></div>
      <div class="si-center">
        {f'<div class="si-lead">{_esc(lead)}</div>' if lead else ''}
        <div id="si-hero" class="si-hero">{_accent_span(hero, accent_word, "si-em")}</div>
        <div id="si-rule" class="si-rule" data-layout-ignore></div>
        {f'<div id="si-sub" class="si-sub">{_esc(sub)}</div>' if sub else ''}
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#si-bg", { scale: 1.07 });')
    setup.append('gsap.set("#si-hero", { opacity: 0, y: 20 });')
    setup.append('gsap.set("#si-rule", { scaleX: 0, transformOrigin: "center center" });')
    tl.append(f'tl.fromTo("#si-bg", {{ scale: 1.07 }}, {{ scale: 1.0, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);')
    tl.append(f'tl.fromTo("#si-hero", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.34, ease: "expo.out" }}, {hero_at:.2f});')
    tl.append(f'tl.fromTo("#si-rule", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.36, ease: "expo.out" }}, {hero_at + 0.14:.2f});')
    sfx.append((hero_at, "thud", 0.22, "spotlight hero reveal"))

    if sub:
        setup.append('gsap.set("#si-sub", { opacity: 0, y: 14 });')
        tl.append(f'tl.fromTo("#si-sub", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {sub_at:.2f});')
        sfx.append((sub_at, "click", 0.18, "spotlight meta line"))

    return _base_cinema_css("#0F0D0B") + css, body, setup, tl, sfx


def kind_phone_desk(s: dict, d: float, W: Callable, idx: int):
    """Realistic physical smartphone resting on aged vintage newspaper desk (digit/text reveal + archival stamp)."""
    header_title = s.get("contact_name", "AI LAPOR MINSOS")
    header_sub = s.get("contact_sub", "WHATSAPP RESMI")
    parts = s.get("number_parts", [])
    note = s.get("note", "")
    stamp = s.get("stamp", "")
    stamp_at = W(s.get("stamp_at"), d * 0.72) if stamp else None
    transition = s.get("transition", "zoom_in")

    css = """
    .pd-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .pd-vignette {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 72% 58% at 50% 42%, rgba(16,13,10,0.22) 0%, rgba(10,9,8,0.78) 100%);
    }
    .pd-phone {
      position: absolute; top: 274px; left: 160px; width: 760px; height: 840px;
      border-radius: 44px; padding: 18px;
      background: linear-gradient(145deg, #2C2A28 0%, #151413 100%);
      box-shadow: 0 38px 76px rgba(0,0,0,0.72), 0 10px 24px rgba(0,0,0,0.48);
    }
    .pd-screen {
      width: 100%; height: 100%; border-radius: 30px; overflow: hidden;
      background: #F4EFE4; display: flex; flex-direction: column;
    }
    .pd-top {
      padding: 34px 38px 26px 38px;
      background: #1B3F36; color: #F4EFE4;
      display: flex; flex-direction: column; gap: 6px;
    }
    .pd-top-sub {
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.06em; color: #9AE6D4;
    }
    .pd-top-name {
      font-family: "EB Garamond", serif; font-weight: 700; font-size: 56px; line-height: 1.05; color: #FFFFFF;
    }
    .pd-body {
      flex: 1; padding: 48px 38px;
      display: flex; flex-direction: column; justify-content: center; gap: 26px;
    }
    .pd-label {
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.05em; color: #544C43;
    }
    .pd-num-row {
      font-family: "Space Mono", monospace; font-size: 70px; font-weight: 700;
      letter-spacing: -0.02em; line-height: 1.08; color: #1A1816; white-space: nowrap;
    }
    .pd-note {
      margin-top: 14px; padding-top: 22px; border-top: 2px dashed rgba(26,24,22,0.22);
      font-family: "EB Garamond", serif; font-style: italic; font-size: 44px; color: #3C352E;
    }
    .pd-stamp {
      position: absolute; top: 1146px; left: 260px;
      padding: 16px 34px; border: 5px solid #C4380B; border-radius: 6px;
      background: rgba(244, 239, 228, 0.94);
      font-family: "Space Mono", monospace; font-size: 34px; font-weight: 700;
      letter-spacing: 0.05em; color: #9B1E11;
      box-shadow: 0 18px 36px rgba(0,0,0,0.48);
    }
    """

    part_spans = [f'<span id="pd-p-{q}">{_esc(txt)}</span>' for q, (txt, _) in enumerate(parts)]

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="pd-cam" class="pd-cam">
        <img class="full-img" src="assets/textures/newspaper-bg.jpg" alt="" data-layout-ignore />
        <div class="pd-vignette" data-layout-ignore></div>

        <div id="pd-phone" class="pd-phone">
          <div class="pd-screen">
            <div class="pd-top">
              <div class="pd-top-sub">{_esc(header_sub)}</div>
              <div class="pd-top-name">{_esc(header_title)}</div>
            </div>
            <div class="pd-body">
              <div class="pd-label">{_esc(s.get("label", "NOMOR RESMI"))}</div>
              <div class="pd-num-row">{"".join(part_spans)}</div>
              {f'<div class="pd-note">{_esc(note)}</div>' if note else ''}
            </div>
          </div>
        </div>

        {f'<div id="pd-stamp" class="pd-stamp">{_esc(stamp)}</div>' if stamp else ''}
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#pd-cam", { scale: 1.0 });')
    setup.append('gsap.set("#pd-phone", { y: 40, rotation: -2.4 });')
    tl.append(f'tl.fromTo("#pd-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);')
    tl.append('tl.fromTo("#pd-phone", { y: 40, rotation: -2.4 }, { y: 0, rotation: -1.1, duration: 0.42, ease: "expo.out" }, 0.0);')

    last_t = 0.20
    for q, (_, cue) in enumerate(parts):
        at = max(W(cue, last_t + 0.8), last_t + 0.15)
        at = min(at, max(d - 0.50, 0.15))
        last_t = at
        setup.append(f'gsap.set("#pd-p-{q}", {{ opacity: 0 }});')
        tl.append(f'tl.fromTo("#pd-p-{q}", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.18, ease: "steps(3)" }}, {at:.2f});')
        sfx.append((at, "click", 0.20, f"digit group {q}"))

    if stamp:
        st_t = min(max(stamp_at, last_t + 0.20), max(d - 1.25, 0.40))
        setup.append('gsap.set("#pd-stamp", { opacity: 0, scale: 1.22, rotation: -5.0 });')
        tl.append(f'tl.fromTo("#pd-stamp", {{ opacity: 0, scale: 1.22, rotation: -5.0 }}, {{ opacity: 1, scale: 1.0, rotation: -1.8, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});')
        sfx.append((st_t, "stamp", 0.26, "desk stamp hit"))

    return _base_cinema_css("#1B1815") + css, body, setup, tl, sfx


def kind_cutting_mat_dossier(s: dict, d: float, W: Callable, idx: int):
    """Emerald cutting mat + deckle archival ledger sheet + crimson acetate band + 2.5D push-in + rubber stamp."""
    hero_pct = s["hero"]          # e.g. "30%"
    hero_label = s["hero_label"]  # e.g. "ASUMSI BOCOR"
    base_line = s.get("base_line", "")
    stamp_num = s.get("stamp_num", "")
    stamp_sub = s.get("stamp_sub", "")
    sweep_at = W(s.get("sweep_at"), 0.26)
    base_at = W(s.get("base_at"), min(sweep_at + 0.72, d * 0.40))
    stamp_at = W(s.get("stamp_at"), min(d * 0.58, max(d - 1.6, 0.8))) if stamp_num else None
    transition = s.get("transition", "paper_wipe")

    css = """
    .cd-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .cd-sheet {
      position: absolute; top: 256px; left: 192px; width: 696px; height: 922px;
      box-shadow: 0 34px 68px rgba(0,0,0,0.62), 0 8px 20px rgba(0,0,0,0.38);
    }
    .cd-sheet-img { position: absolute; inset: 0; width: 696px; height: 922px; object-fit: fill; display: block; }
    .cd-acetate {
      position: absolute; top: 146px; left: 0; width: 696px; height: 276px;
      background: linear-gradient(180deg, rgba(186,36,20,0.34) 0%, rgba(186,36,20,0.24) 100%);
      border-top: 3px solid rgba(186,36,20,0.85);
      border-bottom: 3px solid rgba(186,36,20,0.85);
    }
    .cd-top { position: absolute; top: 176px; left: 62px; width: 572px; display: flex; flex-direction: column; gap: 6px; }
    .cd-pct { font-family: "EB Garamond", serif; font-weight: 700; font-size: 112px; line-height: 0.94; color: #8E1B0E; }
    .cd-lbl { font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #2B241E; }
    .cd-base {
      position: absolute; top: 472px; left: 62px; width: 572px;
      font-family: "EB Garamond", serif; font-style: italic; font-size: 42px; line-height: 1.2; color: #2D2722;
    }
    .cd-stamp {
      position: absolute; top: 616px; left: 56px;
      padding: 18px 30px; border: 5px solid #9B1E11; border-radius: 6px;
      background: rgba(246,239,224,0.86);
    }
    .cd-snum { font-family: "EB Garamond", serif; font-weight: 700; font-size: 74px; line-height: 0.98; color: #9B1E11; }
    .cd-ssub { font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; letter-spacing: 0.05em; color: #9B1E11; margin-top: 6px; }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="cd-cam" class="cd-cam">
        <img class="full-img" src="assets/textures/cutting-mat.jpg" alt="" data-layout-ignore />
        <div id="cd-sheet" class="cd-sheet">
          <img class="cd-sheet-img" src="assets/textures/dossier-page.png" alt="" data-layout-ignore />
          <div id="cd-acetate" class="cd-acetate" data-layout-ignore></div>
          <div class="cd-top">
            <div id="cd-pct" class="cd-pct">{_esc(hero_pct)}</div>
            <div id="cd-lbl" class="cd-lbl">{_esc(hero_label)}</div>
          </div>
          {f'<div id="cd-base" class="cd-base">{_esc(base_line)}</div>' if base_line else ''}
          {f'<div id="cd-stamp" class="cd-stamp"><div class="cd-snum">{_esc(stamp_num)}</div><div class="cd-ssub">{_esc(stamp_sub)}</div></div>' if stamp_num else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#cd-cam", { scale: 1.0, y: 0, rotation: 0 });',
        'gsap.set("#cd-sheet", { y: 46, rotation: -3.2 });',
        'gsap.set("#cd-acetate", { scaleX: 0, transformOrigin: "left center" });',
        'gsap.set("#cd-pct", { opacity: 0, y: 12 });',
        'gsap.set("#cd-lbl", { opacity: 0 });',
    ]
    tl += [
        'tl.fromTo("#cd-sheet", { y: 46, rotation: -3.2 }, { y: 0, rotation: -1.4, duration: 0.44, ease: "expo.out" }, 0.0);',
        f'tl.fromTo("#cd-acetate", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.56, ease: "expo.out" }}, {sweep_at:.2f});',
        f'tl.fromTo("#cd-pct", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {sweep_at + 0.06:.2f});',
        f'tl.fromTo("#cd-lbl", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.24, ease: "power2.out" }}, {sweep_at + 0.22:.2f});',
    ]
    sfx.append((sweep_at, "whoosh", 0.22, "red acetate sweep"))

    if base_line:
        setup.append('gsap.set("#cd-base", { opacity: 0, y: 14 });')
        tl.append(f'tl.fromTo("#cd-base", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.32, ease: "power2.out" }}, {base_at:.2f});')

    if stamp_num:
        st_t = min(max(stamp_at, sweep_at + 0.8), max(d - 1.5, 0.8))
        setup.append('gsap.set("#cd-stamp", { opacity: 0, scale: 1.24, rotation: -5.5 });')
        tl.append(f'tl.to("#cd-cam", {{ scale: 1.14, y: -96, rotation: 0.8, duration: {max(d - st_t + 0.2, 0.8):.2f}, ease: "power2.out" }}, {max(st_t - 0.30, 0.3):.2f});')
        tl.append(f'tl.fromTo("#cd-stamp", {{ opacity: 0, scale: 1.24, rotation: -5.5 }}, {{ opacity: 1, scale: 1.0, rotation: -2.2, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});')
        sfx.append((st_t, "stamp", 0.28, "dossier rubber stamp"))

    return _base_cinema_css("#173428") + css, body, setup, tl, sfx


def kind_cutting_mat_compare(s: dict, d: float, W: Callable, idx: int):
    """Emerald cutting mat + deckle dossier sheet with proportional red acetate comparison bars + rubber stamp."""
    title = s.get("title", "PERTANYAAN / HARI")
    rows = s["rows"]
    stamp = s.get("stamp", "")
    stamp_at = W(s.get("stamp_at"), d * 0.72) if stamp else None
    source = s.get("source", "")
    transition = s.get("transition", "paper_wipe")

    css = """
    .cm-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .cm-sheet {
      position: absolute; top: 236px; left: 162px; width: 756px; height: 970px;
      box-shadow: 0 36px 72px rgba(0,0,0,0.64), 0 8px 22px rgba(0,0,0,0.40);
    }
    .cm-sheet-img { position: absolute; inset: 0; width: 756px; height: 970px; object-fit: fill; display: block; }
    .cm-content {
      position: absolute; top: 148px; left: 58px; width: 640px;
      display: flex; flex-direction: column; gap: 28px;
    }
    .cm-head {
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 52px; line-height: 1.08; color: #1E1B18;
      padding-bottom: 12px; border-bottom: 2px solid rgba(30,27,24,0.22);
    }
    .cm-row { display: flex; flex-direction: column; gap: 10px; }
    .cm-row-top { display: flex; justify-content: space-between; align-items: baseline; }
    .cm-lbl { font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #3D362F; }
    .cm-val { font-family: "EB Garamond", serif; font-weight: 700; font-size: 64px; line-height: 1; color: #1E1B18; }
    .cm-val.red { color: #8E1B0E; }
    .cm-track {
      position: relative; width: 640px; height: 92px;
      border: 2px solid rgba(30,27,24,0.24); background: rgba(30,27,24,0.05); overflow: hidden;
    }
    .cm-ticks {
      position: absolute; inset: 0;
      background-image: repeating-linear-gradient(90deg, transparent 0px, transparent 62.5px, rgba(30,27,24,0.16) 62.5px, rgba(30,27,24,0.16) 64px);
    }
    .cm-bar-red {
      position: absolute; top: 0; left: 0; height: 92px;
      background: linear-gradient(180deg, rgba(186,36,20,0.52) 0%, rgba(160,28,16,0.42) 100%);
      border-right: 4px solid #8E1B0E;
    }
    .cm-bar-ink {
      position: absolute; top: 0; left: 0; height: 92px;
      background: rgba(26,24,22,0.78); border-right: 4px solid #1A1816;
    }
    .cm-stamp {
      margin-top: 10px; align-self: flex-start;
      padding: 16px 30px; border: 5px solid #9B1E11; border-radius: 6px;
      background: rgba(246,239,224,0.88);
      font-family: "Space Mono", monospace; font-size: 34px; font-weight: 700;
      letter-spacing: 0.04em; color: #9B1E11;
    }
    .cm-source { font-family: "Space Mono", monospace; font-size: 30px; color: #4A433B; }
    """

    row_divs = []
    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#cm-cam", { scale: 1.0, y: 0, rotation: 0 });')
    setup.append('gsap.set("#cm-sheet", { y: 42, rotation: -2.8 });')
    tl.append('tl.fromTo("#cm-sheet", { y: 42, rotation: -2.8 }, { y: 0, rotation: -1.1, duration: 0.42, ease: "expo.out" }, 0.0);')

    last_t = 0.20
    for q, (lbl, val, pct, cue, style) in enumerate(rows):
        bar_w = max(int(round(640 * float(pct) / 100.0)), 28)
        bcls = "cm-bar-red" if style == "red" else "cm-bar-ink"
        vcls = "red" if style == "red" else ""
        row_divs.append(f"""
        <div id="cm-r-{q}" class="cm-row">
          <div class="cm-row-top">
            <div class="cm-lbl">{_esc(lbl)}</div>
            <div id="cm-v-{q}" class="cm-val {vcls}">{_esc(val)}</div>
          </div>
          <div class="cm-track">
            <div class="cm-ticks" data-layout-ignore></div>
            <div id="cm-b-{q}" class="{bcls}" style="width:{bar_w}px" data-layout-ignore></div>
          </div>
        </div>""")
        at = max(W(cue, last_t + 1.2), last_t + 0.25)
        at = min(at, max(d - 1.35, 0.25))
        last_t = at
        setup.append(f'gsap.set("#cm-b-{q}", {{ scaleX: 0, transformOrigin: "left center" }});')
        setup.append(f'gsap.set("#cm-v-{q}", {{ opacity: 0, y: 10 }});')
        tl.append(f'tl.fromTo("#cm-b-{q}", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.62, ease: "expo.out" }}, {at:.2f});')
        tl.append(f'tl.fromTo("#cm-v-{q}", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, {at:.2f});')
        sfx.append((at, "whoosh" if style == "red" else "click", 0.22, f"ledger bar {q}"))

    if stamp:
        st_t = min(max(stamp_at, last_t + 0.35), max(d - 1.35, 0.60))
        setup.append('gsap.set("#cm-stamp", { opacity: 0, scale: 1.22, rotation: -5.0 });')
        tl.append(f'tl.to("#cm-cam", {{ scale: 1.09, y: -56, rotation: 0.6, duration: {max(d - st_t, 0.8):.2f}, ease: "power2.out" }}, {max(st_t - 0.15, 0.2):.2f});')
        tl.append(f'tl.fromTo("#cm-stamp", {{ opacity: 0, scale: 1.22, rotation: -5.0 }}, {{ opacity: 1, scale: 1.0, rotation: -1.8, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});')
        sfx.append((st_t, "stamp", 0.28, "dossier rubber stamp"))

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="cm-cam" class="cm-cam">
        <img class="full-img" src="assets/textures/cutting-mat.jpg" alt="" data-layout-ignore />
        <div id="cm-sheet" class="cm-sheet">
          <img class="cm-sheet-img" src="assets/textures/dossier-page.png" alt="" data-layout-ignore />
          <div class="cm-content">
            <div class="cm-head">{_esc(title)}</div>
            {"".join(row_divs)}
            {f'<div id="cm-stamp" class="cm-stamp">{_esc(stamp)}</div>' if stamp else ''}
            {f'<div class="cm-source">{_esc(source)}</div>' if source else ''}
          </div>
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#173428") + css, body, setup, tl, sfx


def kind_photo_subtitle(s: dict, d: float, W: Callable, idx: int):
    """Full-bleed 35mm documentary photograph + quiet centered italic serif lines."""
    photo = s["photo"]
    pos = s.get("object_position", "50% 50%")
    lead = s.get("lead", "")
    main = s["main"]
    main_at = min(W(s.get("main_at"), 0.25), max(d - 1.35, 0.10))
    transition = s.get("transition", "zoom_in")

    css = f"""
    .ps-photo {{ object-position: {pos}; }}
    .ps-scrim {{
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 76% 52% at 50% 52%, rgba(12,10,9,0.28) 0%, rgba(12,10,9,0.82) 100%),
        linear-gradient(180deg, rgba(12,10,9,0.68) 0%, rgba(12,10,9,0.30) 44%, rgba(12,10,9,0.88) 100%);
    }}
    .ps-cap {{
      position: absolute; top: 690px; left: 96px; width: 888px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px;
    }}
    .ps-lead {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 500;
      font-size: 50px; color: #EFE7D8; text-shadow: 0 4px 20px rgba(0,0,0,0.94);
    }}
    .ps-main {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 86px; line-height: 1.05; color: #FFFFFF; text-shadow: 0 6px 30px rgba(0,0,0,0.98);
    }}
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <img id="ps-photo" class="full-img ps-photo" src="{_esc(photo)}" alt="" data-layout-ignore />
      <div class="ps-scrim" data-layout-ignore></div>
      <div class="ps-cap">
        {f'<div class="ps-lead">{_esc(lead)}</div>' if lead else ''}
        <div id="ps-main" class="ps-main">{_esc(main)}</div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#ps-photo", { scale: 1.10 });')
    setup.append('gsap.set("#ps-main", { opacity: 0, y: 18 });')
    tl.append(f'tl.fromTo("#ps-photo", {{ scale: 1.10 }}, {{ scale: 1.0, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);')
    tl.append(f'tl.fromTo("#ps-main", {{ opacity: 0, y: 18 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {main_at:.2f});')
    sfx.append((main_at, "thud", 0.20, "photo subtitle reveal"))
    return _base_cinema_css("#0D0C0B") + css, body, setup, tl, sfx


def kind_gallery_strip(s: dict, d: float, W: Callable, idx: int):
    """Two opposing horizontal rows of framed walnut-wood archival photo prints gliding across cotton paper."""
    photo = s["photo"]
    title = s["title"]
    accent_word = s.get("accent", "")
    top_tags = s.get("top_tags", ["#01", "#04", "#07", "#10"])
    bot_tags = s.get("bot_tags", ["#06", "#09", "#12", "#15"])
    transition = s.get("transition", "paper_wipe")

    css = """
    .gs-row { position: absolute; left: -180px; display: flex; gap: 44px; align-items: center; }
    .gs-top { top: 270px; }
    .gs-bot { top: 830px; }
    .gs-frame {
      width: 310px; height: 356px; padding: 16px 16px 46px 16px;
      background: #FAF6ED; border: 6px solid #4A3525;
      box-shadow: 0 22px 44px rgba(24,18,12,0.28), 0 4px 10px rgba(24,18,12,0.18);
      display: flex; flex-direction: column; align-items: center; flex-shrink: 0;
    }
    .gs-pic { width: 266px; height: 266px; object-fit: cover; display: block; }
    .gs-tag { margin-top: 8px; font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #8E1B0E; }
    .gs-gutter { position: absolute; top: 684px; left: 100px; width: 880px; text-align: center; }
    .gs-title { font-family: "EB Garamond", serif; font-style: italic; font-weight: 700; font-size: 82px; line-height: 1.05; color: #1A1816; }
    .gs-em { color: #A62B17; }
    """

    top_html = "".join(f'<div class="gs-frame"><img class="gs-pic" src="{_esc(photo)}" alt="" /><div class="gs-tag">{_esc(t)}</div></div>' for t in top_tags)
    bot_html = "".join(f'<div class="gs-frame"><img class="gs-pic" src="{_esc(photo)}" alt="" /><div class="gs-tag">{_esc(t)}</div></div>' for t in bot_tags)

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <img class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
      <div id="gs-top" class="gs-row gs-top" data-layout-ignore>{top_html}</div>
      <div class="gs-gutter"><div id="gs-title" class="gs-title">{_accent_span(title, accent_word, "gs-em")}</div></div>
      <div id="gs-bot" class="gs-row gs-bot" data-layout-ignore>{bot_html}</div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += ['gsap.set("#gs-top", { x: -120 });', 'gsap.set("#gs-bot", { x: 110 });', 'gsap.set("#gs-title", { scale: 0.94 });']
    tl += [
        f'tl.fromTo("#gs-top", {{ x: -120 }}, {{ x: 75, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);',
        f'tl.fromTo("#gs-bot", {{ x: 110 }}, {{ x: -85, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);',
        f'tl.fromTo("#gs-title", {{ scale: 0.94 }}, {{ scale: 1.02, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);',
    ]
    return _base_cinema_css("#E8E1D2") + css, body, setup, tl, sfx


def kind_newspaper_collage(s: dict, d: float, W: Callable, idx: int):
    """Scattered taped polaroid photo clippings landing on aged vintage newspaper desk + crimson dashed lines."""
    photo = s["photo"]
    # clippings: list of 4 labels, e.g. ["RS A · #01", "RS B · #05", "RS C · #11", "RS D · #15"]
    clippings = s.get("clippings", ["ITEM 01", "ITEM 02", "ITEM 03", "ITEM 04"])[:4]
    lines = s["lines"]  # 1-2 lines centered serif
    accent_word = s.get("accent", "")
    transition = s.get("transition", "zoom_in")

    css = """
    .nc-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .nc-vig { position: absolute; inset: 0; background: radial-gradient(ellipse 68% 58% at 50% 44%, rgba(16,13,10,0.36) 0%, rgba(10,9,8,0.80) 100%); }
    .nc-clip {
      position: absolute; width: 368px; padding: 14px 14px 44px 14px;
      background: #EFE7D8; box-shadow: 0 26px 52px rgba(0,0,0,0.64), 0 4px 12px rgba(0,0,0,0.42);
    }
    .nc-clip img { width: 340px; height: 210px; object-fit: cover; display: block; }
    .nc-cap { margin-top: 10px; font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #2B241E; text-align: center; }
    .nc-tape { position: absolute; top: -16px; left: 126px; width: 116px; height: 32px; background: rgba(235,224,198,0.58); }
    #nc-c0 { top: 244px; left: 94px; }
    #nc-c1 { top: 274px; left: 586px; }
    #nc-c2 { top: 826px; left: 102px; }
    #nc-c3 { top: 846px; left: 578px; }
    .nc-lines { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .nc-band {
      position: absolute; top: 604px; left: 96px; width: 888px; text-align: center; padding: 18px 20px;
      background: radial-gradient(ellipse 92% 90% at 50% 50%, rgba(14,12,10,0.88) 0%, rgba(14,12,10,0.0) 100%);
    }
    .nc-sub { font-family: "EB Garamond", serif; font-style: italic; font-weight: 700; font-size: 62px; line-height: 1.08; color: #F4EFE4; text-shadow: 0 6px 26px rgba(0,0,0,0.96); }
    .nc-em { color: #FF8E5E; }
    """

    crops = ["20% 45%", "80% 55%", "45% 35%", "65% 60%"]
    clip_html = []
    for q, lbl in enumerate(clippings):
        clip_html.append(
            f'<div id="nc-c{q}" class="nc-clip" data-layout-ignore><div class="nc-tape"></div>'
            f'<img src="{_esc(photo)}" style="object-position:{crops[q]}" alt="" />'
            f'<div class="nc-cap">{_esc(lbl)}</div></div>'
        )
    sub_html = "<br />".join(_accent_span(ln, accent_word, "nc-em") for ln in lines)

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="nc-cam" class="nc-cam">
        <img class="full-img" src="assets/textures/newspaper-bg.jpg" alt="" data-layout-ignore />
        <div class="nc-vig" data-layout-ignore></div>
        <svg class="nc-lines" viewBox="0 0 1080 1920" data-layout-ignore>
          <line id="nc-l1" x1="462" y1="384" x2="586" y2="412" stroke="#D94A27" stroke-width="4" stroke-dasharray="12 10" />
          <line id="nc-l2" x1="470" y1="970" x2="578" y2="990" stroke="#D94A27" stroke-width="4" stroke-dasharray="12 10" />
        </svg>
        {"".join(clip_html)}
      </div>
      <div class="nc-band"><div class="nc-sub">{sub_html}</div></div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#nc-cam", { scale: 1.0 });',
        'gsap.set("#nc-c0", { x: -42, y: -24, rotation: -6.2 });',
        'gsap.set("#nc-c1", { opacity: 0, x: 56, y: -18, rotation: 5.8 });',
        'gsap.set("#nc-c2", { opacity: 0, x: -52, y: 40, rotation: -4.8 });',
        'gsap.set("#nc-c3", { opacity: 0, x: 52, y: 40, rotation: 6.4 });',
        'gsap.set("#nc-l1", { opacity: 0 });',
        'gsap.set("#nc-l2", { opacity: 0 });',
    ]
    tl += [
        f'tl.fromTo("#nc-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#nc-c0", { x: -42, y: -24, rotation: -6.2 }, { x: 0, y: 0, rotation: -4.0, duration: 0.36, ease: "expo.out" }, 0.0);',
        'tl.fromTo("#nc-c1", { opacity: 0, x: 56, y: -18, rotation: 5.8 }, { opacity: 1, x: 0, y: 0, rotation: 3.4, duration: 0.34, ease: "expo.out" }, 0.34);',
        'tl.fromTo("#nc-l1", { opacity: 0 }, { opacity: 0.85, duration: 0.24 }, 0.56);',
        'tl.fromTo("#nc-c2", { opacity: 0, x: -52, y: 40, rotation: -4.8 }, { opacity: 1, x: 0, y: 0, rotation: -2.8, duration: 0.34, ease: "expo.out" }, 0.72);',
        'tl.fromTo("#nc-c3", { opacity: 0, x: 52, y: 40, rotation: 6.4 }, { opacity: 1, x: 0, y: 0, rotation: 4.2, duration: 0.34, ease: "expo.out" }, 1.02);',
        'tl.fromTo("#nc-l2", { opacity: 0 }, { opacity: 0.85, duration: 0.24 }, 1.24);',
    ]
    sfx += [(0.36, "click", 0.18, "collage clip 2"), (0.74, "click", 0.18, "collage clip 3")]
    return _base_cinema_css("#1B1815") + css, body, setup, tl, sfx


def kind_hands_metaphor(s: dict, d: float, W: Callable, idx: int):
    """Tactile studio collage photo where center object morphs into an archival symbol ('?' / '×') + clean caption swap."""
    photo = s["photo"]
    cap_a = s["cap_a"]
    cap_b = s["cap_b"]
    symbol = s.get("symbol", "?")
    swap_at = min(max(W(s.get("swap_at"), d * 0.50), 0.35), max(d - 1.25, 0.40))
    transition = s.get("transition", "paper_wipe")

    css = """
    .hm-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .hm-disc {
      position: absolute; top: 760px; left: 390px; width: 300px; height: 300px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      background: #F1ECE1; box-shadow: 0 0 38px 28px #F1ECE1;
    }
    .hm-sym { font-family: "EB Garamond", serif; font-weight: 700; font-size: 164px; line-height: 1; color: #1A1816; }
    .hm-cap {
      position: absolute; top: 1054px; left: 100px; width: 880px; text-align: center;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 600;
      font-size: 52px; line-height: 1.12; color: #1A1816;
      text-shadow: 0 2px 16px rgba(241,236,225,0.95);
    }
    .hm-cap-b { color: #A62B17; font-weight: 700; font-size: 56px; }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="hm-cam" class="hm-cam" data-layout-ignore>
        <img class="full-img" src="{_esc(photo)}" alt="" />
      </div>
      <div id="hm-disc" class="hm-disc"><div class="hm-sym">{_esc(symbol)}</div></div>
      <div id="hm-a" class="hm-cap">{_esc(cap_a)}</div>
      <div id="hm-b" class="hm-cap hm-cap-b">{_esc(cap_b)}</div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += ['gsap.set("#hm-cam", { scale: 1.07 });', 'gsap.set("#hm-disc", { opacity: 0, scale: 0.72 });', 'gsap.set("#hm-b", { opacity: 0, y: 12 });']
    tl += [
        f'tl.fromTo("#hm-cam", {{ scale: 1.07 }}, {{ scale: 1.0, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);',
        f'tl.to("#hm-a", {{ opacity: 0, y: -10, duration: 0.14, ease: "power2.in" }}, {max(swap_at - 0.14, 0.05):.2f});',
        f'tl.fromTo("#hm-disc", {{ opacity: 0, scale: 0.72 }}, {{ opacity: 1, scale: 1.0, duration: 0.30, ease: "back.out(1.6)" }}, {swap_at:.2f});',
        f'tl.fromTo("#hm-b", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, {swap_at + 0.02:.2f});',
    ]
    sfx.append((swap_at, "click", 0.22, "metaphor symbol morph"))
    return _base_cinema_css("#E8E1D2") + css, body, setup, tl, sfx


def kind_spotlight_contrast(s: dict, d: float, W: Callable, idx: int):
    """Two-beat contrast: quiet cotton paper Beat A -> warm gallery spotlight Beat B (zero overlap!)."""
    a_lead, a_word, a_sub = s["a"]
    b_lead, b_word, b_sub = s["b"]
    swap_at = min(max(W(s.get("swap_at"), d * 0.50), 0.55), max(d - 1.45, 0.60))
    transition = s.get("transition", "paper_wipe")

    css = """
    .sc-layer { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sc-veil { position: absolute; inset: 0; background: radial-gradient(ellipse 72% 48% at 50% 42%, rgba(12,10,8,0.56) 0%, rgba(12,10,8,0.22) 100%); }
    .sc-center { position: absolute; top: 630px; left: 100px; width: 880px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px; }
    .sc-la { font-family: "EB Garamond", serif; font-style: italic; font-size: 52px; color: #3C352E; }
    .sc-wa { font-family: "EB Garamond", serif; font-weight: 700; font-size: 108px; line-height: 1.0; color: #1A1816; }
    .sc-sa { margin-top: 12px; font-family: "Space Mono", monospace; font-size: 30px; color: #463E36; }
    .sc-lb { font-family: "EB Garamond", serif; font-style: italic; font-size: 52px; color: #F0E8DA; text-shadow: 0 4px 18px rgba(0,0,0,0.90); }
    .sc-wb { font-family: "EB Garamond", serif; font-style: italic; font-weight: 700; font-size: 114px; line-height: 1.0; color: #FFFFFF; text-shadow: 0 8px 34px rgba(0,0,0,0.92); }
    .sc-sb { margin-top: 12px; font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #FF8E5E; text-shadow: 0 3px 16px rgba(0,0,0,0.95); }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sc-a" class="sc-layer">
        <img id="sc-bga" class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
        <div class="sc-center">
          <div class="sc-la">{_esc(a_lead)}</div>
          <div class="sc-wa">{_esc(a_word)}</div>
          {f'<div class="sc-sa">{_esc(a_sub)}</div>' if a_sub else ''}
        </div>
      </div>
      <div id="sc-b" class="sc-layer">
        <img id="sc-bgb" class="full-img" src="assets/textures/dark-spotlight.jpg" alt="" data-layout-ignore />
        <div class="sc-veil" data-layout-ignore></div>
        <div class="sc-center">
          <div class="sc-lb">{_esc(b_lead)}</div>
          <div class="sc-wb">{_esc(b_word)}</div>
          {f'<div class="sc-sb">{_esc(b_sub)}</div>' if b_sub else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += ['gsap.set("#sc-bga", { scale: 1.0 });', 'gsap.set("#sc-b", { opacity: 0 });', 'gsap.set("#sc-bgb", { scale: 1.06 });']
    tl += [
        f'tl.fromTo("#sc-bga", {{ scale: 1.0 }}, {{ scale: 1.035, duration: {swap_at:.2f}, ease: "none" }}, 0.0);',
        f'tl.to("#sc-a", {{ opacity: 0, duration: 0.08, ease: "none" }}, {max(swap_at - 0.08, 0.05):.2f});',
        f'tl.to("#sc-b", {{ opacity: 1, duration: 0.16, ease: "power2.out" }}, {swap_at:.2f});',
        f'tl.fromTo("#sc-bgb", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {max(d - swap_at, 0.4):.2f}, ease: "power1.out" }}, {swap_at:.2f});',
    ]
    sfx.append((swap_at, "thud", 0.24, "spotlight contrast swap"))
    return _base_cinema_css("#E8E1D2") + css, body, setup, tl, sfx


def kind_spotlight_finale(s: dict, d: float, W: Callable, idx: int):
    """Museum-grade warm gallery spotlight finale with guaranteed dead-still data-hold >= 2.2s."""
    lead = s.get("lead", "")
    lines = s["lines"]
    accent_word = s.get("accent", "")
    sub = s.get("sub", "")
    q_at = min(W(s.get("q_at"), 0.70), max(d - 2.85, 0.15))
    transition = s.get("transition", "veil")

    css = """
    .sf-veil {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 76% 52% at 50% 42%, rgba(12,10,8,0.58) 0%, rgba(12,10,8,0.22) 100%);
    }
    .sf-stage {
      position: absolute; top: 470px; left: 96px; width: 888px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 18px;
    }
    .sf-lead {
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 500;
      font-size: 50px; color: #F2ECE0; text-shadow: 0 4px 18px rgba(0,0,0,0.90);
    }
    .sf-q {
      font-family: "EB Garamond", serif; font-weight: 700;
      font-size: 80px; line-height: 1.08; letter-spacing: -0.015em;
      color: #FFFFFF; text-shadow: 0 8px 34px rgba(0,0,0,0.95);
    }
    .sf-em { font-style: italic; color: #FF8E5E; }
    .sf-ul { display: block; width: 480px; height: 20px; margin-top: 2px; overflow: visible; }
    .sf-sub {
      margin-top: 12px; font-family: "Space Mono", monospace; font-size: 36px; font-weight: 700;
      letter-spacing: 0.04em; color: #FF8E5E; text-shadow: 0 4px 18px rgba(0,0,0,0.95);
    }
    .sf-mark {
      margin-top: 46px; font-family: "Inter", sans-serif; font-weight: 900;
      font-size: 32px; letter-spacing: 0.14em; color: #F2ECE0;
    }
    .sf-dot { color: #FF8E5E; }
    """

    q_html = "<br />".join(_accent_span(ln, accent_word, "sf-em") for ln in lines)

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <img id="sf-bg" class="full-img" src="assets/textures/dark-spotlight.jpg" alt="" data-layout-ignore />
      <div class="sf-veil" data-layout-ignore></div>
      <div id="sf-hold" class="sf-stage" data-hold>
        {f'<div class="sf-lead">{_esc(lead)}</div>' if lead else ''}
        <div id="sf-q" class="sf-q">{q_html}</div>
        <svg class="sf-ul" viewBox="0 0 480 20" data-layout-ignore>
          <path id="sf-ul-path" d="M 10 12 Q 150 4, 320 12 T 470 9" fill="none" stroke="#FF8E5E" stroke-width="4.5" stroke-linecap="round" />
        </svg>
        {f'<div id="sf-sub" class="sf-sub">{_esc(sub)}</div>' if sub else ''}
        <div id="sf-mark" class="sf-mark">FACT<span class="sf-dot">.</span></div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sf-bg", { scale: 1.05 });',
        'gsap.set("#sf-q", { opacity: 0, y: 20 });',
        'gsap.set("#sf-ul-path", { strokeDasharray: 480, strokeDashoffset: 480 });',
        'gsap.set("#sf-mark", { opacity: 0 });',
    ]

    settle_end = min(q_at + 0.50, max(d - 2.30, 0.55))
    tl += [
        f'tl.fromTo("#sf-bg", {{ scale: 1.05 }}, {{ scale: 1.0, duration: {settle_end:.2f}, ease: "power2.out" }}, 0.0);',
        f'tl.fromTo("#sf-q", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.34, ease: "power2.out" }}, {q_at:.2f});',
        f'tl.fromTo("#sf-ul-path", {{ strokeDashoffset: 480 }}, {{ strokeDashoffset: 0, duration: 0.36, ease: "power2.out" }}, {q_at + 0.12:.2f});',
    ]
    if sub:
        setup.append('gsap.set("#sf-sub", { opacity: 0, y: 12 });')
        tl.append(f'tl.fromTo("#sf-sub", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, {q_at + 0.16:.2f});')
    tl.append(f'tl.fromTo("#sf-mark", {{ opacity: 0 }}, {{ opacity: 1.0, duration: 0.28, ease: "power1.out" }}, {q_at + 0.18:.2f});')
    sfx.append((q_at, "brush", 0.22, "finale spotlight underline"))

    return _base_cinema_css("#0F0D0B") + css, body, setup, tl, sfx


CINEMA_REGISTRY: Dict[str, Callable] = {
    "cinema_hook": kind_cinema_hook,
    "paper_intertitle": kind_paper_intertitle,
    "spotlight_intro": kind_spotlight_intro,
    "phone_desk": kind_phone_desk,
    "cutting_mat_dossier": kind_cutting_mat_dossier,
    "cutting_mat_compare": kind_cutting_mat_compare,
    "photo_subtitle": kind_photo_subtitle,
    "gallery_strip": kind_gallery_strip,
    "newspaper_collage": kind_newspaper_collage,
    "hands_metaphor": kind_hands_metaphor,
    "spotlight_contrast": kind_spotlight_contrast,
    "spotlight_finale": kind_spotlight_finale,
}


def render_cinema_shot_html(shot: dict, comp_id: str, local_dur: float, W: Callable, idx: int) -> Tuple[str, List[tuple]]:
    kind = shot["kind"]
    if kind not in CINEMA_REGISTRY:
        raise ValueError(f"Unknown cinema shot kind '{kind}'. Valid: {sorted(CINEMA_REGISTRY)}")
    css, body, setup_js, tl_js, sfx_list = CINEMA_REGISTRY[kind](shot, local_dur, W, idx)

    html_doc = f"""<template>
  <style>
{css}
  </style>

  <div id="root" data-composition-id="{comp_id}" data-width="1080" data-height="1920">
{body}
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


def render_grain_overlay_html(total_dur: float, fps_grain: int = 12) -> str:
    """Deterministic 12fps 35mm film grain & dust overlay (zero Math.random, 100% HyperFrames-compliant)."""
    total_steps = max(1, int(round(total_dur * fps_grain)))
    step_dt = 1.0 / fps_grain
    imgs = "\n".join(
        f'    <img id="gr-{i}" class="gr-img" src="assets/textures/grain/grain_{i}.png" alt="" data-layout-ignore />'
        for i in range(6)
    )
    return f"""<template>
  <style>
    #root {{
      position: absolute; inset: 0; overflow: hidden;
      background: transparent; pointer-events: none;
    }}
    .gr-img {{
      position: absolute; inset: 0; width: 1080px; height: 1920px;
      object-fit: cover; display: block; opacity: 0;
    }}
  </style>

  <div id="root" data-composition-id="film-grain" data-width="1080" data-height="1920">
{imgs}
  </div>

  <script>
    const frames = [0, 1, 2, 3, 4, 5].map(i => document.getElementById("gr-" + i));
    frames.forEach((el, i) => gsap.set(el, {{ opacity: i === 0 ? 0.55 : 0 }}));
    const tl = gsap.timeline({{ paused: true }});
    for (let k = 0; k < {total_steps}; k++) {{
      const cur = k % 6;
      const prev = (k + 5) % 6;
      const t = +(k * {step_dt:.4f}).toFixed(4);
      if (k > 0) {{
        tl.set(frames[prev], {{ opacity: 0 }}, t);
        tl.set(frames[cur], {{ opacity: 0.55 }}, t);
      }}
    }}
    window.__timelines["film-grain"] = tl;
    tl.seek(0);
  </script>
</template>
"""
