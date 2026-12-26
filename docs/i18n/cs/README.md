[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Posuvník uvažování, 5 režimů rychlosti a diskuse Ultra

Sloučená vylepšená sestava (3.0.0) posuvníku uvažování ve stylu Codex a skutečně funkční pětistupňové regulace rychlosti: Standard / Fast Mode (nativní rychlá vrstva) / Less Thinking / No Thinking / Ultra. Ultra nechává hosta orchestrovat více modelů s přidělením rolí → paralelními odpověďmi → shrnutím. Všechny ovládací prvky jsou v nabídce modelů DSH s nastavením vzhledu pravým tlačítkem.

## Hlavní funkce

- Posuvník uvažování: přizpůsobuje se reasoning.efforts modelu, živý náhled potvrzený po uvolnění, 4 režimy tažení, 3barevné přechody, jiskry a 4 efekty, dekorativní režim Auto
- Pět úrovní rychlosti: Fast Mode vkládá service_tier="fast" pro povolené GPT TeamoRouter přes loopback-only proxy; Less/No Thinking reálně snižuje úroveň a vkládá prompty/rozpočty nástrojů
- No Thinking: per-agent tools.restrict tvrdě omezuje nástroje na write / web_search / web_fetch, okamžitě obnoveno při ukončení
- Ultra: Lead přidělí úkoly → členové paralelně → moderátor shrne, se záložní náhradou, 10minutovým cooldownem, průchodem volání nástrojů a integrací Agent Teams
- Nabídka s automatickou velikostí (240 px až min(440 px, 92vw)); šest nezávislých hostitelských kanálů, takže jedna chyba nikdy neodstraní ovládání

## Rychlý start

Nainstalujte `dsh-effort-slider-pro` z panelu pluginů DSH nebo použijte `install.cmd` / `install-profile.ps1`.
Táhněte posuvník uvažování nebo rychlosti v nabídce modelu kompozéra; kliknutím pravým tlačítkem na posuvník uvažování (600 ms podržení / Shift+F10) upravíte vzhled.
Postranní panel Více → Skupinová diskuse nastavuje zapnutí, vynucenou diskusi, velikost (normální 2–20 / vysoká přesnost 2–6) a přesnost; změny fungují bez restartu.

## Systémové požadavky

DeepSeek Harness Desktop s modelem podporujícím uvažování; Fast Mode vyžaduje povolené GPT TeamoRouter a lokální loopback proxy.

## Poznámky

- Vzniklo sloučením dvou MIT děl: dsh-codex-effort-slider 2.0.4 a dsh-think-speed 1.11.0, viz NOTICE a CONTRIBUTORS.md.
- Jakékoli selhání v diskusi se vrátí na oficiální stream, takže uživatel vždy obdrží odpověď.

## Licence a poděkování

[MIT](../../../LICENSE); sloučeno ze dvou MIT projektů, viz NOTICE a CONTRIBUTORS.md.

---

Podrobnosti, snímky obrazovky a technické poznámky najdete v [Úplná čínská dokumentace](../../../README.md)

