[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · **Oʻzbekcha** · [繁體中文](README.zh-TW.md)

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

[MIT](LICENSE); ikki MIT loyihasidan birlashtirilgan, NOTICE va CONTRIBUTORS.md ga qarang.

---

Batafsil maʼlumot, ekran tasvirlari va texnik izohlar uchun qarang [Toʻliq Xitoy hujjatlari](README.md)

