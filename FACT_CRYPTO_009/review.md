# Review — FACT_CRYPTO_009 (Alamat Bitcoin publik)

## Pertanyaan penonton

Alamat Bitcoin cuma deretan karakter, kok transaksinya bisa dilihat orang?

## Jawaban satu kalimat

Semua transaksi tercatat permanen di blockchain yang bisa dibaca siapa saja; alamat tidak menyimpan nama, tapi saldo dan seluruh riwayatnya terlihat publik.

## Bukti

- bitcoin.org/en/protect-your-privacy — "All Bitcoin transactions are public, traceable, and permanently stored in the Bitcoin network. ... Anyone can see the balance and all transactions of any address." + "Bitcoin addresses should only be used once" + "once addresses are used, they become tainted by the history of all transactions they are involved with."
- bitcoin.org: "Bitcoin addresses are the only information used to define where bitcoins are allocated and where they are sent" — tidak ada nama di dalam alamat.
- bitcoin.org: "Since users usually have to reveal their identity in order to receive services or goods, Bitcoin addresses cannot remain fully anonymous."
- Dicek live 2026-11-21 ~11:33 WIB.

## Batas kesimpulan

- Yang terlihat publik = saldo + riwayat transaksi alamat itu, BUKAN identitas pemiliknya. Identitas baru ketahuan kalau alamatnya dikaitkan ke orang (mis. dipajang publik, atau lewat layanan yang minta identitas).
- Jangan klaim Bitcoin "anonim" — koreksi yang benar: pseudonim / nama samaran, dan transparan. Jangan klaim block explorer menampilkan nama.
- Jangan invent angka (tidak ada statistik jumlah alamat/transaksi di naskah ini).

## Pembuka + penutup

Hook tanya kenapa transaksi bisa dilihat → penutup menjawab: bukan anonim, cuma nama samaran, lalu nanya penonton pernah cek alamat sendiri di explorer atau belum.

## Adegan kunci

Tempel satu alamat ke block explorer → saldo + daftar transaksi muncul di layar; bandingkan dengan nomor rekening bank yang saldonya cuma bisa dilihat bank. Adegan ini yang bikin jawaban gampang dipahami.

## Re-time v2 (2026-11-21 ~23:00 WIB)

v1 render tayang di chat, user bilang visual nggak match sama VO. Diagnosis dari 4 frame mp4 v1: potongan scene di interval bulat (9,90/17,90/22,10) bukan di batas kalimat, teks ditempel ke awal scene bukan ke timestamp kata — visual meleset 0,5–1,5 dtk (mis. "BUKU KAS" masih di layar pas VO udah "Alamatnya bukan nama lu"). Pelajaran: QA stills 12 frame menyembunyikan error sinkron — frame-check QA sheet lawan timestamp kata Whisper wajib sebelum render. v2: semua potongan + snap digeser ke awal kata Whisper, SFX 38 cue, QA v2 + verify pre-render PASS, 12 frame dicek satu-satu dan nempel; render ulang 19 mnt 4 dtk (960 frame), verify final PASS, spot-check mp4 di 10,0/16,5/18,5/22,5 dtk cocok sama kata yang diucapin. Jadwal Buffer 22 Nov 11:00 diganti ke video v2.
