[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Fikrlash Surgisi, 5 Tezlik Rejimi va Ultra Muhokama

Codex uslubidagi fikrlash surgisi va haqiqatan samarali besh darajali tezlik boshqaruvining birlashtirilgan takomillashtirilgan qurilishi (3.0.0): Standard / Fast Mode (mahalliy tez daraja) / Less Thinking / No Thinking / Ultra. Ultra bir nechta modelni rollar taqsimoti → parallel javoblar → sintez orqali host boshqarishiga imkon beradi. Barcha boshqaruvlar oʻng tugma koʻrinish sozlamalari bilan DSH model menyusida.

## Asosiy xususiyatlar

- Fikrlash surgisi: modelning reasoning.efforts ga moslashadi, qoʻyib yuborilganda jonli oldindan koʻrish tasdiqlanadi, 4 sudrash hissi, 3 rangli gradient, yulduz changi va 4 effekt, Auto bezak rejimi
- Besh tezlik darajasi: Fast Mode loopback-only proxy orqali ruxsat etilgan TeamoRouter GPT lar uchun service_tier="fast" kiritadi; Less/No Thinking haqiqatan harakatni pasaytiradi va prompt/vosita byudjetlarini kiritadi
- No Thinking: har bir agent uchun tools.restrict vositalarni write / web_search / web_fetch bilan qattiq cheklaydi, chiqishda darhol tiklanadi
- Ultra: Lead vazifalarni taqsimlaydi → aʼzolar parallel → moderator umumlashtiradi, zaxira almashtirish, 10 daqiqalik cooldown, vosita chaqiruvlarini oʻtkazish va Agent Teams integratsiyasi bilan
- Avtomatik oʻlchamli menyu (240 px dan min(440 px, 92vw) gacha); olti mustaqil host kanali, shuning uchun bitta xato boshqaruvlarni hech qachon olib tashlamaydi

## Tez boshlash

`dsh-effort-slider-pro` ni DSH plagin panelidan oʻrnating yoki `install.cmd` / `install-profile.ps1` dan foydalaning.
Kompozitor model menyusida fikrlash yoki tezlik surgisini sudrang; koʻrinish sozlamalari uchun fikrlash surgisiga oʻng tugma bosing (600 ms uzoq bosish / Shift+F10).
Yon panel More → Group Discussion yoqish, majburiy muhokama, hajm (normal 2–20 / yuqori aniqlik 2–6) va aniqlikni sozlaydi; oʻzgarishlar qayta ishga tushirmasdan qoʻllanadi.

## Tizim talablari

Fikrlashni qoʻllab-quvvatlaydigan modeli bor DeepSeek Harness Desktop; Fast Mode ruxsat etilgan TeamoRouter GPT lar va mahalliy loopback proxy talab qiladi.

## Izohlar

- Ikki MIT asari birlashtirilib yaratilgan: dsh-codex-effort-slider 2.0.4 va dsh-think-speed 1.11.0, NOTICE va CONTRIBUTORS.md ga qarang.
- Muhokamadagi har qanday xato rasmiy oqimga qaytadi, shuning uchun foydalanuvchi har doim javob oladi.

## Litsenziya va eʼtirof

[MIT](../../../LICENSE); ikki MIT loyihasidan birlashtirilgan, NOTICE va CONTRIBUTORS.md ga qarang.

---

Batafsil maʼlumot, ekran tasvirlari va texnik izohlar uchun qarang [Toʻliq Xitoy hujjatlari](../../../README.md)

