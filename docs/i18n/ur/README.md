[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

[MIT](../../../LICENSE); دو MIT منصوبوں سے ملا ہوا، دیکھیں NOTICE اور CONTRIBUTORS.md۔

---

مکمل تفصیلات، اسکرین شاٹس اور تکنیکی معلومات کے لیے دیکھیں [مکمل چینی دستاویزات](../../../README.md)

