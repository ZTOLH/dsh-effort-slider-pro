[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · **తెలుగు** · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning స్లైడర్, 5 వేగ మోడ్లు & Ultra చర్చ

Codex-శైలి reasoning స్లైడర్, నిజంగా పనిచేసే ఐదు-స్థాయి వేగ నియంత్రణల విలీన మెరుగైన బిల్డ్ (3.0.0): Standard / Fast Mode (స్థానిక ఫాస్ట్ టియర్) / Less Thinking / No Thinking / Ultra. Ultra లో హోస్ట్ బహుళ మోడల్లకు పాత్రలు పంచి సమాంతర సమాధానాలు, సంశ్లేషణ చేయిస్తుంది. అన్ని నియంత్రణలు DSH మోడల్ మెనూలో, కుడి-క్లిక్‍తో రూపం సెట్ అవుతాయి.

## ముఖ్య లక్షణాలు

- Reasoning స్లైడర్: మోడల్ reasoning.efforts కు అనుగుణం, వదిలినప్పుడు కమిట్ అయ్యే లైవ్ ప్రివ్యూ, 4 లాగే అనుభూతులు, 3-రంగు గ్రేడియెంట్లు, స్టార్‍డస్ట్ కణాలు, 4 ప్రభావాలు, Auto అలంకరణ మోడ్
- ఐదు వేగ స్థాయిలు: Fast Mode అనుమతించిన TeamoRouter GPT లకు లూప్‍బ్యాక్-ఓన్లీ ప్రాక్సీ ద్వారా service_tier="fast" ఇంజెక్ట్ చేస్తుంది; Less/No Thinking నిజంగా effort తగ్గించి ప్రాంప్ట్/టూల్ బడ్జెట్లు ఇంజెక్ట్ చేస్తాయి
- No Thinking: ప్రతి-ఏజెంట్ tools.restrict టూల్లను కఠినంగా write / web_search / web_fetch కు పరిమితం చేస్తుంది, బయటికి వచ్చిన వెంటనే తిరిగి వస్తాయి
- Ultra: Lead పనులు పంచుతాడు → సభ్యులు సమాంతరంగా → moderator సంశ్లేషణ, ఫాల్‍బ్యాక్ మార్పు, 10-నిమిషాల కూల్‍డౌన్, టూల్-కాల్ పాస్‍త్రూ, Agent Teams అనుసంధానం
- ఆటో-సైజ్ మెనూ (240 px నుండి min(440 px, 92vw)); ఆరు స్వతంత్ర హోస్ట్ ఛానళ్లు కాబట్టి ఒకే వైఫల్యం నియంత్రణలను తొలగించదు

## త్వరిత ప్రారంభం

DSH ప్లగిన్ ప్యానల్ నుండి `dsh-effort-slider-pro` ఇన్‍స్టాల్ చేయండి, లేదా `install.cmd` / `install-profile.ps1` నడపండి.
కంపోజర్ మోడల్ మెనూలో reasoning లేదా వేగ స్లైడర్ లాగండి; రూపం కోసం reasoning స్లైడర్‍పై కుడి-క్లిక్ (600 ms లాంగ్-ప్రెస్ / Shift+F10) చేయండి.
సైడ్‍బార్ More → Group Discussion లో ఎనేబుల్, ఫోర్స్ డిస్కషన్, పరిమాణం (సాధారణ 2–20 / అధిక ఖచ్చితత్వం 2–6), ఖచ్చితత్వం సెట్ చేయండి; రీస్టార్ట్ లేకుండా వర్తిస్తుంది.

## సిస్టమ్ అవసరాలు

reasoning-సమర్థ మోడల్‍తో DeepSeek Harness డెస్క్‍టాప్; Fast Mode కు అనుమతించిన TeamoRouter GPT లు, స్థానిక లూప్‍బ్యాక్ ప్రాక్సీ.

## గమనికలు

- రెండు MIT రచనల విలీనంతో నిర్మించారు: dsh-codex-effort-slider 2.0.4, dsh-think-speed 1.11.0; చూడండి NOTICE, CONTRIBUTORS.md.
- చర్చలో ఏదైనా వైఫల్యం అధికారిక స్ట్రీమ్‍కు తిరిగి వెళ్తుంది, తద్వారా వాడుకరికి ఎల్లప్పుడూ సమాధానం లభిస్తుంది.

## లైసెన్స్ & కృతజ్ఞతలు

[MIT](LICENSE); రెండు MIT ప్రాజెక్ట్ల నుండి విలీనం, చూడండి NOTICE, CONTRIBUTORS.md.

---

పూర్తి వివరాలు, స్క్రీన్‌షాట్లు మరియు సాంకేతిక గమనికల కోసం చూడండి [పూర్తి చైనీస్ డాక్యుమెంటేషన్](README.md)

