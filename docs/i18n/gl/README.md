[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Deslizador de razonamento, 5 niveis de velocidade e discusión Ultra

Xenhado o build mellorado (3.0.0) do deslizador de razonamento de estilo Codex e un control de velocidade realmente efectivo en cinco niveis: Estándar / Modo Rápido (niveis rápidos nativos) / Menos Razonamento / Non Razonamento / Ultra. O Ultra ten o host orquestando múltiples modelos con asignación de roles → respostas paralelas → síntese. Todos os controles están no menú do modelo DSH, coas opcións de configuración ao clicar con o botón direito.

## Características

- Deslizador de razonamento: adapta ao esforzo de razonamento do modelo, vista en tempo real na versión lanzada, 4 sensacións de arrastre, 3 gradientes de cor, partículas de estrela e 4 efectos, modo decorativo automático
- Cinc niveis de velocidade: o Modo Rápido inyecta service_tier="fast" para GPTs autorizados no TeamoRouter mediante un proxy exclusivo de loopback; Menos/Non Razonamento reduc preto do esforzo e inyecta orçamentos de prompt/ferramentas
- Non Razonamento: os limites rígidos das ferramentas nos agentes se restrinxen a escribir / web_search / web_fetch, restituídos imediatamente ao sair
- Ultra: o líder asigna tarefas → os membros realizan paralelamente → o moderador realiza síntese, con substitución de fallo, 10 minutos de espera, paso directo das chamadas a ferramentas e integración de Agent Teams
- Menú de tamaño automático (240 px a min(440 px, 92vw)); seis canles de hospede independente para que ningún fallo individual elimine os controles

## Comezo rápido

Instalar `dsh-effort-slider-pro` no panel do plugin DSH ou usar `install.cmd` / `install-profile.ps1`
Arrastra o deslizador de razonamento ou velocidade no menú do modelo do compositor; make un clic direito no deslizador de razonamento (premido de 600 ms / Shift+F10) para configuracións de apariencia
Barra lateral Mais → Discusión por grupo configura a actividade, discusión forzada, tamaño (normal 2–20 / precisión alta 2–6) e precisión; as modificacións aplican sen reiniciar

## Requisitos

DeepSeek Harness de escritorio con un modelo capaz de razonar; o modo rápido requere GPTs whitelisted no TeamoRouter e o proximo local de bucle

## Notas

- Compilado a partir de dous traballos MIT: dsh-codex-effort-slider 2.0.4 e dsh-think-speed 1.11.0, vea NOTICE e CONTRIBUTORS.md
- Cualquera fallo na discusión se atopa no fluxo oficial para que o usuario sempre obteña unha resposta

## Licencias e créditos

[MIT](../../../LICENSE); combinado de dous proyectos MIT, vea NOTICE e CONTRIBUTORS.md

---

Para máis detalles, capturas de pantalla e documentación completa, consulte o [Completo README en chino simplificado](../../../README.md)

