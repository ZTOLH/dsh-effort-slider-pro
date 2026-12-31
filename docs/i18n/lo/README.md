[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ Reasoning Slider, 5 ໂຫມດຄວາມໄວ & Ultra ສົນທະນາ

ການສ້າງທີ່ຖືກປັບປຸງ (3.0.0) ຂອງລວດລາຍການໂຕ້ຖຽງແບບ Codex ແລະການຄວບຄຸມຄວາມໄວທີ່ມີປະສິດທິພາບຢ່າງແທ້ຈິງ 5 ລະດັບ: ມາດຕະຖານ / ໂຫມດໄວ (ຊັ້ນໄວພື້ນເມືອງ) / ຄິດ ຫນ້ອຍ / ບໍ່ຄິດ / Ultra. Ultra ມີເຈົ້າພາບຈັດຕັ້ງຮູບແບບຫຼາຍຢ່າງດ້ວຍການມອບ ຫມາຍ ບົດບາດ → ຄໍາ ຕອບຄຽງຄູ່ → ການສັງລວມ. ການຄວບຄຸມທັງ ຫມົດ ດໍາ ລົງຊີວິດຢູ່ໃນເມນູຕົວແບບ DSH ດ້ວຍການຕັ້ງຄ່າຮູບລັກສະນະກົດຂວາ.

## ຄຸນລັກສະນະ

- Reasoning slider: adapts to the model's reasoning.efforts, live preview committed on release, 4 drag feels, 3-color gradients, stardust particles and 4 effects, Auto decorative mode ການຄິດໄລ່ແບບເລື່ອນທີ່ເຫມາະສົມກັບຄວາມພະຍາຍາມຂອງຕົວແບບ, ການເບິ່ງລ່ວງ ຫນ້າ ໂດຍກົງເມື່ອປ່ອຍອອກມາ, ຄວາມຮູ້ສຶກ 4 ດຶງດູດ, 3 ສີສີສັນ, ອະນຸພາກຝຸ່ນດາວແລະຜົນກະທົບ 4, ໂຫມດປະດັບປະດາອັດຕະໂນມັດ
- ຫ້າລະດັບຄວາມໄວ: Fast Mode injects service_tier="fast" ສໍາ ລັບ TeamoRouter GPTs ທີ່ຢູ່ໃນບັນຊີຂາວໂດຍຜ່ານໂປຣກຊີ loopback-only; Less/No Thinking ຄວາມພະຍາຍາມທີ່ຕໍ່າກວ່າແລະສັກ prompts / tool budgets
- No Thinking: per-agent tools.restrict hard-limits tools to write / web_search / web_fetch, restored immediately on exit (ບໍ່ມີການຄິດ: ເຄື່ອງມືຕໍ່ຕົວແທນ).
- Ultra: Lead ມອບວຽກ → ສະມາຊິກຄຽງຄູ່ → moderator synthesizes, ມີການທົດແທນ fallback, cooldown 10 ນາທີ, ເຄື່ອງມື-ໂທຜ່ານແລະປະສົມປະສານຂອງ Agent Teams
- ເມນູການປັບຂະ ຫນາດ ແບບອັດຕະໂນມັດ (240 px ເຖິງ min ((440 px, 92vw)); ຫົກຊ່ອງທາງເຈົ້າພາບທີ່ເປັນເອກະລາດດັ່ງນັ້ນຄວາມລົ້ມເຫຼວດຽວບໍ່ເຄີຍລົບລ້າງການຄວບຄຸມ

## ເລີ່ມຕົ້ນໄວ

ຕິດຕັ້ງ `dsh-effort-slider-pro` ຈາກ DSH plugin panel, ຫຼືໃຊ້ `install.cmd` / `install-profile.ps1`.
ດຶງເລື່ອນເຫດຜົນຫຼືຄວາມໄວໃນເມນູຮູບແບບຂອງນັກປະພັນ; ຄລິກຂວາໃສ່ເລື່ອນເຫດສົມຜົນ (600 ms ກົດດັນຍາວ / Shift + F10) ສໍາ ລັບການຕັ້ງຄ່າຮູບລັກສະນະ.
Sidebar More → ການຕັ້ງຄ່າການສົນທະນາກຸ່ມເປີດໃຊ້ງານ, ການສົນທະນາແບບບັງຄັບ, ຂະ ຫນາດ (ປົກກະຕິ 2 ⁇ 20 / ຄວາມແມ່ນຍໍາສູງ 2 ⁇ 6) ແລະຄວາມແມ່ນຍໍາ; ການປ່ຽນແປງຈະຖືກ ນໍາ ໃຊ້ໂດຍບໍ່ຕ້ອງເລີ່ມຕົ້ນ ໃຫມ່.

## ຄວາມຕ້ອງການ

DeepSeek Harness desktop ກັບຮູບແບບທີ່ມີຄວາມສາມາດໃນການໂຕ້ຖຽງ; Fast Mode ຮຽກຮ້ອງໃຫ້ມີ TeamoRouter GPTs ທີ່ຖືກຈັດຢູ່ໃນບັນຊີຂາວແລະ proxy loopback ທ້ອງຖິ່ນ.

## ບັນທຶກ

- ສ້າງໂດຍການລວມເອົາສອງວຽກງານຂອງ MIT: dsh-codex-effort-slider 2.0.4 ແລະ dsh-think-speed 1.11.0, ເບິ່ງ NOTICE ແລະ CONTRIBUTORS.md.
- ຄວາມລົ້ມເຫຼວໃດໆໃນການສົນທະນາຈະຖືກສົ່ງກັບຄືນສູ່ກະແສທາງການ ສະນັ້ນຜູ້ໃຊ້ຈະໄດ້ຮັບ ຄໍາ ຕອບສະ ເຫມີ.

## ໃບອະນຸຍາດ & ກູ້ຢືມ

[MIT](../../../LICENSE); ປະສົມຈາກສອງໂຄງການ MIT, ເບິ່ງ NOTICE ແລະ CONTRIBUTORS.md.

---

ສໍາລັບລາຍລະອຽດເພີ່ມເຕີມ, ຮູບພາບຈໍແລະເອກະສານທີ່ເຕັມໄປດ້ວຍ, ເບິ່ງ [README ຈີນທີ່ງ່າຍດາຍເຕັມ](../../../README.md)

