[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · **Bahasa Indonesia** · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Slider Reasoning, 5 Mode Kecepatan & Diskusi Ultra

Build gabungan (3.0.0) dari slider reasoning bergaya Codex dan kendali kecepatan lima tingkat yang benar-benar berlaku: Standard / Fast Mode (tier cepat native) / Less Thinking / No Thinking / Ultra. Ultra membuat host mengorkestrasi banyak model dengan pembagian peran → jawaban paralel → sintesis. Semua kendali berada di menu model DSH dengan pengaturan tampilan klik kanan.

## Fitur Utama

- Slider reasoning: menyesuaikan reasoning.efforts model, pratinjau langsung yang komit saat dilepas, 4 sensasi geser, gradien 3 warna, partikel stardust dan 4 efek, mode dekoratif Auto
- Lima tingkat kecepatan: Fast Mode menyuntikkan service_tier="fast" untuk GPT TeamoRouter terdaftar lewat proxy loopback-saja; Less/No Thinking benar-benar menurunkan effort dan menyuntikkan prompt/anggaran alat
- No Thinking: tools.restrict per agen membatasi alat secara keras ke write / web_search / web_fetch, langsung dipulihkan saat keluar
- Ultra: Lead membagi tugas → anggota paralel → moderator menyintesis, dengan penggantian fallback, cooldown 10 menit, penerusan panggilan alat dan integrasi Agent Teams
- Menu ukuran otomatis (240 px hingga min(440 px, 92vw)); enam kanal host independen sehingga satu kegagalan pun tidak menghapus kendali

## Mulai Cepat

Pasang `dsh-effort-slider-pro` dari panel plugin DSH, atau jalankan `install.cmd` / `install-profile.ps1`.
Geser slider reasoning atau kecepatan di menu model komposer; klik kanan slider reasoning (tekan lama 600 ms / Shift+F10) untuk pengaturan tampilan.
Bilah samping More → Group Discussion mengatur aktif, paksa diskusi, ukuran (normal 2–20 / presisi tinggi 2–6) dan presisi; berlaku tanpa restart.

## Persyaratan Sistem

DeepSeek Harness desktop dengan model yang mendukung reasoning; Fast Mode memerlukan GPT TeamoRouter terdaftar dan proxy loopback lokal.

## Catatan

- Dibangun dengan menggabungkan dua karya MIT: dsh-codex-effort-slider 2.0.4 dan dsh-think-speed 1.11.0, lihat NOTICE dan CONTRIBUTORS.md.
- Kegagalan apa pun dalam diskusi jatuh kembali ke aliran resmi agar pengguna selalu mendapat jawaban.

## Lisensi & Kredit

[MIT](LICENSE); digabung dari dua proyek MIT, lihat NOTICE dan CONTRIBUTORS.md.

---

Untuk detail lengkap, tangkapan layar dan catatan teknis, lihat [Dokumentasi lengkap bahasa Mandarin](README.md)

