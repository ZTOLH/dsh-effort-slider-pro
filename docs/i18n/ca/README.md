[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Deslitzador de raonament, 5 modes de velocitat i discussió Ultra

Integrat una versió millorada (3.0.0) del deslitzador de raonament en estil Codex i un control de velocitat realment efectiu en cinc nivells: Estàndard / Mode Ràpid (nivell ràpid natiu) / Menys Raonament / Sense Raonament / Ultra. En Ultra, l'host coordina múltiples models amb assignació de paper → respostes paral·leles → síntesi. Tots els controls es troben al menú del model de DSH amb opcions d'ajust al fer clic amb el botó dret.

## Característiques

- Deslitzador de raonament: s'adapta a l'esforç de raonament del model, visualització en temps real incorporada en la versió lliure, 4 sensacions de deslitzat, gradients de 3 colors, partícules de stardust i 4 efectes, mode decoratiu automàtic
- Cinc nivells de velocitat: el Mode Ràpid injecta service_tier="fast" per a GPTs autoritzats al TeamoRouter mitjançant un proxy exclusiu de loopback; Menys/Sense Raonament reduïx genuinament l'esforç i injecta budgets d'ordres/unes
- Sense Raonament: els límits d'accés a eines per agent es limiten a escriure / web_search / web_fetch, i es restitueixen immediatament al sortir
- Ultra: l'agent líder assigna tasques → els membres les realitzen en paral·lel → el moderador síntesis, amb substitució de contingut, refresc de 10 minuts, passatge d'execució d'eines i integració amb Agent Teams
- Menú amb auto-ajustament (240 px a min(440 px, 92vw)); sis canals independents de servidor perquè cap falla individual elimini els controls

## Un començament ràpid

Instal·la `dsh-effort-slider-pro` des del panel de plugins DSH, o utilitza `install.cmd` / `install-profile.ps1`.
Tira el slider de raonament o velocitat al menú del model del compositor; fa un clic dret al slider de raonament (pressió llarga de 600 ms / Shift+F10) per configurar l'aparença.
Sidebar Més → Discussió grupal configura l'activació, discussió forçada, mida (normal 2–20 / precisió elevada 2–6) i precisió; les modificacions es fan sense reiniciar.

## Requisits

DeepSeek Harness per a desktop amb un model capaç de raonar; el mode ràpid requereix GPTs whitelisted del TeamoRouter i el proxy local de bucle.

## Notes

- Construït integrant dos treballs MIT: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, veure NOTICE i CONTRIBUTORS.md.
- Quan hi ha un error en la discussió es torna a l'escàndol oficial perquè l'usuari sempre obtengui una resposta.

## Licència i crèdits

[MIT](../../../LICENSE); integrat des de dos projectes MIT, veure NOTICE i CONTRIBUTORS.md.

---

Per més detalls, captures d'escrí i documentació completa, consulteu el [Completa lectura simplificada xinesa](../../../README.md)

