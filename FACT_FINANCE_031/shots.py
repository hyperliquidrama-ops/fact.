"""FACT_FINANCE_031 (v9 Borderless Swiss Kinetic · 34-38s Pocket-View) — Gaji Rp8 Juta, Uang Bersihnya Cuma Segini?

Seri 1 · Episode 02 (Jebakan Duit Kelas Menengah RI):
  - Instant t=0.00s VO hook (`Gaji Rp8 juta di slip...`) + `EP 02` visual kicker.
  - ElevenLabs `eleven_v4` Liam @ relaxed-crisp 1.14x tempo (38.23s seamless loop).
  - 7 borderless Swiss shots (`film_grain=False`), alternating Cream `#FAF7F2` <-> Obsidian `#060607`.
"""

META = {
    "style": "cinema",
    "film_grain": False,
    "seamless_loop": True,
    "tag": "FINANCE / 031",
    "title": "FACT_FINANCE_031 — Gaji Rp8 Juta, Uang Bersihnya Cuma Segini?",
    "tail_hold": 0.0,
    "bgm_volume": 0.11,
    "sfx_volume": 0.85,
}

SHOTS = [
    # 01 (0.00 - 5.03s) — Instant Swiss Kinetic Hook + Jakarta night commute photo + <=1.2s beat
    dict(
        at="Gaji",
        kind="swiss_hook",
        kicker="EP 02 · JEBAKAN DUIT KELAS MENENGAH",
        anchor="Gaji Rp8 juta,",
        hero="BERSIHNYA SEGINI?",
        photo="assets/images/jakarta-office-commute.jpg",
        object_position="50% 55%",
        beat_text="SLIP Rp7,56 JT  ·  DOMPET Rp4,6 JT",
        beat_at=1.10,
    ),
    # 02 (5.03 - 12.15s) — Obsidian polarity numbers: Rp8,00 Jt bruto vs -Rp440 rb statutory deductions
    dict(
        at="Buat karyawan",
        kind="swiss_polarity_numbers",
        transition="cut",
        kicker="SLIP GAJI LAJANG (TK/0)",
        top_num="Rp8,00 JT",
        top_sub="Gaji bruto bulanan karyawan tetap",
        bot_num="-Rp440 RB",
        bot_sub="BPJS 4% (Rp320 rb) + PPh 21 TER 1,5% (Rp120 rb)",
        bot_at="BPJS",
        punch_top="Potongan resmi di slip",
        punch_main="CUMA 5,5%.",
        punch_at="cuma",
    ),
    # 03 (12.15 - 19.18s) — Borderless slash drain: Rp7.560.000 take-home pay hit by work commute drain
    dict(
        at="masuk rekening",
        kind="swiss_slash_drain",
        transition="cut",
        kicker="MASUK REKENING · TAPI BOCOR",
        hero_amount="Rp7.560.000",
        hero_sub="uang masuk rekening — awalnya aman, kan?",
        drains=[
            ("Ongkos Berangkat Kerja", "Jalan tiap hari", "Masalahnya"),
            ("Makan & Kebutuhan", "Jalan tiap hari", "berangkat"),
        ],
        verdict="BOCOR SAAT BERANGKAT KERJA.",
        strike_at="Masalahnya",
        verdict_at="berangkat",
    ),
    # 04 (19.18 - 25.16s) — Borderless architectural bars: Ideal 10% (Rp800 rb) vs Depok/Bekasi BPS (Rp1,8-1,9 Jt)
    dict(
        at="Rata-rata ongkos",
        kind="swiss_bars",
        transition="cut",
        kicker="ONGKOS TRANSPORT · DATA BPS",
        title="LEWAT BATAS IDEAL 10%.",
        rows=[
            ("Batas Ideal (10% dari Rp8 Jt)", "Rp800 Rb", 42, 0.14, "ink"),
            ("Depok–Bekasi (Rata-rata BPS)", "Rp1,80 Jt", 88, "Rp1,8", "red"),
        ],
        callout="2,3x BATAS IDEAL",
        callout_at="sebulan",
    ),
    # 05 (25.16 - 28.57s) — Borderless 100-dot matrix: 37% of Rp8M goes to commute + Jakarta food (Rp2,95M)
    dict(
        at="ditambah",
        kind="swiss_dot_field",
        transition="cut",
        kicker="TRANSPORT + MAKAN DKI (BPS)",
        big_num="Rp8,0 JT",
        big_sub="total gaji sebelum dipotong biaya kerja",
        highlight_count=37,
        callout_num="37%",
        callout_sub="habis buat transport Rp1,8 Jt + makan DKI Rp1,15 Jt.",
        takeaway="Belum termasuk potongan slip Rp440 rb.",
        highlight_at="makan",
        takeaway_at=1.80,
    ),
    # 06 (28.57 - 34.25s) — Obsidian drop: Rp8,00 Jt -> Rp4,61 Jt (-Rp3,39 Jt) before rent & installments
    dict(
        at="Ikut rata-rata",
        kind="swiss_drop_dark",
        transition="cut",
        kicker="SIMULASI RATA-RATA JABODETABEK",
        left_col=("BRUTO", "Rp8 Jt", 82),
        right_col=("SISA*", "Rp4,6 Jt", 48),
        delta_num="-Rp3,4 JT",
        delta_sub="langsung habis sebelum bayar kos & cicilan.",
        drop_at="tinggal",
        callout_at="Rp4,6",
    ),
    # 07 (34.25 - 38.23s) — Borderless Swiss summary + comment prompt + Episode 03 teaser
    dict(
        at="Di kota",
        kind="swiss_finale_clean",
        transition="cut",
        kicker="SIMPAN RINCIAN GAJI Rp8 JUTA",
        rows=[
            ("Potongan Slip (BPJS + PPh 21)", "-Rp440 rb", "ink"),
            ("Transport + Makan (BPS)", "-Rp2,95 Jt", "red"),
            ("Sisa Sebelum Kos & Cicilan", "Rp4,61 Jt", "green"),
        ],
        teaser_tag="EPISODE 03",
        teaser_text="Jebakan Cicilan 0% & PayLater.",
        teaser_at="nabung",
    ),
]
