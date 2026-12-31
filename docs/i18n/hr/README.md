[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Reasoning Slider, 5 modova brzine & Ultra Discussion

Spojena poboljšana verzija (3.0.0) klizača za rezoniranje u stilu Codexa i istinski učinkovita kontrola brzine od pet razina: Standardni / Brzi način (nativni brzi sloj) / Manje razmišljanja / Bez razmišljanja / Ultra. Ultra ima domaćina koji orkestrira više modela s dodjelom uloga → paralelnim odgovorima → sintezom. Sve kontrole žive u izborniku modela DSH s postavkama izgleda desnom tipkom miša.

## Označenja

- Klizač za rasuđivanje: prilagođava se naporima razmišljanja modela, pregled uživo počinje pri izdavanju, 4 osjećaja povlačenja, 3 gradijenta boja, čestice zvjezdane prašine i 4 efekta, Automatski dekorativni način
- Pet razina brzine: Brzi način rada ubacuje service_tier="fast" za TeamoRouter GPT-ove na bijelom popisu putem proxyja samo za povratnu petlju; Manje/bez razmišljanja Stvarno smanjite napor i ubacite proračune za upute/alate
- Bez razmišljanja: alati po agentu.ograničite alate s tvrdim ograničenjima na pisanje / web_search / web_fetch, vraća se odmah po izlazu
- Ultra: Voditelj dodjeljuje zadatke → članovi paralelno → moderator sintetizira, uz rezervnu zamjenu, 10-minutno hlađenje, prolaz poziva putem alata i integraciju timova agenata
- Izbornik za automatsko određivanje veličine (240 px do min. (440 px, 92vw)); šest nezavisnih host kanala tako da svaki pojedinačni kvar nikada ne uklanja kontrole

## Brz početak

Instalirajte `dsh-effort-slider-pro` s ploče DSH dodataka ili upotrijebite `install.cmd` / `install-profile.ps1`.
Povucite klizač obrazloženja ili brzine u izborniku modela skladatelja; desnom tipkom miša kliknite klizač obrazloženja (600 ms dugo pritisnite / Shift+F10) za postavke izgleda.
Bočna traka Više → Grupna rasprava konfigurira omogućavanje, prisilnu raspravu, veličinu (normalno 2–20 / visoka preciznost 2–6) i preciznost; promjene se primjenjuju bez ponovnog pokretanja.

## Zahtjevi

DeepSeek Harness radna površina s modelom sposobnim za zaključivanje; Brzi način rada zahtijeva TeamoRouter GPT s popisa dopuštenih i lokalni povratni proxy.

## Unimka

- Napravljeno spajanjem dva rada MIT-a: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, pogledajte NOTICE i CONTRIBUTORS.md.
- Svaki neuspjeh u raspravi vraća se u službeni stream tako da korisnik uvijek dobiva odgovor.

## Licencje i krediti

[MIT](../../../LICENSE); spojeno iz dva MIT projekta, pogledajte NOTICE i CONTRIBUTORS.md.

---

Za više detalja, snimaka zaslona i potpune dokumentacije pogledajte [Potpuni pojednostavljeni kineski README](../../../README.md)

