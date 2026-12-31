[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Slajder za razmišljanje, 5 brzina i Ultra rasprava

Spojena poboljšana verzija (3.0.0) slajdera za razmišljanje u stilu Codex i stvarno efikasne kontrola brzine na pet nivoa: Standard / Brz mod (brz nivo nativno) / Manje razmišljanja / Bez razmišljanja / Ultra. Ultra koristi host koji orkestrira više modela s dodjelom uloga → paralelne odgovore → sintezu. Sve kontrole su dostupne u meniju modela DSH sa postavkama prilikom desetog pritiska.

## Karakteristike

- Slajder za razmišljanje: prilagođen modelovima razmišljanja.efforts, realno prikazivanje na izdanju, 4 osjećaja za pomeranje, 3 bojne gradijente, zvezdane čestice i 4 efekta, automatski dekorativni režim
- Pet nivoa brzine: Brzi mod unosi service_tier="fast" za dozvoljene TeamoRouter GPT-ove kroz samo lokalni proxy; Manje/Bez razmišljanja stvarno smanjuje napor i unosi upute/udaljenosti alata
- Bez razmišljanja: hard-limite alata za svaki agent ograničavaju se samo na pisanje / web_search / web_fetch, automatski se vrate nakon izlaska
- Ultra: Glavni agent dodeljuje zadatke → članovi u paralelnoj radnji → moderator sintetizuje, sa zamjenom ako je potrebno, 10-minutni pauzni period, prenos poziva alata i integracija Agent Teams
- Automatski podesiv meni (240 px do min(440 px, 92vw)); šest nezavisnih kanala za hoste tako da nikakva jedna greška nikada ne uklanja kontrolne opcije

## Brz početak

Instaliraj `dsh-effort-slider-pro` iz panela dodataka DSH, ili koristi `install.cmd` / `install-profile.ps1`.
Pomeri slajder za razmišljanje ili brzinu u meniju modela kompozitora; pritisni desni klik na slajder za razmišljanje (dugme dugme 600 ms / Shift+F10) za postavke izgleda.
Stranica "Više" → Grupna rasprava konfiguriše omogućenje, obaveznu raspravu, veličinu (normalno 2–20 / visoka preciznost 2–6) i preciznost; promene se primenjuju bez ponovnog pokretanja.

## Zahtjevi

DeepSeek Harness desktop sa modelom koji ima mogućnost razmišljanja; brzi način zahteva dozvoljene TeamoRouter GPT-ove i lokalni proxy za petlju.

## Uznake

- Napravljeno kombinacijom dva MIT dela: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, pogledaj NOTICE i CONTRIBUTORS.md.
- Bilo koja greška u raspravi se vraća na originalni tok tako da korisnik uvek dobije odgovor.

## Licencje i krediti

[MIT](../../../LICENSE); spojeno iz dva MIT projekta, pogledaj NOTICE i CONTRIBUTORS.md.

---

Za više detalja, snimaka ekrana i kompletnu dokumentaciju pogledajte [Cjelokupna pojednostavljena kineska README](../../../README.md)

