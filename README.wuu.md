[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · **吳語** · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning 滑杆、5 档速度搭 Ultra 讨论

Codex 风格 reasoning 滑杆搭真正有效个五档速度控制合并增强版（3.0.0）：Standard / Fast Mode（原生快速层） / Less Thinking / No Thinking / Ultra。Ultra 由主控协调多个模型，分角色 → 并行回答 → 综合。所有控制勒 DSH 模型菜单里，右键改外观。

## 主要特點

- Reasoning 滑杆：配合模型 reasoning.efforts，放脱才确认个即时预览、4 种拖个手感、3 色渐变、星尘粒子搭 4 种效果、Auto 装饰模式
- 五档速度：Fast Mode 经本地 loopback 代理为白名单 TeamoRouter GPT 注入 service_tier="fast"；Less/No Thinking 真个降 effort 并注入提示／工具预算
- No Thinking：每个 agent 个 tools.restrict 拿工具锁死勒 write / web_search / web_fetch，退出马上还原
- Ultra：Lead 派活 → 成员并行 → moderator 综合，带补位、10 分钟冷却、工具调用透传搭 Agent Teams 整合
- 自动调大小菜单（240 px 到 min(440 px, 92vw)）；六条独立主控通道，单记故障也勿会拿控制消脱

## 快點開始

勒 DSH 插件面板装 `dsh-effort-slider-pro`，或跑 `install.cmd` / `install-profile.ps1`。
勒输入框模型菜单拖 reasoning 或速度滑杆；右键 reasoning 滑杆（600 ms 长揿／Shift+F10）改外观。
侧栏 More → Group Discussion 设启用、强制讨论、人数（普通 2–20／高精度 2–6）搭精度；勿要重启就生效。

## 系統要求

支持 reasoning 模型个 DeepSeek Harness 桌面版；Fast Mode 要白名单 TeamoRouter GPT 搭本地 loopback 代理。

## 當心點

- 由两个 MIT 作品合并做成：dsh-codex-effort-slider 2.0.4 搭 dsh-think-speed 1.11.0，看 NOTICE 搭 CONTRIBUTORS.md。
- 讨论里任何失败都会退回官方流，保证用户总归有回答。

## 授權搭致謝

[MIT](LICENSE)；由两个 MIT 项目合并，看 NOTICE 搭 CONTRIBUTORS.md。

---

再詳細點、截圖搭技術說明，請看 [完整個中文文檔](README.md)

