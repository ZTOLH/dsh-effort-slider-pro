[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 Speed Modes & Ultra Discussion

Spojena poboljšana izrada (3.0.0) klizača za rasuđivanje u stilu Codex-a i zaista efikasna kontrola brzine na pet nivoa: Standard / Brzi režim (rođeni brzi nivo) / Manje razmišljanja / Nema razmišljanja / Ultra. Ultra ima domaćina orkestrirati više modela s dodjelom uloga → paralelnim odgovorima → sintezom. Sve kontrole žive u meniju DSH modela sa postavkama izgleda desnim klikom.

## Karakteristike

- Reasoning slider: prilagođava se modelovom razmatranju. napori, uživo pregled obavezan na puštanju, 4 osjećaja povlačenja, 3 boje gradijenata, čestice zvjezdane prašine i 4 efekte, Auto dekorativni režim
- Pet nivoa brzine: Brzi režim ubrizgava service_tier="brz" za TeamoRouter GPT-ove na bijeloj listi putem proxy-a samo za povratnu petlju; Manje/Nema razmišljanja istinski manji napor i ubrizgavanje uputstava / proračuna alata
- Nema razmišljanja: per-agent tools.restrict hard-limits tools to write / web_search / web_fetch, restored immediately on exit
- Ultra: Lead dodeljuje zadatke → članovima paralelno → moderator sintetizira, sa alternativnom zamjenom, 10-minutnim odmoravanjem, prolazom kroz poziv alata i integracijom timova agenata
- Auto-dimenzioniranje menija (240 px do min ((440 px, 92vw)); šest nezavisnih domaćin kanala tako da svaki jedini neuspeh nikada ne uklanja kontrole

## Brz početak

Instaliraj `dsh-effort-slider-pro` iz DSH plugin panela, ili koristi `install.cmd` / `install-profile.ps1`.
Povucite klizalo razloge ili brzine u meniju modela kompozitora; kliknite desnim tasterom na klizalniku razloge (600 ms dug pritisak / Shift + F10) za postavke izgleda.
Konfiguracije grupne diskusije omogućavaju, prisiljavaju diskusiju, veličinu (normalna 2 ⁇ 20 / visoka preciznost 2 ⁇ 6) i preciznost; promene se primenjuju bez restarta.

## Zahtjevi

DeepSeek Harness radna površina sa modelom sposobnim za rasuđivanje; Fast Mode zahtijeva TeamoRouter GPT-ove na bijeloj listi i lokalni loopback proxy.

## Uznake

- Izgrađen spajanjem dva MIT djela: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, pogledajte NOTICE i CONTRIBUTORS.md.
- Svaki neuspeh u diskusiji pada nazad na službeni tok tako da korisnik uvijek dobije odgovor.

## Licencje i krediti

[MIT](../../../LICENSE); spojeno iz dva MIT projekta, pogledajte NOTICE i CONTRIBUTORS.md.

---

Za više detalja, snimaka ekrana i kompletnu dokumentaciju pogledajte [Cjelokupna pojednostavljena kineska README](../../../README.md)

