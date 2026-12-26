[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · **مصرى** · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — منزلق Reasoning و5 أوضاع سرعة ونقاش Ultra

بناء مُدمج ومُحسَّن (3.0.0) من منزلق reasoning بأسلوب Codex وتحكم فعلي بخمسة مستويات سرعة: Standard / Fast Mode (المستوى السريع الأصلي) / Less Thinking / No Thinking / Ultra. في Ultra يُنسّق المضيف عدة نماذج بتوزيع الأدوار → إجابات متوازية → تركيب. كل الأدوات داخل قائمة نماذج DSH مع إعدادات مظهر بالنقر الأيمن.

## المميزات الرئيسية

- منزلق reasoning: يتكيّف مع reasoning.efforts للنموذج، معاينة حية تُلتزم عند الإفلات، 4 أنماط سحب، تدرجات ثلاثية، جزيئات نجمية و4 تأثيرات، وضع Auto الزخرفي
- خمسة مستويات سرعة: Fast Mode يحقن service_tier="fast" لنماذج TeamoRouter GPT المسموح بها عبر وكيل loopback محلي؛ Less/No Thinking يخفضان effort فعلياً ويحقنان مطالبات/ميزانيات أدوات
- No Thinking: tools.restrict لكل وكيل يقيّد الأدوات بصرامة بـ write / web_search / web_fetch، وتُستعاد فور الخروج
- Ultra: Lead يوزّع المهام → أعضاء بالتوازي → moderator يركّب، مع استبدال احتياطي وتهدئة 10 دقائق وتمرير استدعاءات الأدوات وتكامل Agent Teams
- قائمة بحجم تلقائي (240 px إلى min(440 px, 92vw))؛ ست قنوات مضيف مستقلة حتى لا يُزيل أي فشل واحد الأدوات

## البدء السريع

ثبّت `dsh-effort-slider-pro` من لوحة إضافات DSH، أو استخدم `install.cmd` / `install-profile.ps1`.
اسحب منزلق reasoning أو السرعة في قائمة نموذج المحرر؛ انقر بالزر الأيمن على منزلق reasoning (ضغط مطوّل 600 ms / Shift+F10) لإعدادات المظهر.
الشريط الجانبي More → Group Discussion يضبط التفعيل والإجبار على النقاش والحجم (عادي 2–20 / دقة عالية 2–6) والدقة؛ تُطبَّق دون إعادة تشغيل.

## متطلبات النظام

DeepSeek Harness سطح المكتب مع نموذج يدعم reasoning؛ Fast Mode يتطلب نماذج TeamoRouter GPT المسموح بها ووكيل loopback محلياً.

## ملاحظات

- بُني بدمج عملين MIT: dsh-codex-effort-slider 2.0.4 وdsh-think-speed 1.11.0، راجع NOTICE وCONTRIBUTORS.md.
- أي فشل في النقاش يعود إلى البث الرسمي ليحصل المستخدم على إجابة دائماً.

## الترخيص والحقوق

[MIT](LICENSE); مدمج من مشروعين MIT، راجع NOTICE وCONTRIBUTORS.md.

---

للتفاصيل الكاملة واللقطات والملاحظات التقنية، راجع [التوثيق الصيني الكامل](README.md)

