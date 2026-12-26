[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · **বাংলা** · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning স্লাইডার, 5 গতি মোড ও Ultra আলোচনা

Codex-শৈলীর reasoning স্লাইডার ও সত্যিই কার্যকর পাঁচ-স্তরের গতি নিয়ন্ত্রণের একত্রিত উন্নত সংস্করণ (3.0.0): Standard / Fast Mode (নেটিভ ফাস্ট টিয়ার) / Less Thinking / No Thinking / Ultra। Ultra-তে হোস্ট একাধিক মডেলকে ভূমিকা দিয়ে সমান্তরাল উত্তর ও সংশ্লেষণ করায়। সব নিয়ন্ত্রণ DSH মডেল মেনুতে, রাইট-ক্লিকে চেহারা সেট হয়।

## মূল বৈশিষ্ট্য

- Reasoning স্লাইডার: মডেলের reasoning.efforts-এর সাথে খাপ খায়, ছেড়ে দিলে কমিট হওয়া লাইভ প্রিভিউ, 4 ড্র্যাগ অনুভূতি, 3-রঙ গ্রেডিয়েন্ট, স্টারডাস্ট কণা ও 4 প্রভাব, Auto সাজসজ্জা মোড
- পাঁচ গতি স্তর: Fast Mode তালিকাভুক্ত TeamoRouter GPTs-এর জন্য লুপব্যাক-অনলি প্রক্সি দিয়ে service_tier="fast" ইনজেক্ট করে; Less/No Thinking সত্যিই effort কমায় ও প্রম্প্ট/টুল বাজেট ইনজেক্ট করে
- No Thinking: প্রতি-এজেন্ট tools.restrict টুলকে write / web_search / web_fetch-এ সীমাবদ্ধ করে, বের হলেই পুনরুদ্ধার
- Ultra: Lead কাজ বণ্টন → সদস্যরা সমান্তরাল → moderator সংশ্লেষণ, ফলব্যাক প্রতিস্থাপন, 10-মিনিট কুলডাউন, টুল-কল পাসথ্রু ও Agent Teams সংযোজনসহ
- স্বয়ংক্রিয় আকারের মেন্যু (240 px থেকে min(440 px, 92vw)); ছয়টি স্বতন্ত্র হোস্ট চ্যানেল যাতে একটিও ব্যর্থতা নিয়ন্ত্রণ সরিয়ে না দেয়

## দ্রুত শুরু

DSH প্লাগিন প্যানেল থেকে `dsh-effort-slider-pro` ইনস্টল করুন, অথবা `install.cmd` / `install-profile.ps1` চালান।
কম্পোজারের মডেল মেনুতে reasoning বা গতি স্লাইডার টানুন; চেহারার জন্য reasoning স্লাইডারে রাইট-ক্লিক (600 ms লং-প্রেস / Shift+F10) করুন।
সাইডবার More → Group Discussion-এ সক্রিয়তা, বাধ্যতামূলক আলোচনা, আকার (সাধারণ 2–20 / উচ্চ নিখুঁততা 2–6) ও নিখুঁততা সেট করুন; রিস্টার্ট ছাড়াই প্রয়োগ হয়।

## সিস্টেম প্রয়োজনীয়তা

Reasoning-সক্ষম মডেলসহ DeepSeek Harness ডেস্কটপ; Fast Mode-এর জন্য তালিকাভুক্ত TeamoRouter GPTs ও স্থানীয় লুপব্যাক প্রক্সি।

## নোট

- দুটি MIT কাজের একত্রণে তৈরি: dsh-codex-effort-slider 2.0.4 ও dsh-think-speed 1.11.0, দেখুন NOTICE ও CONTRIBUTORS.md।
- আলোচনার যেকোনো ব্যর্থতা অফিশিয়াল স্ট্রিমে ফিরে যায় যাতে ব্যবহারকারী সবসময় উত্তর পান।

## লাইসেন্স ও কৃতিত্ব

[MIT](LICENSE); দুটি MIT প্রকল্প থেকে একত্রিত, দেখুন NOTICE ও CONTRIBUTORS.md।

---

বিস্তারিত, স্ক্রিনশট ও প্রযুক্তিগত তথ্যের জন্য দেখুন [সম্পূর্ণ চীনা ডকুমেন্টেশন](README.md)

