[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro – arutlusliugur, 5 kiirusrežiimi ja ultra-arutelu

Codexi stiilis arutlusliuguri täiustatud konstruktsioon (3.0.0) ja tõeliselt tõhus viietasemeline kiiruse reguleerimine on ühendatud: standardne / kiire režiim (natiivne kiire tasand) / vähem mõtlemist / mõtlemisvabadus / ultra. Ultra laseb hostil korraldada mitu mudelit rollide määramisega → paralleelsed vastused → süntees. Kõik juhtelemendid asuvad DSH mudeli menüüs koos paremklõpsu välimuse sätetega.

## Eesmärgid

- Arutlusliugur: kohandub mudeli arutluskäiguga. jõupingutused, reaalajas eelvaade vabastamisel, 4 lohistamist, 3-värviline gradient, tähetolmu osakesed ja 4 efekti, automaatne dekoratiivrežiim
- Viis kiirustaset: kiirrežiim sisestab lubatud loendisse kantud TeamoRouteri GPT-dele service_tier="fast" ainult loopback-puhverserveri kaudu; Vähem/ei mõtle, vähendage tõeliselt pingutust ja lisage juhiseid/tööriistade eelarvet
- Ei mingit mõtlemist: agendipõhised tools.restrict hard-limits tööriistad kirjutamiseks / web_search / web_fetch, taastatakse kohe pärast väljumist
- Ultra: juht määrab ülesanded → liikmed paralleelselt → moderaator sünteesib koos varuasenduste, 10-minutilise jahutusperioodi, tööriistakõne läbipääsu ja agentmeeskondade integreerimisega
- Suuruse automaatse muutmise menüü (240 px kuni min (440 px, 92vw)); kuus sõltumatut hostikanalit, nii et ükski rike ei eemalda kunagi juhtnuppe

## Kiire algus

Installige `dsh-effort-slider-pro` DSH pistikprogrammide paneelilt või kasutage `install.cmd` / `install-profile.ps1`.
Lohistage helilooja mudelimenüüs arutluskäiku või kiiruse liugurit; Paremklõpsake arutluskäigu liugurit (600 ms pikalt vajutades / Shift+F10), et näha välimuse sätteid.
Külgriba Veel → Rühmavestlus konfigureerib lubamise, sunnitud arutelu, suuruse (tavaline 2–20 / kõrge täpsusega 2–6) ja täpsuse; muudatused rakenduvad ilma taaskäivituseta.

## Nõuded

Arutlusvõimelise mudeliga DeepSeek Harnessi töölaud; Kiirrežiim nõuab valgesse loendisse kantud TeamoRouteri GPT-sid ja kohalikku loopback-puhverserverit.

## Märkused

- Loodud kahe MIT-i teose liitmisel: dsh-codex-effort-slider 2.0.4 ja dsh-think-speed 1.11.0, vt MÄRKUS ja CONTRIBUTORS.md.
- Iga arutelu ebaõnnestumine langeb tagasi ametlikku voogu, nii et kasutaja saab alati vastuse.

## Litsents ja krediidid

[MIT](../../../LICENSE); ühendatud kahest MIT-i projektist, vt NOTICE ja CONTRIBUTORS.md.

---

Täiendava teabe, ekraanilõpe ja täieliku dokumentaatsiooni saamiseks [Kinnakeelne lihtsustatud lugemine](../../../README.md)

