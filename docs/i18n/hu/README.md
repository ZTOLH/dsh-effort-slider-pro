[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

[MIT](../../../LICENSE); két MIT-projektből egyesítve, lásd NOTICE és CONTRIBUTORS.md.

---

A részletekért, képernyőképekért és műszaki megjegyzésekért lásd [Teljes kínai dokumentáció](../../../README.md)

