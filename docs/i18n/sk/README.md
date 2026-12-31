[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Reasoning Slider, 5 rýchlostných režimov a ultra diskusia

Zlúčené vylepšené zostavenie (3.0.0) posúvača uvažovania v štýle Codex a skutočne efektívne päťúrovňové ovládanie rýchlosti: Štandardný / Rýchly režim (natívna rýchla úroveň) / Menej myslenia / Žiadne myslenie / Ultra. Ultra má hostiteľ organizovať viacero modelov s priradením rolí → paralelné odpovede → syntéza. Všetky ovládacie prvky sa nachádzajú v ponuke modelu DSH s nastavením vzhľadu kliknutím pravým tlačidlom myši.

## Vytváranie

- Posuvník Reasoning: prispôsobuje sa úsiliu modelu, živý náhľad pri uvoľnení, 4 ťahy, 3 farebné prechody, častice hviezdneho prachu a 4 efekty, automatický dekoratívny režim
- Päť rýchlostných úrovní: Rýchly režim vkladá service_tier="fast" do povolených značiek TeamoRouter GPT prostredníctvom proxy servera iba so spätnou slučkou; Menej/žiadne myslenie skutočne znižuje úsilie a vkladá výzvy/rozpočty na nástroje
- Žiadne myslenie: nástroje pre každého agenta. Obmedzte prísne obmedzenia nástrojov na zápis / web_search / web_fetch, obnovené ihneď po ukončení
- Ultra: Vedúci priraďuje úlohy → členovia paralelne → moderátor syntetizuje, s náhradnou náhradou, 10-minútovým vychladnutím, prechodom na volanie nástrojov a integráciou Agent Teams
- Ponuka automatickej veľkosti (240 px až min (440 px, 92vw)); šesť nezávislých hostiteľských kanálov, takže žiadne zlyhanie nikdy neodstráni ovládacie prvky

## Rýchly začiatok

Nainštalujte `dsh-effort-slider-pro` z panela doplnkov DSH alebo použite `install.cmd` / `install-profile.ps1`.
Potiahnite posúvač uvažovania alebo rýchlosti v ponuke modelu skladateľa; kliknite pravým tlačidlom myši na posúvač uvažovania (dlhé stlačenie 600 ms / Shift+F10) pre nastavenie vzhľadu.
Bočný panel Viac → Skupinová diskusia konfiguruje povolenie, vynútenú diskusiu, veľkosť (normálna 2–20 / vysoká presnosť 2–6) a presnosť; zmeny sa použijú bez reštartu.

## Požiadavky

DeepSeek Harness desktop s modelom schopným uvažovania; Rýchly režim vyžaduje povolené značky TeamoRouter GPT a lokálny server proxy so spätnou väzbou.

## Poznámky

- Vytvorené zlúčením dvoch diel MIT: dsh-codex-effort-slider 2.0.4 a dsh-think-speed 1.11.0, pozri NOTICE a CONTRIBUTORS.md.
- Akékoľvek zlyhanie v diskusii sa vráti do oficiálneho streamu, takže používateľ vždy dostane odpoveď.

## Licencia a kreditné prostriedky

[MIT](../../../LICENSE); zlúčené z dvoch projektov MIT, pozri NOTICE a CONTRIBUTORS.md.

---

Ďalšie podrobnosti, screenshoty a úplná dokumentácia nájdete v [Úplné zjednodušené čínske čítačky](../../../README.md)

