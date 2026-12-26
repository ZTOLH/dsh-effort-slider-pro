[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · **Nederlands** · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Redeneerschuif, 5 snelheidsmodi & Ultra-discussie

Samengevoegde verbeterde build (3.0.0) van de Codex-stijl redeneerschuif en werkelijk effectieve vijfniveaus-snelheidsregeling: Standard / Fast Mode (native snelle tier) / Less Thinking / No Thinking / Ultra. Ultra laat de host meerdere modellen orkestreren met roltoewijzing → parallelle antwoorden → synthese. Alle bediening bevindt zich in het DSH-modelmenu met rechtsklik-weergave-instellingen.

## Belangrijkste functies

- Redeneerschuif: past zich aan aan reasoning.efforts van het model, live voorbeeld vastgelegd bij loslaten, 4 sleepgevoelens, 3-kleurenverlopen, sterrenstofdeeltjes en 4 effecten, Auto-decoratiemodus
- Vijf snelheidsniveaus: Fast Mode injecteert service_tier="fast" voor whitelisted TeamoRouter GPT's via een loopback-only proxy; Less/No Thinking verlaagt echt de inspanning en injecteert prompts/toolbudgetten
- No Thinking: per-agent tools.restrict beperkt tools hard tot write / web_search / web_fetch, direct hersteld bij verlaten
- Ultra: Lead wijst taken toe → leden parallel → moderator sinthetiseert, met vervangingsback-up, 10 minuten cooldown, doorgeven van tool-aanroepen en Agent Teams-integratie
- Automatisch formaatmenu (240 px tot min(440 px, 92vw)); zes onafhankelijke hostkanalen zodat één enkele fout nooit de bediening verwijdert

## Snel aan de slag

Installeer `dsh-effort-slider-pro` via het DSH-pluginpaneel, of gebruik `install.cmd` / `install-profile.ps1`.
Sleep de redeneer- of snelheidsschfuif in het modelmenu van de composer; rechtsklik op de redeneerschuif (600 ms lang indrukken / Shift+F10) voor weergave-instellingen.
Zijbalk Meer → Groepsdiscussie stelt inschakelen, verplichte discussie, grootte (normaal 2–20 / hoge precisie 2–6) en precisie in; wijzigingen werken zonder herstart.

## Systeemvereisten

DeepSeek Harness Desktop met een model dat redenering ondersteunt; Fast Mode vereist whitelisted TeamoRouter GPT's en de lokale loopback-proxy.

## Opmerkingen

- Gebouwd door twee MIT-werken samen te voegen: dsh-codex-effort-slider 2.0.4 en dsh-think-speed 1.11.0, zie NOTICE en CONTRIBUTORS.md.
- Elke fout in de discussie valt terug naar de officiële stream zodat de gebruiker altijd antwoord krijgt.

## Licentie & bronvermelding

[MIT](LICENSE); samengevoegd uit twee MIT-projecten, zie NOTICE en CONTRIBUTORS.md.

---

Alle details, schermafbeeldingen en technische notities vindt u in [Volledige Chinese documentatie](README.md)

