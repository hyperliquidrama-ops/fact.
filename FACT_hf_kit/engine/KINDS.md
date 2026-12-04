# FACT v9 Borderless Swiss Kinetic + v8.3 Cinema-Collage Shot Engine (`FACT_hf_kit/engine/`)

Engine deklaratif vertikal (`1080×1920 @ 30fps`) dengan dua preset terstandarisasi:
- **Preset Utama Seri 1 (`v9 Borderless Swiss Kinetic`, `film_grain=False`):** Tipografi *borderless* editorial (0 kotak CSS/card border) di atas kanvas Cream `#FAF7F2` ↔ Obsidian `#060607` bergrid tipis, seluruh blok terpusat vertikal di `y = 260..1380px` (bebas UI caption/sidebar TikTok & IG Reels), animasi *count-up* angka deterministik GSAP, pembuka `swiss_hook` word-by-word + beat `< 2,05s`, dan render delivery tajam (`9–17 MB`). Referensi kanonik: `FACT_FINANCE_030/shots.py`.
- **Preset Sekunder Seri 2 (`v8.3 Cinema-Collage`, `film_grain=True`):** Permukaan fisik nyata (kertas kapas, cutting mat, meja koran), pembuka `bright_cover` / `split_cover` dengan beat `< 2,5 detik`, tipografi serif `EB Garamond`, transisi fisik, dan 12fps *35mm film grain*.

**Aturan Utama untuk Muse:**
**JANGAN tulis HTML/CSS scene mentah dari nol.** Tulis **1 file `<EP>/shots.py` (~80–120 baris)** yang mengunci setiap beat ke kata di `words_trimmed.json`, lalu kompilasi dengan `build.py`. **Tag serial cukup di `kicker` visual `shots.py` — jangan diucapkan di awal VO.**

---

## Guardrail Pacing Visual v8.3 (Divalidasi Otomatis oleh `build.py` & `verify_hf_episode.py`)

1. **Detik 0–3 (`bright_cover` / `split_cover` / `cinema_hook` v8.3)**:
   - **Default S01 untuk episode baru adalah `bright_cover` atau `split_cover`** (latar kertas terang `paper-cream.jpg` / belah kontras tinggi, terbukti di data `016`/`017`/`018` mencetak `48–62% stayed`).
   - `kicker` + `anchor` langsung tampil di `t = 0.00s`, baris `hero` *snap-cascade* selesai dalam `<= 0,45s`, visual melakukan **slow zoom-in** kontinu (`scale 1.0 → 1.12`), dan **wajib ada beat visual baru pasca-hero di `<= 2,50s`** (`beat_at <= 2.35s`, tersimpan di `data-s01-beat-at`).
2. **Anti-Aset Kembar di Scene Kolase/Polaroid (`newspaper_collage`, `gallery_strip`)**: Dilarang memakai satu `photo` yang sama untuk beberapa slot. Tiap slot **wajib** memakai foto berbeda (dicek path + SHA-256), `icon:<nama>`, atau `diagram:<nama>` yang unik.
3. **Batas Slide Teks Polos Maksimal 1 Scene per Episode**: Maksimal **1 scene** boleh memakai slide teks polos (`paper_intertitle`, `spotlight_intro`, `spotlight_contrast`, atau `spotlight_finale` tanpa prop visual). Selebihnya wajib memakai objek visual, foto 35mm, grafik/diagram (`cutting_mat_compare`, `diagram_board`), atau potongan headline/dokumen bukti (`headline_evidence`, `cutting_mat_dossier`).
4. **Seamless Loop Akhir Render**: `prepare_audio.py` (`--tail-hold 0.0`) dan `build.py` (`seamless_loop=True`) memangkas jeda hening tepat saat VO selesai (`duration == vo_duration`, toleransi `<= 0.20s`) dengan fade BGM halus `0.12s`.
5. **Storyboard Frame-0 & Beat-1 Inspection**: `storyboard.py` selalu menyisipkan tile **`F0 STOP-SCROLL (0.50s)`** dan **`F1 BEAT CHECK (<= 2.35s)`** sebelum frame puncak tiap shot (`S01..SN`) untuk memverifikasi keterbacaan Frame 0 + beat `< 2,5s` sebelum render final.
6. **Anti-Spoiler Visual (`S01–S03`)**: Teks layar (`headline`, `excerpt`, `stamp`, `note`) di shot awal hanya boleh memuat angka/fakta yang sedang atau sudah dibahas VO pada shot itu (jangan membocorkan angka punchline Blok 3–4 lebih awal di `excerpt` S02).

---

## Alur Produksi 6 Langkah (v9 ElevenLabs `eleven_v4` + `--tempo` + `--remap-words`)

```bash
# 1. Generate VO ElevenLabs v4 (Liam, language_code=id, apply_text_normalization=on, stability=0.50)
python3 FACT_hf_kit/tools/generate_vo_elevenlabs.py \
  --ep <EP> \
  --voice-id TX3LPaxmHKxFdv7VOQHJ

# 2. Trim jeda mati VO (-16 LUFS, --tail-hold 0.0) + percepat tempo ke ~160-175 WPM + BGM
python3 FACT_hf_kit/tools/prepare_audio.py \
  --vo <EP>/assets/vo.wav \
  --bgm "BG Music.mp3" \
  --pause-threshold 0.24 \
  --target-pause 0.13 \
  --tempo 1.28 \
  --out <EP>/assets/audio

# 3. Remap timestamp kata (words_raw.json -> words_trimmed.json) sesuai audio_map.json
python3 FACT_hf_kit/tools/generate_vo_elevenlabs.py \
  --ep <EP> \
  --remap-words

# 4. Tulis <EP>/shots.py (Seri 1: META film_grain=False + swiss_*; Seri 2: film_grain=True)
#    lalu kompilasi ke compositions/shot_*.html + index.html + sfx_cues.json
python3 FACT_hf_kit/engine/build.py <EP>

# 5. Generate sfx_layer.wav sesuai sfx_cues.json (tetap sertakan parameter --tempo yang sama!)
python3 FACT_hf_kit/tools/prepare_audio.py \
  --vo <EP>/assets/vo.wav \
  --bgm "BG Music.mp3" \
  --pause-threshold 0.24 \
  --target-pause 0.13 \
  --tempo 1.28 \
  --sfx-spec <EP>/sfx_cues.json \
  --out <EP>/assets/audio

# 6. Validasi kontrak HyperFrames + Storyboard 1-frame-per-shot SEBELUM render
npx --yes hyperframes check <EP> --json
python3 FACT_hf_kit/engine/storyboard.py <EP>

# 7. Render MP4 delivery
HYPERFRAMES_BROWSER_PATH=/opt/meta-chromium/chrome \
  npx --yes hyperframes render <EP> --quality delivery -o <EP>/output/<EP>.mp4
```

---

## Tekstur Permanen (`FACT_hf_kit/textures/` — Disalin Otomatis oleh `build.py`)

- `paper-cream.jpg` — kertas kapas arsip berserat
- `cutting-mat.jpg` — *cutting mat* hijau zamrud ber-spotlight diagonal
- `newspaper-bg.jpg` — meja koran vintage *flat-lay*
- `dark-spotlight.jpg` — dinding plester gelap ber-spotlight galeri hangat
- `dossier-page.png` — lembar dossier akuntansi berserat + klip kertas kuningan
- `grain/grain_0..5.png` — 6 frame *35mm analog film grain & dust* 12fps deterministik

---

## Transisi Fisik Antar-Scene (`transition="..."`)

| Nilai | Efek |
| --- | --- |
| `"paper_wipe"` | Lembar fisik menyapu masuk halus dari bawah (`expo.out` + SFX kertas) |
| `"zoom_in"` | Dorongan kamera masuk (`scale 1.09 → 1.00` + SFX *whoosh*) |
| `"veil"` | *Darkroom cross-dissolve* halus (`power1.out`) |
| `"cut"` | Potongan tegas langsung (default untuk shot 01) |

---

## Katalog Shot Kinds (`FACT_hf_kit/engine/cinema_kinds.py`)

### A0. v9 Borderless Swiss Kinetic (Default Utama Seri 1 — 0 Kotak CSS, Centered `y=260..1380px`, Auto Count-Up)
*Referensi kanonik: `FACT_FINANCE_030/shots.py` (`META = {"style": "cinema", "film_grain": False, "seamless_loop": True}`).*

| Kind | Dunia Fisik & Kegunaan | Parameter Kunci |
| --- | --- | --- |
| `swiss_hook` | **Default S01 v9:** Kanvas Cream `#FAF7F2` + tipografi kinetic kata-per-kata (`anchor` + `hero`) + garis bawah crimson + foto 35mm slow zoom + beat strip `< 2,05s` | `kicker`, `anchor`, `hero`, `photo`, `object_position`, `beat_text`, `beat_at` (`<= 2.05s`) |
| `swiss_polarity_numbers` | Obsidian `#060607` — 2 angka raksasa bertumpuk (hijau `#2EE59D` vs putih) + auto count-up, lalu meredup saat `punch_top`/`punch_main` menghantam di tengah | `transition`, `kicker`, `top_num`, `top_sub`, `bot_num`, `bot_sub`, `bot_at`, `punch_top`, `punch_main`, `punch_at` |
| `swiss_dot_field` | Cream `#FAF7F2` — angka total raksasa + grid `10×10` titik (100 dot) yang berubah menyorot `highlight_count` dot merah + callout persentase & `takeaway` | `transition`, `kicker`, `big_num`, `big_sub`, `highlight_count`, `callout_num`, `callout_sub`, `highlight_at`, `takeaway`, `takeaway_at` |
| `swiss_bars` | Cream `#FAF7F2` — bar perbandingan arsitektural tanpa kotak/track + angka raksasa auto count-up + callout bawah | `transition`, `kicker`, `title`, `rows=[(lbl, val, pct, cue, "red"\|"ink")]`, `callout`, `callout_at` |
| `swiss_line_dark` | Obsidian `#060607` — grafik garis penuh glowing merah (gaya Bloomberg/Vox, 0 kotak) + KPI count-up + `delta_badge` & `note` | `transition`, `kicker`, `title`, `points=[(lbl, val), ...]`, `start_label`, `end_label`, `delta_badge`, `draw_at`, `end_at`, `note`, `note_at` |
| `swiss_slash_drain` | Cream `#FAF7F2` — angka kenaikan hijau raksasa dicoret garis merah diagonal + daftar potongan garis tipis (`drains`) + `verdict` merah | `transition`, `kicker`, `hero_amount`, `hero_sub`, `strike_at`, `drains=[(lbl, val, cue), ...]`, `verdict`, `verdict_at` |
| `swiss_drop_dark` | Obsidian `#060607` — 2 kolom perbandingan turun (`left_col` → `right_col`) + panah merah + angka selisih raksasa (`delta_num`) auto count-up | `transition`, `kicker`, `left_col=(yr, val, pct)`, `right_col=(yr, val, pct)`, `drop_at`, `delta_num`, `delta_sub`, `callout_at` |
| `swiss_finale_clean` | Cream `#FAF7F2` — ringkasan daftar garis tipis (`rows`) + garis tegas + teaser episode berikut + marka `FACT.` | `transition`, `kicker`, `rows=[(lbl, val, "green"\|"red"\|"ink")]`, `teaser_tag`, `teaser_text`, `teaser_at` |

### A. Visual, Objek, Grafik & Dokumen Bukti (Cinema-Collage v8.3 / Seri 2)
| Kind | Dunia Fisik & Kegunaan | Parameter Kunci |
| --- | --- | --- |
| `bright_cover` | **Default S01 v8.3:** Kertas kapas terang + tipografi kontras tinggi (`#141312` + crimson `#B52612`) + oval/underline tinta + bingkai foto 35mm slow zoom + beat strip `< 2,5s` | `kicker`, `anchor`, `hero`, `accent_style` (`"oval"`\|`"underline"`), `sub_banner`, `photo` (atau `icon`/`diagram`), `beat_text`, `beat_at` (`<= 2.35s`), `circle_at`, `subtitles` |
| `split_cover` | **S01 v8.3 Kontras 2 Angka:** Belah vertikal kertas terang vs darkroom + top slab gelap + 2 slip data kiri/kanan + badge `VS` + beat kanan `< 2,5s` | `kicker`, `anchor`, `hero`, `left=(lbl, val, sub)`, `right=(lbl, val, sub)`, `divider_label`, `beat_at` (`<= 2.30s`), `beat_note`, opsional `photo` |
| `cinema_hook` | Pembuka 0–3s foto 35mm full-bleed **slow zoom-in** + *Editorial Cover* (`kicker` + `anchor` tampil di `t=0`, `hero` *snap-cascade* `<= 0,5s`) + opsional `beat_badge` `< 2,5s` | `photo`, `kicker`, `kicker_tone`, `anchor`, `anchor_size`, `align`, `cover_style` (`"editorial_cover"`\|`"whisper_serif"`), `hero`, `hero_at`, `hero_color`, `hero_size`, `underline_at`, `beat_badge`, `beat_at`, `subtitles=[(txt, cue)]` |
| `photo_subtitle` | Foto 35mm dokumenter full-bleed (slow zoom-in) + subtitle serif miring tenang | `transition`, `photo`, `lead`, `main`, `main_at` |
| `phone_desk` | HP fisik miring di atas meja koran vintage (nomor/pesan muncul bertahap + stempel) | `transition`, `contact_name`, `contact_sub`, `label`, `number_parts=[(txt, cue)]`, `note`, `stamp`, `stamp_at` |
| `cutting_mat_dossier` | *Cutting mat* hijau + lembar dossier + pita asetat merah + 2.5D push-in + stempel | `transition`, `hero`, `hero_label`, `base_line`, `sweep_at`, `stamp_num`, `stamp_sub`, `stamp_at` |
| `cutting_mat_compare` | *Cutting mat* hijau + dossier perbandingan 2 bar proporsional asetat merah vs tinta + stempel | `transition`, `title`, `rows=[(lbl, val, pct, cue, "red"\|"ink")]`, `stamp`, `stamp_at`, `source` |
| `headline_evidence` | Potongan headline pers / dokumen resmi bertempel selotip di atas meja koran/cutting mat + sapuan stabilo merah + stempel | `transition`, `surface`, `source`, `date`, `headline`, `highlight`, `hl_at`, `excerpt`, `stamp`, `stamp_at` |
| `diagram_board` | Diagram mekanisme sebab-akibat / alur jaringan (2–3 node + panah status `ok`/`warn`/`err`) di atas *cutting mat* | `transition`, `title`, `nodes=[(lbl, status, tone, cue)]`, `edges=[(lbl, state)]`, `note`, `note_at` |
| `newspaper_collage` | 4 kliping Polaroid bertempel selotip di meja koran + benang merah (**WAJIB aset unik tiap slot!**) | `transition`, `clippings=[{"label": ..., "photo"\|"icon"\|"diagram": ...}]` (atau `photos=[4 unik]`), `lines`, `accent` |
| `gallery_strip` | 2 baris bingkai kayu studio meluncur berlawanan arah di kertas kapas (**WAJIB aset unik tiap slot!**) | `transition`, `top_items`/`bot_items` (atau `photos` unik), `title`, `accent` |
| `hands_metaphor` | Foto kolase tangan/objek di kertas kapas — objek tengah berubah jadi simbol (`?`/`×`) | `transition`, `photo`, `cap_a`, `cap_b`, `symbol`, `swap_at` |

**Built-in Archival Icons untuk slot kolase/finale**: `phone`, `edc`, `qris`, `receipt`, `wifi`, `router`, `alert`, `check`, `clock`, `document`, `shield`, `globe`.
**Built-in Archival Diagrams untuk slot kolase/finale**: `qris_sync`, `status_check`, `receipt_print`, `signal_bars`, `bottleneck`, `bar_compare`, `flow_steps`, `price_spike`.

### B. Slide Teks Polos (DIBATASI MAKSIMAL 1 SCENE PER EPISODE)
| Kind | Dunia Fisik & Kegunaan | Parameter Kunci |
| --- | --- | --- |
| `paper_intertitle` | Kertas kapas arsip luas + 1–2 baris serif tenang (dukung `typewriter=True`) | `transition`, `typewriter`, `line1`, `line2`, `accent_at` |
| `spotlight_intro` | Dinding galeri ber-spotlight hangat mengungkap 1 subjek hero + metadata | `transition`, `lead`, `hero`, `accent`, `hero_at`, `sub`, `sub_at` |
| `spotlight_contrast` | Kontras 2 beat: kertas kapas tenang (`a`) → dinding spotlight galeri (`b`), 0 overlap | `transition`, `a=(lead, word, sub)`, `b=(lead, word, sub)`, `swap_at` |
| `spotlight_finale` | Penutup galeri spotlight seamless loop (tambahkan `photo`/`icon`/`diagram`/`evidence` agar membawa objek visual dan tidak memakai kuota slide teks polos!) | `transition`, `lead`, `lines`, `accent`, `sub`, `q_at`, opsional `photo`/`icon`/`diagram`/`evidence` |
