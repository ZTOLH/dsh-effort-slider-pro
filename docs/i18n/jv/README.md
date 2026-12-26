[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 Speed Modes & Ultra Discussion

Nggabungake mbangun sing luwih apik (3.0.0) saka slider penalaran gaya Codex lan kontrol kacepetan limang tingkat sing bener-bener efektif: Mode Standar / Cepet (tingkat cepet asli) / Kurang mikir / Ora mikir / Ultra. Ultra duwe host orchestrate model pirang-pirang kanthi tugas → jawaban paralel → sintesis. Kabeh kontrol urip ing menu model DSH kanthi setelan tampilan klik tengen.

## Fitur

- Slider alesan: adaptasi karo model alesan.efforts, pratayang urip dilakoni ing release, 4 sensing drag, gradien 3-warna, partikel bledug lintang lan 4 efek, Mode dekoratif otomatis
- Lima tingkat kacepetan: Mode Cepet nyuntikake layanan_tier="cepet" kanggo GPT TeamoRouter sing didaftar kanthi putih liwat proxy mung loopback; Kurang / Ora mikir gaweyan nyata lan nyuntikaké prompts/budget alat
- Ora mikir: per agen tools.restrict hard-limits alat kanggo nulis / web_search / web_fetch, mulihake langsung ing exit
- Ultra: Lead menehi tugas → anggota kanthi paralel → moderator sintesis, karo substitusi fallback, cooldown 10 menit, alat-pitunjuk liwat lan Integrasi Tim Agen
- Menu ukuran otomatis (240 px kanggo min(440 px, 92vw)); enem saluran host independen supaya kegagalan tunggal ora nate mbusak kontrol

## Wiwit cepet

Instal `dsh-effort-slider-pro` saka panel plugin DSH, utawa gunakake `install.cmd` / `install-profile.ps1`.
Seret alesan utawa geser kacepetan ing menu model komposer; klik tengen kanggo geser alesan (600 ms long-press / Shift+F10) kanggo setelan tampilan.
Tabel sisih More → Konfigurasi Dhiskusi Grup ngaktifake, dhiskusi paksa, ukuran (normal 2 ⁇ 20 / presisi dhuwur 2 ⁇ 6) lan akurasi; pangowahan ditrapake tanpa miwiti maneh.

## Syarat

DeepSeek Harness desktop kanthi model sing bisa alesan; Mode cepet mbutuhake GPT TeamoRouter sing ana ing dhaptar putih lan proxy loopback lokal.

## Cathetan

- Digawe kanthi nggabungake rong karya MIT: dsh-codex-effort-slider 2.0.4 lan dsh-think-speed 1.11.0, deleng NOTICE lan CONTRIBUTORS.md.
- Sembarang kegagalan ing diskusi tiba maneh menyang aliran resmi supaya pangguna tansah njaluk jawaban.

## Lisensi & Kredit

[MIT](../../../LICENSE); gabung saka rong proyek MIT, deleng NOTICE lan CONTRIBUTORS.md.

---

Kanggo rincian liyane, gambar layar lan dokumentasi lengkap, deleng [README Cina sing Diprasajahi Lengkap](../../../README.md)

