[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · **தமிழ்** · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Reasoning சாய்வுத்தண்டு, 5 வேக முறைகள் & Ultra விவாதம்

Codex பாணி reasoning சாய்வுத்தண்டு மற்றும் உண்மையில் செயல்படும் ஐந்து நிலை வேகக் கட்டுப்பாட்டின் இணைந்த மேம்படுத்திய பதிப்பு (3.0.0): Standard / Fast Mode (உள்ளமை விரைவு நிலை) / Less Thinking / No Thinking / Ultra. Ultra-வில் பல மாதிரிகளுக்குப் பாத்திரங்கள் பங்கிட்டு இணையான பதில்களையும் ஒருங்கிணைப்பையும் ஹோஸ்ட் ஏற்பாடு செய்கிறது. அனைத்தும் DSH மாதிரி பட்டியலில், வலது கிளிக் மூலம் தோற்றம் அமைக்கப்படுகிறது.

## முக்கிய அம்சங்கள்

- Reasoning சாய்வுத்தண்டு: மாதிரியின் reasoning.efforts-க்கு ஏற்ப மாறும், விடும்போது உறுதியாகும் நேரடி முன்னோட்டம், 4 இழுக்கும் உணர்வுகள், 3-நிற சாய்வு, நட்சத்திரத் தூசித் துகள்கள், 4 விளைவுகள், Auto அலங்கார முறை
- ஐந்து வேக நிலைகள்: Fast Mode அனுமதிக்கப்பட்ட TeamoRouter GPT-களுக்கு உள்ளூர் loopback பிலக்ஸ் மூலம் service_tier="fast" ஊசி செய்கிறது; Less/No Thinking உண்மையாக effort-ஐக் குறைத்து குறிப்பு/கருவி நிதியை ஊசி செய்கின்றன
- No Thinking: ஒவ்வொரு முகவருக்கும் tools.restrict கருவிகளை write / web_search / web_fetch எனக் கடுமையாகக் கட்டுப்படுத்தி, வெளியேறும்போது உடனே மீட்டமைக்கிறது
- Ultra: Lead பணிகள் பங்கிடுகிறார் → உறுப்பினர்கள் இணையாக → moderator ஒருங்கிணைக்கிறார்; மாற்று வழி, 10-நிமிட குளிரூட்டல், கருவி அழைப்பு கடத்தல், Agent Teams இணைப்பு
- தானாக அளவு மாறும் பட்டியல் (240 px முதல் min(440 px, 92vw)); ஆறு சுதந்திர ஹோஸ்ட் சேனல்கள் எனவே ஒற்றைத் தோல்வியும் கட்டுப்பாடுகளை நீக்காது

## விரைவுத் தொடக்கம்

DSH செருகு நிரல் பலகையிலிருந்து `dsh-effort-slider-pro` நிறுவவும், அல்லது `install.cmd` / `install-profile.ps1` பயன்படுத்தவும்.
எழுத்துப் பெட்டியின் மாதிரி பட்டியலில் reasoning அல்லது வேக சாய்வுத்தண்டை இழுக்கவும்; தோற்றத்திற்கு reasoning சாய்வுத்தண்டில் வலது கிளிக் (600 ms நீண்ட அழுத்தம் / Shift+F10).
பக்கப்பட்டி More → Group Discussion இயக்கம், கட்டாய விவாதம், அளவு (இயல்பு 2–20 / அதிக துல்லியம் 2–6), துல்லியம் அமைக்கிறது; மறுதொடக்கம் இல்லாமல் பயன்படும்.

## கணினி தேவைகள்

reasoning ஆதரிக்கும் மாதிரியுடன் DeepSeek Harness டெஸ்க்டாப்; Fast Mode-க்கு அனுமதிக்கப்பட்ட TeamoRouter GPT-கள் மற்றும் உள்ளூர் loopback பிலக்ஸ்.

## குறிப்புகள்

- இரு MIT படைப்புகளை இணைத்து உருவாக்கப்பட்டது: dsh-codex-effort-slider 2.0.4 மற்றும் dsh-think-speed 1.11.0, காண்க NOTICE மற்றும் CONTRIBUTORS.md.
- விவாதத்தில் ஏதேனும் தோல்வி அதிகாரப்பூர்வ ஸ்ட்ரீமுக்குத் திரும்பி, பயனருக்கு எப்போதும் பதில் கிடைக்கும்.

## உரிமம் & நன்றி

[MIT](LICENSE); இரு MIT திட்டங்களிலிருந்து இணைக்கப்பட்டது, காண்க NOTICE மற்றும் CONTRIBUTORS.md.

---

முழு விவரங்கள், திரைச் சித்திரங்கள் மற்றும் தொழில்நுட்ப குறிப்புகளுக்கு பார்க்கவும் [முழு சீன ஆவணம்](README.md)

