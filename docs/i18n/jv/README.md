[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 Speed Modes & Ultra Dhiskusi

Nggabungake dibangun apik (3.0.0) saka Codex-gaya alesan slider lan bener efektif limang tingkat kacepetan kontrol: Standard / Fast Mode (native cepet tingkat) / Kurang Thinking / Ora Thinking / Ultra. Ultra wis inang orchestrate macem-macem model karo tugas peran → jawaban podo → sintesis. Kabeh kontrol manggon ing menu model DSH karo setelan katon klik tengen.

## Fitur

- Reasoning geser: adapts kanggo model kang reasoning.efforts, urip pratinjau setya ing release, 4 seret ngrasa, 3-werna gradien, partikel stardust lan 4 efek, mode hiasan otomatis
- Limang tingkat kacepetan: Fast Mode nyuntikake service_tier="fast" kanggo GPT TeamoRouter sing ana ing dhaptar putih liwat proxy loopback-mung; Kurang / Ora Mikir kanthi bener luwih murah lan nyuntik prompts / anggaran alat
- Ora mikir: per-agen tools.restrict alat hard-watesan kanggo nulis / web_search / web_fetch, mulihake langsung ing metu
- Ultra: Lead menehi tugas → anggota kanthi paralel → moderator nyintesis, kanthi substitusi fallback, cooldown 10 menit, pass-through panggilan alat lan integrasi Tim Agen
- Menu ukuran otomatis (240 px nganti min ((440 px, 92vw)); enem saluran host independen saengga kegagalan siji ora bakal ngilangi kontrol

## Wiwit cepet

Instal `dsh-effort-slider-pro` saka panel plugin DSH, utawa gunakake `install.cmd` / `install-profile.ps1`.
Seret penggeser alasan utawa kacepetan ing menu model komposer; klik tengen penggeser alesan (600 ms dawa / Shift + F10) kanggo setelan tampilan.
Sidebar More → Konfigurasi Dhiskusi Kelompok ngaktifake, diskusi sing dipeksa, ukuran (normal 2 ⁇ 20 / presisi dhuwur 2 ⁇ 6) lan presisi; pangowahan ditrapake tanpa miwiti maneh.

## Syarat

DeepSeek Harness desktop karo model alesan-kemampuan; Fast Mode mbutuhake whitelisted TeamoRouter GPTs lan lokal loopback proxy.

## Cathetan

- Dibangun kanthi nggabungake rong karya MIT: dsh-codex-effort-slider 2.0.4 lan dsh-think-speed 1.11.0, waca CATETAN lan CONTRIBUTORS.md.
- Sembarang gagal ing diskusi tumiba bali menyang stream resmi supaya pangguna tansah njaluk jawaban.

## Lisensi & Kredit

[MIT](../../../LICENSE); digabung saka rong proyek MIT, deleng NOTICE lan CONTRIBUTORS.md.

---

Kanggo rincian liyane, gambar layar lan dokumentasi lengkap, deleng [README Cina sing Diprasajahi Lengkap](../../../README.md)

