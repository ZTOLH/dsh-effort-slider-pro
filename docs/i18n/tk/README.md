[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Tətbiq etdiyi slider, 5 sürət modu və Ultra sozlaşması

Codex stilində tətbiq edilən sliderın yaxşılaşdırılmış versiyası (3.0.0) və 5-ə qədər effektli sürət nümayişi birleşdirildi: Standart / Hızlı mod (yerli hız tətbiq edilməsi) / Az düşünmə / Yoxlama / Ultra. Ultra, host bir neçə modeli rol təyin edərək → paralel cavablar → sintez etmək üçün işləyir. Bütün nümayişlər DSH model menyusunda, sağ klik ilə təyin edilir.

## Öňki aýratynlyklar

- Tətbiq etdiyi slider: modelin reasoning.effortsına uyğunlaşır, növbəti nümayişin əsasında qurulmuşdur, 4 drag hissi, 3-rəngli graduslar, stardust parçaları və 4 effekt, otomatik dekorativ mod
- 5 sürət seviyyesi: Hızlı mod, TeamoRouter GPT-lər üçün "service_tier=fast" daxil edir, yalnız qayta qurulmuş proxy vasitəsilə; Az / Yoxlama düşünməsi gerçək hərəkət azalır və əmrlər/arsa bazarı qiymətləndirilir
- Yoxlama: hər agent üçün tools.restrict qeyd edilmiş qarışıq limitləri yazma / web_search / web_fetch üçün qaytarmaq, çıxışdan sonra ancaq qaytarmaq
- Ultra: Başlanğıc işləyir → paralel əməliyyatlar üçün üzvlər → moderator sintez edir, yerinə yetirilmə kimi, 10 dəqiqəli təkri, əmrlər keçirilir və Agent Teams ilə integrasiya olunur
- Otomatik ölçülü meny (240 px - min(440 px, 92vw)); altı bağımsız ana bilgisayar kanalı, herhangi bir tek hatanın kontrolleri kaldırmasından korunur

## Tizden başlamak

DSH plugin panelindən `dsh-effort-slider-pro` ni yerleştirin yoki `install.cmd` / `install-profile.ps1` ni istifade edin
Kompozitor model menyundaki nəzərə alma və sürət sliderni itirin; nəzərə alma sliderni (600 ms uzun tıklayış / Shift+F10) sağ tıklayarak görünüş ayarlarını dəyişin
Tərəfli menü → Group Discussion, əsaslanma, zorla təbii əlaqə, ölçüsü (normal 2–20 / yuxarı nəzərə alma 2–6) və nəzərə alma üçün ayarlar; dəyişikliklər yenidən başlatmadan uygulanır

## Çykgytlar

DeepSeek Harness istifadə edilən model, nəzərə alma imkanı olan; Yerli modda TeamoRouter GPT-ları qeyd edilməsi və yerli loopback proxy tələb olunur

## Ýapyklamalar

- MIT işlərinin bir-birinə birləşdirilməsi ilə yaradıldı: dsh-codex-effort-slider 2.0.4 və dsh-think-speed 1.11.0, NOTICE və CONTRIBUTORS.md-də görülür
- Təbii əlaqədəki herhangi bir qurulmuş quruluş hər zaman ofisial akışa qayıtmaq üçün qaytarılır, bu sayda istifadəçi həmişə cavab alır

## Lisans we kreditler

[MIT](../../../LICENSE); MIT proyektlerindən bir-birinə birləşdirildi, NOTICE və CONTRIBUTORS.md-də görülür

---

Galyberse - de, bu barada köpräk bilmek üçin [Gümraçlanan Çinçe okamak](../../../README.md)

