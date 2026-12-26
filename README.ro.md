[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · **Română** · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Glisor de raționament, 5 moduri de viteză și discuție Ultra

Build îmbunătățit unit (3.0.0) al glisorului de raționament în stil Codex și al controlului cu adevărat eficient pe cinci niveluri: Standard / Fast Mode (nivel rapid nativ) / Less Thinking / No Thinking / Ultra. Ultra lasă gazda să orchestreze mai multe modele cu atribuire de roluri → răspunsuri paralele → sinteză. Toate controalele sunt în meniul de modele DSH cu setări de aspect prin click dreapta.

## Funcții principale

- Glisor de raționament: se adaptează la reasoning.efforts al modelului, previzualizare live confirmată la eliberare, 4 senzații, degradeuri în 3 culori, praf de stele și 4 efecte, mod decorativ Auto
- Cinci niveluri de viteză: Fast Mode injectează service_tier="fast" pentru GPT TeamoRouter permise printr-un proxy loopback-only; Less/No Thinking scad efectiv efortul și injectează prompte/bugete de instrumente
- No Thinking: tools.restrict per agent limitează strict instrumentele la write / web_search / web_fetch, restaurate imediat la ieșire
- Ultra: Lead atribuie sarcini → membrii în paralel → moderatorul sintetizează, cu înlocuire de rezervă, cooldown de 10 minute, trecerea apelurilor de instrumente și integrare Agent Teams
- Meniu cu dimensiune automată (240 px până la min(440 px, 92vw)); șase canale independente ale gazdei, astfel încât o singură eroare nu elimină niciodată controalele

## Pornire rapidă

Instalează `dsh-effort-slider-pro` din panoul de pluginuri DSH sau folosește `install.cmd` / `install-profile.ps1`.
Trage glisorul de raționament sau de viteză în meniul de modele al compozitorului; click dreapta pe glisorul de raționament (600 ms apăsare lungă / Shift+F10) pentru setări de aspect.
Bara laterală Mai mult → Discuție de grup configurează activarea, discuția obligatorie, dimensiunea (normal 2–20 / precizie ridicată 2–6) și precizia; modificările se aplică fără repornire.

## Cerințe de sistem

DeepSeek Harness Desktop cu un model care suportă raționament; Fast Mode necesită GPT TeamoRouter permise și proxy-ul local loopback.

## Note

- Construit prin combinarea a două lucrări MIT: dsh-codex-effort-slider 2.0.4 și dsh-think-speed 1.11.0, vezi NOTICE și CONTRIBUTORS.md.
- Orice eșec în discuție revine la fluxul oficial, astfel încât utilizatorul primește întotdeauna un răspuns.

## Licență și credite

[MIT](LICENSE); unit din două proiecte MIT, vezi NOTICE și CONTRIBUTORS.md.

---

Pentru detalii complete, capturi de ecran și note tehnice, consultați [Documentație completă în chineză](README.md)

