[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · **मराठी** · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning स्लाइडर, 5 वेग मोड व Ultra चर्चा

Codex-शैली reasoning स्लाइडर व खरोखर प्रभावी पाच-स्तरीय वेग नियंत्रणाचे विलीनीकरण (3.0.0): Standard / Fast Mode (नेटिव्ह फास्ट टियर) / Less Thinking / No Thinking / Ultra. Ultra मध्ये होस्ट अनेक मॉडलांना भूमिका वाटून समांतर उत्तरे व एकत्रीकरण करवतो. सर्व नियंत्रणे DSH मॉडल मेन्यूत, उजवा-क्लिकने स्वरूप बदलता येते.

## मुख्य वैशिष्ट्ये

- Reasoning स्लाइडर: मॉडलच्या reasoning.efforts शी जुळतो, सोडल्यावर कमिट होणारा लाइव्ह प्रीव्ह्यू, 4 ओढ अनुभव, 3-रंग ग्रेडियंट, ताऱ्यांचे कण व 4 प्रभाव, Auto सजावटी मोड
- पाच वेग स्तर: Fast Mode सूचीबद्ध TeamoRouter GPTs साठी लूपबॅक-ओनली प्रॉक्सीद्वारे service_tier="fast" इंजेक्ट करतो; Less/No Thinking खरोखर effort कमी करतात व प्रॉम्प्ट/टूल बजट इंजेक्ट करतात
- No Thinking: प्रति-एजंट tools.restrict टूल्सना कडकपणे write / web_search / web_fetch पुरते मर्यादित ठेवते, बाहेर पडताच पुनर्संचयित
- Ultra: Lead कामे वाटतो → सदस्य समांतर → moderator एकत्र करतो, फॉलबॅक बदली, 10-मिनिट कूलडाउन, टूल-कॉल पासथ्रू व Agent Teams एकत्रीकरणासह
- स्वयं-आकार मेन्यू (240 px ते min(440 px, 92vw)); सहा स्वतंत्र होस्ट चॅनेल्समुळे एखादे अपयशही नियंत्रणे काढून टाकत नाही

## झटपट सुरुवात

DSH प्लगिन पॅनलमधून `dsh-effort-slider-pro` इन्स्टॉल करा, किंवा `install.cmd` / `install-profile.ps1` चालवा.
कंपोजरच्या मॉडल मेन्यूत reasoning किंवा वेग स्लाइडर ओढा; स्वरूपासाठी reasoning स्लाइडरवर उजवा-क्लिक (600 ms लॉन्ग-प्रेस / Shift+F10) करा.
साइडबार More → Group Discussion मध्ये सक्रियता, अनिवार्य चर्चा, आकार (सामान्य 2–20 / उच्च अचूकता 2–6) व अचूकता सेट करा; रीस्टार्ट विना लागू

## सिस्टम आवश्यकता

reasoning-सक्षम मॉडलसह DeepSeek Harness डेस्कटॉप; Fast Mode साठी सूचीबद्ध TeamoRouter GPTs व स्थानिक लूपबॅक प्रॉक्सी.

## टिपा

- दोन MIT कामांच्या विलीनीकरणातून तयार: dsh-codex-effort-slider 2.0.4 व dsh-think-speed 1.11.0, पहा NOTICE व CONTRIBUTORS.md.
- चर्चेतील कोणतेही अपयश अधिकृत स्ट्रीमकडे परत जाते जेणेकरून वापरकर्त्याला नेहमी उत्तर मिळते.

## परवाना व श्रेय

[MIT](LICENSE); दोन MIT प्रकल्पांचे विलीनीकरण, पहा NOTICE व CONTRIBUTORS.md.

---

संपूर्ण तपशील, स्क्रीनशॉट आणि तांत्रिक माहितीसाठी पहा [संपूर्ण चीनी दस्तऐवज](README.md)

