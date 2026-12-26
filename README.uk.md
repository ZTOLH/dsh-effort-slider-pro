[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · **Українська** · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Повзунок міркувань, 5 режимів швидкості та дискусія Ultra

Об'єднана покращена збірка (3.0.0) повзунка міркувань у стилі Codex і справді дієвого п'ятирівневого керування швидкістю: Standard / Fast Mode (рідний швидкий рівень) / Less Thinking / No Thinking / Ultra. Ultra доручає хосту оркеструвати кілька моделей із розподілом ролей → паралельними відповідями → узагальненням. Усі елементи керування розташовані в меню моделей DSH із налаштуваннями вигляду правою кнопкою.

## Ключові можливості

- Повзунок міркувань: адаптується до reasoning.efforts моделі, живий попередній перегляд фіксується після відпускання, 4 відчуття, 3-кольорові градієнти, зоряний пил і 4 ефекти, декоративний режим Auto
- П'ять рівнів швидкості: Fast Mode впорскує service_tier="fast" для дозволених GPT TeamoRouter через loopback-only проксі; Less/No Thinking реально знижує рівень і впорскує промпти/бюджети інструментів
- No Thinking: per-agent tools.restrict жорстко обмежує інструменти до write / web_search / web_fetch, миттєво відновлюється при виході
- Ultra: Lead розподіляє завдання → учасники паралельно → модератор узагальнює, із резервною заміною, 10-хвилинним cooldown, передачею викликів інструментів та інтеграцією Agent Teams
- Меню з автоматичним розміром (240 px до min(440 px, 92vw)); шість незалежних каналів хоста, тому одна відмова ніколи не прибирає елементи керування

## Швидкий старт

Встановіть `dsh-effort-slider-pro` із панелі плаґінів DSH або використайте `install.cmd` / `install-profile.ps1`.
Перетягніть повзунок міркувань чи швидкості в меню моделі композера; клацніть правою кнопкою повзунок міркувань (600 мс утримання / Shift+F10) для налаштування вигляду.
Панель Додатково → Групова дискусія налаштовує увімкнення, примусову дискусію, розмір (звичайний 2–20 / висока точність 2–6) і точність; зміни діють без перезапуску.

## Системні вимоги

DeepSeek Harness Desktop із моделлю, що підтримує міркування; Fast Mode потребує дозволених GPT TeamoRouter і локального loopback-проксі.

## Примітки

- Створено об'єднанням двох проєктів MIT: dsh-codex-effort-slider 2.0.4 і dsh-think-speed 1.11.0, див. NOTICE і CONTRIBUTORS.md.
- Будь-яка відмова в дискусії перемикається на офіційний потік, тож користувач завжди отримує відповідь.

## Ліцензія та авторство

[MIT](LICENSE); об'єднано з двох проєктів MIT, див. NOTICE і CONTRIBUTORS.md.

---

Усі деталі, скріншоти та технічні примітки див. у [Повна документація китайською](README.md)

