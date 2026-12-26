[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · **Deutsch** · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

[MIT](../../../LICENSE); Zusammenführung zweier MIT-Projekte, siehe NOTICE und CONTRIBUTORS.md.

---

Alle Details, Screenshots und technische Hinweise finden Sie in [Vollständige chinesische Dokumentation](../../../README.md)
