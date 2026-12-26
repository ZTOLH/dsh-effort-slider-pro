[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · **粵語** · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning 滑桿、5 檔速度同 Ultra 討論

Codex 風格 reasoning 滑桿同真正有效嘅五檔速度控制合併增強版（3.0.0）：Standard / Fast Mode（原生快速層） / Less Thinking / No Thinking / Ultra。Ultra 由主控協調多個模型，角色分配 → 並行作答 → 綜合。所有控制喺 DSH 模型選單，右鍵改外觀。

## 主要特色

- Reasoning 滑桿：配合模型 reasoning.efforts，放開先確認嘅即時預覽、4 種拖动手感、3 色漸層、星塵粒子同 4 種效果、Auto 裝飾模式
- 五檔速度：Fast Mode 經本機 loopback 代理為白名單 TeamoRouter GPT 注入 service_tier="fast"；Less/No Thinking 真係降 effort 並注入提示／工具預算
- No Thinking：每個 agent 嘅 tools.restrict 將工具鎖死喺 write / web_search / web_fetch，退出即還原
- Ultra：Lead 派工 → 成員並行 → moderator 綜合，連補位、10 分鐘冷卻、工具呼叫透傳同 Agent Teams 整合
- 自動調整大小選單（240 px 至 min(440 px, 92vw)）；六條獨立主控通道，單一故障都唔會令控制消失

## 快速開始

喺 DSH 外掛面板裝 `dsh-effort-slider-pro`，或行 `install.cmd` / `install-profile.ps1`。
喺輸入框模型選單拖 reasoning 或速度滑桿；右鍵 reasoning 滑桿（600 ms 長撳／Shift+F10）改外觀。
側欄 More → Group Discussion 設啟用、強制討論、人數（普通 2–20／高精度 2–6）同精度；唔使重啟即生效。

## 系統要求

支援 reasoning 模型嘅 DeepSeek Harness 桌面版；Fast Mode 要白名單 TeamoRouter GPT 同本機 loopback 代理。

## 注意事項

- 由兩個 MIT 作品合併而成：dsh-codex-effort-slider 2.0.4 同 dsh-think-speed 1.11.0，見 NOTICE 同 CONTRIBUTORS.md。
- 討論中任何失敗都會退回官方串流，保證用戶一定有答覆。

## 授權同致謝

[MIT](LICENSE)；由兩個 MIT 專案合併，見 NOTICE 同 CONTRIBUTORS.md。

---

更多詳情、截圖同技術說明，請睇 [完整中文文件](README.md)

