[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 načina brzine i Ultra rasprava

Spojena poboljšana izrada (3.0.0) klizača za rasuđivanje u stilu Codex-a i istinski učinkovita kontrola brzine na pet razina: Standard / Brzi način (rođeni brzi nivo) / Manje razmišljanja / Bez razmišljanja / Ultra. Ultra ima domaćin orkestrira više modela s dodjeljivanjem uloga → paralelnim odgovorima → sintezom. Sve kontrole žive u meniju DSH modela s postavkama izgleda desnim klikom.

## Označenja

- Reasoning slider: prilagođava se modelovom razmišljanju. napori, uživo pregled predodređen na puštanju, 4 osjećaja povlačenja, 3 boje gradijenta, čestice zvjezdane prašine i 4 efekte, automatski dekorativni način
- Pet stupnjeva brzine: Brzi režim ubrizgava service_tier="brz" za TeamoRouter GPT-ove na bijeloj listi putem proxyja samo za povratnu petlju; Manje/Nema razmišljanja istinski je niži napor i ubrizgavanje uputstava / proračuna alata
- No Thinking: per-agent tools.restrict hard-limits tools to write / web_search / web_fetch, restored immediately on exit
- Ultra: Voditelj dodjeljuje zadatke → članovima paralelno → moderator sintetizira, s rezervnoj zamjenom, 10-minutnim odmoravanjem, prolazom kroz poziv alata i integracijom timova agenata
- Automatsko veličina menija (240 px do min ((440 px, 92vw)); šest nezavisnih domaćin kanala tako da je bilo jedan neuspjeh nikada uklanja kontrole

## Brz početak

Instalirajte `dsh-effort-slider-pro` iz DSH plugin panela, ili koristite `install.cmd` / `install-profile.ps1`.
Povucite gliser razuma ili brzine u meniju modela kompozitora; desnim klikom glisera razuma (600 ms dug pritisak / Shift + F10) za postavke izgleda.
Više → Konfiguracije za grupnu raspravu omogućuju, prisiljene rasprave, veličinu (normalna 2 ⁇ 20 / visoka preciznost 2 ⁇ 6) i preciznost; promjene se primjenjuju bez ponovnog pokretanja.

## Zahtjevi

DeepSeek Harness desktop s modelom sposobnim za razmišljanje; Fast Mode zahtijeva TeamoRouter GPT-ove na bijeloj listi i lokalni loopback proxy.

## Unimka

- Izgrađen spajanjem dva MIT djela: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, vidi NOTICE i CONTRIBUTORS.md.
- Svaki neuspjeh u raspravi pada natrag na službeni tok tako da korisnik uvijek dobije odgovor.

## Licencje i krediti

[MIT](../../../LICENSE); spajanje dva MIT projekta, vidi NOTICE i CONTRIBUTORS.md.

---

Za više detalja, snimaka zaslona i potpune dokumentacije pogledajte [Potpuni pojednostavljeni kineski README](../../../README.md)

