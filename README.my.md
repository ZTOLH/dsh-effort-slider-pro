[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · **မြန်မာဘာသာ** · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — တွေးခေါ်မှုခလုတ်လျှော၊ အမြန်နှုန်း ၅ မျိုးနှင့် Ultra ဆွေးနွေးမှု

Codex ပုံစံ တွေးခေါ်မှုခလုတ်လျှောနှင့် တကယ့်ကို အကျိုးသက်ရောက်သော အဆင့် ၅ ဆင့် အမြန်နှုန်းထိန်းချုပ်မှုတို့ကို ပေါင်းစပ်ထားသော တိုးတက်လာသည့် build (3.0.0)။ Standard / Fast Mode (မူရင်း မြန်ဆန်သောအဆင့်) / Less Thinking / No Thinking / Ultra။ Ultra တွင် host က မော်ဒယ်များစွာကို အခန်းကဏ္ဍခွဲဝေ → တပြိုင်နက်ဖြေကြား → ခြုံငုံသုံးသပ်ခြင်းဖြင့် စီမံဆောင်ရွက်သည်။ ထိန်းချုပ်မှုအားလုံးကို DSH မော်ဒယ်မီနူးတွင် ညာကလစ်ဖြင့် အပြင်အဆင် ချိန်ညှိနိုင်သည်။

## အဓိက လုပ်ဆောင်ချက်များ

- တွေးခေါ်မှုခလုတ်လျှော: မော်ဒယ်၏ reasoning.efforts နှင့် လိုက်လျောညီထွေဖြစ်ပြီး လက်လွှတ်ချိန်တွင် အစမ်းကြည့်အဆင့် အတည်ပြုသည်။ ဆွဲရာခံစားမှု ၄ မျိုး၊ အရောင် ၃ မျိုး ကူးပြောင်းမှု၊ ကြယ်မှုန့်နှင့် အကျိုးသက်ရောက်မှု ၄ မျိုး၊ Auto အလှဆင်မုဒ်
- အမြန်နှုန်းအဆင့် ၅ ဆင့်: Fast Mode သည် loopback-only proxy မှတစ်ဆင့် ခွင့်ပြုထားသော TeamoRouter GPT များအတွက် service_tier="fast" ထိုးသွင်းသည်။ Less/No Thinking သည် အမှန်တကယ် အဆင့်လျှော့ချပြီး prompt/tool ဘတ်ဂျက်များ ထိုးသွင်းသည်
- No Thinking: agent အလိုက် tools.restrict က write / web_search / web_fetch သို့သာ tool များကို တင်းတင်းကျပ်ကျပ် ကန့်သတ်ပြီး ထွက်ချိန်တွင် ချက်ချင်း ပြန်လည်ရရှိစေသည်
- Ultra: Lead က လုပ်ငန်းခွဲဝေ → အဖွဲ့ဝင်များ တပြိုင်နက် → moderator ခြုံငုံသည်။ အရန်အစားထိုးမှု၊ ၁၀ မိနစ် cooldown၊ tool-call ဖြတ်သန်းခွင့်နှင့် Agent Teams ပေါင်းစပ်မှု ပါဝင်သည်
- အလိုအလျောက် အရွယ်အစား မီနူး (240 px မှ min(440 px, 92vw))။ လွတ်လပ်သော host လမ်းကြောင်း ၆ ခုရှိသဖြင့် တစ်ခုခု ချို့ယွင်းရုံဖြင့် ထိန်းချုပ်မှုများ ပျောက်ဆုံးခြင်း မရှိပါ

## အမြန်စတင်ရန်

DSH plugin panel မှ `dsh-effort-slider-pro` ကို တပ်ဆင်ပါ သို့မဟုတ် `install.cmd` / `install-profile.ps1` ကို သုံးပါ။
composer ၏ မော်ဒယ်မီနူးတွင် တွေးခေါ်မှု သို့မဟုတ် အမြန်နှုန်းခလုတ်လျှောကို ဆွဲပါ။ အပြင်အဆင်အတွက် တွေးခေါ်မှုခလုတ်လျှောပေါ် ညာကလစ် (၆၀၀ ms ကြာနှိပ် / Shift+F10) လုပ်ပါ။
ဘေးဘက် More → Group Discussion တွင် ဖွင့်ရန်၊ မဖြစ်မနေ ဆွေးနွေးရန်၊ အရွယ်အစား (ပုံမှန် ၂–၂၀ / တိကျမှုမြင့် ၂–၆) နှင့် တိကျမှုကို သတ်မှတ်သည်။ ပြန်မစရာ မလိုဘဲ အကျိုးသက်ရောက်သည်။

## စနစ်လိုအပ်ချက်များ

တွေးခေါ်မှုပံ့ပိုးသော မော်ဒယ်ပါသည့် DeepSeek Harness Desktop။ Fast Mode အတွက် ခွင့်ပြုထားသော TeamoRouter GPT နှင့် ဒေသတွင်း loopback proxy လိုအပ်သည်။

## မှတ်ချက်များ

- MIT လက်ရာနှစ်ခုကို ပေါင်းစပ်တည်ဆောက်ထားခြင်း ဖြစ်သည်: dsh-codex-effort-slider 2.0.4 နှင့် dsh-think-speed 1.11.0။ NOTICE နှင့် CONTRIBUTORS.md ကို ကြည့်ပါ။
- ဆွေးနွေးမှုတွင် မည်သည့်ချို့ယွင်းမှုမဆို တရားဝင် stream သို့ ပြန်လည်ရောက်ရှိသဖြင့် အသုံးပြုသူက အမြဲ အဖြေရရှိပါသည်။

## လိုင်စင်နှင့် ကျေးဇူးတင်စကား

[MIT](LICENSE)။ MIT ပရောဂျက်နှစ်ခုမှ ပေါင်းစပ်ထားသည်။ NOTICE နှင့် CONTRIBUTORS.md ကို ကြည့်ပါ။

---

အသေးစိတ်၊ ဖန်သားပြင်ဓာတ်ပုံနှင့် နည်းပညာမှတ်ချက်များအတွက် ကြည့်ပါ [အပြည့်အစုံ တရုတ်စာရွက်စာတမ်း](README.md)

