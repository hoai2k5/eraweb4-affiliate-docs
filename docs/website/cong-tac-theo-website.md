---
sidebar_position: 4
sidebar_label: 'Công tắc theo website'
---
# Công tắc Affiliate theo website

Mỗi website có một công tắc Bật / Tắt chương trình CTV, nằm ở **đầu tab Cài đặt** Affiliate.

## Quy tắc

| | Bật | Tắt |
|---|---|---|
| Cổng CTV `/affiliate` | Hoạt động | Trang "Chương trình Cộng tác viên đang tạm dừng"; menu ẩn mục Tiếp thị liên kết (trễ tối đa 30 giây) |
| Ghi click | Có | Không (phản hồi như bình thường) |
| Đặt đơn | Ghi hoa hồng | **Đơn vẫn tạo**, không ghi hoa hồng |
| Admin: tạo chiến dịch, mã CTV, thêm / duyệt CTV | Được | **Bị chặn**, nút khóa kèm chú giải |
| Admin: xem, duyệt / hủy hoa hồng, xử lý phiếu chi | Được | **Vẫn được** (để chi nốt số dư) |
| Banner | — | Banner vàng ở đầu mọi tab Affiliate |

- **Gạt Tắt khi còn CTV có số dư hoặc phiếu chờ**: hiện hộp xác nhận "Còn N CTV, tổng số dư X, Y phiếu chờ" → "Vẫn tắt" hoặc "Giữ nguyên".
- Có hiệu lực **ngay** (không cache).
- **Website chưa từng lưu công tắc**: đã dùng Affiliate (có cấu hình hoặc đã có CTV) thì coi là **Bật**; chưa dùng thì **Tắt**. Lần lưu đầu ghi cố định giá trị đang suy ra.
- Công tắc nằm **sau** quyền của gói: gói không có Affiliate thì bật công tắc cũng không chạy.
