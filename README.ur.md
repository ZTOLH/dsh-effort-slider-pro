[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · **اردو** · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning سلائیڈر، 5 رفتار موڈ اور Ultra بحث

Codex طرز reasoning سلائیڈر اور واقعی مؤثر پانچ درجے کی رفتار کنٹرول کا ملا ہوا بہتر ورژن (3.0.0): Standard / Fast Mode (مقامی تیز tier) / Less Thinking / No Thinking / Ultra۔ Ultra میں ہوسٹ کئی ماڈلوں کو کردار دے کر متوازی جوابات اور خلاصہ کراتا ہے۔ تمام کنٹرولز DSH ماڈل مینو میں ہیں، رائٹ کلک سے ظاہری شکل بدلتی ہے۔

## اہم خصوصیات

- Reasoning سلائیڈر: ماڈل کے reasoning.efforts کے مطابق، چھوڑنے پر کمٹ ہونے والا لائیو پیش منظر، 4 گھسیٹنے کے احساسات، 3 رنگی گریڈینٹ، ستاروں کے ذرات اور 4 اثرات، Auto سجاٹی موڈ
- پانچ رفتار کی سطحیں: Fast Mode فہرست میں شامل TeamoRouter GPTs کے لیے مقامی loopback پراکسی سے service_tier="fast" انجکشن کرتا ہے؛ Less/No Thinking حقیقتاً effort گھٹاتے ہیں اور پرامپٹ/ٹول بجٹ انجکشن کرتے ہیں
- No Thinking: فی ایجنٹ tools.restrict ٹولز کو سختی سے write / web_search / web_fetch تک محدود کرتا ہے، نکلते ہی بحال
- Ultra: Lead کام سونپتا ہے → اراکین متوازی → moderator خلاصہ کرتا ہے، فال بیک تبدیلی، 10 منٹ کا cooldown، ٹول کال پاس تھرو اور Agent Teams انضمام کے ساتھ
- خودکار سائز کا مینو (240 px سے min(440 px, 92vw))؛ چھ آزاد ہوسٹ چینلز تاکہ ایک ناکامی بھی کنٹرولز نہ ہٹائے

## فوری آغاز

DSH پلگ اِن پینل سے `dsh-effort-slider-pro` انسٹال کریں، یا `install.cmd` / `install-profile.ps1` چلائیں۔
کمپوزر کے ماڈل مینو میں reasoning یا رفتار سلائیڈر گھسیٹیں؛ ظاہری شکل کے لیے reasoning سلائیڈر پر رائٹ کلک (600 ms لمبا دبانا / Shift+F10) کریں۔
سائیڈ بار More → Group Discussion میں فعالیت، لازمی بحث، سائز (عام 2–20 / زیادہ درستگی 2–6) اور درستگی مقرر کریں؛ بغیر دوبارہ شروع لاگو ہوتا ہے۔

## سسٹم کی ضروریات

reasoning والے ماڈل کے ساتھ DeepSeek Harness ڈیسک ٹاپ؛ Fast Mode کے لیے فہرست میں شامل TeamoRouter GPTs اور مقامی loopback پراکسی۔

## نوٹس

- دو MIT کاموں کے امتزاج سے بنایا گیا: dsh-codex-effort-slider 2.0.4 اور dsh-think-speed 1.11.0، دیکھیں NOTICE اور CONTRIBUTORS.md۔
- بحث میں کوئی بھی ناکامی سرکاری اسٹریم پر لوٹ جاتی ہے تاکہ صارف کو ہمیشہ جواب ملے۔

## لائسنس اور سہرا

[MIT](LICENSE); دو MIT منصوبوں سے ملا ہوا، دیکھیں NOTICE اور CONTRIBUTORS.md۔

---

مکمل تفصیلات، اسکرین شاٹس اور تکنیکی معلومات کے لیے دیکھیں [مکمل چینی دستاویزات](README.md)

