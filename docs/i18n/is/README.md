[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Reikniritsskala, 5 hæðmál og Ultra reiknirit

Samkvæmt aðeins búa (3.0.0) af reikniritsskala í stíl Codex og virkust eftir 5 niv á hæð: Standard / Hægt fyrir (hátt fast), Lítill tæknir / Engin tæknir / Ultra. Ultra hefur hosta sem skilgreinir fleiri mál með uppsetningu röð → samþjóni svar → synlæt. Útgefð er í DSH modelamenu með stillingar á rétta kláði.

## Líkleikar

- Reikniritsskala: passar við reiknirit.efforts, líkamlega nýja útgáfa, 4 dragfær, 3-farbrú, stardust partíkla og 4 virk, automatisk dekorativ mál
- Fjöldi hæðmál: Hægt fyrir sendur service_tier="fast" fyrir valda TeamoRouter GPT til að nota loopback-átt; Lítill/Engin tæknir skilgreina reiknirit og setja upp prompta og verkefni.
- Engin tæknir: verkefni reiknirit.restrict er hægt að halda á líkum til að skrifa / web_search / web_fetch, gengur til baka á út.
- Ultra: Fyrri stýrir verkefni → mál í parallelu → modír skilgreinir, með hækkun, 10-minúts kalla, verkefni-þjóni og Agent Teams integrar.
- Menyn með sjálfvirku stærð (240 px til min(440 px, 92vw)); sex aðstoðarvélur fyrir hosta sem ekki eyða styri í einhverjum viðbótarvélum

## Hraða byrjun

Setja upp `dsh-effort-slider-pro` frá DSH plugin paneli, eða nota `install.cmd` / `install-profile.ps1`.
Draðu skránaða eða hæðslu skrána í menyn fyrir model; hæfðu hæðsluskrána (600 ms langt hæfð) eða hæfðu Shift+F10 fyrir úrval.
Hægabók "More" → Gruppþingi stýrir aðgang, kröftu þingi, stærð (normal 2–20 / hægt 2–6) og náð, breytingar eru í lagi án staðsetningar.

## Þörf

DeepSeek Harness desktop með model sem er fyrir ákveðið að reyna; Fast Mode kræður valda TeamoRouter GPTs og lokafjöldi proxy.

## Viðskiptablaði

- Búð til af tvö MIT verkefni: dsh-codex-effort-slider 2.0.4 og dsh-think-speed 1.11.0, séð NOTICE og CONTRIBUTORS.md.
- Hverja vél í þingi fær sér aðgang til ofráða strím, svo notandi alltaf fá umsókn.

## Leyfingar og lán

[MIT](../../../LICENSE); samanbundin af tvö MIT verkefni, séð NOTICE og CONTRIBUTORS.md.

---

Til að fá nánari upplýsingar, skjáskot og fullri heimildir sjá [Fullur einfaldur kínverski README](../../../README.md)

