[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Įsivaizduojamųjų slidinio, 5 greičių režimų ir Ultra diskusijos

Išplėstas versijos (3.0.0) kombinavimas Codex stilio įsivaizduojamo slidinio ir tikrai veikiančio penkios lygių greičio valdymo: Standartinis / Greitas režimas (vietinė greito režimo klasė) / Mažiau galvojant / Nėra galvojimo / Ultra. Ultra naudoja šaltinį, kuris valdo daugiau modelių su vaidmenų priskirimu → paraleliškai atsakymai → sintezė. Visi valdymo įrankiai yra DSH modelio meniu, su kairės klavišo nustatymais.

## Įvairūs požymiai

- Įsivaizduojamo slidinys: pritaikomas modelio reasoning.efforts, realiame vaizde pateiktas išleidimo metu, 4 traukimo jausmai, 3 spalvų gradientai, švytėjimo dalelės ir 4 efektai, automatinis dekoratyvinis režimas
- Penkios greičių lygių: Greitas režimas įtraukia service_tier="fast" į leidžiamus TeamoRouter GPT'us per tik loopback proxy; Mažiau / Nėra galvojimo tikrai sumažina veiklą ir įtraukia žinynų/įrankių biudžetą
- Nėra galvojimo: kiekvieno agento įrankių tools.restrict nustato tvirtą ribą, kad galėtų rašyti / interneto paiešką / interneto atsakymą, šios ribos greitai atkurtos po išeimo
- Ultra: vadovas priskiria užduotis → nariai veikia paraleliškai → moderatoris sintezuoja, su atkūrimo pakeitimais, 10-minutinės kyla, įrankių išklausos perduodama ir Agentų komandų integracija
- Automatinis meniu dydžio nustatymas (240 px iki min(440 px, 92vw)); šeši nepriklausomi namų kanalai, todėl bet kurių vieno nesėkmingo veiklos atveju valdymo įrenginiai nebus pašalinti

## Greitas pradžia

Instaluoti `dsh-effort-slider-pro` iš DSH plugin panelio arba naudoti `install.cmd` / `install-profile.ps1`
Paskubinti įsivaizduojamą ar greitumo slidinį kompozitoriaus modelio meniu; kairės spalvos paspaudimo (600 ms ilgas paspaudimas / Shift+F10) – išvaizdos nustatymai
Puslapio „More“ → Grupinė diskusija nustato įjungimą, priverstinę diskusiją, dydį (normalus 2–20 / didelės tikslumo 2–6) ir tikslumą; keitimai taikomi be paleidimo

## Reikalavimas

DeepSeek Harness desktop su modeliu, kuris turi įgalinimą įvertinti; greito režimo reikalauja leidžiamų TeamoRouter GPT'ų ir vietinio loopback proxy

## Pastabos

- Sukurtas jungiant du MIT darbus: dsh-codex-effort-slider 2.0.4 ir dsh-think-speed 1.11.0, žiūrėkite NOTICE ir CONTRIBUTORS.md
- Diskusijos kiekviename klaidoje grįžta į oficialų srautą, todėl vartotojas visada gauna atsakymą

## Licencijos ir kreditai

[MIT](../../../LICENSE); susumuotas iš dviejų MIT projektų, žiūrėkite NOTICE ir CONTRIBUTORS.md

---

Daugiau informacijos, ekrano nuotraukų ir išsamios dokumentacijos galima rasti [Visas paprastesnis kinų kalbos skaitymas](../../../README.md)

