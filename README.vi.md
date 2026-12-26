[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · **Tiếng Việt** · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — Thanh Reasoning, 5 chế độ tốc độ & Thảo luận Ultra

Bản hợp nhất nâng cao (3.0.0) giữa thanh reasoning kiểu Codex và điều khiển tốc độ năm mức thực sự hiệu quả: Standard / Fast Mode (tầng nhanh gốc) / Less Thinking / No Thinking / Ultra. Với Ultra, máy chủ điều phối nhiều mô hình theo phân vai → trả lời song song → tổng hợp. Mọi điều khiển nằm trong menu mô hình DSH, chỉnh giao diện bằng chuột phải.

## Tính năng chính

- Thanh reasoning: thích ứng reasoning.efforts của mô hình, xem trước trực tiếp xác nhận khi thả, 4 cảm giác kéo, chuyển sắc 3 màu, hạt bụi sao và 4 hiệu ứng, chế độ Auto trang trí
- Năm mức tốc độ: Fast Mode chèn service_tier="fast" cho GPT TeamoRouter được cho phép qua proxy loopback cục bộ; Less/No Thinking thực sự giảm effort và chèn lời nhắc/ngân sách công cụ
- No Thinking: tools.restrict theo từng tác nhân khóa chặt công cụ về write / web_search / web_fetch, khôi phục ngay khi thoát
- Ultra: Lead giao nhiệm vụ → thành viên song song → moderator tổng hợp, kèm thay thế dự phòng, nghỉ 10 phút, chuyển tiếp lệnh gọi công cụ và tích hợp Agent Teams
- Menu tự động đổi kích thước (240 px đến min(440 px, 92vw)); sáu kênh máy chủ độc lập nên một lỗi đơn lẻ không làm mất điều khiển

## Bắt đầu nhanh

Cài `dsh-effort-slider-pro` từ bảng plugin DSH, hoặc chạy `install.cmd` / `install-profile.ps1`.
Kéo thanh reasoning hoặc tốc độ trong menu mô hình của ô soạn; nhấp chuột phải thanh reasoning (nhấn giữ 600 ms / Shift+F10) để chỉnh giao diện.
Thanh bên More → Group Discussion đặt bật, bắt buộc thảo luận, quy mô (thường 2–20 / độ chính xác cao 2–6) và độ chính xác; áp dụng không cần khởi động lại.

## Yêu cầu hệ thống

DeepSeek Harness máy tính để bàn với mô hình hỗ trợ reasoning; Fast Mode cần GPT TeamoRouter được cho phép và proxy loopback cục bộ.

## Lưu ý

- Được xây bằng cách hợp nhất hai công trình MIT: dsh-codex-effort-slider 2.0.4 và dsh-think-speed 1.11.0, xem NOTICE và CONTRIBUTORS.md.
- Bất kỳ lỗi nào trong thảo luận cũng quay về luồng chính thức để người dùng luôn nhận được câu trả lời.

## Giấy phép & Ghi công

[MIT](LICENSE); hợp nhất từ hai dự án MIT, xem NOTICE và CONTRIBUTORS.md.

---

Để xem chi tiết, ảnh chụp màn hình và ghi chú kỹ thuật, hãy xem [Tài liệu đầy đủ bằng tiếng Trung](README.md)

