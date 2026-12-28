[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 Speed Modes & Ultra Discussion

Dihijikeun ningkat ngawangun (3.0.0) tina Codex-gaya penalaran slider jeung bener éféktif lima tingkat kontrol speed: Standar / Fast Mode (pribumi gancang tier) / Kurang pamikiran / No pamikiran / Ultra. Ultra boga host orchestrate sababaraha model jeung tugas peran → jawaban paralel → sintésis. Sadaya kadali hirup dina menu modél DSH kalawan katuhu-klik tetempoan setélan.

## Fitur-fitur

- Reasoning slider: adapts ka model urang reasoning.efforts, hirup sawangan komitmen dina release, 4 sered karasa, 3-warna gradién, partikel béntang jeung 4 épék, mode hiasan otomatis
- Lima tingkat kagancangan: Modeu Gancang nyuntik service_tier = "gancang" pikeun daptar bodas TeamoRouter GPTs via loopback-ngan proxy; Kurang / Henteu Pamikiran leres-leres usaha anu langkung handap sareng nyuntik prompts / anggaran alat
- No pamikiran: per-agén parabot. ngawatesan alat teuas-wates nulis / web_search / web_fetch, disimpen deui langsung dina kaluar
- Ultra: Pamimpin ngabagikeun tugas → anggota sacara paralel → moderator nyintésis, kalayan substitusi fallback, cooldown 10-menit, alat-panggilan pas-liwat sareng integrasi Tim Agén
- Otomatis-dimensi menu (240 px mun min ((440 px, 92vw)); genep saluran host bebas jadi salah sahiji gagalna tunggal pernah ngaluarkeun kadali

## Mimiti Gancang

Pasang `dsh-effort-slider-pro` ti panel plugin DSH, atawa pake `install.cmd` / `install-profile.ps1`.
Sered pananda alesan atawa laju dina menu modél komposer; klik katuhu pananda alesan (600 ms pencét panjang / Shift + F10) pikeun setélan penampilan.
Sidebar More → Konfigurasi Diskusi Grup ngaktipkeun, maksa diskusi, ukuran (normal 2 ⁇ 20 / presisi tinggi 2 ⁇ 6) jeung precision; parobahan lumaku tanpa restart.

## Syarat

DeepSeek Harness desktop kalawan model akal-kapasitas; Fast Mode merlukeun whitelisted TeamoRouter GPTs jeung lokal loopback proxy.

## Catetan

- Diwangun ku ngagabungkeun dua karya MIT: dsh-codex-effort-slider 2.0.4 jeung dsh-think-speed 1.11.0, tingali NOTICE and CONTRIBUTORS.md.
- Sagala kasalahan dina diskusi tumiba deui ka stream resmi jadi pamaké salawasna meunang jawaban.

## Lisénsi & Kredit

[MIT](../../../LICENSE); dihijikeun tina dua proyék MIT, tingali NOTICE jeung CONTRIBUTORS.md.

---

Pikeun leuwih jéntré, screenshots jeung dokuméntasi lengkep, tingali [Bacaan Basa Cina Nu Dibasajankeun](../../../README.md)

