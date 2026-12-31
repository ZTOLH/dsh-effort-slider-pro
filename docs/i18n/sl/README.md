[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Glavni glasnik za razmišljanje, 5 hitrostnih nivojev in Ultra razmišljanje

Združena izboljšana različica (3.0.0) glavnega glasnika za razmišljanje v stilu Codex in resno učinkovitega kontrolnega sistema z 5 nivoji hitrosti: Standard / Brz način (naravna hitra stopnja) / Manj razmišljanja / Ni razmišljanja / Ultra. Ultra uporablja gostitelja za vodstvo več modelov s pravilom dodeljevanja vlog → paralelna odgovorja → sinteza. Vse nastavitve so v meniju modela DSH z možnostjo pritiskanja desne točke za nastavitev izgleda.

## Značilnosti

- Glavni glasnik za razmišljanje: prilagodi se razmišljanju.efforts modela, živahna predstavitev je bila vključena pri izdaji, 4 možnosti zaznavanja, 3-barvni gradienti, zvezne črte in 4 učinkov, avtomatski dekorativni način
- Pet hitrostnih nivojev: Brz način vstavi service_tier="fast" za dovoljene TeamoRouter GPT-je preko samo-povratnega proxyja; manj/ni razmišljanja resno zmanjšuje napornost in vstavi vprašanja/obseg orodij
- Ni razmišljanja: za vsako agenta so orodja.restrict zaznana tvorila, ki se omejujejo na napisovanje / web_search / web_fetch, vrnjena ko se izhodišče izklopi
- Ultra: Vodja dodeli naloge → članovi delajo paralelno → moderator sintezira, z zamenjavo pri izgubi, 10-minutni preklop, prenos orodij in integracija Agent Teams
- Avtomatsko prilagajanje menija (240 px do min(440 px, 92vw)); šest neodvisnih kanalov gostitelja, tako da nikakšna ena prekinitve ne izgubi upravljanje

## Hitro začetek

Namestite `dsh-effort-slider-pro` iz panela dodatkov DSH, ali uporabite `install.cmd` / `install-profile.ps1`.
Povežite glavni slider za razmišljanje ali hitrost v meniju modela kompozitorja; kliknite desno s miško na slider za razmišljanje (dolgo pritiskanje 600 ms / Shift+F10) za nastavitve izgleda.
Stranica "Povečaj" → Skupna razprava konfigurira omogočeno, izvajano razpravo, velikost (normalno 2–20 / visoka točnost 2–6) in točnost; spremembe se vključijo brez ponovnega zaženjanja.

## Zahteve

DeepSeek Harness za računalnik s modelom, ki lahko razmišlja; hitro režim zahteva odobrjene TeamoRouter GPT-je in lokalni proxy za zanko.

## Opombe

- Ustvarjen s povezavo dveh delov MIT: dsh-codex-effort-slider 2.0.4 in dsh-think-speed 1.11.0, glej NOTICE in CONTRIBUTORS.md.
- Vsaka prekinitve v razpravi se vrne na originalni tok, tako da uporabnik vedno dobi odgovor.

## Licenca in krediti

[MIT](../../../LICENSE); združeno iz dveh projektov MIT, glej NOTICE in CONTRIBUTORS.md.

---

Za več podrobnosti, zaslone in celotno dokumentacijo glejte [Celotna preprosta kitajska README](../../../README.md)

