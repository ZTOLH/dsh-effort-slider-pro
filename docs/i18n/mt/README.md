[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Slider ta' Raġunar, 5 Modi ta' Veloċità u Diskussjoni Ultra

Bini mtejba magħquda (3.0.0) tas-slider tar-raġunament ta 'l-istil tal-Codex u kontroll tal-veloċità ta' ħames livelli tassew effettiv: Standard / Modalità Mgħaġġla (livell veloċi nattiv) / Inqas Ħsieb / Ebda Ħsieb / Ultra. Ultra għandu l-host orkestra mudelli multipli b'assenjazzjoni ta 'rwol → tweġibiet paralleli → sinteżi. Il-kontrolli kollha jgħixu fil-menu tal-mudell DSH b'settings tad-dehra tal-ikklikkja tal-lemin.

## Karatteristiċi

- Slider tar-raġunament: jadatta għar-raġunament.efforts tal-mudell, preview live impenjata mar-rilaxx, 4 tħoss tkaxkir, gradjenti bi 3 kuluri, partiċelli ta 'stardust u 4 effetti, Mod dekorattiv awtomatiku
- Ħames livelli ta' veloċità: Modalità Mgħaġġla tinjetta service_tier="fast" għal TeamoRouter GPTs fil-lista bajda permezz ta' proxy loopback-only; Inqas/Ebda Ħsieb ġenwinament inaqqas l-isforz u injetta prompts/baġits tal-għodda
- Ebda Ħsieb: tools per-agent.restrict hard-limits għodod biex tikteb / web_search / web_fetch, restawrata immedjatament mal-ħruġ
- Ultra: Iċ-ċomb jassenja l-kompiti → membri b'mod parallel → il-moderatur jissintetizza, b'sostituzzjoni ta' fallback, cooldown ta' 10 minuti, passthrough ta' għodda ta' sejħa u integrazzjoni ta' Timijiet ta' Aġenti
- Menu ta 'daqs awtomatiku (240 px sa min(440 px, 92vw)); sitt kanali ospitanti indipendenti sabiex kwalunkwe falliment wieħed qatt ma jneħħi l-kontrolli

## Bidu malajr

Installa `dsh-effort-slider-pro` mill-pannell tal-plugin DSH, jew uża `install.cmd` / `install-profile.ps1`.
Iddreggja s-slajder tar-raġunament jew tal-veloċità fil-menu tal-mudell tal-kompożitur; ikklikkja bil-lemin fuq is-slider tar-raġunament (600 ms agħfas fit-tul / Shift + F10) għall-issettjar tad-dehra.
Barra tal-ġenb Aktar → Diskussjoni tal-Grupp tikkonfigura l-abilitazzjoni, id-diskussjoni sfurzata, id-daqs (normali 2–20 / preċiżjoni għolja 2–6) u preċiżjoni; bidliet japplikaw mingħajr bidu mill-ġdid.

## Rekwiżiti

DeepSeek Harness desktop b'mudell li kapaċi jirraġuna; Il-Modalità Mgħaġġla teħtieġ TeamoRouter GPTs fil-lista bajda u l-proxy loopback lokali.

## Noti

- Mibnija billi jingħaqdu żewġ xogħlijiet tal-MIT: dsh-codex-effort-slider 2.0.4 u dsh-think-speed 1.11.0, ara AVVIŻ u CONTRIBUTORS.md.
- Kwalunkwe falliment fid-diskussjoni jaqa 'lura għall-fluss uffiċjali sabiex l-utent dejjem jikseb tweġiba.

## Il-liċenzja u l-krediti

[MIT](../../../LICENSE); magħquda minn żewġ proġetti tal-MIT, ara AVVIŻ u KONTRIBUTURI.md.

---

Għal aktar dettalji, skrinshots u dokumentazzjoni sħiħa, ara l- [QREDIJA KBISA Semplifikata taċ-Ċiniż](../../../README.md)

