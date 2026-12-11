---
sidebar_position: 6
sidebar_label: 'Thông báo ZNS cho CTV'
---
# Thông báo ZNS (Zalo) cho CTV

ZNS là tin nhắn mẫu Zalo gửi theo số điện thoại; mỗi mẫu phải được Zalo duyệt trước.

## 5 sự kiện

| Sự kiện | Khi nào |
|---|---|
| Phiếu chi được tạo | CTV tự rút hoặc admin tạo phiếu |
| Phiếu đã thanh toán | Admin hoàn tất phiếu |
| Phiếu bị hủy | Admin hủy phiếu (kèm lý do) |
| Trạng thái tài khoản | Duyệt / khóa / mở lại CTV |
| Đổi ngân hàng | CTV đổi tài khoản nhận tiền |

## Quy tắc
- Gửi khi Zalo của website đang bật **và** sự kiện có mẫu đang bật. Mặc định **tắt**.
- Có thể bật **email dự phòng** khi không gửi được ZNS.
- Gửi **sau** khi dữ liệu đã lưu xong; Zalo hay email lỗi **không** làm hỏng việc tạo phiếu, duyệt CTV, đổi ngân hàng.
- Mỗi lần gửi ghi **nhật ký gửi** chung của website (module Affiliate); chống gửi trùng.
- Cấu hình mẫu Affiliate tách riêng với mẫu của đặt lịch (booking).
