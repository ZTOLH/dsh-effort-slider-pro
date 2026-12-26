[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Razonament Slider, 5 modes de velocitat & Ultra Discussion

La combinació de la construcció millorada (3.0.0) del slider de raons al estil Codex i el control de velocitat realment eficaç de cinc nivells: Mode estàndard / ràpid (nivel ràpid natiu) / menys pensament / no pensar / Ultra. Ultra té l'host orquestrar múltiples models amb assignament de papers → respostes paral·leles → síntesi. Tots els controls viuen en el menú model DSH amb ajustes d'aparició clic dret.

## Característiques

- Esborraixador de raons: s'adapta al raonsament del model.esforços, vista d'avant en directe realitzada a la sortida, 4 sensacions de resistència, gradients de 3 colors, partícules de pols estrellada i 4 efectes, mòd decoratiu automàtic
- Cinc nivells de velocitat: Mode ràpid injecta service_tier="fast" per a GPTs de TeamoRouter en llista blanca mitjançant un proxy només en loopback; Menys/No Pensar realment menor esforç i inyectar instruccions/budgets d'eines
- No pensar: per agents eines.restrictar les eines de límits dures per escriure / web_search / web_fetch, restaurat immediatament a la sortida
- Ultra: Lead atribueix tasques → membres en paral·lel → el moderador sintetiza, amb substitució de fallback, refrigeració de 10 minuts, pas per trucada a través d'eines i integració d'Equips d'Agents
- Menú automàtic (240 px a min(440 px, 92vw)); sis canals host independents per tal que qualsevol error únic mai elimini els controls

## Un començament ràpid

Installa `dsh-effort-slider-pro` des del panel de plugins DSH, o utilitza `install.cmd` / `install-profile.ps1`.
Arrègueu el slider de raons o velocitat en el menú del model del compositor; clicatz amb el botó dret en el slider (600 ms long-press / Shift+F10) per a les configuracions d'aparició.
Barra lateral Més → Configuracions de discurs en grup permet, discussió forçada, mida (normal 2 ⁇ 20 / alta precisió 2 ⁇ 6) i precisió; els canvis s' apliquen sense reiniciar.

## Requisits

DeepSeek Harness desktop amb un model capaç de racionalització; el Mode ràpid requereix GPTs TeamoRouter en llista blanca i el proxy local de loopback.

## Notes

- Construït mitjançant la fusió de dos treballs del MIT: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, veure NOTICE i CONTRIBUTORS.md.
- Qualsevol fracàs en la discussió torna al flux oficial per tal que l'usuari sempre obtingui una resposta.

## Licència i crèdits

[MIT](../../../LICENSE); fusionat de dos projectes del MIT, veus NOTICE i CONTRIBUTORS.md.

---

Per més detalls, captures d'escrí i documentació completa, consulteu el [Completa lectura simplificada xinesa](../../../README.md)

