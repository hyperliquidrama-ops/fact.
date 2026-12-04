"""FACT_FINANCE_030 — Gaji Naik 6%, Kenapa Hidup Lu Tetap Makin Berat?

Borderless Swiss Kinetic Editorial (luminous #FAF7F2 dot-grid <-> #060607 obsidian polarity cuts):
  - Instant t=0.00s VO hook (no wasted series intro) + `EP 01` visual tag.
  - Zero 4px CSS cards / zero AI-slop boxes; giant kinetic numbers, 100-dot matrix, glowing dark chart, crimson slash drain.
"""

META = {
    "style": "cinema",
    "film_grain": False,
    "seamless_loop": True,
    "tag": "FINANCE / 030",
    "title": "FACT_FINANCE_030 — Gaji Naik 6%, Kenapa Hidup Lu Tetap Makin Berat?",
    "tail_hold": 0.0,
    "bgm_volume": 0.11,
    "sfx_volume": 0.85,
}

SHOTS = [
    # 01 (0.00 - 2.39s) — Instant Swiss Kinetic Hook + photo + <=1.25s beat
    dict(
        at="gaji",
        kind="swiss_hook",
        kicker="EP 01 · JEBAKAN DUIT KELAS MENENGAH",
        anchor="Gaji naik 6%,",
        hero="HIDUP MAKIN BERAT?",
        photo="assets/images/jakarta-commuter-crowd.jpg",
        object_position="50% 45%",
        beat_text="UMP +6,17%  ·  INFLASI 3,01%",
        beat_at=1.05,
    ),
    # 02 (2.39 - 10.88s) — Obsidian polarity number showdown + full-screen punchline slam
    dict(
        at="Di atas kertas",
        kind="swiss_polarity_numbers",
        transition="cut",
        kicker="DI ATAS KERTAS · NOV 2026",
        top_num="+6,17%",
        top_sub="UMP Jakarta 2026 · Rp5,40 Jt → Rp5,73 Jt (+Rp333 rb)",
        bot_num="3,01%",
        bot_sub="Inflasi resmi BPS · rata-rata nasional",
        bot_at="inflasi",
        punch_top="Harusnya sisa gaji",
        punch_main="NAMBAH, KAN?",
        punch_at="Harusnya",
    ),
    # 03 (10.88 - 15.95s) — Borderless 100-dot commodity field: 847 items -> 38% food share
    dict(
        at="Masalahnya",
        kind="swiss_dot_field",
        transition="cut",
        kicker="KERANJANG BPS VS DOMPET",
        big_num="847",
        big_sub="paket komoditas BPS",
        highlight_count=38,
        callout_num="38%",
        callout_sub="belanja harian habis di makanan.",
        takeaway="Banyak barang jarang lu beli.",
        highlight_at="rata-rata",
        takeaway_at=2.60,
    ),
    # 04 (15.95 - 19.93s) — Borderless architectural bars: headline 3.01% vs food 4.52%
    dict(
        at="Padahal",
        kind="swiss_bars",
        transition="cut",
        kicker="BPS · NOVEMBER 2026",
        title="HARGA PANGAN LARI DULUAN.",
        rows=[
            ("Inflasi Umum (847 barang)", "3,01%", 55, 0.14, "ink"),
            ("Makan, Minum & Tembakau", "4,52%", 85, "makanan", "red"),
        ],
        callout="1,5x LEBIH TINGGI",
        callout_at=2.10,
    ),
    # 05 (19.93 - 26.35s) — Obsidian glowing trend line: USD JISDOR Rp16.725 -> Rp18.431
    dict(
        at="sepanjang",
        kind="swiss_line_dark",
        transition="cut",
        kicker="KURS JISDOR BANK INDONESIA",
        title="DOLAR NAIK SEPANJANG 2026.",
        points=[
            ("JAN '26", 16725),
            ("APR", 17120),
            ("JUL", 17590),
            ("OKT", 18050),
            ("DES '26", 18431),
        ],
        start_label="Rp16.725",
        end_label="Rp18.431",
        delta_badge="+10,2%",
        note="Ikut mendorong harga barang berbasis impor.",
        draw_at="dolar",
        end_at="10",
        note_at="Rp18.400",
    ),
    # 06 (26.35 - 32.09s) — Borderless kinetic slash drain on +Rp333.115 raise
    dict(
        at="Artinya",
        kind="swiss_slash_drain",
        transition="cut",
        kicker="REALITA SLIP GAJI",
        hero_amount="+Rp333.115",
        hero_sub="tambahan bruto UMP Jakarta / bulan",
        drains=[
            ("Pangan, Minum & Rokok", "+4,52% YoY", "UMP"),
            ("Tekanan Dolar & Impor", "+10,2% USD", "numpang"),
        ],
        verdict="CUMA NUMPANG LEWAT.",
        strike_at="Rp333",
        verdict_at=4.05,
    ),
    # 07 (32.09 - 38.15s) — Obsidian column drop: 9.48M middle class shrinkage
    dict(
        at="Di data",
        kind="swiss_drop_dark",
        transition="cut",
        kicker="DATA RESMI BPS · 2019–2024",
        left_col=("2019", "57,33 Jt", 92),
        right_col=("2024", "47,85 Jt", 74),
        delta_num="-9,48 JUTA",
        delta_sub="kelas menengah RI turun kelas.",
        drop_at="2024",
        callout_at="9,48",
    ),
    # 08 (38.15 - 42.24s) — Borderless Swiss summary + Episode 02 teaser
    dict(
        at="Simpan",
        kind="swiss_finale_clean",
        transition="cut",
        kicker="SIMPAN RINGKASANNYA",
        rows=[
            ("UMP Jakarta 2026", "+6,17% (+Rp333 rb)", "green"),
            ("Inflasi Pangan BPS", "+4,52% YoY", "red"),
            ("Kurs Dolar 2026", "+10,2% (Rp18.431)", "red"),
        ],
        teaser_tag="EPISODE 02",
        teaser_text="Potongan Tersembunyi Gaji Rp8 Juta.",
        teaser_at="episode",
    ),
]
