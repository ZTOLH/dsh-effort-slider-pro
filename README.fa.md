[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · **فارسی (ایران)** · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — لغزنده Reasoning، 5 حالت سرعت و بحث Ultra

ساخت ترکیبی بهبودیافته (3.0.0) از لغزنده reasoning به سبک Codex و کنترل سرعت پنج‌سطحی واقعاً مؤثر: Standard / Fast Mode (لایه سریع بومی) / Less Thinking / No Thinking / Ultra. در Ultra میزبان چندین مدل را با تقسیم نقش → پاسخ موازی → ترکیب هماهنگ می‌کند. همه کنترل‌ها در منوی مدل DSH با تنظیم ظاهر از طریق راست‌کلیک.

## ویژگی‌های اصلی

- لغزنده reasoning: سازگار با reasoning.efforts مدل، پیش‌نمایش زنده‌ای که هنگام رها کردن تأیید می‌شود، 4 حس کشیدن، گرادیان سه‌رنگ، ذرات غبار ستاره‌ای و 4 اثر، حالت تزئینی Auto
- پنج سطح سرعت: Fast Mode برای GPTهای مجاز TeamoRouter از طریق پروکسی loopback-تنها service_tier="fast" تزریق می‌کند؛ Less/No Thinking واقعاً effort را کاهش و پرامپت/بودجه ابزار تزریق می‌کنند
- No Thinking: tools.restrict برای هر عامل ابزارها را به‌سختی به write / web_search / web_fetch محدود می‌کند و بلافاصله پس از خروج بازمی‌گرداند
- Ultra: Lead وظایف را می‌سپارد → اعضا موازی → moderator ترکیب می‌کند، با جایگزینی اضطراری، خنک‌سازی 10 دقیقه‌ای، عبوردادن فراخوان ابزار و یکپارچگی Agent Teams
- منوی با اندازه خودکار (240 px تا min(440 px, 92vw))؛ شش کانال مستقل میزبان تا یک خرابی تکی کنترل‌ها را حذف نکند

## شروع سریع

`dsh-effort-slider-pro` را از پنل افزونه DSH نصب کنید، یا `install.cmd` / `install-profile.ps1` را به کار برید.
لغزنده reasoning یا سرعت را در منوی مدل ویرایشگر بکشید؛ برای ظاهر روی لغزنده reasoning راست‌کلیک کنید (فشار 600 ms / Shift+F10).
نوارکنار More → Group Discussion فعال‌سازی، اجبار بحث، اندازه (عادی 2–20 / دقت بالا 2–6) و دقت را تنظیم می‌کند؛ بدون راه‌اندازی مجدد اعمال می‌شود.

## نیازمندی‌های سیستم

DeepSeek Harness رومیزی با مدل پشتیبان reasoning؛ Fast Mode به GPTهای مجاز TeamoRouter و پروکسی loopback محلی نیاز دارد.

## نکات

- از ادغام دو اثر MIT ساخته شده: dsh-codex-effort-slider 2.0.4 و dsh-think-speed 1.11.0، رجوع کنید به NOTICE و CONTRIBUTORS.md.
- هر خرابی در بحث به جریان رسمی بازمی‌گردد تا کاربر همواره پاسخ دریافت کند.

## مجوز و مشارکت‌کنندگان

[MIT](LICENSE); ادغام‌شده از دو پروژه MIT، رجوع کنید به NOTICE و CONTRIBUTORS.md.

---

برای جزئیات کامل، تصاویر و نکات فنی به [مستندات کامل چینی](README.md)

