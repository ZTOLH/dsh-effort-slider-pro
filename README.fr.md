[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — curseur, 5 vitesses et débat Ultra

Build améliorée fusionnée (3.0.0) du curseur d'effort style Codex et de cinq niveaux de vitesse réellement actifs : Standard / Fast Mode (palier rapide natif) / Moins de réflexion / Sans réflexion / Ultra. Ultra fait orchestrer plusieurs modèles par l'hôte : répartition des rôles → réponses parallèles → synthèse. Tous les contrôles sont dans le menu des modèles de DSH, réglages par clic droit.

## Fonctionnalités principales

- Curseur adapté à reasoning.efforts, aperçu au glissement et validation au relâchement, 4 sensations, dégradés 3 couleurs, poussière d'étoiles et 4 effets, mode Auto décoratif
- Cinq vitesses : Fast Mode injecte service_tier="fast" pour les GPT TeamoRouter autorisés via un proxy loopback ; Moins/Sans réflexion baissent réellement l'effort et injectent prompts/budgets d'outils
- Sans réflexion : tools.restrict par agent limite les outils à write / web_search / web_fetch, levé immédiatement à la sortie
- Ultra : Lead répartit → membres en parallèle → modérateur synthétise, avec remplacement en cas d'échec, refroidissement de 10 min, transmission des appels d'outils et intégration Agent Teams
- Menu auto-ajusté (240 px à min(440 px, 92vw)) ; six canaux hôte indépendants, une panne ne masque jamais les contrôles

## Démarrage rapide

Installez `dsh-effort-slider-pro` depuis le panneau d'extensions DSH ou utilisez `install.cmd` / `install-profile.ps1`.
Glissez les curseurs dans le menu de modèles du champ de saisie ; clic droit sur celui de raisonnement (appui long 600 ms / Maj+F10) pour l'apparence.
Barre latérale Plus → Débat de groupe : activation, débat forcé, taille (normal 2–20 / haute précision 2–6) et précision ; sans redémarrage.

## Prérequis

DeepSeek Harness desktop avec modèle gérant les efforts de raisonnement ; Fast Mode nécessite des GPT TeamoRouter autorisés et le proxy loopback local.

## Notes

- Fusionne deux projets MIT : dsh-codex-effort-slider 2.0.4 et dsh-think-speed 1.11.0, voir NOTICE et CONTRIBUTORS.md.
- Tout échec du débat revient au flux officiel : l'utilisateur obtient toujours une réponse.

## Licence et crédits

[MIT](LICENSE) ; fusion de deux projets MIT, voir NOTICE et CONTRIBUTORS.md.

---

Pour tous les détails, captures et notes techniques, voir [Documentation complète en chinois](README.md)
