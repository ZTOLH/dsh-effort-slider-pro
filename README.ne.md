[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · **नेपाली** · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — तर्क स्लाइडर, 5 गति मोड र Ultra छलफल

Codex-शैली तर्क स्लाइडर र वास्तवमा प्रभावकारी पाँच-स्तर गति नियन्त्रणको संयुक्त सुधारिएको बिल्ड (3.0.0): Standard / Fast Mode (मूल छिटो स्तर) / Less Thinking / No Thinking / Ultra। Ultra मा होस्टले धेरै मोडेललाई भूमिका बाँडफाँड → समानान्तर उत्तर → सारांशका साथ समन्वय गर्छ। सबै नियन्त्रण DSH मोडेल मेनुमा दायाँ-क्लिक रूप/seटिङसहित छन्।

## मुख्य विशेषताहरू

- तर्क स्लाइडर: मोडेलको reasoning.efforts अनुसार अनुकूलित, छोड्दा लाइभ पूर्वावलोकन पुष्टि, 4 तान्ने अनुभूति, 3-रङ ग्रेडियन्ट, ताराधूलो र 4 प्रभाव, Auto सजावटी मोड
- पाँच गति स्तर: Fast Mode ले loopback-only प्रक्सीमार्फत अनुमतिप्राप्त TeamoRouter GPT का लागि service_tier="fast" इन्जेक्सन गर्छ; Less/No Thinking साँच्चै प्रयास घटाउँछन् र प्रम्प्ट/उपकरण बजेट इन्जेक्सन गर्छन्
- No Thinking: प्रति-एजेन्ट tools.restrict ले उपकरणलाई write / web_search / web_fetch मा कडाइका साथ सीमित गर्छ, बाहिर निस्कने बित्तिकै फर्काउँछ
- Ultra: Lead ले कार्य बाँड्छ → सदस्यहरू समानान्तर → मध्यस्थ सारांशित गर्छ, विकल्प प्रतिस्थापन, 10-मिनेट cooldown, tool-call पासथ्रु र Agent Teams एकीकरणसहित
- स्वतः-आकार मेनु (240 px देखि min(440 px, 92vw)); छः स्वतन्त्र होस्ट च्यानल, त्यसैले एउटा विफलताले कहिल्यै नियन्त्रण हटाउँदैन

## छिटो सुरुवात

DSH प्लगइन प्यानलबाट `dsh-effort-slider-pro` इन्स्टल गर्नुहोस् वा `install.cmd` / `install-profile.ps1` प्रयोग गर्नुहोस्।
कम्पोजरको मोडेल मेनुमा तर्क वा गति स्लाइडर तान्नुहोस्; रूप/seटिङका लागि तर्क स्लाइडरमा दायाँ-क्लिक (600 ms लामो थिचाइ / Shift+F10) गर्नुहोस्।
साइडबार More → Group Discussion ले सक्षमता, अनिवार्य छलफल, आकार (सामान्य 2–20 / उच्च सटीकता 2–6) र सटीकता मिलाउँछ; परिवर्तन पुनःसुरु बिना लागू हुन्छ।

## प्रणाली आवश्यकताहरू

तर्क समर्थन गर्ने मोडेलसहितको DeepSeek Harness Desktop; Fast Mode का लागि अनुमतिप्राप्त TeamoRouter GPT र स्थानीय loopback प्रक्सी चाहिन्छ।

## नोटहरू

- दुई MIT कृतिहरू संयुक्त गरी बनेको हो: dsh-codex-effort-slider 2.0.4 र dsh-think-speed 1.11.0, NOTICE र CONTRIBUTORS.md हेर्नुहोस्।
- छलफलमा जुनसुकै विफलता भए पनि आधिकारिक स्ट्रिममा फर्किन्छ, त्यसैले प्रयोगकर्ताले सधैँ उत्तर पाउँछ।

## इजाजतपत्र र श्रेय

[MIT](LICENSE); दुई MIT परियोजनाबाट संयुक्त, NOTICE र CONTRIBUTORS.md हेर्नुहोस्।

---

पूर्ण विवरण, स्क्रिनसट र प्राविधिक नोटहरूका लागि हेर्नुहोस् [पूर्ण चिनियाँ कागजात](README.md)

