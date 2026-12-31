[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 Speed Modes & Ultra Discussion

Constrúe unha versión mellorada (3.0.0) do control deslizante de razoamento estilo Codex e un controlador de velocidade realmente efectivo de cinco niveis: estándar / modo rápido (nivel rápido nativo) / menos pensamento / sen pensar / ultra. Ultra ten o anfitrión orquestrar múltiples modelos con asignación de roles → respostas paralelas → síntese. Todos os controles viven no menú modelo DSH con configuracións de aparición de clic dereito.

## Características

- Deslizador de razoamento: Adapta-se aos esforzos de razoamento do modelo, previsualización en directo comprometida á liberación, 4 sensacións de arrastre, gradientes de 3 cores, partículas de po estelar e 4 efectos, modo decorativo automático
- Cinco niveis de velocidade: o modo rápido inxecta service_tier="fast" para os GPTs TeamoRouter listados en branco a través dun proxy só de loopback; Menos/Non pensar realmente menor esforzo e inxectar solicitudes / orzamentos de ferramentas
- Non pensar: ferramentas por axente. restrinxir as ferramentas de límites duros para escribir / web_search / web_fetch, restauradas inmediatamente á saída
- Ultra: Lead asigna tarefas → membros en paralelo → moderador sintetiza, con substitución de fallback, cooldown de 10 minutos, paso a través da chamada de ferramentas e integración dos equipos de axentes
- Menú de tamaño automático (240 px a min ((440 px, 92vw)); seis canles host independentes para que calquera fallo único nunca elimine os controis

## Comezo rápido

Instala `dsh-effort-slider-pro` desde o panel de complementos DSH, ou usa `install.cmd` / `install-profile.ps1`.
Arrastre o control deslizante de razonamento ou velocidade no menú do modelo do compositor; fai clic co botón dereito sobre o control deslizable de razonamiento (600 ms pulsación prolongada / Shift + F10) para axustes de aparencia.
A barra lateral máis → Configuracións de discusión en grupo habilitadas, discusión forzada, tamaño (normal 2 ⁇ 20 / alta precisión 2 ⁇ 6) e precisión; os cambios aplícanse sen reiniciar.

## Requisitos

O escritorio DeepSeek Harness cun modelo capaz de raciocinio; o modo rápido require GPTs TeamoRouter listados en branco e o proxy local loopback.

## Notas

- Construído mediante a fusión de dous traballos do MIT: dsh-codex-effort-slider 2.0.4 e dsh-think-speed 1.11.0, véxase NOTICE e CONTRIBUTORS.md.
- Calquera fallo na discusión recae no fluxo oficial para que o usuario sempre teña unha resposta.

## Licencias e créditos

[MIT](../../../LICENSE); fusionado a partir de dous proxectos do MIT, véxase NOTICE e CONTRIBUTORS.md.

---

Para máis detalles, capturas de pantalla e documentación completa, consulte o [Completo README en chino simplificado](../../../README.md)

