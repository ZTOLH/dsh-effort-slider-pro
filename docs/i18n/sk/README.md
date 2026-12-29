[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Škála rozumovania, 5 rýchlostných režimov a diskusia Ultra

Zlúčený zlepšený build (3.0.0) škály rozumovania v štýle Codex a skutočne efektívneho pätichladného rýchlostného ovládania: Standard / Rýchly režim (nativný rýchly režim) / Menšie uvažovanie / Žiadne uvažovanie / Ultra. Ultra má hosta, ktorý spúšťa viac modelov s priradením úloh → paralelné odpovede → syntéza. Všetky nastavenia sú dostupné v menu modelu DSH s nastaveniami pri kliknutí pravým tlačidlom.

## Vytváranie

- Škála rozumovania: prispôsobuje sa úsiliu modelu reasoning.efforts, živá predstava bola implementovaná pri vydaniach, 4 rôzne druhé pohyby, 3 farbové gradienty, hviezdičky a 4 efekty, automatický dekoratívny režim
- Päť úrovní rýchlosti: Rýchly režim vloží service_tier="fast" pre zoznam TeamoRouter GPTov s povolením cez proxy s lokálnym obvodom; Menšie/Žiadne uvažovanie skutočne zníži úsilie a vloží žiadosť o nástroje alebo rozpočet
- Žiadne uvažovanie: pre každého agenta sú nástroje.restrict obmedzené na napísanie / web_search / web_fetch, obnovené okamžite po odchode
- Ultra: hlavný agent rozdelí úlohy → členovia pracujú paralelne → moderátor syntetizuje, s náhradným základom, 10-minútový chlad, prenos volania nástrojov a integrácia Agent Teams
- Automatic rozmerovanie menu (240 px do min(440 px, 92vw)); šesť nezávislých kanálov pre hostiteľa, takže žiadna jednotlivá chyba nikdy neodstráni ovládacie prvky

## Rýchly začiatok

Nainštaluj `dsh-effort-slider-pro` z panelu pluginov DSH alebo použi `install.cmd` / `install-profile.ps1`
Pohybuj si škálu rozumovania alebo rýchlosti v menu modelu kompozíta; pre nastavenia vzhľadu klikni pravým tlačidlom na škálu rozumovania (dlhý stlačenie 600 ms / Shift+F10)
Strana vedľa → Skupina diskusie nastavuje povolenie, záväznu diskusiu, veľkosť (normálne 2–20 / vysoká presnosť 2–6) a presnosť; zmeny sú efektívne bez restartu

## Požiadavky

Desktop pre DeepSeek Harness s modelom schopným rozumovania; režim rýchlej práce vyžaduje whitelistované GPTy TeamoRouter a lokálny proxy loopback

## Poznámky

- Vytvorené zlúčením dvoch projektov MIT: dsh-codex-effort-slider 2.0.4 a dsh-think-speed 1.11.0, pozri NOTICE a CONTRIBUTORS.md
- Akákoľvek chyba v diskusii sa vráti k oficiálnej streamu takže používateľ vždy dostane odpoveď

## Licencia a kreditné prostriedky

[MIT](../../../LICENSE); zlúčené z dvoch projektov MIT, pozri NOTICE a CONTRIBUTORS.md

---

Ďalšie podrobnosti, screenshoty a úplná dokumentácia nájdete v [Úplné zjednodušené čínske čítačky](../../../README.md)

