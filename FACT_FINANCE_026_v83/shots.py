"""FACT_FINANCE_026_v83 (Bright Editorial Cover + Cinema-Collage v8.3) — BI Rate 6%, Rupiah Kok Masih Lemah?

End-to-end verification episode for v8.3 `bright_cover`:
  1. S01 `bright_cover`: cotton paper background, black kicker + anchor at t=0, crimson hero snap-cascade <=0.45s,
     hand-drawn crimson oval accent, framed 35mm slow-zoom photo, and fast beat strip <=2.35s.
  2. S02-S06 Cinema-Collage (`0/1` plain-text slides) + exact seamless loop at 18.99s.
"""

META = {
    "style": "cinema",
    "film_grain": True,
    "seamless_loop": True,
    "tag": "FINANCE / 026",
    "title": "FACT_FINANCE_026_v83 — BI Rate 6%, Rupiah Kok Masih Lemah?",
    "vo_duration": 18.99,
    "tail_hold": 0.0,
    "bgm_volume": 0.14,
    "sfx_volume": 0.90,
}

SHOTS = [
    # 01 (0.00 - 4.62s) — v8.3 Bright Editorial Cover + oval crimson + <2.5s beat
    dict(
        at="BI Rate",
        kind="bright_cover",
        kicker="BI RATE 6% · NOV 2026",
        anchor="BI RATE NAIK 6%,",
        hero="RUPIAH MASIH LEMAH?",
        accent_style="oval",
        photo="assets/images/rate-board.jpg",
        object_position="50% 58%",
        beat_text="DUIT ASINGNYA KE MANA?",
        beat_at="kemana",
    ),
    # 02 (4.62 - 6.92s) — Official BI money-flow clipping on vintage newspaper desk
    dict(
        at="Duitnya masuk",
        kind="headline_evidence",
        transition="paper_wipe",
        surface="newspaper",
        source="DATA BANK INDONESIA",
        date="NOV 2026",
        headline="Duit asing masuk Rp23 triliun setelah bunga naik.",
        highlight="Rp23 triliun",
        hl_at="23",
        excerpt="Dana masuk lewat instrumen surat utang jangka pendek BI.",
        stamp="Rp23 TRILIUN MASUK",
        stamp_at="triliun",
    ),
    # 03 (6.92 - 10.36s) — Cause-effect flow diagram on emerald cutting mat
    dict(
        at="lewat",
        kind="diagram_board",
        transition="paper_wipe",
        title="Ke mana larinya Rp23 triliun?",
        nodes=[
            ("BI Rate 6%", "BUNGA NAIK", "ok", 0.15),
            ("Surat Utang BI", "SRBI · JANGKA PENDEK", "warn", "surat"),
            ("Pasar Saham RI", "BELUM MASUK", "err", "bunga"),
        ],
        edges=[
            ("DANA ASING MASUK Rp23T", "ok"),
            ("TERTAHAN DI SURAT UTANG", "warn"),
        ],
        note="MASUK LEWAT SRBI JANGKA PENDEK",
        note_at="pendek",
    ),
    # 04 (10.36 - 14.40s) — Full-bleed 35mm trading-floor screen + quiet italic serif contrast
    dict(
        at="mampir",
        kind="photo_subtitle",
        transition="zoom_in",
        photo="assets/images/trading-screen.jpg",
        object_position="50% 45%",
        lead="Tapi cuma mampir di surat utang.",
        main="Di pasar saham, asing masih jualan.",
        main_at="saham",
    ),
    # 05 (14.40 - 17.12s) — Emerald cutting mat + ledger comparison bars
    dict(
        at="Jadi duitnya",
        kind="cutting_mat_compare",
        transition="paper_wipe",
        title="Posisi Dana Asing",
        rows=[
            ("Surat Utang BI", "MASUK +Rp23T", 88, 0.15, "ink"),
            ("Pasar Saham", "MASIH JUALAN", 26, "nggak", "red"),
        ],
        stamp="NGGAK KE SAHAM",
        stamp_at="kesaham",
        source="ARUS DANA ASING · NOV 2026",
    ),
    # 06 (17.12 - 18.99s) — Warm gallery spotlight finale with visual diagram prop
    dict(
        at="Makanya",
        kind="spotlight_finale",
        transition="veil",
        diagram="price_spike",
        lead="Jadi duitnya ada, cuma nggak ke saham.",
        lines=["Makanya rupiahnya", "belum ketolong."],
        accent="belum ketolong.",
        sub="BI RATE 6% · NOVEMBER 2026",
        q_at="Makanya",
    ),
]
