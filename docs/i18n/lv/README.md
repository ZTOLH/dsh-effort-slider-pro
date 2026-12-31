[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 ātruma modi un Ultra diskusija

Apvienota uzlabota versija (3.0.0) no Codex stila sapratnes slaidera un patiesi efektīva piecu līmeņu ātruma kontrole: Standarts / Ātrs režīms (native fast tier) / Mazāka domāšana / Bez domāšanas / Ultra. Ultra ir saimnieks orkestrēt vairākus modeļus ar lomu norīkošanu → paralēli atbildes → sinteze. Visas kontroles dzīvo DSH modeļa menijā ar laba klikšķa izskatu iestatījumus.

## Īpaši

- Reasoning slider: pielāgojas modeļa reasoning.efforts, dzīva priekšskats, kas noteikts atlaišanas brīdī, 4 drag jūtas, 3 krāsu gradienti, zvaigžņu putekļu daļiņas un 4 efekti, Auto dekoratīvais režīms
- Pieci ātruma līmeņi: Ātrā režīmā tiek ievadīts service_tier="fast" baltajā sarakstā iekļautajiem TeamoRouter GPT, izmantojot tikai atslēgvārdu proxy; mazāk/nevajag domāt - īsti mazāks darbs un ievadīt norādījumus/iestādes budžetu
- No Thinking: per-agent tools.restrict hard-limits tools to write / web_search / web_fetch, atdzimst uzreiz pēc iziešanas
- Ultra: vadība piešķir uzdevumus → locekļi paralēli → moderators sintetizē, ar rezerves aizstāšanu, 10 minūšu atdzesēšanas laiku, rīku zvanu caurlaidību un Agentu komandu integrāciju
- Automatiska izmēra izvēle (240 px līdz min ((440 px, 92vw)); seši neatkarīgi saimnieka kanāli, lai jebkurš vienīgais defekts nekad neņemtu kontroles

## Spiediet ātri

Instalējiet `dsh-effort-slider-pro` no DSH plugin paneļa vai izmantojiet `install.cmd` / `install-profile.ps1`.
Ievilciet argumentācijas vai ātruma slīpmašīnu kompozitora modeļa izvēlnē; pa labi noklikšķiniet uz argumentācijas slīpmaini (600 ms ilga spiediena / Shift+F10) izskata iestatījumiem.
Pagājušajā rindā vairāk → Grupas diskusiju konfigurācijas ļauj, piespieda diskusiju, izmērs (normāls 2 ⁇ 20 / augsta precizitāte 2 ⁇ 6) un precizitāte; izmaiņas tiek piemērotas bez atsākšanas.

## Prasības

DeepSeek Harness datorsistēma ar modelis, kas spēj domāt; ātrā režīmā ir vajadzīgi baltajā sarakstā iekļauti TeamoRouter GPT un vietējais loopback proxy.

## Piezīmes

- Izveidota, apvienojot divus MIT darbus: dsh-codex-effort-slider 2.0.4 un dsh-think-speed 1.11.0, sk. NOTICE un CONTRIBUTORS.md.
- Ja diskusijā ir kāda kļūda, tā tiek nodota oficiālajai informācijai, un lietotājs vienmēr saņem atbildi.

## Licences & Kredīti

[MIT](../../../LICENSE); apvienoti no diviem MIT projektiem, sk. NOTICE un CONTRIBUTORS.md.

---

Vairāk informācijas, ekrāna attēlus un pilnu dokumentāciju [Vispārējais vienkāršots ķīniešu skaitlis](../../../README.md)

