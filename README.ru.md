[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · **Русский** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — ползунок, 5 скоростей и обсуждение Ultra

Объединённая улучшенная сборка (3.0.0) ползунка уровня рассуждений в стиле Codex и пяти реально действующих скоростей: Стандарт / Fast Mode (нативный быстрый тариф) / Меньше мыслей / Без мыслей / Ultra. Ultra поручает хосту запуск нескольких моделей по схеме «распределение ролей → параллельные ответы → синтез». Все элементы — в меню моделей DSH, настройки внешнего вида по ПКМ.

## Ключевые возможности

- Ползунок рассуждений адаптируется к reasoning.efforts, предпросмотр при перетаскивании и запись при отпускании, 4 режима, 3-цветные градиенты, звёздная пыль и 4 эффекта, декоративный режим Auto
- Пять скоростей: Fast Mode внедряет service_tier="fast" для моделей из белого списка TeamoRouter через loopback-прокси; Меньше/Без мыслей снижают уровень и вводят промпты/бюджет инструментов
- Без мыслей: per-agent tools.restrict жёстко оставляет только write / web_search / web_fetch, при выходе ограничение снимается
- Ultra: Lead распределяет задачи → участники параллельно → модератор синтезирует; подмена при сбоях, кулдаун 10 мин, передача вызовов инструментов и интеграция с Agent Teams
- Автоширина меню (240 px до min(440 px, 92vw)); шесть независимых каналов хоста — сбой одного не убирает элементы управления

## Быстрый старт

Установите `dsh-effort-slider-pro` через панель плагинов DSH или `install.cmd` / `install-profile.ps1`.
Перетаскивайте ползунки в меню моделей поля ввода; ПКМ по ползунку рассуждений (долгое нажатие 600 мс / Shift+F10) открывает настройки.
Боковая панель «Ещё → Групповое обсуждение»: включение, принудительный режим, размер (обычный 2–20 / точный 2–6) и точность; без перезапуска.

## Требования

DeepSeek Harness Desktop с моделью, поддерживающей уровни рассуждений; для Fast Mode — белый список TeamoRouter GPT и локальный loopback-прокси.

## Примечания

- Объединяет два MIT-проекта: dsh-codex-effort-slider 2.0.4 и dsh-think-speed 1.11.0, см. NOTICE и CONTRIBUTORS.md.
- Любой сбой в обсуждении переключает на официальный поток — ответ всегда гарантирован.

## Лицензия и авторство

[MIT](LICENSE); объединение двух MIT-проектов, см. NOTICE и CONTRIBUTORS.md.

---

Полные детали, скриншоты и технические заметки см. в [Полная документация на китайском](README.md)
