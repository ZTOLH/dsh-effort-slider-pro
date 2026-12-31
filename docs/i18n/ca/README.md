[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 modes de velocitat i ultra discussió

Construcció millorada (3.0.0) del deslizador de raonament d'estil Codex i un control de velocitat de cinc nivells realment efectiu: Standard / Fast Mode (nivell ràpid natiu) / Less Thinking / No Thinking / Ultra. Ultra fa que l'amfitrió orquestri múltiples models amb assignació de rols → respostes paral·leles → síntesi. Tots els controls viuen en el menú model DSH amb configuracions d'aparença amb clic dret.

## Característiques

- Deslizador de raonament: s'adapta als esforços de raonació del model, vista prèvia en viu comprometuda al llançament, 4 sensacions de arrastre, gradients de 3 colors, partícules de pols estel·lar i 4 efectes, mode decoratiu automàtic
- Cinc nivells de velocitat: El mode ràpid injecta service_tier="fast" per als GPTs TeamoRouter de la llista blanca a través d'un proxy només de loopback; Menys/No pensar realment menor esforç i injectar indicacions / pressupostos d'eines
- No pensar: per-agent tools.restrict hard-limits tools to write / web_search / web_fetch, restaurat immediatament en sortir
- Ultra: El líder assigna tasques → membres en paral·lel → el moderador sintetiza, amb substitució de reserva, temps de refredament de 10 minuts, pas a través d'instruments i integració dels equips d'agents
- Menú de dimensionament automàtic (240 px a min ((440 px, 92vw)); sis canals d'amfitrió independents per tal que qualsevol fallida única mai elimina els controls

## Un començament ràpid

Instal·lar `dsh-effort-slider-pro` des del panell de plugins DSH, o utilitzar `install.cmd` / `install-profile.ps1`.
Arrossegueu el deslizador de raons o velocitat al menú del model del compositor; fes clic dret sobre el deslizament de raons (600 ms premeu llarg / Shift + F10) per a la configuració d'aparença.
Barra lateral Més → Configuracions de discussió en grup habilitar, discussió forçada, mida (normal 2 ⁇ 20 / alta precisió 2 ⁇ 6) i precisió; els canvis s'apliquen sense reiniciar.

## Requisits

DeepSeek Harness desktop amb un model capaç de raonar; El mode ràpid requereix GPTs TeamoRouter i el proxy local de loopback.

## Notes

- Construït mitjançant la fusió de dues obres del MIT: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, vegi NOTICE i CONTRIBUTORS.md.
- Qualsevol fracàs en la discussió torna al flux oficial, de manera que l'usuari sempre rep una resposta.

## Licència i crèdits

[MIT](../../../LICENSE); fusionat de dos projectes del MIT, vegeu NOTICE i CONTRIBUTORS.md.

---

Per més detalls, captures d'escrí i documentació completa, consulteu el [Completa lectura simplificada xinesa](../../../README.md)

