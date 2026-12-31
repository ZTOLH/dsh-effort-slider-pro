[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Slajder za razmišljanje, 5 brzina i Ultra razgovor

Spojeno poboljšano izdanje (3.0.0) slajdera za razmišljanje u stilu Codex i stvarno efikasne kontrola brzine na pet nivoa: Standard / Brz mod (brz nivo nativno) / Manje razmišljanja / Bez razmišljanja / Ultra. Ultra koristi host koji orkestrira više modela s dodjelom uloga → paralelne odgovore → sintezu. Sve kontrolne opcije su dostupne u meniju modela DSH s postavkama pri kliku desnom tasterom.

## Označenja

- Slajder za razmišljanje: prilagođen modelovima razmišljanja.efforts, realno pregledno izdanje na izlazu, 4 osjećaja za prelazak, 3 bojne gradijente, zvijezde partikula i 4 efekta, automatski dekorativni mod
- Pet nivoa brzine: Brzi mod unosi service_tier="fast" za dozvoljene TeamoRouter GPT-ove kroz samo-povratni proxy; Manje/Bez razmišljanja stvarno smanjuje trošak i unosi upute/izvještaje alata
- Bez razmišljanja: za svaki agenta ograničenje alata tools.restrict ograničava pisanje / web_search / web_fetch, automatski se vraća nakon izlaska
- Ultra: Glavni agens daje zadatke → članovi u paralelnom radu → moderator sinteza, s zamjenom ako je potrebno, 10-minutni pauzni period, prenos poziva alata i integracija Agent Teams
- Automatski povećavajući se meni (240 px do min(440 px, 92vw)); šest nezavisnih kanala hosta tako da nikakva jedinstvena greška nikada ne uklanja kontrolne opcije

## Brz početak

Instaliraj `dsh-effort-slider-pro` iz panela dodataka DSH, ili koristi `install.cmd` / `install-profile.ps1`.
Pomeri slajder za razmišljanje ili brzinu u meniju modela kompozitora; pritisni desni klik na slajder za razmišljanje (dugme dugme 600 ms / Shift+F10) za postavke izgleda.
Stranica "Više" → Grupno razgovor konfiguriše omogućenje, obavezni razgovor, veličinu (normalno 2–20 / visoka preciznost 2–6) i preciznost; promjene se primjenjuju bez ponovnog pokretanja.

## Zahtjevi

Desktop DeepSeek Harness s modelom koji ima mogućnost razmišljanja; brz način zahtjeva dozvoljene TeamoRouter GPT-ove i lokalni proxy za petlju.

## Unimka

- Napravljen kombinacijom dva MIT projekta: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, pogledaj NOTICE i CONTRIBUTORS.md.
- Bilo koja greška u razgovoru vraća se na originalni tok tako da korisnik uvijek dobije odgovor.

## Licencje i krediti

[MIT](../../../LICENSE); spojen iz dva MIT projekta, pogledaj NOTICE i CONTRIBUTORS.md.

---

Za više detalja, snimaka zaslona i potpune dokumentacije pogledajte [Potpuni pojednostavljeni kineski README](../../../README.md)

