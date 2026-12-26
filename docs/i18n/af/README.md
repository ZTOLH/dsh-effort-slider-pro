[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 spoedmodusse & Ultra Discussion

Gevorderde verbeterde bou (3.0.0) van die Codex-styl redenasie skuif en werklik effektiewe vyf vlakke spoed beheer: Standard / Fast Mode (native vinnige vlak) / Minder dink / Geen dink / Ultra. Ultra het die gasheer orkestreer verskeie modelle met rol toewysing → parallelle antwoorde → sintese. Alle kontroles leef in die DSH model spyskaart met regsklik op die voorkoms instellings.

## Kenmerke

- Vernuwing glismiddel: pas aan die model se redenering.pogings, live voorskou op vrystelling, 4 drag sensors, 3-kleure gradiente, sterre stof deeltjies en 4 effekte, Auto dekoratiewe af
- Vyf spoedvlakke: Fast Mode inspuit service_tier="fast" vir witlyste TeamoRouter GPT's via 'n loopback-enkel proxy; Minder/Nee Dink werklik laer inspanning en inspuit oproepe / gereedskapbegrotings
- Geen Dink: per-agent gereedskap.beperk harde limiet gereedskap om te skryf / web_search / web_fetch, onmiddellik herstel by die uitgang
- Ultra: Lead toeken take → lede in parallel → moderator synthesizes, met terugval vervanging, 10-minute koeldown, gereedskap-oproep deur en agent spanne integrasie
- Outomatiese grootte spyskaart (240 px tot min(440 px, 92vw)); ses onafhanklike gasheer kanale sodat enige enkele mislukking nooit die kontroles te verwyder

## Vinnige begin

Installeer `dsh-effort-slider-pro` uit die DSH plugin paneel, of gebruik `install.cmd` / `install-profile.ps1`.
Sleep die redenasie- of spoedgleider in die komponis se modelmenu; klik regs op die redenasiegleider (600 ms lang pers / Shift+F10) vir voorkomsinstellings.
Sidebar Meer → Groepbespreking stel gedwongen bespreking, grootte (normale 2 ⁇ 20 / hoë presisie 2 ⁇ 6) en akkuraatheid in staat; veranderinge is van toepassing sonder om te herlaai.

## Vereistes

DeepSeek Harness lessenaar met 'n redenasie-vermoë model; Fast Mode vereis witlyste TeamoRouter GPT's en die plaaslike loopback proxy.

## Notas

- Gebou deur die samesmelting van twee MIT werke: dsh-codex-effort-slider 2.0.4 en dsh-think-speed 1.11.0, sien NOTICE en CONTRIBUTORS.md.
- Enige mislukking in die bespreking val terug na die amptelike stroom sodat die gebruiker altyd 'n antwoord kry.

## Lisensie en krediete

[MIT](../../../LICENSE); saamgevoeg uit twee MIT-projekte, sien NOTICE en CONTRIBUTORS.md.

---

Vir meer besonderhede, skermkiekies en volledige dokumentasie, sien die [Volledige vereenvoudigde Chinese LEES](../../../README.md)

