[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Slider Pikiran, 5 Mode Kecepatan & Diskusi Ultra

Diwatesake build anyar (3.0.0) dari slider pikiran gaya Codex lan kontrol kecepatan lima tingkat yang benar-benar efektif: Standar / Mode Cepat (tingkat cepat native) / Kurang Pikiran / Tidak Pikiran / Ultra. Ultra ngajak host ngejaga model-maekan dina peran → jawaban paralel → sintesis. Semua kontrol nyata di menu model DSH, ditempatkeun pake pengaturan klik kanan.

## Fitur-fitur

- Slider pikiran: disesuaikan kana upaya pikiran model, preview langsung dipasang di rilis, 4 sensasi drag, 3 gradasi warna, partikel stardust, lan 4 efek, mode dekoratif otomatis
- Lima tingkat kecepatan: Mode Cepat ngirim service_tier="fast" pikeun GPTs di TeamoRouter yang diizinkan melalui proxy hanyalah loopback; Kurang/Tidak Pikiran nyata-nyata menurunkan upaya lan mengirimkan budget prompt/tool
- Tidak Pikiran: batasan keras tool di tools.restrict dipikirkeun pikeun nulis / web_search / web_fetch, dipulihkeun otomatis ketika keluar
- Ultra: Lead ngejaga tugas → anggota paralel → moderator nyusun, nganggo pengganti jalan, pendinginan 10 menit, passthrough panggilan tool, lan integrasi Agent Teams
- Menu otomatis sesuai ukuran (240 px ke min(440 px, 92vw)); enam saluran host independen jadi gagalnya salah satu tak menghilangkan kontrol

## Mimiti Gancang

Pasang `dsh-effort-slider-pro` tina panel plugin DSH, atawa gunakke `install.cmd` / `install-profile.ps1`
Tarik slider penalaran atanapi kecepatan di menu model composer; klik kanan slider penalaran (dipertahankan 600 ms / Shift+F10) kanggo pengaturan tampilan
Sidebar Leuwih → Group Discussion ngatur aktif, diskusi wajib, ukuran (normal 2–20 / presisi tinggi 2–6), lan presisi; perubahan dipake tanpa restart

## Syarat

DeepSeek Harness desktop kana model kanggo penalaran; Fast Mode meneuhi TeamoRouter GPT yang diizinkan lan proxy lokal loopback

## Catetan

- Dibangun tina dua karya MIT: dsh-codex-effort-slider 2.0.4 lan dsh-think-speed 1.11.0, lihat NOTICE lan CONTRIBUTORS.md
- Jika ada kegagalan di diskusi, otomatis kembali ke aliran resmi jadi pengguna selalu mendapat jawaban

## Lisénsi & Kredit

[MIT](../../../LICENSE); disatukan dari dua proyek MIT, lihat NOTICE lan CONTRIBUTORS.md

---

Pikeun leuwih jéntré, screenshots jeung dokuméntasi lengkep, tingali [Bacaan Basa Cina Nu Dibasajankeun](../../../README.md)

