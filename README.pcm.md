[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · **Nigerian Pidgin** · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning Slider, 5 Speed Modes & Ultra Discussion

Merged enhanced build (3.0.0) of Codex-style reasoning slider and truly effective five-level speed control: Standard / Fast Mode (native fast tier) / Less Thinking / No Thinking / Ultra. For Ultra, host dey orchestrate many models with role assignment → parallel answers → synthesis. All controls dey live inside DSH model menu, with right-click appearance settings.

## Di Main Thing Dem

- Reasoning slider: dey adapt to model reasoning.efforts, live preview wey commit on release, 4 drag feels, 3-color gradients, stardust particles and 4 effects, Auto decorative mode
- Five speed levels: Fast Mode dey inject service_tier="fast" for whitelisted TeamoRouter GPTs through loopback-only proxy; Less/No Thinking really lower effort and inject prompts/tool budgets
- No Thinking: per-agent tools.restrict hard-limit tools to write / web_search / web_fetch, e go restore immediately when you exit
- Ultra: Lead assign tasks → members parallel → moderator synthesize, with fallback substitution, 10-minute cooldown, tool-call passthrough and Agent Teams integration
- Auto-sizing menu (240 px to min(440 px, 92vw)); six independent host channels so any single failure no go remove di controls

## How to Start Am Quick

Install `dsh-effort-slider-pro` from DSH plugin panel, or run `install.cmd` / `install-profile.ps1`.
Drag reasoning or speed slider for composer model menu; right-click reasoning slider (600 ms long-press / Shift+F10) for appearance settings.
Sidebar More → Group Discussion configures enable, forced discussion, size (normal 2–20 / high precision 2–6) and precision; changes apply without restart.

## Wetin You Need

DeepSeek Harness desktop with reasoning-capable model; Fast Mode need whitelisted TeamoRouter GPTs and local loopback proxy.

## Take Note

- Dem build am by merging two MIT works: dsh-codex-effort-slider 2.0.4 and dsh-think-speed 1.11.0, check NOTICE and CONTRIBUTORS.md.
- Any failure for discussion go fall back to official stream so user always get answer.

## License & Credit

[MIT](LICENSE); merged from two MIT projects, check NOTICE and CONTRIBUTORS.md.

---

For all di details, screenshots and technical notes, check [Full Chinese Doc](README.md)

