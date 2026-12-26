[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Reasoning Slider, 5 Speed Modes & Ultra Discusion - I'm a Pro

Merged enhanced build (3.0.0) of the Codex-style reasoning slider and truly effective five-level speed control: Standard / Fast Mode (native fast tier) / Less Thinking / No Thinking/Ultra. Ultra has the host orchestrate multiple models with role assignment → parallel answers → synthesis. All controls live in the DSH model menu with right-click appearance settings.

## Функции

- Reasoning slider: adapts to the model's reasoning.efforts, live preview committed on release, 4 drag feels, 3-color gradients, stardust particles and 4 effects, Auto decorative mode
- Cinco niveles de velocidad: Fast Mode inyecta service_tier="fast" para TeamoRouter GPTs whitelisted via un loopback-only proxy; Less/No Thinking genuinely lower effort and inject prompts/tool budgets
- No Thinking: per-agent tools.restrict hard-limits tools to write / web_search / web _fetch, restored immediately on exit
- Ultra: Lead asuwa tarefa → miembros en paralelo → moderator sintetiza, con fallback sustitución, 10-minuto cooldown, tool-call passthrough y Agent Teams integración
- Auto-sizing menu (240 px to min(440px,92vw)); six independent host channels so any single failure never removes the controls

## Quick Start

Install `dsh-effort-slider-pro` from the DSH plugin panel, or use `install.cmd` / `install-profile.ps1`.
Дръжте слайдера за разсъждение или скорост в менюто на моделя композитора; щракнете с десним бутоном на слайдера за разсуждания (600 ms дълго-натискане / Shift + F10) за настройките на външния вид.
Sidebar More → Group Discussion конфигурирует разрешение, принудительную дискуссию, размер (нормальный 2–20 / высокая точность 2-6) и точность; изменения применяются без рестартов.

## Рекомендации

DeepSeek Harness desktop with a reasoning-capable model; Fast Mode requires whitelisted TeamoRouter GPTs and the local loopback proxy.

## Ноты

- Builded by merging two MIT works: dsh-codex-effort-slider 2.0.4 and dsh -think-speed 1.11.0, see NOTICE and CONTRIBUTORS.md.
- Any failure in the discussion falls back to the official stream so the user always gets a answer.

## Licence & Credits

[MIT](../../../LICENSE); merged from two MIT projects, see NOTICE and CONTRIBUTORS.md (en-US).

---

For more details, screenshots and full documentation, see the Detailed description of this page. [Simplified Chinese README](../../../README.md)

