[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Reasoning Slider, 5 Speed Modes at Ultra Discussion

Pinagsamang pinahusay na build (3.0.0) ng Codex-style reasoning slider at tunay na epektibong limang antas na kontrol sa bilis: Standard / Fast Mode (native fast tier) / Less Thinking / No Thinking / Ultra. Pinapahintulutan ng Ultra ang host na mag-orchestrate ng maraming modelo na may role assignment → parallel answers → synthesis. Lahat ng kontrol ay nasa DSH model menu na may right-click appearance settings.

## Mga Pangunahing Tampok

- Reasoning slider: umaangkop sa reasoning.efforts ng modelo, live preview na nakakumpirma sa pagpapalabas, 4 drag feel, 3-color gradients, stardust particles at 4 effects, Auto decorative mode
- Limang antas ng bilis: nag-i-inject ang Fast Mode ng service_tier="fast" para sa whitelisted TeamoRouter GPT sa pamamagitan ng loopback-only proxy; ang Less/No Thinking ay tunay na nagpapababa ng effort at nag-i-inject ng prompts/tool budgets
- No Thinking: per-agent tools.restrict ay mahigpit na naglilimita ng tools sa write / web_search / web_fetch, agad na naibabalik sa paglabas
- Ultra: Lead ang nagbabahagi ng gawain → mga miyembrong sabay-sabay → moderator ang nag-synthesize, may fallback substitution, 10-minutong cooldown, tool-call passthrough at Agent Teams integration
- Auto-sizing menu (240 px hanggang min(440 px, 92vw)); anim na independiyenteng host channel kaya ang isang pagkabigo ay hindi kailanman nag-aalis ng mga kontrol

## Mabilis na Pagsisimula

I-install ang `dsh-effort-slider-pro` mula sa DSH plugin panel, o gamitin ang `install.cmd` / `install-profile.ps1`.
Hilahin ang reasoning o speed slider sa model menu ng composer; i-right click ang reasoning slider (600 ms long press / Shift+F10) para sa appearance settings.
Sidebar More → Group Discussion ay nagse-set ng enable, forced discussion, laki (normal 2–20 / high precision 2–6) at precision; nag-a-apply ang pagbabago nang walang restart.

## Mga Kinakailangan sa System

DeepSeek Harness Desktop na may reasoning-capable na modelo; kailangan ng whitelisted TeamoRouter GPT at lokal na loopback proxy para sa Fast Mode.

## Mga Tala

- Nilikha sa pamamagitan ng pagsasama ng dalawang MIT works: dsh-codex-effort-slider 2.0.4 at dsh-think-speed 1.11.0, tingnan ang NOTICE at CONTRIBUTORS.md.
- Ang anumang pagkabigo sa diskusyon ay bumabalik sa opisyal na stream kaya laging may sagot ang gumagamit.

## Lisensya at Kredito

[MIT](../../../LICENSE); pinagsama mula sa dalawang MIT project, tingnan ang NOTICE at CONTRIBUTORS.md.

---

Para sa buong detalye, screenshot at teknikal na tala, tingnan ang [Buong dokumentasyong Tsino](../../../README.md)

