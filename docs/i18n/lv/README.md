[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — Izpratnes slīdējs, 5 ātruma režīmi un Ultra diskusija

Iekļauts uzlabots izstrādājums (3.0.0) kodex stilā izpratnes slīdējs un patiesi efektīva piecu līmeņu ātruma kontrole: Standard / ātrs režīms (vienkārša ātra kategorija) / Mazāk izpratne / Nav izpratnes / Ultra. Ultra izmanto nodrošinātāju, kas organizē vairākus modelus ar uzdevumu piešķiršanu → paralelās atbildes → sintezi. Visi kontroli ir DSH modela menē ar pašreizējo klikšķi iestatījumu.

## Īpaši

- Izpratnes slīdējs: pielāgojas modeļa izpratnes efortiem, reālās priekšrakstīšanas pievienošana izdevumā, 4 draugu jutu, 3 krāmas grādus, zvaigznēju daudzumu un 4 efektus, automātiska dekoratīva režīma
- Pieci ātruma līmeņi: Ātrs režīms ievieto service_tier="fast" atļautajiem TeamoRouter GPTs, izmantojot tikai atgriešanu proxy; Mazāk / Nav izpratne patiesi samazina izpratnes izmaksas un ievada uzdevumu/instrumentu budžetu
- Nav izpratne: katrā agentā instrumentu tools.restrict ierobežo tikai uzrakstīšanu / tīmekļa meklēšanu / tīmekļa iegūšanu, atjaunojama automātiski iziet kārtā
- Ultra: vadītājs piešķir uzdevumus → dalībnieki paraleli → moderators sintezē, ar aizvietojumu, 10 minūtes atkāpšanās laiks, instrumentu saņemšanas pārnesi un Agentu komandas integrācija
- Automātiska izmēra menijs (240 px līdz min(440 px, 92vw)); seši nepieciešami host kanāli, tāpēc neviena viena kļūda neiznīdina kontrolēšanu

## Spiediet ātri

Ievietojiet `dsh-effort-slider-pro` no DSH plugins panela, vai izmantojiet `install.cmd` / `install-profile.ps1`.
Slīdētāju (apsvērumu vai ātrumu) veidojumā kompozītā menī; uzreizēji slīdētāja apsvēruma izvēlēs (600 ms ilgstoša spiediens / Shift+F10) — izskata iestatījumi.
Pārējais → Grupas diskusijas konfigurācija iestatījums, spiests diskusijas, izmērs (normāls 2–20 / augstākā precizitāte 2–6) un precizitāte; mainījumi attiecas bez pārtraukuma.

## Prasības

DeepSeek Harness desktop ar modelu, kas spēj apsvērt; ātrās režīma izmantošana prasa iepriekš iezīmētos TeamoRouter GPTs un vietējo loopback proxy.

## Piezīmes

- Izmantojot divus MIT projektus: dsh-codex-effort-slider 2.0.4 un dsh-think-speed 1.11.0, skatīt NOTICE un CONTRIBUTORS.md.
- Jebkāda diskusijas kļūda atgriežas uz oficiālo strāvu, tāpēc lietotājs vienmēr saņem atbildi.

## Licences & Kredīti

[MIT](../../../LICENSE); iegūts no diviem MIT projektu, skatīt NOTICE un CONTRIBUTORS.md.

---

Vairāk informācijas, ekrāna attēlus un pilnu dokumentāciju [Vispārējais vienkāršots ķīniešu skaitlis](../../../README.md)

