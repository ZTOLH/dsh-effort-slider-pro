[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Arutelu sild, 5 kiirusti ja Ultra arutelu

Liidetud täpsustatud versioon (3.0.0) Codex-stiilise arutelu sildist ja tõeliselt efektiivseks viisiks kiiruse kontrolliks: Standard / Kiireim režiim (kohalik kiire tier) / Vähem mõtlemist / Ei mõtle / Ultra. Ultra kasutab hosti, et ühendada mitu modelit ja määrata nende rollid → paralleelne vastused → ühendamine. Kõik seadmed on DSH modeli menüüs, kus saab otsustada paremini kui kliki.

## Eesmärgid

- Arutelu sild: sooritab modeli arutelu.efforts, reaalne vaade on välja toodetud, 4 liigutust, 3-värvine gradus, stardust partiklid ja 4 efekti, automaatne dekoratiivne režiim
- Kolm kiirusti: Kiireim režiim sisestab service_tier="fast" valitud TeamoRouter GPT-sidest vaid loopback-välimus; Vähem/Ei mõtle tõesti vähendab arvutusväärtust ja lisab käsitsi käsitsi kohustusi
- Ei mõtle: iga-agenti tööriistade restringeerimine piirab kirjutamise, web_search ja web_fetch, tagasi tagasipidamisel
- Ultra: Käivitab üles kohustusi → osad töötavad paralleelselt → modereerib ühendab, kasutades vahetust, 10-minuti küllak, tööriistade kutsu läbiviimine ja Agent Teams integreerimine
- Auto-kiirustatud menüü (240 px kuni min(440 px, 92vw)); kuus täiendavat host kanalit, et ükski ebaõnnestumine ei eemalda kontrollide

## Kiire algus

Installeeri `dsh-effort-slider-pro` DSH plugin panelist või kasuta `install.cmd` / `install-profile.ps1`.
Püsti reaalsuse või kiiruse sildi komposiitoris menüüs; vajuta paremalt klõpsuga reaalsuse sildi (600 ms pikkuslik kliki / Shift+F10) ja vali vaateväärtused.
Sidebar "Rohkem" → "Gruppide arutelu" seadistab aktiveerimise, pakutud arutluse, suuruse (normaalselt 2–20 / kõrvalt 2–6) ja täpsuse; muudatused rakenduvad ilma uuesti käivitamata.

## Nõuded

DeepSeek Harness põhjendatud töölaadest, mis toetab reaalsuse võimekust; Kiireim režiim nõuab valitud TeamoRouter GPT-i ja loodud loopback proxy.

## Märkused

- Loost kahel MIT tööst: dsh-codex-effort-slider 2.0.4 ja dsh-think-speed 1.11.0, vaata NOTICE ja CONTRIBUTORS.md.
- Kui arutluses toimub ebaõnnestumine, tagasi tuleb ofitsiaalne strahv, nii et kasutaja saab alati vastust.

## Litsents ja krediidid

[MIT](../../../LICENSE); liitunud kahel MIT projektist, vaata NOTICE ja CONTRIBUTORS.md.

---

Täiendava teabe, ekraanilõpe ja täieliku dokumentaatsiooni saamiseks [Kinnakeelne lihtsustatud lugemine](../../../README.md)

