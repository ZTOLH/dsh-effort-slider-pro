[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Slider Ngendiwa, 5 Mode Kecepatan & Diskusi Ultra

Digabungake build lanjutan (3.0.0) saka slider ngendiwa gaya Codex lan kendali kecepatan lima tingkat sing nyata: Standar / Mode Cepat (tingkat cepat native) / Kurang Ngendiwa / Tidak Ngendiwa / Ultra. Ultra nganggo host kanggo ngatur model-multiple karo penugasan peran → jawaban paralel → sintesis. Semua kendali ana ing menu model DSH, nganggo pengaturan klik kanan.

## Fitur

- Slider ngendiwa: disesuaikan karo model's reasoning.efforts, preview langsung ditempatake ing rilis, 4 cara drag, 3 warna gradien, partikel stardust lan 4 efek, mode dekoratif otomatis
- Lima tingkat kecepatan: Mode Cepat ngirim service_tier="fast" kanggo GPTs sing diizinkan lewat proxy kanggo loopback; Kurang/Tidak Ngendiwa nyata-nyata mengurangi usaha lan ngirim prompt/anggaran alat
- Tidak Ngendiwa: batasan alat tools.restrict digunake kanggo nulis / web_search / web_fetch, dipulihake otomatis ing kapan keluar
- Ultra: Pemimpin nembus tugas → anggota paralel → moderator nyatake, karo pengganti jalan, pendinginan 10 menit, penyaluran panggilan alat lan integrasi Agent Teams
- Menu otomatis ukuran (240 px ke min(440 px, 92vw)); enam saluran host independen jadi gagalnya satu pun tidak menghilangkan kontrol

## Wiwit cepet

Pasang `dsh-effort-slider-pro` saka panel plugin DSH, atawa gunaké `install.cmd` / `install-profile.ps1`
Tarik slider penalaran aja atau kecepatan ing menu model composer; klik kanan slider penalaran (ditekan 600 ms / Shift+F10) kanggo pengaturan tampilan
Sidebar Lebih → Diskusi Kelompok ngatur aktif, diskusi wajib, ukuran (normal 2–20 / presisi tinggi 2–6), lan presisi; perubahan diterapake tanpa restart

## Syarat

DeepSeek Harness desktop kanggo model sing bisa ngekaji; Fast Mode penting pake GPT sing diizinkan TeamoRouter lan proxy lokal loopback

## Cathetan

- Dibangun saka gabungan dua karya MIT: dsh-codex-effort-slider 2.0.4 lan dsh-think-speed 1.11.0, lihat NOTICE lan CONTRIBUTORS.md
- Gagal anyar ing diskusi ngalami fallback menyang aliran resmi jadi pengguna selalu mendapetake jawaban

## Lisensi & Kredit

[MIT](../../../LICENSE); digabung saka dua proyek MIT, lihat NOTICE lan CONTRIBUTORS.md

---

Kanggo rincian liyane, gambar layar lan dokumentasi lengkap, deleng [README Cina sing Diprasajahi Lengkap](../../../README.md)

