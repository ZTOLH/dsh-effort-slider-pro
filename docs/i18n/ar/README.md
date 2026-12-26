[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

[MIT](../../../LICENSE); مدمج من مشروعين MIT، راجع NOTICE وCONTRIBUTORS.md.

---

للتفاصيل الكاملة واللقطات والملاحظات التقنية، راجع [التوثيق الصيني الكامل](../../../README.md)

