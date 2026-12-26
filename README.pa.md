[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · **لہندا پنجابی** · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning سلائیڈر، 5 رفتار موڈ تے Ultra بحث

Codex طرز reasoning سلائیڈر تے سچ مچ کم کرن والی پنج درجے دی رفتار دا رلا ہوا بہتر ورژن (3.0.0): Standard / Fast Mode (اصل تیز درجہ) / Less Thinking / No Thinking / Ultra۔ Ultra وچ ہوسٹ کئی ماڈلاں نوں کردار ونڈ کے متوازی جواب تے سنتھیسس کراؤندا اے۔ سارے کنٹرول DSH ماڈل مینو وچ نيں، سجّا کلیک نال دکھ سٹ ہُندا اے۔

## اہم خصوصیتاں

- Reasoning سلائیڈر: ماڈل دے reasoning.efforts نال ڈھلدا اے، چھوڑن اُتے کمٹ ہون والا لائیو پریویو، 4 چھکن دے احساس، 3 رنگی گریڈینٹ، تارے ذرّے تے 4 اثر، Auto سجاوٹی موڈ
- پنج رفتار دے درجے: Fast Mode لسٹ وچ شامل TeamoRouter GPTs واسطے مقامی loopback پراکسی راہیں service_tier="fast" انجکشن کردا اے؛ Less/No Thinking سچ مچ effort گھٹاؤندے نيں تے پرامپٹ/ٹول بجٹ انجکشن کردے نيں
- No Thinking: فی ایجنٹ tools.restrict ٹولز نوں سختی نال write / web_search / web_fetch تک رکھدا اے، نکلدے ای مڑ بحال
- Ultra: Lead کم ونڈدا اے → ممبر متوازی → moderator سنتھیسس، فال بیک بدلی، 10 منٹ دا کول ڈاؤن، ٹول کال پاس تھرو تے Agent Teams جوڑ نال
- آپے سائز سٹ کرن والا مینو (240 px توں min(440 px, 92vw))؛ چھ آزاد ہوسٹ چینل تے تاکہ اک ناکامی وی کنٹرول نہ ہٹاوے

## جلدی شروعات

DSH پلگ اِن پینل توں `dsh-effort-slider-pro` انسٹال کرو، یا `install.cmd` / `install-profile.ps1` چلاؤ۔
کمپوزر دے ماڈل مینو وچ reasoning یا رفتار سلائیڈر چھکو؛ دکھ واسطے reasoning سلائیڈر اُتے سجّا کلیک (600 ms دیر دبانا / Shift+F10) کرو۔
سائیڈ بار More → Group Discussion وچ فعالیت، لازمی بحث، سائز (عام 2–20 / ودھ درستگی 2–6) تے درستگی سٹ کرو؛ بنا مڑ چلاؤن لاگو

## سسٹم دیاں لوڑاں

reasoning والے ماڈل نال DeepSeek Harness ڈیسک ٹاپ؛ Fast Mode واسطے لسٹ وچ شامل TeamoRouter GPTs تے مقامی loopback پراکسی۔

## نوٹس

- دو MIT کم دے رلاؤن نال بݨیا: dsh-codex-effort-slider 2.0.4 تے dsh-think-speed 1.11.0، ویکھو NOTICE تے CONTRIBUTORS.md۔
- بحث وچ کوئی وی ناکامی سرکاری سٹریم اُتے مڑ آؤندی اے تاکہ صارف ہمیشہ جواب پاوے۔

## لائسنس تے شکریہ

[MIT](LICENSE); دو MIT پراجیکٹاں توں رلا ہوا، ویکھو NOTICE تے CONTRIBUTORS.md۔

---

مکمل تفصیل، سکرین شاٹ تے تکنیکی نوٹس واسطے ویکھو [مکمل چینی دستاویزات](README.md)

