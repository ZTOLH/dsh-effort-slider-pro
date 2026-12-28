[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Redes-skaal, 5 spoedmodi & Ultra bespreking

Geombineerde verbeterde opbou (3.0.0) van die Codex-stijl redes-skaal en werklik effektiewe vijf-niveaus spoedkontrole: Standaard / Snel Modus (natuurlike snelle tier) / Minder Gedagte / Geen Gedagte / Ultra. Ultra het die host verskillende modelle met roltoewysing te beheer → parallele antwoorde → sintese. Alle instellings is in die DSH modelmenu, met rechtsklik instellings.

## Kenmerke

- Redes-skaal: pas aan die model se reasoning.efforts, leefvoorbeeld geïmplementeer op verskoning, 4 trekgevoel, 3-kleur gradiente, stardust deeltjies en 4 effekte, Aute-afbeeldingsmodus
- Vier spoedniveaus: Snel Modus inset service_tier="snel" vir geelde TeamoRouter GPTs via ‘n loopback-alleen proxy; Minder/Geen Gedagte verlaat daadwerking en inset vrae/instellingsbudget
- Geen Gedagte: per-agent tools.restrict beperk hard-limite tools tot skryf / web_search / web_fetch, herstel onmiddellik op afsluiting
- Ultra: Leier toewys taakke → lede in parallele → moderator sintese, met fallback vervanging, 10-minuut koeling, tool-opsie deurvoer en Agent Teams integrasie
- Autosierde menu (240 px na min(440 px, 92vw)); ses onafhanklike host kanale sodat enige enkele mislukking die kontroles nie verwyder nie

## Vinnige begin

Installeer `dsh-effort-slider-pro` vanaf die DSH plugin paneel, of gebruik `install.cmd` / `install-profile.ps1`
Trek die redenings- of spoed-slaier in die modelmenu van die composer; kliek regs op die redenings-slaier (600 ms lang-klikg / Shift+F10) vir uiterlike instellings
Sidebar Meer → Groepbespreking konfigurieer: aktivering, gedwonge bespreking, grootte (normaal 2–20 / hoë presisie 2–6) en presisie; veranderinge word sonder herstart toegepas

## Vereistes

DeepSeek Harness desktop met 'n redeningskragtige model; Snelmodus vereis geelisteerde TeamoRouter GPTs en die lokale loopback proxy

## Notas

- Gemaak deur twee MIT-projekte te verenig: dsh-codex-effort-slider 2.0.4 en dsh-think-speed 1.11.0, sien NOTICE en CONTRIBUTORS.md
- Elke mislukking in die bespreking val terug op die offisiële stroom sodat die gebruiker altyd 'n antwoord kry

## Lisensie en krediete

[MIT](../../../LICENSE); gemaak deur twee MIT-projekte te verenig, sien NOTICE en CONTRIBUTORS.md

---

Vir meer besonderhede, skermkiekies en volledige dokumentasie, sien die [Volledige vereenvoudigde Chinese LEES](../../../README.md)

