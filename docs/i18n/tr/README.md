[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Reasoning Kaydırıcısı, 5 Hız Modu & Ultra Tartışma

Codex tarzı reasoning kaydırıcısı ile gerçekten etkili beş düzeyli hız kontrolünün birleştirilmiş geliştirilmiş sürümü (3.0.0): Standard / Fast Mode (yerel hızlı katman) / Less Thinking / No Thinking / Ultra. Ultra'da ana bilgisayar birden çok modeli rol dağıtımı → paralel yanıtlar → sentez ile yönetir. Tüm kontroller DSH model menüsündedir, sağ tıklama ile görünüm ayarlanır.

## Ana Özellikler

- Reasoning kaydırıcısı: modelin reasoning.efforts değerine uyar, bırakıldığında onaylanan canlı önizleme, 4 sürükleme hissi, 3 renkli gradyan, yıldız tozu parçacıkları ve 4 efekt, Auto dekoratif mod
- Beş hız düzeyi: Fast Mode yalnızca loopback vekili üzerinden izinli TeamoRouter GPT'ler için service_tier="fast" enjekte eder; Less/No Thinking gerçekten effort düşürür ve istem/araç bütçesi enjekte eder
- No Thinking: ajan başına tools.restrict araçları write / web_search / web_fetch ile sıkı sınırlar, çıkışta hemen geri yükler
- Ultra: Lead görev dağıtır → üyeler paralel → moderator sentezler; yedek değiştirme, 10 dakikalık bekleme, araç çağrısı geçişi ve Agent Teams entegrasyonu ile
- Otomatik boyutlanan menü (240 px'den min(440 px, 92vw)'ye); altı bağımsız ana bilgisayar kanalı sayesinde tek bir arıza kontrolleri kaldırmaz

## Hızlı Başlangıç

`dsh-effort-slider-pro` aracını DSH eklenti panelinden kurun veya `install.cmd` / `install-profile.ps1` kullanın.
Oluşturucunun model menüsünde reasoning veya hız kaydırıcısını sürükleyin; görünüm için reasoning kaydırıcısına sağ tıklayın (600 ms uzun basma / Shift+F10).
Kenar çubuğu More → Group Discussion etkinleştirme, zorunlu tartışma, boyut (normal 2–20 / yüksek hassasiyet 2–6) ve hassasiyeti ayarlar; yeniden başlatma olmadan uygulanır.

## Sistem Gereksinimleri

Reasoning destekleyen modelle DeepSeek Harness masaüstü; Fast Mode için izinli TeamoRouter GPT'ler ve yerel loopback vekili.

## Notlar

- İki MIT eserinin birleştirilmesiyle oluşturuldu: dsh-codex-effort-slider 2.0.4 ve dsh-think-speed 1.11.0, bkz. NOTICE ve CONTRIBUTORS.md.
- Tartışmadaki herhangi bir arıza resmi akışa düşer, böylece kullanıcı her zaman yanıt alır.

## Lisans ve Katkılar

[MIT](../../../LICENSE); iki MIT projesinden birleştirildi, bkz. NOTICE ve CONTRIBUTORS.md.

---

Tüm ayrıntılar, ekran görüntüleri ve teknik notlar için bkz. [Tam Çince Belgeler](../../../README.md)

