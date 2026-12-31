[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-ymdrech-slider-pro - llithrydd rhesymu, 5 dull cyflymder a thrafodaeth uwch

Adeilad gwell cyfunol (3.0.0) o'r llithrydd rhesymu arddull Codex a rheolaeth cyflymder pum lefel wirioneddol effeithiol: Modd Safonol / Cyflym (haen gyflym frodorol) / Llai o Feddwl / Dim Meddwl / Ultra. Mae Ultra wedi cerddorfa modelau lluosog gydag aseiniad rôl → atebion cyfochrog → synthesis. Mae'r holl reolaethau yn byw yn newislen model DSH gyda gosodiadau ymddangosiad clic-dde.

## Mae'r nodweddion

- Llithrydd rhesymu: yn addasu i reasoning.efforts y model, rhagolwg byw wedi'i ymrwymo ar ryddhau, 4 teimlad llusgo, graddiannau 3-liw, gronynnau stardust a 4 effaith, modd addurniadol Auto
- Pum lefel cyflymder: Modd Cyflym yn chwistrellu service_tier="fast" ar gyfer GPTs TeamoRouter ar y rhestr wen trwy ddirprwy loopback-yn-unig; Llai/Dim Meddwl yn wirioneddol lai o ymdrech a chwistrellu awgrymiadau/cyllidebau offer
- Dim Meddwl: offer terfynau caled per-asiant.restrict i ysgrifennu / web_search / web_fetch, wedi'u hadfer yn syth wrth ymadael
- Ultra: Mae Arwain yn aseinio tasgau → aelodau ar y cyd → mae'r safonwr yn syntheseiddio, gydag amnewid wrth gefn, oeri 10-munud, llwybr galw-offer ac integreiddio Timau Asiant
- Dewislen maint awtomatig (240 px i min (440 px, 92vw)); chwe sianel cynnal annibynnol felly nid yw unrhyw fethiant unigol byth yn dileu'r rheolyddion

## Dechreuad cyflym

Gosod `dsh-effort-slider-pro` o'r panel ategyn DSH, neu ddefnyddio `install.cmd` / `install-profile.ps1`.
Llusgwch y llithrydd rhesymu neu gyflymder yn newislen model y cyfansoddwr; de-gliciwch ar y llithrydd rhesymu (600 ms long-press / Shift + F10) ar gyfer gosodiadau ymddangosiad.
Bar Ochr Mwy → Mae ffurfweddiadau Trafod Grŵp yn galluogi, trafodaeth orfodol, maint (2–20 arferol / manylder uchel 2–6) a manylder; newidiadau yn berthnasol heb ailgychwyn.

## Gofynion

Bwrdd gwaith DeepSeek Harness gyda model gallu rhesymu; Mae Modd Cyflym yn gofyn am TeamoRouter GPTs ar y rhestr wen a'r dirprwy dolen yn ôl lleol.

## Nodynnau

- Wedi'i adeiladu trwy uno dau waith MIT: dsh-codex-ymdrech-slider 2.0.4 a dsh-think-speed 1.11.0, gweler NOTICE and CONTRIBUTORS.md.
- Mae unrhyw fethiant yn y drafodaeth yn disgyn yn ôl i'r ffrwd swyddogol felly mae'r defnyddiwr bob amser yn cael ateb.

## Cyfarwydded & Credyd

[MIT](../../../LICENSE); unwyd o ddau brosiect MIT, gweler NOTICE and CONTRIBUTORS.md.

---

Am fwy o fanylion, lluniau sgrin a chyfrifydrwydd llawn, gweler y [Ystyr geiriau:](../../../README.md)

