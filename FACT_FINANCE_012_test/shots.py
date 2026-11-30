"""FACT_FINANCE_012_test (v8.1 Visual Pacing Test) — QRIS Berhasil, Kasir Bilang Belum Masuk.

Validates all 4 HyperFrames v8.1 fixes + scriptwriting updates in one daily-topic test video:
  1. 0-3s opening: continuous slow zoom-in on 35mm cafe counter photo + progressive VO-synced word reveal
     (never full static text at t=0), firing straight into conflict/loss risk (zero TV-news anchor lead-in).
  2. Collage/Polaroid scene (`newspaper_collage`): 4 completely distinct assets per slot
     (edc-terminal.jpg, diagram:status_check, icon:check, printed-receipt.jpg) — verified path + SHA-256.
  3. Plain-text slide limit: 0/1 plain-text slides (every scene uses photo, official document clipping,
     cause-effect diagram, Polaroid collage, or visual proof prop).
  4. Main conclusion held until 19.28s (inside 18-20s target window) and render ends cleanly at 23.21s
     exact VO completion (`tail_hold=0.0`, `seamless_loop=True`) for automatic seamless looping.
"""

META = {
    "style": "cinema",
    "film_grain": True,
    "seamless_loop": True,
    "tag": "FINANCE / 012",
    "title": "FACT_FINANCE_012_test — QRIS Berhasil, Kasir Bilang Belum Masuk",
    "vo_duration": 23.21,
    "tail_hold": 0.0,
    "bgm_volume": 0.14,
    "sfx_volume": 0.90,
}

SHOTS = [
    # 01 (0.00 - 5.16s) — 35mm cafe counter slow zoom-in + progressive VO-synced conflict hook
    dict(
        at="HP",
        kind="cinema_hook",
        photo="assets/images/qris-counter-hook.jpg",
        object_position="50% 52%",
        whisper="HP lu bilang pembayaran berhasil.",
        whisper_at=0.10,
        hero="Kasir bilang belum masuk?",
        hero_at="kasirnya",
        hero_color="#E87A48",
        hero_size=90,
        underline_at="belum",
        subtitles=[
            ("Lu scan lagi?", 3.45),
        ],
    ),
    # 02 (5.16 - 8.70s) — Official BCA merchant documentation clipping (not plain text!)
    dict(
        at="Tunggu",
        kind="headline_evidence",
        transition="paper_wipe",
        surface="newspaper",
        source="PANDUAN MERCHANT BCA",
        date="EDC BCA",
        headline="Status QRIS bisa belum muncul di mesin EDC.",
        highlight="belum muncul",
        hl_at="masin",
        excerpt="Tunggu dulu — jangan langsung bayar ulang.",
        stamp="TRANSAKSI TERTUNDA",
        stamp_at=2.10,
    ),
    # 03 (8.70 - 13.35s) — Cause-effect mechanism diagram on emerald cutting mat
    dict(
        at="hasil",
        kind="diagram_board",
        transition="paper_wipe",
        title="Kenapa statusnya beda?",
        nodes=[
            ("HP Pembeli", "TERTULIS BERHASIL", "ok", 0.20),
            ("Jaringan EDC", "SINYAL TERTUNDA", "warn", "belum"),
            ("Layar EDC BCA", "BELUM MUNCUL", "err", "dimensin"),
        ],
        edges=[
            ("DANA SUDAH TERDEBET", "ok"),
            ("NOTIFIKASI BELUM SAMPAI", "err"),
        ],
        note="CEK DULU DI MESIN EDC",
        note_at="HP",
    ),
    # 04 (13.35 - 19.28s) — 4-slot Polaroid collage with 4 STRICTLY UNIQUE visual assets
    dict(
        at="kasir",
        kind="newspaper_collage",
        transition="zoom_in",
        clippings=[
            {"label": "1. BUKA EDC", "photo": "assets/images/edc-terminal.jpg"},
            {"label": "2. LIST TERTUNDA", "diagram": "status_check"},
            {"label": "3. STATUS LUNAS", "icon": "check"},
            {"label": "4. CETAK STRUK", "photo": "assets/images/printed-receipt.jpg"},
        ],
        lines=["Kasir bisa cek transaksi tadi,", "status berhasil — struk dicetak."],
        accent="struk dicetak.",
    ),
    # 05 (19.28 - 23.21s) — Main conclusion lands at 19.28s (18-20s window!) + visual prop + seamless loop end
    dict(
        at="Jadi",
        kind="spotlight_finale",
        transition="veil",
        diagram="receipt_print",
        lead="Jadi sebelum scan lagi, bilang:",
        lines=["“Kak, boleh cek dulu", "transaksi yang tadi?”"],
        accent="cek dulu",
        sub="BERLAKU UNTUK MESIN EDC BCA",
        q_at="coba",
    ),
]
