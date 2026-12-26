[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · **Dansk** · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Ræsonneringsskyder, 5 hastighedstilstande og Ultra-diskussion

Sammensat forbedret build (3.0.0) af Codex-stil ræsonneringsskyder og reel femtrins hastighedsstyring: Standard / Fast Mode (indbygget hurtigt lag) / Less Thinking / No Thinking / Ultra. Ultra lader værten orkestrere flere modeller med rolletildeling → parallelle svar → sammenfatning. Alle kontroller findes i DSH-modelmenuen med udseendeindstillinger via højreklik.

## Hovedfunktioner

- Ræsonneringsskyder: tilpasser sig modellens reasoning.efforts, live-forhåndsvisning bekræftes ved slip, 4 trækfølelser, 3-farvegradienter, stjernestøv og 4 effekter, dekorativ Auto-tilstand
- Fem hastighedsniveauer: Fast Mode indsprøjter service_tier="fast" for hvidlistede TeamoRouter GPT'er via loopback-only-proxy; Less/No Thinking sænker reelt indsatsen og indsprøjter prompter/værktøjsbudgetter
- No Thinking: per-agent tools.restrict begrænser hårdt værktøjerne til write / web_search / web_fetch, gendannes straks ved udgang
- Ultra: Lead tildeler opgaver → medlemmer parallelt → moderator sammenfatter, med reserveudskiftning, 10 minutters cooldown, gennemladning af værktøjskald og Agent Teams-integration
- Menu med automatisk størrelse (240 px til min(440 px, 92vw)); seks uafhængige værtskanaler så et enkelt fejl aldrig fjerner kontrollerne

## Hurtig start

Installér `dsh-effort-slider-pro` fra DSH-pluginpanelet, eller brug `install.cmd` / `install-profile.ps1`.
Træk ræsonnerings- eller hastighedsskyderen i kompositørens modelmenu; højreklik på ræsonneringsskyderen (600 ms langtryk / Shift+F10) for udseendeindstillinger.
Sidepanel Mere → Gruppediskussion indstiller aktivering, tvungen diskussion, størrelse (normal 2–20 / høj præcision 2–6) og præcision; ændringer gælder uden genstart.

## Systemkrav

DeepSeek Harness Desktop med en model der understøtter ræsonnering; Fast Mode kræver hvidlistede TeamoRouter GPT'er og lokal loopback-proxy.

## Noter

- Bygget ved at sammensmelte to MIT-værker: dsh-codex-effort-slider 2.0.4 og dsh-think-speed 1.11.0, se NOTICE og CONTRIBUTORS.md.
- Ethvert fejl i diskussionen falder tilbage til officiel strøm, så brugeren altid får et svar.

## Licens og kreditering

[MIT](LICENSE); sammensat af to MIT-projekter, se NOTICE og CONTRIBUTORS.md.

---

Alle detaljer, skærmbilleder og tekniske noter finder du i [Fuld kinesisk dokumentation](README.md)

