[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Resoneringsreglage, 5 hastighetslägen och Ultra-diskussion

Sammanslagen förbättrad byggnation (3.0.0) av Codex-stil resoneringsreglage och verkligen effektiv femnivås hastighetsstyrning: Standard / Fast Mode (inbyggt snabbt lager) / Less Thinking / No Thinking / Ultra. Ultra låter värden orkestrera flera modeller med rollfördelning → parallella svar → sammanfattning. Alla reglage finns i DSH modellmeny med utseendeinställningar via högerklick.

## Huvudfunktioner

- Resoneringsreglage: anpassas till modellens reasoning.efforts, live-förhandsvisning bekräftas vid släpp, 4 dragkänslor, 3-färgsgradienter, stjärndamm och 4 effekter, dekorativt Auto-läge
- Fem hastighetsnivåer: Fast Mode injicerar service_tier="fast" för vitlistade TeamoRouter GPT:er via loopback-only-proxy; Less/No Thinking sänker faktiskt nivån och injicerar prompter/verktygsbudgetar
- No Thinking: per-agent tools.restrict begränsar hårt verktygen till write / web_search / web_fetch, återställs omedelbart vid utgång
- Ultra: Lead fördelar uppgifter → medlemmar parallellt → moderator sammanfattar, med reserversättning, 10 minuters cooldown, genomsläpp av verktygsanrop och Agent Teams-integration
- Meny med automatisk storlek (240 px till min(440 px, 92vw)); sex oberoende värdkanaler så att ett enskilt fel aldrig tar bort reglagen

## Snabbstart

Installera `dsh-effort-slider-pro` från DSH-pluginpanelen eller använd `install.cmd` / `install-profile.ps1`.
Dra resonerings- eller hastighetsreglaget i kompositörens modellmeny; högerklicka på resoneringsreglaget (600 ms långtryck / Shift+F10) för utseendeinställningar.
Sidopanel Mer → Gruppdiskussion ställer in aktivering, tvingad diskussion, storlek (normal 2–20 / hög precision 2–6) och precision; ändringar gäller utan omstart.

## Systemkrav

DeepSeek Harness Desktop med en modell som stöder resonering; Fast Mode kräver vitlistade TeamoRouter GPT:er och lokal loopback-proxy.

## Anteckningar

- Byggd genom att slå samman två MIT-verk: dsh-codex-effort-slider 2.0.4 och dsh-think-speed 1.11.0, se NOTICE och CONTRIBUTORS.md.
- Varje fel i diskussionen faller tillbaka till officiell ström så att användaren alltid får ett svar.

## Licens och erkännanden

[MIT](../../../LICENSE); sammanslagen av två MIT-projekt, se NOTICE och CONTRIBUTORS.md.

---

Alla detaljer, skärmbilder och tekniska anteckningar finns i [Fullständig kinesisk dokumentation](../../../README.md)

