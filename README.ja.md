[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · **日本語** · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — 推論スライダー + 速度5段階 + Ultra グループ討論

Codex 風推論レベルスライダーと実効する速度5段階を統合した拡張版(3.0.0): 標準 / Fast Mode(ネイティブ高速) / 思考軽減 / 思考なし / Ultra。Ultra はホストが複数モデルを直接呼び出し「分業 → 並列回答 → 統合」を行います。すべて DSH 入力欄のモデルメニューにあり、右クリックで外観設定が開きます。

## 主な機能

- 推論スライダー: reasoning.efforts に適応、ドラッグ中プレビュー・離して確定、4種の操作感、3色グラデーション、星くず粒子と4種効果、Auto 装飾モード
- 速度5段階: Fast Mode はループバック専用プロキシでホワイトリストの TeamoRouter GPT に service_tier="fast" を注入、軽減/なしは実際に等級を下げプロンプト・ツール予算を注入
- 思考なし: per-agent tools.restrict でツール表を write / web_search / web_fetch にハード制限、解除で即復元
- Ultra: Lead 分業 → メンバー並列 → 司会者統合、失敗補填・10分クールダウン・ツール呼び出し透過、「エージェントチーム」連携
- メニュー幅自動調整(240px〜min(440px, 92vw))、6本のホストチャンネルが独立し1本失敗しても操作可能

## クイックスタート

DSH プラグインパネルで `dsh-effort-slider-pro` をインストール、または `install.cmd` / `install-profile.ps1` を実行。
入力欄のモデルメニューで推論・速度スライダーを操作。推論スライダーの右クリック(タッチ600ms長押し / Shift+F10)で外観設定。
サイドバー「その他 → グループ討論」で有効化・強制討論・人数(通常2–20 / 高精度2–6)・精度を設定、再起動不要。

## 動作環境

推論レベル対応モデルがある DeepSeek Harness デスクトップ版。Fast Mode はホワイトリスト TeamoRouter GPT とローカルループバックプロキシが必要。

## 注意事項

- 2つの上流はいずれも MIT: dsh-codex-effort-slider 2.0.4 と dsh-think-speed 1.11.0、出典は NOTICE と CONTRIBUTORS.md。
- 討論のどの段階が失敗しても公式ストリームにフォールバックし、必ず回答を得られます。

## ライセンス・クレジット

[MIT](LICENSE); 2つの MIT 作品の統合版、NOTICE および CONTRIBUTORS.md 参照。

---

詳細・スクリーンショット・技術情報は [完全な中国語ドキュメント](README.md)
