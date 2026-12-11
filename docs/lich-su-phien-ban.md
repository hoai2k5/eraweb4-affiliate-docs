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
| Sửa lỗi | 11/12/2026 | Giờ chiến dịch không còn lệch 7 tiếng (lưu UTC, nhập / hiện giờ VN) | Đã vào tester |
| Đang làm | 12/2026 | Báo cáo Affiliate tính ngày theo giờ VN (thẻ tổng, biểu đồ); Việt hóa các chữ tiếng Anh còn sót ở admin | Chưa vào tester |

## Còn mở
- Ai làm 2FA cho `platform.eraweb.io`.
- Khách ErawebX nâng cấp tài khoản: đang coi là đăng ký mới (được gắn CTV).
- OTP khi đổi ngân hàng cho CTV SaaS; chứng từ cho phiếu chi SaaS.
