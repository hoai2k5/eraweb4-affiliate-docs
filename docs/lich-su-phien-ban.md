---
sidebar_position: 6
sidebar_label: '6. Lịch sử phiên bản'
---
# Lịch sử phiên bản

| Phiên bản | Thời gian | Nội dung chính | Trạng thái |
|---|---|---|---|
| 1.0 (eraweb3) | đến 04/2026 | Affiliate trên eraweb3 (PHP): cookie 14 ngày, thứ tự ưu tiên hoa hồng, chống tự mua, rút tiền, ZNS. Tài liệu cũ: repo `eraweb-affiliate-docs` | Cũ |
| 2.0 | 10–11/2026 | Chuyển sang eraweb4: cổng CTV ở client4, hoa hồng từ đơn web, giữ 14 ngày sau Hoàn tất, thu hồi theo tỷ lệ + nợ, thuế TNCN cộng dồn tháng, loại CTV doanh nghiệp, admin tạo phiếu, chứng từ UNC / hóa đơn, xuất Excel, CTV áp dụng của chiến dịch, ZNS 5 sự kiện | Đã vào tester, chờ production |
| 2.1 A | 12/2026 | Nguồn click (9 nguồn, chống trùng theo nguồn, bỏ click nội bộ), báo cáo theo nguồn cho CTV + admin | Đã vào tester |
| 2.1 B | 12/2026 | Công tắc Affiliate theo website + giao diện, trang tạm dừng | Đã vào tester |
| SaaS | 12/2026 | Affiliate giới thiệu gói Eraweb: dữ liệu trung tâm, gắn khách khi đăng ký, hoa hồng lần thanh toán đầu, admin /developer, dashboard CTV ở app builder, landing trang chính | Đã vào tester; migration 269, 270 đã chạy; chờ thử tay bằng tài khoản admin |
| Sửa lỗi (TASK-135) | 11/12/2026 | Giờ chiến dịch không còn lệch 7 tiếng: DB lưu UTC, form nhập và hiện giờ VN, API chỉ nhận ISO có múi giờ, giờ trần bị trả lỗi 400. Hub #29426, PR #2442 | Đã vào tester |
| Sửa chữ (TASK-136) | 12/12/2026 | Việt hóa các chữ tiếng Anh còn sót ở admin Affiliate (báo cáo, cài đặt, hộp tạo phiếu chi). Hub #29427, PR #2449 | Đã vào tester |
| Sửa lỗi (TASK-138) | 12/12/2026 | Báo cáo admin tính ngày theo giờ VN; thẻ Click / Đơn / Doanh thu, biểu đồ, top CTV tính từ bảng gốc (trước đây đọc bảng thống kê ngày rỗng nên luôn là 0). Hub #29428, PR #2450 | Đã vào tester |

## Còn mở
- Ai làm 2FA cho `platform.eraweb.io`.
- Khách ErawebX nâng cấp tài khoản: đang coi là đăng ký mới (được gắn CTV).
- OTP khi đổi ngân hàng cho CTV SaaS; chứng từ cho phiếu chi SaaS.
