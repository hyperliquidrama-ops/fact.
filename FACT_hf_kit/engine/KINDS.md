# FACT v8.3 Bright Cover + Cinema-Collage Shot Engine (`FACT_hf_kit/engine/`)

Engine deklaratif vertikal (`1080×1920 @ 30fps`) dengan estetika **Cinema-Collage Editorial** (0 kartu CSS rounded, 0 header dashboard, permukaan fisik nyata, pembuka *Bright Editorial Cover* / *Split Cover* v8.3 dengan beat visual `< 2,5 detik`, tipografi serif tenang `EB Garamond` untuk S02–S06, transisi fisik antar-scene, dan overlay global 12fps *35mm film grain*).

**Aturan Utama untuk Muse:**
**JANGAN tulis HTML/CSS scene mentah dari nol.** Tulis **1 file `<EP>/shots.py` (~80–120 baris)** yang mengunci setiap beat ke kata di `words_trimmed.json`, lalu kompilasi dengan `build.py`.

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

## Alur Produksi 5 Langkah

```bash
# 1. Trim VO (-16 LUFS, tanpa jeda hening akhir) + BGM
python3 FACT_hf_kit/tools/prepare_audio.py \
  --vo <EP>/assets/vo.wav \
  --bgm "BG Music.mp3" \
  --out <EP>/assets/audio

# 2. Tulis <EP>/shots.py (META style="cinema", seamless_loop=True + SHOTS)
# 3. Kompilasi ke compositions/shot_*.html + film_grain.html + index.html + sfx_cues.json
python3 FACT_hf_kit/engine/build.py <EP>

# 4. Generate sfx_layer.wav sesuai sfx_cues.json
python3 FACT_hf_kit/tools/prepare_audio.py \
  --vo <EP>/assets/vo.wav \
  --bgm "BG Music.mp3" \
  --sfx-spec <EP>/sfx_cues.json \
  --out <EP>/assets/audio

# 5. Validasi kontrak HyperFrames + Storyboard 1-frame-per-shot SEBELUM render
npx --yes hyperframes check <EP> --json
python3 FACT_hf_kit/engine/storyboard.py <EP>

# 6. Render MP4 delivery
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

## Katalog 16 Shot Kinds (`META = {"style": "cinema", "film_grain": True, "seamless_loop": True}`)

### A. Visual, Objek, Grafik & Dokumen Bukti (Prioritas Utama)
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
