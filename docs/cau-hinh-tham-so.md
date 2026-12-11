---
sidebar_position: 4
sidebar_label: '4. Cấu hình và tham số'
---
# Bảng cấu hình và tham số

## Affiliate của website (tab Cài đặt, lưu theo từng website)

| Khóa | Ý nghĩa | Mặc định |
|---|---|---|
| `aff_enabled` | Công tắc chương trình (`1` bật / `0` tắt) | Suy ra: đã dùng → bật, chưa → tắt |
| `default_commission` | % hoa hồng mặc định | 3 |
| `aff_auto_settle_days` | Số ngày giữ hoa hồng sau khi đơn Hoàn tất (0 = duyệt ngay) | 14 |
| `aff_min_payout` | Số tiền rút tối thiểu | 50.000đ |
| `aff_bank_fee` | Phí chuyển khoản mỗi lần rút | 5.000đ |
| `aff_tax_rate` | Thuế TNCN (%) | 10 |
| `aff_tax_threshold` | Ngưỡng thuế theo tổng rút trong tháng | 2.000.000đ |
| `aff_terms_url` | Liên kết chính sách Affiliate | trống (ẩn) |

**Cố định trong mã:** cookie 14 ngày (last-click); chống trùng click 30 phút theo nguồn; 9 nguồn; chuyển đổi hiện từ 20 click; báo cáo tối đa 366 ngày; khóa rút 24 giờ sau đổi ngân hàng; chứng từ PDF / JPG / PNG ≤ 5 MB, tối đa 5 file mỗi loại; link xem chứng từ hết hạn 60 giây; xuất Excel tối đa 5.000 phiếu.

## Affiliate SaaS (cấu hình hệ thống ở /developer)

| Khóa | Ý nghĩa | Mặc định |
|---|---|---|
| `aff_mode` | `off` / `saas` | off |
| `aff_saas_rate` | % hoa hồng chung (0 = chỉ CTV có % riêng) | 0 |
| `aff_saas_window_days` | Hạn thanh toán lần đầu kể từ đăng ký | 90 |
| `aff_saas_vat_rate` | VAT trong giá gói (0 = giá chưa gồm VAT) | 0 |
| `aff_saas_settle_days` | Số ngày giữ trước khi được duyệt | 15 |
| `aff_saas_min_payout` | Chi tối thiểu mỗi phiếu | 50.000đ |
| `aff_saas_bank_fee` | Phí chuyển khoản | 5.000đ |
| `aff_saas_tax_rate` | Thuế TNCN (%) | 10 |
| `aff_saas_tax_threshold` | Ngưỡng thuế trong tháng | 2.000.000đ |

## Biến môi trường (Affiliate SaaS)

| Biến | Ở đâu | Ý nghĩa |
|---|---|---|
| `AFFILIATE_SAAS_PUBLIC_URL` | manage4 | Trang chính mà link giới thiệu trỏ tới (mặc định `https://eraweb.io`) |
| `AFFILIATE_SAAS_QUICK_PATHS` | manage4 | Danh sách trang cho nút link nhanh (JSON) |
| `AFFILIATE_SAAS_APP_URL` | client4 | App builder cho nút "Đăng ký làm CTV" (mặc định `https://app.eraweb.io`) |
| `AFF_COOKIE_DOMAIN` | cả hai | Domain cookie `era_saas_aff` (vd `.eraweb.io`); trống = chỉ host hiện tại |
| `AFFILIATE_SAAS_HOSTS` | client4 | Host của trang chính (để phân biệt với site khách) |
| `AFFILIATE_PORTAL_ENABLED` | client4 | Bật cổng CTV (`1`) |
