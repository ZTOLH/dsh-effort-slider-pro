[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Txhais Slider, 5 Speed Modes & Ultra Sib Tham

Kev tsim kho tshiab (3.0.0) ntawm Codex-style logic slider thiab muaj peev xwm tswj tau qhov ceev rau 5 theem: Standard / Fast Mode (native fast tier) / Less Thinking / No Thinking/Ultra. Ultra muab cov qauv ntau yam nrog kev faib ua haujlwm → rov qab teb → synthesis. Tag nrho cov cuab yeej tswj nyob hauv DSH model menu nrog txoj cai nias saib lub ntsiab lus.

## Cov yam ntxwv

- Reasoning slider: adapts rau lub qauv ntawm reasoning.efforts, live preview commited on release, 4 drag feels, 3-dawb gradients, stardust molecules thiab 4 effects, Auto kho kom zoo nkauj mode
- Peb theem ceev: Fast Mode injects service_tier="fast" rau TeamoRouter GPT uas muaj nyob hauv cov ntawv pov thawj dawb los ntawm ib tug loopback-only proxy; Less/No Thinking yuav pab kom koj txo tau kev siv zog thiab muab cov lus qhia / cuab yeej nyiaj txiag
- Tsis xav: per-agent tools.restrict hard-limits cuab yeej los sau / web_search / web _fetch, rov qab tau sai li sai tau thaum tawm
- Ultra: Lead muab cov haujlwm → cov neeg ua haujlwm sib npaug → tus thawj coj synthesizes, nrog kev hloov pauv rov qab, 10-peb feeb cooldown, tool-call passthrough thiab Agent Teams integration
- Auto-sizing menu (240 px mus rau min(440px,92vw)); plaub tus kheej host channels yog li ntawd ib qho kev tsis ua haujlwm yuav tsum tsis txhob tshem tawm cov tswj

## Ntxiv mus

Install `dsh-effort-slider-pro` los ntawm DSH plugin panel, or use `install.cmd` / `install-profile.ps1`.
Drag the reasoning or speed slider in the composer's model menu; right-click the reasonings slider (600 ms long-press / Shift+F10) for appearance settings.
Sidebar More → Group Discussion configures enable, forced discussion, size (normal 2–20 / high precision 2-6) thiab precision; kev hloov pauv yuav tsum tau siv tsis tas pib dua.

## Cov kev xav tau

DeepSeek Harness desktop nrog ib tug kev xav-tus qauv; Fast Mode yuav tsum muaj whitelisted TeamoRouter GPTs thiab lub local loopback proxy.

## Nqe

- Tsim los ntawm kev koom ua ke ob qho MIT cov haujlwm: dsh-codex-effort-slider 2.0.4 thiab dsh - think-speed 1.11.0, saib NOTICE thiab CONTRIBUTORS.md.
- Yog muaj teeb meem dab tsi tshwm sim hauv kev sib tham ces yuav rov qab mus rau qhov official stream kom tus neeg siv yeej tau txais ib qho lus teb.

## Daim ntawv tso cai & Credits

[MIT](../../../LICENSE); koom ua ke los ntawm ob lub MIT cov haujlwm, saib NOTICE thiab CONTRIBUTORS.md.

---

Rau ntau yam ntxiv, screenshots thiab tag nrho cov ntaub ntawv, saib [Full Simplified Chinese README](../../../README.md)

