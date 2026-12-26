[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · **Български** · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Плъзгач за размисъл, 5 режима на скорост и Ultra дискусия

Обединена подобрена сглобка (3.0.0) на плъзгача за размисъл в стил Codex и реално действащо петнивово управление на скоростта: Standard / Fast Mode (роден бърз режим) / Less Thinking / No Thinking / Ultra. Ultra възлага на хоста да оркестрира няколко модела с разпределение на роли → паралелни отговори → синтез. Всички управления са в менюто с модели на DSH с настройки на вида чрез десен бутон.

## Основни функции

- Плъзгач за размисъл: адаптира се към reasoning.efforts на модела, жив преглед се потвърждава при пускане, 4 усещания, 3-цветни градиенти, звезден прах и 4 ефекта, декоративен Auto режим
- Пет нива на скорост: Fast Mode инжектира service_tier="fast" за белите списъци на TeamoRouter GPT чрез loopback-only прокси; Less/No Thinking реално понижават усилието и инжектират промпти/бюджети за инструменти
- No Thinking: tools.restrict за всеки агент ограничава инструментите само до write / web_search / web_fetch, възстановява се веднага при изход
- Ultra: Lead разпределя задачи → членове паралелно → модератор обобщава, с резервна замяна, 10-минутен cooldown, пропускане на инструменти и интеграция с Agent Teams
- Меню с автоматичен размер (240 px до min(440 px, 92vw)); шест независими хост канала, така че единична грешка никога не премахва управленията

## Бърз старт

Инсталирайте `dsh-effort-slider-pro` от панела с плъгини на DSH или използвайте `install.cmd` / `install-profile.ps1`.
Влачете плъзгача за размисъл или скорост в менюто с модели на редактора; щракнете с десен бутон върху плъзгача за размисъл (600 ms дълго натискане / Shift+F10) за настройки на вида.
Страничен панел Още → Групова дискусия настройва включване, задължителна дискусия, размер (нормален 2–20 / висока точност 2–6) и точност; промените действат без рестарт.

## Системни изисквания

DeepSeek Harness Desktop с модел, поддържащ размисъл; Fast Mode изисква бели списъци на TeamoRouter GPT и локален loopback прокси.

## Бележки

- Сглобено чрез обединяване на две MIT творби: dsh-codex-effort-slider 2.0.4 и dsh-think-speed 1.11.0, вижте NOTICE и CONTRIBUTORS.md.
- Всяка грешка в дискусията се връща към официалния поток, така че потребителят винаги получава отговор.

## Лиценз и признание

[MIT](LICENSE); обединено от два MIT проекта, вижте NOTICE и CONTRIBUTORS.md.

---

За всички подробности, екранни снимки и технически бележки вижте [Пълна документация на китайски](README.md)

