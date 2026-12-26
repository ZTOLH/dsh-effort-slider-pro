[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Deslizador + 5 Velocidades + Grupo Ultra

Version kombinada i mejorada (3.0.0) del deslizador estilo Codex i 5 niveles de velocidad reales: Estandar / Fast Mode / Menos Pensamiento / Sin Pensamiento / Ultra. Ultra llama a varios modelos «repartir → responder → sintetizar»; todo en el menu del modelo, klik derecho abre ajustes.

## Karakteristikas

- Deslizador adaptativo a reasoning.efforts, previsualisa al arrastrar, 4 sensaciones, 3 kolores, partikulas i efektos, modo Auto
- 5 velocidades: Fast Mode inyeksa service_tier="fast" via proxy loopback para TeamoRouter GPT; Menos/Sin Pensamiento reducen nivel i herramientas
- Sin Pensamiento: tools.restrict por agente korta la lista a write / web_search / web_fetch, se restora al salir
- Ultra: Lead reparte → miembros en paralelo → moderador sintetiza, kon reposision, enfriamiento 10 min i ekipo de agentes
- Ancho adaptativo (240 px a min(440 px, 92vw)); 6 kanales independientes, ningun fallo afekta los kontroles

## Empieso Rapido

Instalar `dsh-effort-slider-pro` en el panel DSH o usar `install.cmd` / `install-profile.ps1` del repo.
Arrastrar deslizador de razonamiento o velocidad en el menu del modelo; klik derecho (600 ms / Shift+F10) abre apariensia.
En 「更多 → 小组讨论」 se konfigura aktivasion, obligar, numero (2–20 / 2–6) i presision; kambio inmediato sin reabrir.

## Rekizitos

DeepSeek Harness Desktop i modelo kon nivel de razonamiento; Fast Mode requiere TeamoRouter GPT i proxy loopback.

## Notas

- Ambos upstream son MIT: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, ver NOTICE i CONTRIBUTORS.md.
- Si falla cualquier etapa del grupo se buelve al flujo ofisial; el usuario siempre resive respuesta.

## Lisensia i Rekonosimiento

[MIT](../../../LICENSE); fusion de dos obras MIT, ver NOTICE i CONTRIBUTORS.md.

---

Para mas detalyos, imajes i dokumentasion kompleta, mirar el [README Kompleto en Chino Simplifikado](../../../README.md)

