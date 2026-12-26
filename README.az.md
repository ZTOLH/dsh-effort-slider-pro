[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · **Azərbaycan** · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Əql Sürgüsü, 5 Sürət Rejimi və Ultra Müzakirə

Codex üslublu əql sürgüsü ilə həqiqətən işləyən beş səviyyəli sürət idarəsinin birləşdirilmiş təkmilləşdirilmiş quruluşu (3.0.0): Standard / Fast Mode (yerli sürətli səviyyə) / Less Thinking / No Thinking / Ultra. Ultra bir neçə modeli rol bölgüsü → paralel cavablar → sintez yolu ilə hostun əlaqələndirməsinə imkan verir. Bütün idarələr sağ klik görünüş parametrləri ilə DSH model menüsündədir.

## Əsas Xüsusiyyətlər

- Əql sürgüsü: modelin reasoning.efforts parametrindən aslı olaraq uyğunlaşır, buraxdıqda canlı önizləmə təsdiqlənir, 4 sürükləmə hissi, 3 rəngli keçid, ulduz tozu və 4 effekt, Auto dekorativ rejimi
- Beş sürət səviyyəsi: Fast Mode loopback-only proxy vasitəsilə ağ siyahıya alınmış TeamoRouter GPT-lər üçün service_tier="fast" yeridir; Less/No Thinking həqiqətən səyi azaldır və prompt/alət büdcələri yeridir
- No Thinking: hər agent üçün tools.restrict alətləri write / web_search / web_fetch ilə sərt məhdudlaşdırır, çıxışda dərhal bərpa olunur
- Ultra: Lead tapşırıqları bölür → üzvlər paralel → moderator ümumiləşdirir; ehtiyat əvəzləmə, 10 dəqiqəlik cooldown, alət çağırışlarının ötürülməsi və Agent Teams inteqrasiyası ilə
- Avtomatik ölçülü menyu (240 px-dən min(440 px, 92vw)-ə qədər); altı müstəqil host kanalı, beləliklə tək bir xəta idarələri heç vaxt silmir

## Sürətli Başlanğıc

`dsh-effort-slider-pro` paketini DSH plaqin panelindən quraşdırın və ya `install.cmd` / `install-profile.ps1` fayllarından istifadə edin.
Kompozitorun model menüsündə əql və ya sürət sürgüsünü sürükləyin; görünüş parametrləri üçün əql sürgüsünə sağ klikləyin (600 ms uzun basma / Shift+F10).
Yan panel More → Group Discussion aktivləşdirməni, məcburi müzakirəni, ölçünü (normal 2–20 / yüksək dəqiqlik 2–6) və dəqiqliyi tənzimləyir; dəyişikliklər yenidən başlatmadan tətbiq olunur.

## Sistem Tələbləri

Əql dəstəyi olan modeli olan DeepSeek Harness Desktop; Fast Mode ağ siyahıya alınmış TeamoRouter GPT-lər və yerli loopback proxy tələb edir.

## Qeydlər

- İki MIT əsəri birləşdirilərək hazırlanıb: dsh-codex-effort-slider 2.0.4 və dsh-think-speed 1.11.0, NOTICE və CONTRIBUTORS.md-ə baxın.
- Müzakirədə hər hansı xəta rəsmi axına qayıdır, beləliklə istifadəçi həmişə cavab alır.

## Lisenziya və Kreditlər

[MIT](LICENSE); iki MIT layihəsindən birləşdirilib, NOTICE və CONTRIBUTORS.md-ə baxın.

---

Bütün detallar, ekran görüntüləri və texniki qeydlər üçün baxın [Tam Çin sənədləri](README.md)

