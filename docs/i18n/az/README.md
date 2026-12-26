[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

[MIT](../../../LICENSE); iki MIT layihəsindən birləşdirilib, NOTICE və CONTRIBUTORS.md-ə baxın.

---

Bütün detallar, ekran görüntüləri və texniki qeydlər üçün baxın [Tam Çin sənədləri](../../../README.md)

