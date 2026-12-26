[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

[MIT](../../../LICENSE); ادغام‌شده از دو پروژه MIT، رجوع کنید به NOTICE و CONTRIBUTORS.md.

---

برای جزئیات کامل، تصاویر و نکات فنی به [مستندات کامل چینی](../../../README.md)

