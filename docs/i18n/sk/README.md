[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 rýchlostných režimov a Ultra diskusia

Zlúčená vylepšená konštrukcia (3.0.0) posuvného panela v štýle Codex a skutočne účinné päťstupňové riadenie rýchlosti: štandardný / Rýchly režim (natívna rýchla vrstva) / Menej myslenia / Žiadne myslenie / Ultra. Ultra má hostiteľ orchestrovať viacero modelov s pridelením úlohy → paralelné odpovede → syntéza. Všetky ovládacie prvky sa nachádzajú v menu modelu DSH s nastavením vzhľadu pravým kliknutím.

## Vytváranie

- Reasoning slider: prispôsobuje sa modelovým úsilím o zdôvodnenie, živý náhľady pri uvoľnení, 4 odtiahnutie pocitov, 3-farebné gradienty, hviezdny prach a 4 efekty, Auto dekoratívny režim
- Päť úrovní rýchlosti: Rýchly režim vstrekne service_tier="rýchlo" pre GPT na bielom zozname TeamoRouter prostredníctvom proxy iba loopback; Menej/Žiadne myslenie skutočne nižšie úsilie a injekčné príkazy / rozpočty nástrojov
- No Thinking: per-agent tools.restrict hard-limits tools to write / web_search / web_fetch, obnovené ihneď po ukončení
- Ultra: Lead prideľuje úlohy → členovia súbežne → moderátor syntetizuje, s náhradnou substituciou, 10-minútovým odkladom, nástrojovou výzvou a integráciou agentov
- Automatické rozmerovanie menu (240 px na min ((440 px, 92vw)); šesť nezávislých hostiteľských kanálov tak, že každá jediná chyba nikdy odstráni ovládacie prvky

## Rýchly začiatok

Inštalovať `dsh-effort-slider-pro` z DSH plugin panela, alebo použiť `install.cmd` / `install-profile.ps1`.
Preťahovanie posuvníka rozumu alebo rýchlosti v ponuke modelu skladateľa; kliknutím pravým tlačidlom na posuvník rozumu (600 ms dlhé stlačenie / Shift + F10) nastavenie vzhľadu.
Konfigurácie skupinovej diskusie umožňujú nútenú diskusiu, veľkosť (normálne 2 ⁇ 20 / vysoká presnosť 2 ⁇ 6) a presnosť; zmeny sa uplatňujú bez reštartovania.

## Požiadavky

DeepSeek Harness desktop s modelom schopným uvažovať; Rýchly režim vyžaduje GPT TeamoRouter na bielom zozname a lokálny loopback proxy.

## Poznámky

- Vytvorený zlúčením dvoch prác MIT: dsh-codex-effort-slider 2.0.4 a dsh-think-speed 1.11.0, pozri NOTICE a CONTRIBUTORS.md.
- Každé zlyhanie v diskusii sa vráti do oficiálneho prúdu, takže používateľ vždy dostane odpoveď.

## Licencia a kreditné prostriedky

[MIT](../../../LICENSE); zlúčené z dvoch projektov MIT, pozri NOTICE a CONTRIBUTORS.md.

---

Ďalšie podrobnosti, screenshoty a úplná dokumentácia nájdete v [Úplné zjednodušené čínske čítačky](../../../README.md)

