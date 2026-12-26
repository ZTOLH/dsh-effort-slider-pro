[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Dsh-effort-slider-pro ⁇ Reasoning Slider, 5 Speed Modes & Ultra Discussion

Përbërë me ndërtim të përmirësuar (3.0.0) të shkarkatës së arsyetimit në stilin e Kodeksit dhe kontroll të shpejtësisë me pesë nivele vërtet efektive: Standardi / Fast Mode (niveli i natshëm i shpejtë) / Më pak Mendimi / Jo Mendim / Ultra. Ultra ka host orkestroni modele të shumta me takimin e rolit → përgjigje paralele → sintezë. Të gjitha kontrollet jetojnë në menunën e modelit DSH me cilësi të klikimit të djathtë të pamjes.

## Karakteristikat

- Shfletuesi i arsyetimit: përshtatet me arsyetimin e modelet. përpjekjet, paraqitje live të kryer në lirime, 4 ndjenja të tërheqjes, gradientë 3 ngjyra, grimca e pluhurit ylli dhe 4 efekte, Mode dekorativ automatik
- Pesë nivele të shpejtësisë: Mode Fast injektohet service_tier="fast" për GPT-të e shtunë në listë të bardhë TeamoRouter përmes një proxy vetëm me kthesë të rrugeve; Më pak/Jo Mendim vërtet më pak përpjekje dhe injeksion i këshillave / buxhetet e mjeteve
- Jo Mendim: per-agent tools.restrict Hard-limi tools për të shkruar / web_search / web_fetch, rivendosur menjëherë në dalje
- Ultra: Lead caktuar detyra → anëtarë në paralel → moderator sintetizon, me zëvendësim fallback, 10 minuta cooldown, instrument-gjellim pasthrough dhe Integrim Agent Teams
- Menyu me madhësi automjete (240 px deri në min(440 px, 92vw)); gjashtë kanale të pavarura pritëse kështu që çdo dështim i vetëm nuk heq kurrë kontrollin

## Filloni shpejt

Instalo `dsh-effort-slider-pro` nga paneli i shtojcës DSH, ose përdorni `install.cmd` / `install-profile.ps1`.
Zgjidhni rrëshqitës së arsyesimit ose shpejtësisë në menunë e modelit të kompozitorit; klikoni me djathtën në rrëshqitjen e arsyesimit (600 ms shtypje të gjatë / Shift+F10) për cilësimet e pamjes.
Tabella anësore Më shumë → Konfigurimet e diskutimit të grupit mundësojnë, diskutimin e detyruar, madhësinë (normale 2 ⁇ 20 / saktësi e lartë 2 ⁇ 6) dhe saktësinë; ndryshimet zbatohen pa rifillimin.

## Kërkesat

DeepSeek Harness desktop me një model të aftë për arsyetim; Mode Fast kërkon GPT-të e zbuluara të TeamoRouter dhe proxy lokal loopback.

## Notat

- I ndërtuar duke bashkuar dy punime të MIT: dsh-codex-effort-slider 2.0.4 dhe dsh-think-speed 1.11.0, shih NOTICE dhe CONTRIBUTORS.md.
- Çdo dështim në diskutim bie përsëri në rrjedhën zyrtare kështu që përdoruesi gjithmonë merr një përgjigje.

## Licenca & Kredite

[MIT](../../../LICENSE); u bashkua nga dy projekte MIT, shih NOTICE dhe CONTRIBUTORS.md.

---

Për më shumë detaje, fotografi të ekranit dhe dokumentim të plotë, shihni [README e plotë i Shqipërisë së Shqipshme](../../../README.md)

