# Review — FACT_AI_017 (Gmail bisa dibaca manusia)

## Pertanyaan penonton
Gmail lu bisa dibaca manusia — beneran, atau cuma nakut-nakutin?

## Jawaban satu kalimat
Kalau lu nyalain Connected Apps (Gmail ke Gemini) di akun pribadi, Google boleh pakai ringkasan email lu buat melatih model, dan sebagian kecil datanya bisa dicek manusia — matiin Keep Activity atau putusin sambungannya kalau nggak mau.

## Bukti (sumber asli)
- **Halaman bantuan Google "About personalization with Connected Apps" (answer 16836988)**: "When connected to Gemini, a subset of Connected Apps data processed by Gemini is reviewed by human reviewers (including trained service providers) to debug our services, help keep them safe, and improve them." — https://www.tokenstead.ai/guides/gemini-human-review-reversal (mengutip halaman Google) · https://enjoy.dev/blog/gemini-connected-apps-human-review/
- **Yang dilihat reviewer**: "Interactions, summaries, excerpts and inferences from your relevant emails and files" — dan "where the email or file is brief or particularly relevant to respond to the prompt, the summary may just be the email or file." (halaman Google yang sama, via enjoy.dev/tokenstead)
- **Janji 2023 yang direvisi**: postingan Bard 19 Sep 2023: "Your content from Gmail, Docs and Drive is not seen by human reviewers, used by Bard to show you ads or used to train the Bard model." Catatan tambahan **16 Okt 2026**: kalau pengguna mengaktifkan fitur baru (connect Workspace apps), "that same subset of data can be used to train generative AI models. It can also be subject to human review in limited circumstances." (Tokenstead, mengutip blog.google)
- **Bukan melatih langsung dari inbox**: Google "does not train generative AI models directly on your Gmail inbox, Drive" — yang dilatih adalah summaries, excerpts, generated media, dan inferences dari email/file yang relevan; terikat setelan Keep Activity. (https://www.technicalprepper.com/posts/gemini-gmail-drive-human-review/)
- **Saran Google sendiri**: "Please don't connect your apps to Gemini Apps if they contain confidential information that you wouldn't want a reviewer to see." (halaman Connected Apps, via enjoy.dev)
- **Cara berhenti**: putuskan sambungan Workspace di setelan Connected Apps Gemini, hapus chat lama yang menarik data email, matiin Keep Activity. (https://ryza.si/guides/gemini-connected-apps-privacy)

## Batas kesimpulan (jangan dilanggar)
- **HANYA berlaku kalau pengguna sendiri mengaktifkan Connected Apps / Personal Intelligence** (sambungin Gmail ke Gemini) di **akun pribadi**. Bukan semua pemakaian Gmail. Akun kerja/sekolah di edisi Workspace yang memenuhi syarat mengikuti ketentuan berbeda — kontennya tidak di-human-review (ryza.si).
- **Google tidak mengirim seluruh inbox ke reviewer.** Yang direview adalah subset data yang diproses Gemini saat menjawab — interaksi, ringkasan, kutipan, inferensi. Tapi untuk email pendek, ringkasannya bisa sama dengan isi emailnya.
- "Reviewer" termasuk **trained service providers** (bukan cuma karyawan Google) — sebut sebagai "manusia" secara umum di VO, jangan klaim semuanya karyawan Google.
- Jangan klaim ini "diam-diam" tanpa konteks: halaman Connected Apps Google sudah menyebut human review sejak Jan 2026; yang baru Okt 2026 adalah catatan revisi di postingan 2023. VO memakai "sejak Oktober lalu, Google ngubah janji lamanya" — akurat untuk catatan 16 Okt 2026.
- Chat yang sudah direview **tidak ikut terhapus** saat aktivitas dihapus (disimpan sampai 3 tahun, menurut privacy hub Google) — konteks ini tidak masuk VO supaya naskah tetap fokus; bisa jadi visual.

## Adegan yang membuat jawaban mudah dipahami
Inbox Gmail di layar HP — satu email pendek ("Tagihan listrik Rp120 ribu, jatuh tempo besok") — ditarik Gemini jadi ringkasan satu baris yang ternyata sama persis dengan isi emailnya, lalu ringkasan itu berpindah ke meja reviewer (siluet manusia + stempel "HUMAN REVIEW"), ditutup tombol setelan "Connected Apps" yang dimatikan.
