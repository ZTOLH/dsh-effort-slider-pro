[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Italiano** · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — cursore, 5 velocità e discussione Ultra

Build potenziata unificata (3.0.0) del cursore dello sforzo in stile Codex e di cinque velocità realmente efficaci: Standard / Fast Mode (tier rapido nativo) / Meno ragionamento / Nessun ragionamento / Ultra. Ultra fa orchestrare al host più modelli con «divisione ruoli → risposte parallele → sintesi». Tutti i controlli sono nel menu modelli del DSH, impostazioni con tasto destro.

## Funzionalità principali

- Cursore adattato a reasoning.efforts, anteprima durante il trascinamento e commit al rilascio, 4 sensazioni, gradienti a 3 colori, polvere stellare e 4 effetti, modalità Auto decorativa
- Cinque velocità: Fast Mode inietta service_tier="fast" per i GPT TeamoRouter in whitelist tramite proxy loopback; Meno/Nessun ragionamento abbassano davvero il livello e iniettano prompt/budget strumenti
- Nessun ragionamento: tools.restrict per agente limita gli strumenti a write / web_search / web_fetch, ripristinati all'uscita
- Ultra: Lead assegna i compiti → membri in parallelo → moderatore sintetizza, con sostituzione sui fallimenti, cooldown di 10 min, passaggio delle chiamate agli strumenti e integrazione Agent Teams
- Menu a larghezza automatica (240 px fino a min(440 px, 92vw)); sei canali host indipendenti, un guasto non nasconde mai i controlli

## Avvio rapido

Installa `dsh-effort-slider-pro` dal pannello plugin di DSH oppure usa `install.cmd` / `install-profile.ps1`.
Trascina i cursori nel menu modelli del campo di immissione; tasto destro sul cursore del ragionamento (pressione lunga 600 ms / Shift+F10) per l'aspetto.
Barra laterale Altro → Discussione di gruppo configura abilitazione, discussione forzata, dimensione (normale 2–20 / alta precisione 2–6) e precisione; senza riavvio.

## Requisiti

DeepSeek Harness Desktop con modello che supporti livelli di ragionamento; Fast Mode richiede GPT TeamoRouter in whitelist e proxy loopback locale.

## Note

- Unisce due progetti MIT: dsh-codex-effort-slider 2.0.4 e dsh-think-speed 1.11.0, vedi NOTICE e CONTRIBUTORS.md.
- Qualsiasi errore nella discussione rientra nel flusso ufficiale: la risposta è sempre garantita.

## Licenza e crediti

[MIT](LICENSE); unione di due progetti MIT, vedi NOTICE e CONTRIBUTORS.md.

---

Per dettagli completi, screenshot e note tecniche, consultare [Documentazione completa in cinese](README.md)
