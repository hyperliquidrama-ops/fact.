"""FACT_FINANCE_026_v82 (Cinema-Collage v8.2) — BI Rate 6%, Rupiah Kok Masih Lemah?

Side-by-side upgrade of FACT_FINANCE_026 validating:
  1. S01 cinema_hook v8.2 (`editorial_cover`): Frame-0 crisp kicker + bold anchor visible at t=0.00s
     paired with progressive VO-locked Inter 900 hero reveal and continuous slow zoom-in.
  2. Rich physical Cinema-Collage S02-S06 (`headline_evidence`, `diagram_board`, `photo_subtitle`,
     `cutting_mat_compare`, `spotlight_finale` + `price_spike` diagram) -> 0/1 plain-text slides!
  3. Exact seamless-loop end at 18.99s (`tail_hold = 0.0`).
"""

META = {
    "style": "cinema",
    "film_grain": True,
    "seamless_loop": True,
    "tag": "FINANCE / 026",
    "title": "FACT_FINANCE_026_v82 — BI Rate 6%, Rupiah Kok Masih Lemah?",
    "vo_duration": 18.99,
    "tail_hold": 0.0,
    "bgm_volume": 0.14,
    "sfx_volume": 0.90,
}

SHOTS = [
    # 01 (0.00 - 4.62s) — Frame-0 Bold Editorial Cover + slow zoom + progressive VO-synced hero reveal
    dict(
        at="BI Rate",
        kind="cinema_hook",
        photo="assets/images/rate-board.jpg",
        object_position="50% 58%",
        kicker="BI RATE 6% · NOV 2026",
        anchor="BI RATE NAIK 6%,",
        hero="RUPIAH MASIH LEMAH?",
        hero_at="rupiah",
        hero_color="#FF7A45",
        hero_size=90,
        anchor_size=94,
        underline_at="melemah",
        subtitles=[
            ("Duit asingnya ke mana?", "kemana"),
        ],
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
    # 06 (17.12 - 18.99s) — Warm gallery spotlight finale with visual diagram prop (0 plain-text slides)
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
