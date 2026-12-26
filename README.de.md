[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Regler, 5 Geschwindigkeiten & Ultra-Diskussion

Zusammengeführte Enhanced-Build (3.0.0) aus dem Codex-artigen Denkaufwandsregler und fünf tatsächlich wirksamen Geschwindigkeitsstufen: Standard / Fast Mode (nativer Fast-Tier) / Weniger Denken / Kein Denken / Ultra. Ultra lässt den Host mehrere Modelle nach «Rollenverteilung → parallele Antworten → Synthese» orchestrieren. Alle Bedienelemente sitzen im DSH-Modellmenü, Rechtsklick öffnet das Aussehen.

## Hauptfunktionen

- Denkregler passt sich an reasoning.efforts an, Vorschau beim Ziehen und Commit beim Loslassen, 4 Gefühle, 3-Farben-Verläufe, Sternenstaub und 4 Effekte, dekorativer Auto-Modus
- Fünf Stufen: Fast Mode setzt service_tier="fast" für freigeschaltete TeamoRouter-GPTs über einen Loopback-Proxy; Weniger/Kein Denken senken effektiv und injizieren Prompts/Werkzeugbudgets
- Kein Denken: per-agent tools.restrict beschränkt Werkzeuge hart auf write / web_search / web_fetch, beim Verlassen sofort aufgehoben
- Ultra: Lead verteilt → Mitglieder parallel → Moderator synthesiert, mit Ersatz bei Ausfall, 10-Min-Cooldown, Werkzeugaufruf-Durchreichung und Agent-Teams-Integration
- Auto-Menübreite (240 px bis min(440 px, 92vw)); sechs unabhängige Host-Kanäle, ein Ausfall entfernt nie die Bedienelemente

## Schnellstart

`dsh-effort-slider-pro` über das DSH-Plugin-Panel installieren oder `install.cmd` / `install-profile.ps1` nutzen.
Regler im Modellmenü des Eingabefelds ziehen; Rechtsklick auf den Denkregler (600 ms lang drücken / Shift+F10) für das Aussehen.
Seitenleiste Mehr → Gruppendiskussion: Aktivierung, erzwungene Diskussion, Größe (normal 2–20 / hochpräzise 2–6) und Präzision; ohne Neustart.

## Systemanforderungen

DeepSeek Harness Desktop mit modellseitiger Denkaufwandsunterstützung; Fast Mode erfordert freigeschaltete TeamoRouter-GPTs und lokalen Loopback-Proxy.

## Hinweise

- Vereint zwei MIT-Projekte: dsh-codex-effort-slider 2.0.4 und dsh-think-speed 1.11.0, siehe NOTICE und CONTRIBUTORS.md.
- Jeder Fehler in der Diskussion fällt auf den offiziellen Stream zurück — eine Antwort ist immer garantiert.

## Lizenz und Nachweise

[MIT](LICENSE); Zusammenführung zweier MIT-Projekte, siehe NOTICE und CONTRIBUTORS.md.

---

Alle Details, Screenshots und technische Hinweise finden Sie in [Vollständige chinesische Dokumentation](README.md)
