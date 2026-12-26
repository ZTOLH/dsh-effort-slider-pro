[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Päättelyliukusäädin, 5 nopeustilaa ja Ultra-keskustelu

Yhdistetty parannettu koontiversio (3.0.0) Codex-tyylisestä päättelyliukusäätimestä ja todella toimivasta viisitasoisesta nopeudensäädöstä: Standard / Fast Mode (natiivi nopea taso) / Less Thinking / No Thinking / Ultra. Ultra antaa isäntäohjelman orkestroida useita malleja roolijaolla → rinnakkaisilla vastauksilla → yhdistämisellä. Kaikki säädöt ovat DSH-mallivalikossa oikean napsautuksen ulkoasuasetuksineen.

## Pääominaisuudet

- Päättelyliukusäädin: mukautuu mallin reasoning.effortsiin, reaaliaikainen esikatselu vahvistuu vapautettaessa, 4 vedon tuntumaa, 3-väriliukumat, tähtipöly ja 4 tehostetta, Auto-koristetila
- Viisi nopeustasoa: Fast Mode syöttää service_tier="fast" sallituille TeamoRouter GPT:ille loopback-only-välityspalvelimen kautta; Less/No Thinking madaltaa todella panosta ja syöttää kehotteita/työkalubudjetteja
- No Thinking: per-agent tools.restrict rajaa työkalut tiukasti write / web_search / web_fetch -toimintoihin, palautuu heti poistuttaessa
- Ultra: Lead jakaa tehtävät → jäsenet rinnakkain → moderaattori yhdistää, varakorvauksella, 10 minuutin cooldownilla, työkalukutsujen läpiviennillä ja Agent Teams -integraatiolla
- Automaattisesti kokoutuva valikko (240 px → min(440 px, 92vw)); kuusi riippumatonta isäntäkanaltaa, joten yksittäinen virhe ei koskaan poista säätimiä

## Pikakäynnistys

Asenna `dsh-effort-slider-pro` DSH-liitännäispaneelista tai käytä `install.cmd` / `install-profile.ps1`.
Vedä päättely- tai nopeusliukusäädintä kirjoittajan mallivalikossa; oikeaksi napsauta päättelyliukusäädintä (600 ms pitkä painallus / Shift+F10) ulkoasuasetuksia varten.
Sivupaneeli Lisää → Ryhmäkeskustelu säätää käyttöönoton, pakollisen keskustelun, koon (normaali 2–20 / korkea tarkkuus 2–6) ja tarkkuuden; muutokset tulevat voimaan ilman uudelleenkäynnistystä.

## Järjestelmävaatimukset

DeepSeek Harness Desktop päättelyä tukevalla mallilla; Fast Mode vaatii sallitut TeamoRouter GPT:t ja paikallisen loopback-välityspalvelimen.

## Huomautukset

- Rakennettu yhdistämällä kaksi MIT-teosta: dsh-codex-effort-slider 2.0.4 ja dsh-think-speed 1.11.0, katso NOTICE ja CONTRIBUTORS.md.
- Keskustelun mikä tahansa virhe palautuu viralliseen suoraan, joten käyttäjä saa aina vastauksen.

## Lisenssi ja kiitokset

[MIT](../../../LICENSE); yhdistetty kahdesta MIT-projektista, katso NOTICE ja CONTRIBUTORS.md.

---

Kaikki yksityiskohdat, kuvakaappaukset ja tekniset muistiinpanot löytyvät tiedostosta [Täydellinen kiinankielinen dokumentaatio](../../../README.md)

