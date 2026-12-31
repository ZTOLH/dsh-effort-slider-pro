[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro Reasoning Slider, 5 Speed Modes & Ultra Discussion

མཉམ་བསྡོམས་བྱས་པའི་ཡར་རྒྱས་བཏང་བའི་བཟོ་སྐྲུན་ (3.0.0) Codex-style reasoning slider དང་དངོས་གནས་ནུས་ལྡན་གྱི་ཚད་གཞི་ལྔ་ཅན་གྱི་མྱུར་ལམ་འཛིན་སྐྱོང་། Standard / Fast Mode (native fast tier) / Less Thinking / No Thinking / Ultra སྟབས་བསྟུན་འགན་འཁུར་སྤྲོད་པ། Parallel Answers → Synthesis བཅས་ཀྱི་སྒོ་ནས་ཨང་རིམ་མང་པོ་བགོ་སྒྲིག་བྱེད་ཐུབ། ཚད་འཛིན་ཐམས་ཅད་ DSH model menu ནང་གནས་ཤིང་། གཡས་ལྡེ་མིག་ནས་མངོན་ཚུལ་སྒྲིག་སྟངས་བཀོད་པ་ཡིན།

## ཁྱད་ཆོས་

- Reasoning slider: model's reasoning.efforts, live preview committed on release, 4 drag feels, 3-color gradients, stardust particles and 4 effects, Auto decorative mode
- རིམ་པ་ལྔ་པ། Fast Mode གྱིས་ service_tier="fast" ནང་འཇུག་བྱེད། TeamoRouter GPTs ཡི་མིང་ཐོ་དཀར་པོ་ནང་ཡོད་ན་ loopback-only proxy གི་ཐོག་ནས་བེད་སྤྱོད་བྱེད་ཐུབ། Less/No Thinking སྤྱིར་བཏང་གནས་ཚད་དམའ་བའི་ཐབས་ལམ་དང་། Inject prompts/tool budgets
- བསམ་བློ་མེད།: ལས་འགན་རེ་རེ་བཞིན་གྱི་ཡོ་བྱད་། དཀའ་ཐུབ་ཀྱི་ཚད་མཚམས་སྲུང་བའི་ཡོ་བྱད་ལ་ཡིག་སྣོད་ / web_search / web_fetch, exit བྱས་རྗེས་འཕྲལ་དུ་སླར་གསོ་བྱེད།
- Ultra: Lead assigns tasks → members in parallel → moderator synthesizes, with fallback substitution, 10-minute cooldown, tool-call passthrough and Agent Teams integration ལས་འགན་སྤྲོད་མཁན་གྱི་འགོ་ཁྲིད་དང་མཉམ་འགྲན་པ་དང། དབུ་ཁྲིད་ཀྱིས་གོ་སྒྲིག་བྱེད་སྟངས།
- རང་བཞིན་ཚད་ལྡན་ (auto-sizing menu) (240 px to min (((440 px, 92vw)); རྒྱུན་ལམ་རང་དབང་དྲུག་ཡོད་སྟབས། ཐེངས་གཅིག་གློ་བུར་དུ་སྐྱོན་ཤོར་ན་འཛིན་སྐྱོང་རྩ་བ་ནས་མེད་པར་མི་འགྱུར།

## མྱུར་དུ་འགོ་འཛུགས་

ཌི་སི་ཨའི་ཨེགསི་ (DSH) ཨེབ་ལྡེ་ལས་ `dsh-effort-slider-pro` གཞི་བཙུགས་འབད། ཡང་ན་ `install.cmd`/`install-profile.ps1` ལག་ལེན་འཐབ་དགོ།
བརྙན་བཟོ་མཁན་གྱི་དཔེ་དེབ་ཀྱི་དཀར་ཆག་ནང་ reasoning ཡང་ན་ speed slider འདྲུད་ནས་ right-click on the reasoning slider (600 ms long-press / Shift+F10) for appearance settings.
མཐའ་མའི་གྲོས་བསྡུར། བཙན་ཤེད་ཀྱི་གྲོས་བསྡུར། ཆེ་ཆུང་(སྤྱིར་བཏང་2–20 / གཏན་ཚིགས་མཐོ་བ་2–6)དང་གཏན་ཚིགས་བཅས་སྒྲིག་བཀོད་བྱེད། བསྐྱར་འགོ་མ་བཙུགས་པར་བསྒྱུར་བཅོས་འཇུག་སྤྱོད་བྱེད།

## དགོས་མཁོ་

DeepSeek Harness Desktop གྱིས་གོ་རྟོགས་ཐུབ་པའི་དཔེ་གཞི་ཞིག་ཡོད། Fast Mode ནང་ TeamoRouter GPTs དང་ Local loopback proxy དགོས་པ་ཡིན།

## གྲོས་ཆོད།

- MIT ཀྱི་ལས་ཀ་གཉིས་བསྡོམས་ནས་བཟོས་པ། dsh-codex-effort-slider 2.0.4 དང་ dsh-think-speed 1.11.0 (NOTICE and CONTRIBUTORS.md)
- གྲོས་བསྡུར་གྱི་ནང་ནོར་འཁྲུལ་བྱུང་ན་ འབྲེལ་ཡོད་ལས་ཁུངས་ཀྱི་བརྒྱུད་ལམ་དུ་བསྐྱར་དུ་འགྲོ་དགོས་པས། སྤྱོད་མཁན་ཚོས་དུས་རྟག་ཏུ་ལན་འདེབས་ཐོབ་ཀྱི་ཡོད།

## ལག་ཁྱེར་དང་ཁེ་དོན།

[MIT](../../../LICENSE) ཟེར་བའི་ལས་འགུལ་གཉིས་ལས་གྲུབ་པ་དང་། NOTICE དང་ CONTRIBUTORS.md

---

རྒྱས་བཤད་དང་བརྙན་འཕྲིན། ཡིག་ཆ་ཆ་ཚང་། [རྒྱ་ཡིག་གི་ལྷག་འཕྲོས་ཆ་ཚང་](../../../README.md)

