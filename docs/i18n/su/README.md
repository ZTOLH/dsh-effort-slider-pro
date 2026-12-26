[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 Speed Modes & Ultra Diskusi

Ngagabungkeun pangwangunan anu ditingkatkeun (3.0.0) tina slider alesan gaya Codex sareng kontrol kagancangan lima tingkat anu leres-leres épéktip: Mode Standar / Gancang (tingkat gancang asli) / Kurang Pikir / Henteu Pikir / Ultra. Ultra ngagaduhan host orchestrate sababaraha modél kalayan tugas → jawaban paralel → sintésis. Sadaya kontrol hirup dina menu model DSH kalayan setélan penampilan klik katuhu.

## Fitur-fitur

- Sliding alesan: adapts ka model urang alesan.efforts, live preview committed on release, 4 sensitip drag, 3 gradients warna, partikel debu béntang jeung 4 épék, otomatis mode hiasan
- Lima tingkat laju: Fast Mode injects service_tier="fast" pikeun GPT TeamoRouter anu didaptarkeun dina whitelist via proxy loopback-only; Kurang / Henteu Pikirna leres-leres ngirangan usaha sareng suntik prompt/budget alat
- Teu mikir: per-agén pakakas.watesan alat-tools hard-limits pikeun nulis / web_search / web_fetch, mulangkeun langsung di kaluar
- Ultra: Lead assigns tugas → anggota paralel → moderator synthesizes, kalawan fallback ngagantian, 10-menit cooldown, alat-di nelepon ngaliwatan jeung Integrasi Tim Agent
- Auto-size menu (240 px mun min(440 px, 92vw)); genep saluran host bebas jadi hiji gagal tunggal pernah ngaleupaskeun kadali

## Mimiti Gancang

Masang `dsh-effort-slider-pro` ti panel plugin DSH, atawa make `install.cmd` / `install-profile.ps1`.
Tarik alesan atawa speed slider dina menu model komposer urang; klik katuhu tina alesan slider (600 ms long-press / Shift+F10) pikeun setélan penampilan.
Sidebar More → Grup Diskusi konfigurasi ngaktipkeun, diskusi dipaksa, ukuran (normal 2 ⁇ 20 / presisi tinggi 2 ⁇ 6) jeung akurasi; parobahan dilarapkeun tanpa ngamimitian deui.

## Syarat

DeepSeek Harness desktop kalayan modél anu tiasa ngayakinkeun; Mode Fast meryogikeun GPT TeamoRouter anu disebatkeun sareng proxy loopback lokal.

## Catetan

- Diwangun ku ngagabungkeun dua karya MIT: dsh-codex-effort-slider 2.0.4 jeung dsh-think-speed 1.11.0, tingali NOTICE na CONTRIBUTORS.md.
- Sakur gagal dina diskusi balik ka aliran resmi jadi pamaké salawasna meunang jawaban.

## Lisénsi & Kredit

[MIT](../../../LICENSE); ngagabung ti dua proyék MIT, tingali NOTICE jeung CONTRIBUTORS.md.

---

Pikeun leuwih jéntré, screenshots jeung dokuméntasi lengkep, tingali [Bacaan Basa Cina Nu Dibasajankeun](../../../README.md)

