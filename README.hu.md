[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · **Magyar** · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Érvelési csúszka, 5 sebességi mód és Ultra vita

A Codex-stílusú érvelési csúszka és a valóban hatékony ötszintű sebességszabályozás egyesített, továbbfejlesztett buildje (3.0.0): Standard / Fast Mode (natív gyors szint) / Less Thinking / No Thinking / Ultra. Az Ultra a gazdára bízza több modell hangszerelését szerepkiosztással → párhuzamos válaszokkal → összegzéssel. Minden vezérlő a DSH modellmenüjében található, jobb kattintásos megjelenési beállításokkal.

## Fő funkciók

- Érvelési csúszka: alkalmazkodik a modell reasoning.efforts értékeihez, élő előnézet elengedéskor rögzül, 4 húzási érzet, 3színű átmenetek, csillagpor és 4 effekt, dekoratív Auto mód
- Öt sebességi szint: a Fast Mode service_tier="fast" értéket injektál az engedélyezett TeamoRouter GPT-knek loopback-only proxy-n keresztül; a Less/No Thinking ténylegesen csökkenti az erőfeszítést és injektál promptokat/eszközkereteket
- No Thinking: az ügynökenkénti tools.restrict keményen az írás / web_search / web_fetch eszközökre korlátoz, kilépéskor azonnal visszaállít
- Ultra: Lead feladatokat oszt ki → tagok párhuzamosan → moderátor összegzi, tartalékcserével, 10 perces cooldown-nal, eszközhívás-átengedéssel és Agent Teams integrációval
- Automatikus méretű menü (240 px és min(440 px, 92vw) között); hat független gazdacsatorna, így egyetlen hiba soha nem távolítja el a vezérlőket

## Gyors indítás

Telepítse a `dsh-effort-slider-pro` bővítményt a DSH bővítménypanelről, vagy használja az `install.cmd` / `install-profile.ps1` fájlokat.
Húzza az érvelési vagy sebességi csúszkát a szerkesztő modellmenüjében; jobb kattintás az érvelési csúszkán (600 ms hosszú nyomás / Shift+F10) a megjelenési beállításokhoz.
Oldalsáv További → Csoportvita: engedélyezés, kötelező vita, méret (normál 2–20 / magas pontosság 2–6) és pontosság; a változások újraindítás nélkül érvényesülnek.

## Rendszerkövetelmények

DeepSeek Harness Desktop érvelést támogató modellel; a Fast Mode engedélyezett TeamoRouter GPT-ket és helyi loopback proxy-t igényel.

## Megjegyzések

- Két MIT-mű egyesítésével készült: dsh-codex-effort-slider 2.0.4 és dsh-think-speed 1.11.0, lásd NOTICE és CONTRIBUTORS.md.
- A vitában fellépő bármely hiba a hivatalos adatfolyamra esik vissza, így a felhasználó mindig kap választ.

## Licenc és köszönetnyilvánítás

[MIT](LICENSE); két MIT-projektből egyesítve, lásd NOTICE és CONTRIBUTORS.md.

---

A részletekért, képernyőképekért és műszaki megjegyzésekért lásd [Teljes kínai dokumentáció](README.md)

