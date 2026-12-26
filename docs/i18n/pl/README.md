[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Suwak rozumowania, 5 trybów szybkości i dyskusja Ultra

Połączona ulepszona wersja (3.0.0) suwaka rozumowania w stylu Codex oraz naprawdę działającej pięciopoziomowej kontroli szybkości: Standard / Fast Mode (natywna szybka warstwa) / Less Thinking / No Thinking / Ultra. Ultra zleca hostowi orkiestrację wielu modeli z przydziałem ról → równoległymi odpowiedziami → syntezą. Wszystkie kontrolki są w menu modeli DSH z ustawieniami wyglądu pod prawym przyciskiem.

## Główne funkcje

- Suwak rozumowania: dostosowuje się do reasoning.efforts modelu, podgląd na żywo zatwierdzany po zwolnieniu, 4 odczucia, gradienty 3-kolorowe, pył gwiazdowy i 4 efekty, tryb dekoracyjny Auto
- Pięć poziomów szybkości: Fast Mode wstrzykuje service_tier="fast" dla dopuszczonych GPT TeamoRouter przez proxy loopback-only; Less/No Thinking realnie obniża poziom i wstrzykuje prompty/budżety narzędzi
- No Thinking: per-agent tools.restrict twardo ogranicza narzędzia do write / web_search / web_fetch, natychmiast przywracane po wyjściu
- Ultra: Lead przydziela zadania → członkowie równolegle → moderator syntetyzuje, z zastępowaniem awaryjnym, 10-minutowym cooldownem, przekazywaniem wywołań narzędzi i integracją Agent Teams
- Menu o automatycznym rozmiarze (240 px do min(440 px, 92vw)); sześć niezależnych kanałów hosta, więc pojedyncza awaria nigdy nie usuwa kontrolek

## Szybki start

Zainstaluj `dsh-effort-slider-pro` z panelu wtyczek DSH lub użyj `install.cmd` / `install-profile.ps1`.
Przeciągnij suwak rozumowania lub szybkości w menu modelu kompozytora; kliknij prawym przyciskiem suwak rozumowania (600 ms przytrzymania / Shift+F10), aby zmienić wygląd.
Panel Więcej → Dyskusja grupowa ustawia włączenie, wymuszoną dyskusję, rozmiar (normalny 2–20 / wysoka precyzja 2–6) i precyzję; zmiany działają bez restartu.

## Wymagania systemowe

DeepSeek Harness Desktop z modelem obsługującym rozumowanie; Fast Mode wymaga dopuszczonych GPT TeamoRouter i lokalnego proxy loopback.

## Uwagi

- Powstało przez połączenie dwóch projektów MIT: dsh-codex-effort-slider 2.0.4 i dsh-think-speed 1.11.0, zob. NOTICE i CONTRIBUTORS.md.
- Każda awaria w dyskusji wraca do oficjalnego strumienia, więc użytkownik zawsze otrzymuje odpowiedź.

## Licencja i autorstwo

[MIT](../../../LICENSE); połączone z dwóch projektów MIT, zob. NOTICE i CONTRIBUTORS.md.

---

Szczegóły, zrzuty ekranu i uwagi techniczne znajdziesz w [Pełna dokumentacja po chińsku](../../../README.md)

