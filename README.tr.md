[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · **Türkçe** · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

[MIT](LICENSE); iki MIT projesinden birleştirildi, bkz. NOTICE ve CONTRIBUTORS.md.

---

Tüm ayrıntılar, ekran görüntüleri ve teknik notlar için bkz. [Tam Çince Belgeler](README.md)

