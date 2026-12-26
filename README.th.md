[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · **ไทย** · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — แถบ Reasoning, 5 โหมดความเร็ว & อภิปราย Ultra

บิลด์รวมที่ปรับปรุง (3.0.0) ของแถบเลื่อน reasoning สไตล์ Codex และตัวควบคุมความเร็ว 5 ระดับที่ได้ผลจริง: Standard / Fast Mode (ระดับเร็วแบบเนทีฟ) / Less Thinking / No Thinking / Ultra ใน Ultra โฮสต์จัดการหลายโมเดลแบบแบ่งบทบาท → ตอบพร้อมกัน → สรุป ควบคุมทั้งหมดอยู่ในเมนูโมเดล DSH ปรับรูปลักษณ์ด้วยคลิกขวา

## ฟีเจอร์หลัก

- แถบเลื่อน reasoning: ปรับตาม reasoning.efforts ของโมเดล พรีวิวสดที่ยืนยันตอนปล่อย สัมผัสลาก 4 แบบ เกรเดียนต์ 3 สี อนุภาคฝุ่นดาวและเอฟเฟกต์ 4 แบบ โหมด Auto ตกแต่ง
- ห้าระดับความเร็ว: Fast Mode ฉีด service_tier="fast" ให้ GPT TeamoRouter ที่ได้รับอนุญาตผ่านพร็อกซี loopback เท่านั้น Less/No Thinking ลด effort จริงและฉีด prompt/งบเครื่องมือ
- No Thinking: tools.restrict ต่อเอเจนต์จำกัดเครื่องมือเป็น write / web_search / web_fetch อย่างเข้มงวด และคืนทันทีเมื่อออก
- Ultra: Lead มอบหมายงาน → สมาชิกพร้อมกัน → moderator สรุป พร้อมเปลี่ยนสำรอง cooldown 10 นาที ส่งต่อการเรียกเครื่องมือ และผสาน Agent Teams
- เมนูปรับขนาดอัตโนมัติ (240 px ถึง min(440 px, 92vw)) ช่องโฮสต์อิสระ 6 ช่อง จึงไม่มีความล้มเหลวเดียวใดลบตัวควบคุมได้

## เริ่มต้นอย่างรวดเร็ว

ติดตั้ง `dsh-effort-slider-pro` จากแผงปลั๊กอิน DSH หรือใช้ `install.cmd` / `install-profile.ps1`
ลากแถบเลื่อน reasoning หรือความเร็วในเมนูโมเดลของช่องเขียน คลิกขวาที่แถบ reasoning (กดค้าง 600 ms / Shift+F10) เพื่อตั้งค่ารูปลักษณ์
แถบด้านข้าง More → Group Discussion ตั้งเปิดใช้ บังคับอภิปราย ขนาด (ปกติ 2–20 / ความแม่นยำสูง 2–6) และความแม่นยำ มีผลโดยไม่ต้องรีสตาร์ท

## ความต้องการของระบบ

DeepSeek Harness เดสก์ท็อปที่มีโมเดลรองรับ reasoning; Fast Mode ต้องการ GPT TeamoRouter ที่อนุญาตและพร็อกซี loopback ในเครื่อง

## ข้อควรระวัง

- สร้างจากการรวมงาน MIT สองชิ้น: dsh-codex-effort-slider 2.0.4 และ dsh-think-speed 1.11.0 ดู NOTICE และ CONTRIBUTORS.md
- ความล้มเหลวใด ๆ ในการอภิปรายจะกลับไปสตรีมทางการ เพื่อให้ผู้ใช้ได้รับคำตอบเสมอ

## ใบอนุญาตและเครดิต

[MIT](LICENSE); รวมจากสองโปรเจกต์ MIT ดู NOTICE และ CONTRIBUTORS.md

---

ดูรายละเอียด ภาพหน้าจอ และหมายเหตุทางเทคนิคได้ที่ [เอกสารภาษาจีนฉบับเต็ม](README.md)

