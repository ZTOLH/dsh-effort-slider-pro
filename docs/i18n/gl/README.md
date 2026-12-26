[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Dsh-effort-slider-pro ⁇ Razonamento Slider, 5 modos de velocidade & Ultra Discussion

Combinado con unha construción mellorada (3.0.0) do deslizador de razonamento estilo Codex e un control de velocidade realmente eficaz de cinco niveis: Modo estándar / rápido (nivel rápido nativo) / menos pensamento / ningún pensamento / Ultra. Ultra ten o host orquestar múltiples modelos con asignación de roles → respostas paralelas → síntese. Todos os controles viven no menú do modelo DSH con configuracións de aspecto clicando dereito.

## Características

- Deslizador de razonamento: adapta ao razoamento do modelo.esforzos, vista previa en directo realizada no lanzamento, 4 sensacións de arrasto, gradientes de 3 cores, partículas de po estelar e 4 efectos, modo decorativo automático
- Cinco niveis de velocidade: o modo rápido inyecta service_tier="fast" para os GPTs da TeamoRouter en lista branca a través dun proxy só para loopback; Menos/Nunca pensar realmente menor esforzo e inxectar solicitudes/orquivos de ferramentas
- Non pensar: ferramentas por axente.restrict hard-limits ferramentas para escribir / web_search / web_fetch, restaurado inmediatamente na saída
- Ultra: Lead asigna tarefas → membros en paralelo → sintetizan moderadores, con substituto de fallback, refrigeración de 10 minutos, paso de chamada a través da ferramenta e integración de equipos de axentes
- Menú de tamaño automático (240 px a min(440 px, 92vw)); seis canais host independentes para que calquera falla única nunca elimine os controles

## Comezo rápido

Instala `dsh-effort-slider-pro` do panel de plugins DSH ou use `install.cmd` / `install-profile.ps1`.
Arraste o deslizador de razonamento ou velocidade no menú do modelo do compositor; fai clic dereito no deslizador (600 ms long-press / Shift+F10) para as configuracións da aparencia.
Barras laterais Máis → Configuracións de discusión en grupo habilitan, discución forzada, tamaño (normal 2 ⁇ 20 / alta precisión 2 ⁇ 6) e precisión; os cambios aplican sen reiniciar.

## Requisitos

DeepSeek Harness desktop con un modelo capaz de razonar; o modo rápido require GPTs de TeamoRouter en lista blanca e o proxy local de loopback.

## Notas

- Construído mediante a fusión de dous traballos do MIT: dsh-codex-effort-slider 2.0.4 e dsh-think-speed 1.11.0, ver NOTICE e CONTRIBUTORS.md.
- Calquera fallo na discusión vai á corrente oficial para que o usuario sempre teña unha resposta.

## Licencias e créditos

[MIT](../../../LICENSE); fundido a partir de dous proxectos do MIT, ver NOTICE e CONTRIBUTORS.md.

---

Para máis detalles, capturas de pantalla e documentación completa, consulte o [Completo README en chino simplificado](../../../README.md)

