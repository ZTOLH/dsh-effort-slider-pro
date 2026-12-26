[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro ⁇ ການຈື່ລອຍ, 5 ໂຫມດຄວາມໄວ & Ultra Discussion

ການລວມຕົວການສ້າງແບບເພີ່ມເຕີມ (3.0.0) ຂອງເຄື່ອງເລື່ອນຄວາມຄິດເຫັນແບບ Codex ແລະການຄວບຄຸມຄວາມໄວ 5 ລະດັບທີ່ມີປະສິດທິຜົນຢ່າງແທ້ຈິງ: Standard / Fast Mode (ລະດັບທີ່ເກີດຂື້ນໄວ) / Less Thinking / No Thinking / Ultra. Ultra ມີເຈົ້າພາບຈັດສັນຫຼາຍຮູບແບບດ້ວຍການມອບບົດບາດ → ຄໍາ ຕອບຄູ່ກັນ → ສັງກະສີ.

## ຄຸນລັກສະນະ

- slider ການຄິດໄລ່: ເຫມາະກັບການຄິດໄລ່ຂອງຮູບແບບ.ຄວາມພະຍາຍາມ, ການເບິ່ງກ່ອນ ຫນ້າ ທີ່ສົດທີ່ເຮັດໃນເວລາປ່ອຍ, 4 ຄວາມຮູ້ສຶກ drag, gradients 3 ສີ, ສ່ວນຂີ້ຝຸ່ນດາວແລະ 4 ຜົນກະທົບ, ໂຫມດຕົກແຕ່ງອັດຕະໂນມັດ
- ລະດັບຄວາມໄວຫ້າ: Fast Mode injects service_tier="fast" ສໍາລັບ GPTs TeamoRouter ທີ່ຖືກບັນຊີລາຍຊື່ຂາວຜ່ານການສົ່ງຕົວແທນທີ່ມີ loopback ເທົ່ານັ້ນ; Less/No Thinking really lower effort and inject prompt/tool budgets
- ບໍ່ມີການຄິດ: per-agent tools.restrict Hard-limit ເຄື່ອງມືເພື່ອຂຽນ / web_search / web_fetch, ຟື້ນຟູທັນທີໃນເວລາອອກ
- Ultra: Lead ມອບ ຫນ້າ ທີ່ → ສະມາຊິກໃນຄູ່ກັນ → ຜູ້ຊໍາລະການສັງລວມ, ດ້ວຍການທົດແທນ fallback, cooldown 10 ນາທີ, ເຄື່ອງມື-ໂທຜ່ານແລະ Agent Teams ການເຊື່ອມໂຍງ
- ເມນູຂະ ຫນາດ ອັດຕະໂນມັດ (240 px ຫາ min(440 px, 92vw)); ຫົກຊ່ອງ host ທີ່ອິດສະຫຼະ ສະນັ້ນການລົ້ມເຫຼວດຽວບໍ່ເຄີຍ ກໍາ ຈັດຄວບຄຸມ

## ເລີ່ມຕົ້ນໄວ

ຕິດຕັ້ງ `dsh-effort-slider-pro` ຈາກແຜ່ນ Plugin DSH, ຫຼືໃຊ້ `install.cmd` / `install-profile.ps1`.
Drag ການຄິດໄລ່ຫຼືຄວາມໄວ slider ໃນເມນູແບບຂອງນັກແຕ່ງເພງ; ກົດຂວາການຄິດໄລ່ slider (600 ms-ລວງ / Shift+F10) ເພື່ອຕັ້ງຄ່າລັກສະນະ.
ແຖບຂ້າງMore → ການປຶກສາຫາລືໃນກຸ່ມຕັ້ງຄ່າເປີດໃຊ້, ການສົນທະນາທີ່ຖືກບັງຄັບໃຫ້, ຂະ ຫນາດ (ປົກກະຕິ 2 ⁇ 20 / ຄວາມແມ່ນຍໍາສູງ 2 ⁇ 6) ແລະຄວາມແມ່ນຍໍາ; ການປ່ຽນແປງມີຜົນໂດຍບໍ່ຕ້ອງເລີ່ມຕົ້ນ ໃຫມ່.

## ຄວາມຕ້ອງການ

DeepSeek Harness desktop ທີ່ມີຮູບແບບທີ່ສາມາດຄິດໄລ່; ໂຫມດໄວຕ້ອງການ GPT TeamoRouter ທີ່ຖືກບັນຊີລາຍຊື່ຂາວແລະຕົວແທນ loopback ທ້ອງຖິ່ນ.

## ບັນທຶກ

- ສ້າງໂດຍການລວມເອົາສອງຜົນງານ MIT: dsh-codex-effort-slider 2.0.4 ແລະ dsh-think-speed 1.11.0, ເບິ່ງ NOTICE ແລະ CONTRIBUTORS.md
- ຄວາມລົ້ມເຫຼວໃດໆໃນການສົນທະນາແມ່ນກັບຄືນສູ່ສາຍທາງການ ສະນັ້ນຜູ້ໃຊ້ຈະໄດ້ຮັບ ຄໍາ ຕອບສະ ເຫມີ.

## ໃບອະນຸຍາດ & ກູ້ຢືມ

[MIT](../../../LICENSE); ໄດ້ລວມຈາກສອງໂຄງການ MIT, ເບິ່ງ NOTICE ແລະ CONTRIBUTORS.md.

---

ສໍາລັບລາຍລະອຽດເພີ່ມເຕີມ, ຮູບພາບຈໍແລະເອກະສານທີ່ເຕັມໄປດ້ວຍ, ເບິ່ງ [README ຈີນທີ່ງ່າຍດາຍເຕັມ](../../../README.md)

