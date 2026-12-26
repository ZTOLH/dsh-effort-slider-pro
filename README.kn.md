[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · **ಕನ್ನಡ** · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning ಸ್ಲೈಡರ್, 5 ವೇಗ ಮೋಡ್ & Ultra ಚರ್ಚೆ

Codex-ಶೈಲಿ reasoning ಸ್ಲೈಡರ್ ಮತ್ತು ನಿಜವಾಗಿ ಪರಿಣಾಮಕಾರಿ ಐದು-ಮಟ್ಟದ ವೇಗ ನಿಯಂತ್ರಣದ ಸಂಯುಕ್ತ ಸುಧಾರಿತ ಬಿಲ್ಡ್ (3.0.0): Standard / Fast Mode (ಸ್ಥಳೀಯ ವೇಗದ ಮಟ್ಟ) / Less Thinking / No Thinking / Ultra. Ultra ನಲ್ಲಿ ಹೋಸ್ಟ್ ಅನೇಕ ಮಾದರಿಗಳಿಗೆ ಪಾತ್ರ ಹಂಚಿ ಸಮಾನಾಂತರ ಉತ್ತರಗಳು ಮತ್ತು ಸಂಶ್ಲೇಷಣೆ ನಡೆಸುತ್ತದೆ. ಎಲ್ಲಾ ನಿಯಂತ್ರಣಗಳು DSH ಮಾದರಿ ಮೆನುವಿನಲ್ಲಿ, ಬಲ-ಕ್ಲಿಕ್‌ನಿಂದ ನೋಟ ಹೊಂದಿಸಬಹುದು.

## ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳು

- Reasoning ಸ್ಲೈಡರ್: ಮಾದರಿಯ reasoning.efforts ಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ, ಬಿಟ್ಟಾಗ ದೃಢೀಕರಿಸುವ ಲೈವ್ ಮುನ್ನೋಟ, 4 ಎಳೆಯುವ ಭಾವನೆ, 3-ಬಣ್ಣ ಗ್ರೇಡಿಯಂಟ್, ನಕ್ಷತ್ರ ಧೂಳು ಕಣಗಳು ಮತ್ತು 4 ಪರಿಣಾಮ, Auto ಅಲಂಕಾರ ಮೋಡ್
- ಐದು ವೇಗ ಮಟ್ಟಗಳು: Fast Mode ಸ್ಥಳೀಯ loopback ಪ್ರಾಕ್ಸಿ ಮೂಲಕ ಅನುಮತಿಸಿದ TeamoRouter GPT ಗಳಿಗೆ service_tier="fast" ಸೇರಿಸುತ್ತದೆ; Less/No Thinking ನಿಜವಾಗಿ effort ಕಡಿಮೆ ಮಾಡಿ prompt/ಸಾಧನ ಬಜೆಟ್ ಸೇರಿಸುತ್ತವೆ
- No Thinking: ಪ್ರತಿ-ಏಜೆಂಟ್ tools.restrict ಸಾಧನಗಳನ್ನು write / web_search / web_fetch ಗೆ ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಸೀಮಿತಗೊಳಿಸಿ, ಹೊರಬಂದ ತಕ್ಷಣ ಮರಳಿಸುತ್ತದೆ
- Ultra: Lead ಕೆಲಸ ಹಂಚುತ್ತಾನೆ → ಸದಸ್ಯರು ಸಮಾನಾಂತರ → moderator ಸಂಶ್ಲೇಷಿಸುತ್ತಾನೆ, ಪರ್ಯಾಯ ಬದಲಿ, 10-ನಿಮಿಷ ತಂಪಾಗಿಸುವಿಕೆ, ಸಾಧನ ಕರೆ ಹಾದುಹೋಗುವಿಕೆ ಮತ್ತು Agent Teams ಏಕೀಕರಣದೊಂದಿಗೆ
- ಸ್ವಯಂ ಗಾತ್ರದ ಮೆನು (240 px ನಿಂದ min(440 px, 92vw)); ಆರು ಸ್ವತಂತ್ರ ಹೋಸ್ಟ್ ಚ್ಯಾನಲ್‌ಗಳಿಂದ ಒಂದೇ ವಿಫಲತೆಯೂ ನಿಯಂತ್ರಣಗಳನ್ನು ತೆಗೆದುಹಾಕಲಾರದು

## ತ್ವರಿತ ಪ್ರಾರಂಭ

DSH ಪ್ಲಗಿನ್ ಫಲಕದಿಂದ `dsh-effort-slider-pro` ಸ್ಥಾಪಿಸಿ, ಅಥವಾ `install.cmd` / `install-profile.ps1` ಬಳಸಿ.
ಸಂಯೋಜಕದ ಮಾದರಿ ಮೆನುವಿನಲ್ಲಿ reasoning ಅಥವಾ ವೇಗ ಸ್ಲೈಡರ್ ಎಳೆಯಿರಿ; ನೋಟಕ್ಕಾಗಿ reasoning ಸ್ಲೈಡರ್ ಮೇಲೆ ಬಲ-ಕ್ಲಿಕ್ (600 ms ದೀರ್ಘ ಒತ್ತು / Shift+F10).
ಪಕ್ಕಪಟ್ಟಿ More → Group Discussion ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆ, ಕಡ್ಡಾಯ ಚರ್ಚೆ, ಗಾತ್ರ (ಸಾಮಾನ್ಯ 2–20 / ಹೆಚ್ಚಿನ ನಿಖರತೆ 2–6) ಮತ್ತು ನಿಖರತೆ ಹೊಂದಿಸುತ್ತದೆ; ಮರುಪ್ರಾರಂಭವಿಲ್ಲದೆ ಅನ್ವಯ.

## ಸಿಸ್ಟಮ್ ಅವಶ್ಯಕತೆಗಳು

reasoning-ಸಮರ್ಥ ಮಾದರಿಯೊಂದಿಗೆ DeepSeek Harness ಡೆಸ್ಕ್‌ಟಾಪ್; Fast Mode ಗೆ ಅನುಮತಿಸಿದ TeamoRouter GPT ಮತ್ತು ಸ್ಥಳೀಯ loopback ಪ್ರಾಕ್ಸಿ.

## ಟಿಪ್ಪಣಿಗಳು

- ಎರಡು MIT ಕೃತಿಗಳನ್ನು ಸಂಯೋಜಿಸಿ ನಿರ್ಮಿಸಲಾಗಿದೆ: dsh-codex-effort-slider 2.0.4 ಮತ್ತು dsh-think-speed 1.11.0, ನೋಡಿ NOTICE ಮತ್ತು CONTRIBUTORS.md.
- ಚರ್ಚೆಯಲ್ಲಿ ಯಾವುದೇ ವಿಫಲತೆ ಅಧಿಕೃತ ಸ್ಟ್ರೀಮ್‌ಗೆ ಮರಳುತ್ತದೆ, ಇದರಿಂದ ಬಳಕೆದಾರರಿಗೆ ಯಾವಾಗಲೂ ಉತ್ತರ ಸಿಗುತ್ತದೆ.

## ಪರವಾನಗಿ ಮತ್ತು ಕೃತಜ್ಞತೆ

[MIT](LICENSE); ಎರಡು MIT ಯೋಜನೆಗಳಿಂದ ಸಂಯೋಜಿತ, ನೋಡಿ NOTICE ಮತ್ತು CONTRIBUTORS.md.

---

ಸಂಪೂರ್ಣ ವಿವರ, ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಮತ್ತು ತಾಂತ್ರಿಕ ಟಿಪ್ಪಣಿಗಳಿಗಾಗಿ ನೋಡಿ [ಸಂಪೂರ್ಣ ಚೀನೀ ದಸ್ತಾವೇಜು](README.md)

