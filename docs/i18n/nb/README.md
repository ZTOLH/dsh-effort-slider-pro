[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Resoneringsskyver, 5 hastighetsmodus og Ultra-diskusjon

Sammenslått forbedret bygg (3.0.0) av Codex-stil resoneringsskyver og reelt virkende femtrinns hastighetsstyring: Standard / Fast Mode (innbygget raskt nivå) / Less Thinking / No Thinking / Ultra. Ultra lar verten orkestrere flere modeller med rollefordeling → parallelle svar → oppsummering. Alle kontroller ligger i DSH-modellmenyen med utseendeinnstillinger via høyreklikk.

## Hovedfunksjoner

- Resoneringsskyver: tilpasser seg modellens reasoning.efforts, live-forhåndsvisning bekreftes ved slipp, 4 dragfølelser, 3-fargegradienter, stjernestøv og 4 effekter, dekorativ Auto-modus
- Fem hastighetsnivåer: Fast Mode injiserer service_tier="fast" for hvitelistede TeamoRouter GPT-er via loopback-only-proxy; Less/No Thinking senker faktisk innsatsen og injiserer prompter/verktøybudsjetter
- No Thinking: per-agent tools.restrict begrenser hardt verktøyene til write / web_search / web_fetch, gjenopprettes umiddelbart ved utgang
- Ultra: Lead fordeler oppgaver → medlemmer parallelt → moderator oppsummerer, med reserveutskifting, 10 minutters cooldown, gjennomslipp av verktøykall og Agent Teams-integrasjon
- Meny med automatisk størrelse (240 px til min(440 px, 92vw)); seks uavhengige vertskanaler slik at én enkelt feil aldri fjerner kontrollene

## Hurtigstart

Installer `dsh-effort-slider-pro` fra DSH-pluginpanelet, eller bruk `install.cmd` / `install-profile.ps1`.
Dra resonerings- eller hastighetsskyveren i kompositørens modellmeny; høyreklikk på resoneringsskyveren (600 ms langtrykk / Shift+F10) for utseendeinnstillinger.
Sidepanel Mer → Gruppediskusjon stiller inn aktivering, tvungen diskusjon, størrelse (normal 2–20 / høy presisjon 2–6) og presisjon; endringer gjelder uten omstart.

## Systemkrav

DeepSeek Harness Desktop med en modell som støtter resonering; Fast Mode krever hvitelistede TeamoRouter GPT-er og lokal loopback-proxy.

## Merknader

- Bygget ved å slå sammen to MIT-verk: dsh-codex-effort-slider 2.0.4 og dsh-think-speed 1.11.0, se NOTICE og CONTRIBUTORS.md.
- Enhver feil i diskusjonen faller tilbake til offisiell strøm, slik at brukeren alltid får et svar.

## Lisens og kredittering

[MIT](../../../LICENSE); sammenslått av to MIT-prosjekter, se NOTICE og CONTRIBUTORS.md.

---

Alle detaljer, skjermbilder og tekniske notater finner du i [Fullstendig kinesisk dokumentasjon](../../../README.md)

