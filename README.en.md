[简体中文](README.md) · **English** · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning Slider, 5 Speed Modes & Ultra Discussion

Merged enhanced build (3.0.0) of the Codex-style reasoning slider and truly effective five-level speed control: Standard / Fast Mode (native fast tier) / Less Thinking / No Thinking / Ultra. Ultra has the host orchestrate multiple models with role assignment → parallel answers → synthesis. All controls live in the DSH model menu with right-click appearance settings.

## Key Features

- Reasoning slider: adapts to the model's reasoning.efforts, live preview committed on release, 4 drag feels, 3-color gradients, stardust particles and 4 effects, Auto decorative mode
- Five speed levels: Fast Mode injects service_tier="fast" for whitelisted TeamoRouter GPTs via a loopback-only proxy; Less/No Thinking genuinely lower effort and inject prompts/tool budgets
- No Thinking: per-agent tools.restrict hard-limits tools to write / web_search / web_fetch, restored immediately on exit
- Ultra: Lead assigns tasks → members in parallel → moderator synthesizes, with fallback substitution, 10-minute cooldown, tool-call passthrough and Agent Teams integration
- Auto-sizing menu (240 px to min(440 px, 92vw)); six independent host channels so any single failure never removes the controls

## Quick Start

Install `dsh-effort-slider-pro` from the DSH plugin panel, or use `install.cmd` / `install-profile.ps1`.
Drag the reasoning or speed slider in the composer's model menu; right-click the reasoning slider (600 ms long-press / Shift+F10) for appearance settings.
Sidebar More → Group Discussion configures enable, forced discussion, size (normal 2–20 / high precision 2–6) and precision; changes apply without restart.

## Requirements

DeepSeek Harness desktop with a reasoning-capable model; Fast Mode requires whitelisted TeamoRouter GPTs and the local loopback proxy.

## Notes

- Built by merging two MIT works: dsh-codex-effort-slider 2.0.4 and dsh-think-speed 1.11.0, see NOTICE and CONTRIBUTORS.md.
- Any failure in the discussion falls back to the official stream so the user always gets an answer.

## License & Credits

[MIT](LICENSE); merged from two MIT projects, see NOTICE and CONTRIBUTORS.md.

---

For full details, screenshots and technical notes, see [Full Chinese documentation](README.md)
