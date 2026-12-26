[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · **Ελληνικά** · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Ρυθμιστής συλλογισμού, 5 ταχύτητες και συζήτηση Ultra

Συγχωνευμένη βελτιωμένη έκδοση (3.0.0) του ρυθμιστή συλλογισμού στυλ Codex και πραγματικά αποτελεσματικός πενταεπίπεδος έλεγχος ταχύτητας: Standard / Fast Mode (εγγενές γρήγορο επίπεδο) / Less Thinking / No Thinking / Ultra. Το Ultra αναθέτει στον οικοδεσπότη να συντονίζει πολλαπλά μοντέλα με ανάθεση ρόλων → παράλληλες απαντήσεις → σύνθεση. Όλοι οι έλεγχοι βρίσκονται στο μενού μοντέλων του DSH με ρυθμίσεις εμφάνισης δεξιού κλικ.

## Κύρια χαρακτηριστικά

- Ρυθμιστής συλλογισμού: προσαρμόζεται στα reasoning.efforts του μοντέλου, ζωντανή προεπισκόπηση επιβεβαιώνεται στο άφημα, 4 αισθήσεις σύρσης, 3χρωματικές διαβαθμίσεις, σκόνη άστρων και 4 εφέ, διακοσμητική λειτουργία Auto
- Πέντε επίπεδα ταχύτητας: το Fast Mode εισάγει service_tier="fast" για επιτρεπόμενα TeamoRouter GPT μέσω διακομιστή μετάδοσης loopback-only· Less/No Thinking μειώνει πραγματικά την ένταση και εισάγει prompts/προϋπολογισμούς εργαλείων
- No Thinking: το per-agent tools.restrict περιορίζεται αυστηρά σε write / web_search / web_fetch, επαναφέρεται αμέσως κατά την έξοδο
- Ultra: ο Lead αναθέτει εργασίες → μέλη παράλληλα → συντονιστής συνθέτει, με εφεδρική αντικατάσταση, 10λεπτο cooldown, διέλευση κλήσεων εργαλείων και ενσωμάτωση Agent Teams
- Μενού αυτόματου μεγέθους (240 px έως min(440 px, 92vw))· έξι ανεξάρτητα κανάλια οικοδεσπότη, ώστε μία αποτυχία ποτέ να μη αφαιρεί τους ελέγχους

## Γρήγορη εκκίνηση

Εγκαταστήστε το `dsh-effort-slider-pro` από τον πίνακα plugin του DSH ή χρησιμοποιήστε `install.cmd` / `install-profile.ps1`.
Σύρετε τον ρυθμιστή συλλογισμού ή ταχύτητας στο μενού μοντέλων του συντάκτη· δεξί κλικ στον ρυθμιστή συλλογισμού (600 ms παρατεταμένο πάτημα / Shift+F10) για ρυθμίσεις εμφάνισης.
Πλαϊνή μπάρα Περισσότερα → Ομαδική Συζήτηση ρυθμίζει ενεργοποίηση, υποχρεωτική συζήτηση, μέγεθος (κανονικό 2–20 / υψηλή ακρίβεια 2–6) και ακρίβεια· οι αλλαγές ισχύουν χωρίς επανεκκίνηση.

## Απαιτήσεις συστήματος

DeepSeek Harness Desktop με μοντέλο που υποστηρίζει συλλογισμό· το Fast Mode απαιτεί επιτρεπόμενα TeamoRouter GPT και τοπικό διακομιστή loopback.

## Σημειώσεις

- Δημιουργήθηκε με συγχώνευση δύο MIT έργων: dsh-codex-effort-slider 2.0.4 και dsh-think-speed 1.11.0, δείτε NOTICE και CONTRIBUTORS.md.
- Οποιαδήποτε αποτυχία στη συζήτηση επιστρέφει στην επίσημη ροή, ώστε ο χρήστης λαμβάνει πάντα απάντηση.

## Άδεια και ευχαριστίες

[MIT](LICENSE)· συγχωνεύτηκε από δύο MIT έργα, δείτε NOTICE και CONTRIBUTORS.md.

---

Για όλες τις λεπτομέρειες, στιγμιότυπα και τεχνικές σημειώσεις, δείτε [Πλήρης τεκμηρίωση στα κινεζικά](README.md)

