---
sidebar_position: 1
sidebar_label: 'Tổng quan và kiến trúc'
---
# Affiliate SaaS: tổng quan và kiến trúc

Chương trình để **người dùng Eraweb giới thiệu khách mua gói dịch vụ Eraweb** và nhận hoa hồng. Hoàn toàn tách khỏi Affiliate của từng website.

## Kiến trúc (chốt 10/12/2026)

- **`eraweb.io/affiliate`**: landing tuyển CTV (client4) → nút "Đăng ký làm CTV" dẫn sang app.
- **`eraweb.io/?ref=MÃ&source=zalo`**: bắt ref, đặt cookie `era_saas_aff` → khách đăng ký tài khoản ở app.
- **`app.eraweb.io`**: một tài khoản chung cho khách, web designer, CTV; dashboard CTV ở `/affiliate` (manage4).
- **`platform.eraweb.io`**: admin nội bộ (hiện là `/developer`), đăng nhập riêng + 2FA.
- App và platform cùng đọc / ghi **dữ liệu trung tâm** `era_saas_affiliate_*`.

| Phần | Địa chỉ đích | Hiện tại |
|---|---|---|
| Landing tuyển CTV | `eraweb.io/affiliate` | client4, host trang chính |
| Dashboard CTV | `app.eraweb.io/affiliate` | manage4 `/affiliate` (khu builder), menu "Tiếp thị liên kết" ở `/website` |
| Admin | `platform.eraweb.io` | manage4 `/developer` › tab "Affiliate SaaS" |
| Link giới thiệu | `eraweb.io/?ref=<MÃ>&source=<nguồn>` | `source` tùy chọn; thiếu = "Không rõ" |

- **Domain mới chưa có**: mọi URL / domain lấy từ biến môi trường, tách domain chỉ cần đổi cấu hình.
- Cookie giới thiệu `era_saas_aff` (14 ngày) có thể dùng chung `.eraweb.io` qua `AFF_COOKIE_DOMAIN`. **Cookie đăng nhập builder và admin luôn chỉ thuộc đúng host** (không chia sẻ).
- **Site của khách dùng domain riêng**, không nằm dưới `*.eraweb.io`.
- Mã ref trong cookie **không được tin**: máy chủ luôn tra lại CTV.

## Bật / tắt

Cấu hình hệ thống `aff_mode`: `off` (mặc định) hoặc `saas`.

- `off`: dashboard hiện "Chương trình Cộng tác viên đang tạm dừng"; không cấp CTV mới, không gắn khách mới; **khách đã gắn vẫn được trả hoa hồng**.
- `saas`: chạy đầy đủ.

## Dữ liệu

Lưu tập trung ở schema `public` (migration 269, 270): hồ sơ CTV, click, khách giới thiệu, hoa hồng, sổ cái, phiếu chi (`era_saas_affiliate_*`). Không nằm trong dữ liệu website nào.
