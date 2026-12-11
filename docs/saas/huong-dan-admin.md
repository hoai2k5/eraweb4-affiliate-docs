---
sidebar_position: 4
sidebar_label: 'Hướng dẫn cho Admin (platform)'
---
# Hướng dẫn Admin Affiliate SaaS

Vào **`/developer`** (sau này `platform.eraweb.io`).

:::caution Quyền
Mọi thao tác **ghi** ở `/developer` (cấu hình, duyệt, ghi nhận thanh toán, phiếu chi) cần tài khoản **admin** hoặc **super_admin**. Tài khoản **developer** chỉ xem.
:::

## 1. Cấu hình (Cấu hình hệ thống › "Affiliate dịch vụ (web bán gói)")
| Mục | Mặc định |
|---|---|
| Chế độ Affiliate dịch vụ | `off` (`saas` = bật) |
| % hoa hồng chung (trước VAT, lần thanh toán đầu) | 0 |
| Hạn thanh toán lần đầu (ngày kể từ đăng ký) | 90 |
| Thuế VAT trong giá gói (%) | 0 (giá chưa gồm VAT) |
| Số tiền chi tối thiểu mỗi phiếu | 50.000đ |
| Phí chuyển khoản mỗi phiếu | 5.000đ |
| Thuế TNCN khấu trừ | 10% |
| Ngưỡng áp thuế TNCN trong tháng | 2.000.000đ |
| Số ngày giữ trước khi được duyệt | 15 |

Thay đổi có hiệu lực trong tối đa 60 giây.

## 2. Tab "Affiliate SaaS"
- **Khách giới thiệu**: lọc theo trạng thái (Chờ thanh toán, Đã ghi hoa hồng, Hết hạn, Không hợp lệ), tìm theo email / SĐT / tên / mã CTV.
  - **Ghi nhận TT**: nhập số tiền và ngày thanh toán (không được ở tương lai, không trước ngày đăng ký); có xem trước hoa hồng.
  - **Không hợp lệ** (bắt buộc lý do) / **Khôi phục**.
- **Hoa hồng**: **Duyệt** (từ ngày được phép, nếu sớm báo "Có thể duyệt từ ngày …"), **Hủy**.
- **CTV**: cấp quyền theo email, duyệt, khóa, đặt **% riêng**.
- **Phiếu chi**: tạo phiếu, đánh dấu **Đã thanh toán**, **Hủy** (hoàn số dư); cảnh báo khi CTV vừa đổi ngân hàng; mỗi CTV 1 phiếu chờ.
- Xuất CSV (vi / en).

## 3. Ghi nhận thanh toán từ hóa đơn
Ở tab **Hóa đơn**, đánh dấu hóa đơn gói của khách đã gắn là **đã thanh toán** → hệ thống tự ghi hoa hồng (nếu hóa đơn chỉ có dòng gói, không giảm giá). Hóa đơn có giảm giá / coupon → dùng "Ghi nhận TT" ở tab Affiliate SaaS.
