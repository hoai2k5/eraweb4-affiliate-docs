---
sidebar_position: 5
sidebar_label: 'Báo cáo theo nguồn'
---
# Báo cáo hiệu quả theo nguồn

Cho biết CTV chia sẻ ở kênh nào hiệu quả. Có ở **cổng CTV** (tab Tổng quan, số của riêng CTV) và **admin** (Báo cáo › Affiliate, khối "Theo nguồn").

## Cột

| Cột | Cách tính |
|---|---|
| Nguồn | 9 nguồn cố định + **Trực tiếp** (link không có `source`) + **Khác** (nguồn lạ) + **Không rõ** (hoa hồng không truy được về click, ví dụ đơn từ mã giảm giá) |
| Click | Số click có nguồn đó |
| Đơn | Số đơn có hoa hồng dương, chưa hủy, mà click gắn với hoa hồng thuộc nguồn đó |
| Doanh thu | Tổng tiền hàng của các đơn trên |
| Hoa hồng | Tổng hoa hồng Tạm giữ + Đã duyệt (gồm dòng điều chỉnh âm) |
| Chuyển đổi (%) | Đơn / Click; **chỉ hiện khi từ 20 click**, dưới đó hiện "--" |

- Tổng các nguồn khớp thẻ tổng của cổng CTV.
- Admin: lọc theo CTV, **Top CTV theo nguồn** (3 người mỗi nguồn), **Xuất CSV** (tiêu đề theo ngôn ngữ vi / en).
- Khoảng ngày tối đa **366 ngày**.
- Ngày tính theo **giờ Việt Nam**.

## Thẻ tổng và biểu đồ ở admin

- Thẻ **Click**, **Đơn**, **Doanh thu**, biểu đồ theo ngày và **top CTV** được tính trực tiếp từ bảng gốc (click và hoa hồng), không còn đọc bảng thống kê ngày `era_affiliate_daily_stats`.
- Ngày của kỳ báo cáo tính theo **giờ Việt Nam**: một click lúc 01:00 sáng ngày D (giờ VN) thuộc ngày D, dù máy chủ hay trình duyệt ở múi giờ nào.
- Thẻ tổng, biểu đồ và khối "Theo nguồn" dùng **cùng một nguồn dữ liệu**, cùng quy tắc đếm, nên ba nơi này luôn cho cùng một con số.
- Khối "Theo nguồn" vẫn chỉ tính click có gắn hoa hồng.
