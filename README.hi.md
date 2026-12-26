[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · **हिन्दी** · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning स्लाइडर, 5 गति मोड और Ultra चर्चा

Codex-शैली reasoning स्लाइडर और वास्तव में प्रभावी पाँच-स्तरीय गति नियंत्रण का विलय संस्करण (3.0.0): Standard / Fast Mode (नेटिव फ़ास्ट टियर) / Less Thinking / No Thinking / Ultra। Ultra में होस्ट कई मॉडलों को भूमिका बाँटकर समानांतर उत्तर और संश्लेषण कराता है। सभी नियंत्रण DSH मॉडल मेन्यू में हैं, राइट-क्लिक से दिखावट सैट होती है।

## मुख्य विशेषताएँ

- Reasoning स्लाइडर: मॉडल के reasoning.efforts के अनुकूल, छोड़ने पर कॉमिट होने वाला लाइव प्रीव्यू, 4 ड्रैग अनुभव, 3-रंग ग्रेडिएंट, स्टारडस्ट कण और 4 प्रभाव, Auto सजावटी मोड
- पाँच गति स्तर: Fast Mode सूचीबद्ध TeamoRouter GPTs के लिए लूपबैक-ओनली प्रॉक्सी से service_tier="fast" इंजेक्ट करता है; Less/No Thinking वास्तव में effort घटाते हैं और प्रॉम्प्ट/टूल बजट इंजेक्ट करते हैं
- No Thinking: प्रति-एजेंट tools.restrict टूल को write / web_search / web_fetch तक सीमित करता है, बाहर निकलते ही बहाल
- Ultra: Lead कार्य सौंपता है → सदस्य समानांतर → moderator संश्लेषण, फ़ॉलबैक प्रतिस्थापन, 10-मिनट कूलडाउन, टूल-कॉल पासथ्रू और Agent Teams एकीकरण सहित
- स्वतः आकार मेन्यू (240 px से min(440 px, 92vw)); छह स्वतंत्र होस्ट चैनल ताकि कोई एक विफलता भी नियंत्रण न हटाए

## त्वरित आरंभ

DSH प्लगिन पैनल से `dsh-effort-slider-pro` इंस्टॉल करें, या `install.cmd` / `install-profile.ps1` चलाएँ।
कंपोज़र के मॉडल मेन्यू में reasoning या गति स्लाइडर खींचें; दिखावट के लिए reasoning स्लाइडर पर राइट-क्लिक (600 ms लॉन्ग-प्रेस / Shift+F10) करें।
साइडबार More → Group Discussion में सक्षमता, बलपूर्वक चर्चा, आकार (सामान्य 2–20 / उच्च सटीकता 2–6) और सटीकता सैट करें; बिना रीस्टार्ट लागू होता है।

## सिस्टम आवश्यकताएँ

Reasoning-सक्षम मॉडल सहित DeepSeek Harness डेस्कटॉप; Fast Mode के लिए सूचीबद्ध TeamoRouter GPTs और स्थानीय लूपबैक प्रॉक्सी।

## नोट्स

- दो MIT कार्यों के विलय से बना: dsh-codex-effort-slider 2.0.4 और dsh-think-speed 1.11.0, देखें NOTICE और CONTRIBUTORS.md।
- चर्चा में कोई भी विफलता आधिकारिक स्ट्रीम पर लौट आती है ताकि उपयोगकर्ता को हमेशा उत्तर मिले।

## लाइसेंस और श्रेय

[MIT](LICENSE); दो MIT प्रोजेक्ट से विलय, देखें NOTICE और CONTRIBUTORS.md।

---

पूर्ण विवरण, स्क्रीनशॉट और तकनीकी जानकारी के लिए देखें [पूर्ण चीनी दस्तावेज़](README.md)

