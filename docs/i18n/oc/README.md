[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Reasoning Slider, 5 Speed Modes & Ultra Discussion

La version melhorada fusionada (3.0.0) del cursor de rasonament d'estil Codex e un contraròtle de velocitat a cinc nivèls vertadièrament eficaç: mòde estandard / rapid (nivèl rapid natiu) / Mens de pensada / Pas de pensada / Ultra. Ultra a l'òste orquestrat de modèls multiples amb assignacion de ròtle → responsas parallèlas → sintèsi. Totes los contraròtles vivon dins lo menú del modèl DSH amb los paramètres d'aparéncia del clic drech.

## Caracteristicas

- Cursor de rasonament: s'adapta als esfòrces de rasonament del modèl, apercebut en dirècte engatjat a la sortida, 4 sensacions d'arrossegament, de degradats de 3 colors, particulas de posca estelada e 4 efièches, mòde decoratiu automatic
- Cinc nivèls de velocitat: Lo mòde rapid injecta service_tier="fast" pels GPTs TeamoRouter listats en lista blanca via un proxy de loopback-only; Mens/Pas de pensar redusís vertadièrament l'esfòrç e injecta de budgèts d'invitacions/aisinas
- Pas de pensar: per-agent tools.restrict hard-limits tools to write / web_search / web_fetch, restaurat immediatament a la sortida
- Ultra: Lead assigna de prètzfaches → membres en parallèl → lo moderator sintetiza, amb substitucion de retorn, un temps de refregiment de 10 minutas, passatge d'apèl d'aisinas e integracion d'Equipas d'Agents
- Menú d'autodimension (240 px a min(440 px, 92vw)); sièis canals d'òste independents per que tota fracassa sola suprimís pas jamai los contraròtles

## Començament rapid

Installatz `dsh-effort-slider-pro` dempuèi lo panèl d'ensambladors DSH, o utilizatz `install.cmd` / `install-profile.ps1`.
Arrossegatz lo cursor de rasonament o de velocitat dins lo menú modèl del compositor; clicatz amb lo boton drech sul cursor de rasonament (600 ms de pression longa / Maj+F10) pels paramètres d'aparéncia.
Barra laterala Mai → Discussion de grop configura l'activacion, la discussion forçada, la talha (normala 2–20 / nauta precision 2–6) e la precision; las modificacions s'aplican sens reaviada.

## Requèstas

Burèu DeepSeek Harness amb un modèl capable de rasonament; Lo mòde rapid demanda de GPTs de TeamoRouter en lista blanca e lo mandatari local de bucle de retorn.

## Notas

- Bastit en fusionant doas òbras MIT: dsh-codex-effort-slider 2.0.4 e dsh-think-speed 1.11.0, veire NOTICE e CONTRIBUTORS.md.
- Tot fracàs dins la discussion torna al flux oficial per que l'utilizaire obtenga totjorn una responsa.

## Licéncia e credits

[MIT](../../../LICENSE); fusionat a partir de dos projèctes MIT, veire NOTICE e CONTRIBUTORS.md.

---

Per mai de detalhs, caps d'escrans e documentacion complèta, véder lo [Completa README chinesa simplificada](../../../README.md)

