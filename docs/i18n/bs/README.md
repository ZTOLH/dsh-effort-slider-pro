[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Reasoning Slider, 5 Speed Modes & Ultra Discussion

Spojena poboljšana verzija (3.0.0) klizača za razmišljanje u stilu Codexa i zaista efikasna kontrola brzine na pet nivoa: Standardni / Brzi način rada (prirodni brzi nivo) / Manje razmišljanja / Bez razmišljanja / Ultra. Ultra ima domaćin koji orkestrira više modela sa dodjelom uloga → paralelnim odgovorima → sintezom. Sve kontrole žive u meniju DSH modela sa postavkama izgleda desnim klikom.

## Karakteristike

- Klizač Reasoning: prilagođava se razmišljanju.naporima modela, pregled uživo počinje nakon objavljivanja, 4 osjećaja povlačenja, gradijenti u 3 boje, čestice zvjezdane prašine i 4 efekta, automatski dekorativni način
- Pet nivoa brzine: Fast Mode ubrizgava service_tier="fast" za TeamoRouter GPT-ove na beloj listi preko proxy-ja samo za povratnu petlju; Manje/nema razmišljanja istinski smanjite napor i unesite upute/budžete alata
- Bez razmišljanja: alati po agentu. ograničavaju alate za pisanje / web_search / web_fetch, vraćaju se odmah po izlasku
- Ultra: Lead dodeljuje zadatke → članovi paralelno → moderator sintetizuje, sa rezervnom zamenom, 10-minutnim hlađenjem, propuštanjem poziva pomoću alata i integracijom timova agenata
- Meni za automatsko određivanje veličine (240 px do min (440 px, 92vw)); šest nezavisnih host kanala tako da svaki pojedinačni kvar nikada ne uklanja kontrole

## Brz početak

Instalirajte `dsh-effort-slider-pro` sa DSH plugin panela ili koristite `install.cmd` / `install-profile.ps1`.
Prevucite klizač za obrazloženje ili brzinu u meni modela kompozitora; kliknite desnim tasterom miša na klizač za obrazloženje (600 ms dugi pritisak / Shift+F10) za postavke izgleda.
Bočna traka Više → Grupna diskusija konfiguriše omogućavanje, prisilnu diskusiju, veličinu (normalno 2–20 / visoka preciznost 2–6) i preciznost; promjene se primjenjuju bez ponovnog pokretanja.

## Zahtjevi

DeepSeek Harness desktop sa modelom koji ima sposobnost razmišljanja; Brzi način rada zahtijeva TeamoRouter GPT-ove na bijeloj listi i lokalni proxy povratne petlje.

## Uznake

- Napravljen spajanjem dva MIT rada: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, pogledajte NOTICE i CONTRIBUTORS.md.
- Svaki neuspjeh u diskusiji vraća se na službeni stream tako da korisnik uvijek dobije odgovor.

## Licencje i krediti

[MIT](../../../LICENSE); spojeno iz dva MIT projekta, pogledajte NOTICE i CONTRIBUTORS.md.

---

Za više detalja, snimaka ekrana i kompletnu dokumentaciju pogledajte [Cjelokupna pojednostavljena kineska README](../../../README.md)

