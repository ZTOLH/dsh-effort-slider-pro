[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Сэсэрлиг, 5 Хүртэлбэриин арганууд ба ультра хэлэсэһэн

Codex-Style 3.0.0 codex-style reasoning slider болон үнэтэй, нарин мэргэн, гурбан шатын хурда зохидлол: Standard / Fast Mode (native fast tier) / Less Thinking / No Thinking/Ultra. Ultra -да олон тооной модельнүүд рольдо хандаха → parallel answers → synthesis аргаар оркестрлэгдэнэ. Бүхы контролүүд DSH-модель менюдэ байрлана, баруун гараараа дайрахада харагдахаяа болгодог.

## Түнхэнэй

- Арга бодомжын слайдер: шэмэглэлэй загалмайн арга шадал, нээгдэхэдэ харуулха, 4-хэ даабаринууд, 3-хэсэгын гравитаци, одон ороной шэрээнүүд ба 4 эффектүүд, автоматическа гоёолто
- 5-н хурдатай хэмжээнүүд: Фаст Моуд injects service_tier="fast" for whitelisted TeamoRouter GPTs via a loopback-only proxy; Less/No Thinking genuinely lower effort and inject prompts/tool budgets
- Үглөөнэй 10:30 hүртэл
- Ultra: Lead assigns tasks → members in parallel → moderator synthesizes, with fallback substitution, 10-minute cooldown, tool-call passthrough and Agent Teams integration
- Авто-угол хэмжээнэй мэнью (240px to min(440 px, 92vw)); зургаан хараагүй хоспиталь каналнууд, тиимэhээ нэгэшье алдаа хэзээшье контроллернуудые хабаадуулаагүй

## Шэнэхээн

`dsh-effort-slider-pro` DSH-эй нэмэлтэн панелин дээрэ суулга, эсвэл `install.cmd` / `install-profile.ps1` хэрэглэ.
Хэжэглэ онсолол ба хурдангай слайдер-ые композиторын загалмайн менюдэ; баруун гараараа слайдэр-эй онсолоол (600 ms удаан дайраха / Shift+F10) харагдахаяа тохируулгын түлөө.
Sidebar More → Group Discussion configures enable, forced discussion, size (normal 2–20 / high precision 2-6) and precision; changes apply without restarting.

## Бүтэгдэл

DeepSeek Harness desktop with a reasoning-capable model; Fast Mode requires whitelisted TeamoRouter GPTs and the local loopback proxy.

## Номууд

- 2013 онһоо хойшо, дш-codex-effort-slider 2.0.4 болон dsh-think-speed 1.11.0 гэһэн хоёр MIT ажалнууд хамтарагдажа бүтээгдээ һэн.
- Хэдышье маргаанда алдаа гарахад, тэрээнһээ хойшо албанай урид руугаа буужа ерэдэг, ингэсээрнь хэрэглэгшын абаашажа байдаг.

## Лиценз ба шагналнууд

[MIT](../../../LICENSE); хоёр MIT-ын ажалһаа ниилүүлэгдэһэн, үз NOTICEE ба CONTRIBUTORS.md.

---

Тоон баримтанууд, зурагууд болон бусад дэлгэрэнгы мэдээнүүдые харахада, үзэхэ хэрэгтэй [Түнхэн уянгаталан бэшэһэн хятад README](../../../README.md)

