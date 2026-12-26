[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · **Suomi** · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

[MIT](LICENSE); yhdistetty kahdesta MIT-projektista, katso NOTICE ja CONTRIBUTORS.md.

---

Kaikki yksityiskohdat, kuvakaappaukset ja tekniset muistiinpanot löytyvät tiedostosta [Täydellinen kiinankielinen dokumentaatio](README.md)

