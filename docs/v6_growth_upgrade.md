# FACT v6 Growth-First Upgrade — Data Baseline & 3-Episode Validation Plan

Disusun 25 November 2026 dari data ekspor resmi **YouTube Shorts (18–24 Nov 2026)** dan **TikTok (18–23 Nov 2026)**. Berlaku efektif saat branch `upgrade/v6-growth` di-merge ke `main` (batch produksi **26 November 2026** dan seterusnya).

## 1. Baseline Data (Kenapa v5 Mentok di ~1.200 Views)
- **YouTube Shorts**: `10.897` views · `3.453` engaged views · `Stayed to watch` rata-rata **`32,57%`** · `APV` rata-rata **`57,37%`** · `+3` subscribers · audiens `95,1%` Android / `91,5%` HP / `87,5%` penonton baru.
- **TikTok**: `2.440` views · `57` likes (`2,3%`) · **`0` comments** · **`1` share**.

### Pola Kunci dari Performa Per Episode
1. **Bottleneck #1 adalah Detik 0–2 (`Stayed to watch`)**:
   - Top 3 tertinggi justru bukan gaya stiker paper-craft, melainkan **visual literal & hook tajam**:
     - `FACT_AI_008` (*83% Nurut Saran AI Soal Duit?*) → **`49,48%`** stayed (`1.274` views)
     - `FACT_FINANCE_004` (*Kenapa Orang Balik ke Uang Tunai?*, foto Rupiah asli) → **`47,99%`** stayed (`1.289` views)
     - `FACT_FINANCE_002` (*Kaos 100rb Diskon 50%+20%*, price tag berubah + tebak-tebakan) → **`41,17%`** stayed & **`88,61%` APV**
   - Terbawah justru episode yang isinya bagus (`92–93% APV`) tapi Frame 0-nya keliatan seperti iklan promo:
     - `FACT_FINANCE_012` (*QRIS Berhasil tapi Kasir Belum Masuk*) → **`11,38%`** stayed · **`93,08%` APV**
     - `FACT_FINANCE_013` (*Cashback 50% vs Diskon 15rb*) → **`13,80%`** stayed · **`91,98%` APV**
2. **Sweet Spot Durasi = `22–26 detik`**:
   - Rata-rata daya tahan tonton konsisten di `18–24 detik`.
   - Video `34–41s` → APV drop ke **`47–59%`**.
   - Video `23–26s` (`FIN_002`, `FIN_012`, `FIN_013`) → APV tembus **`88,6–93,1%`**.
3. **Ketiadaan Trigger Komen/Share**: Format berita/FAQ "dingin" menghasilkan `0` komentar dan `1` share di TikTok.

## 2. Perubahan Teknis di `FACT_ec_kit` (v6)
- `FACT_ec_kit/tools/make_ui_card.py`: Generator PNG tajam 0% typo (`phone`, `pricetag`, `receipt`, `splitcard`) untuk multi-state visual demo.
- `FACT_ec_kit/tools/cutout_props.py`: Auto-detect background chroma (`#00FF00` / `#0000FF` / `#FF00FF`) + despill + opsional `--rembg`, sehingga objek putih (surat/struk) tidak lagi somplak. Preview `cutouts_verify.png` kini menampilkan clean cutout (dark) vs sticker (cream) berdampingan.
- `FACT_ec_kit/tools/make_tactile_kit.py`: Tambahan variasi grafis (`fx-underline-single.png`, `fx-cross-red.png`, `fx-box-highlight.png`, `fx-arrow-down.png`, `fx-split-divider.png`).
- `FACT_ec_kit/ec_lib.jsx`: Helper layout v6 (`EC.addSplitScreen`, `EC.addHeroFocus`, `EC.addStateSwitch`).
- `FACT_ec_kit/tools/verify_episode.py`: Validasi hybrid assets (`props` + `ui >= 4`), warning durasi `> 28s`, dan minimal `>= 5` pre-comp scenes.

## 3. Rencana Tes 3 Episode (Evaluasi 72 Jam)
Semua episode uji dikunci pada **`22–26 detik`**, Frame 0 konflik/tebakan (lulus *Tes Bisu 1 Detik*), dan ending dengan trigger komen/share:

1. **Test 1 — Tech (Visual Konflik UI Android)**: *Google Foto di Dua HP* ([bahan_google_foto.md](bahan_google_foto.md)). Frame 0: `EC.addSplitScreen` menampilkan **HP Lama** vs **HP Kedua**, klik `Hapus` di kiri → foto di kanan langsung `HILANG`.
2. **Test 2 — Finance (Tebak-Tebakan Uang)**: Format `pricetag` / `receipt` berubah real-time ala `FACT_FINANCE_002` (contoh: *cicilan 0% dengan biaya admin* atau *tarik tunai / biaya transfer tersembunyi*).
3. **Test 3 — AI / Finance (Angka Syok + Objek Nyata Indonesia)**: Buka langsung dengan angka lokal kontras + benda nyata (uang Rupiah / UI HP asli) + pertanyaan polarisasi di ending.

### Target KPI (Snapshot 72 Jam)
| Metrik | Baseline (v5) | Target Tes v6 (3 Episode) |
|---|---|---|
| YouTube Shorts `Stayed to watch` | `32,57%` | **`>= 55–65%`** |
| YouTube Shorts `APV` | `57,37%` | **`>= 85%`** |
| TikTok `Comments + Shares` | `0` komen / `1` share | **Aktif di tiap episode (`>= 10` shares/1k views atau komentar debat)** |
