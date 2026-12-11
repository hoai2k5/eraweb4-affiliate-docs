---
sidebar_position: 1
sidebar_label: '1. Tổng quan'
slug: /tong-quan
---
# Tổng quan Affiliate trên Eraweb 4

Eraweb 4 có **hai hệ Affiliate tách biệt**. Hai hệ dùng dữ liệu, cookie, đăng nhập và màn quản trị khác nhau; không hệ nào đọc dữ liệu của hệ kia.

| | Affiliate của website | Affiliate SaaS |
|---|---|---|
| Dùng để | Chủ website tự chạy chương trình CTV bán **sản phẩm của shop** | Eraweb trả hoa hồng cho người giới thiệu khách mua **gói dịch vụ Eraweb** |
| Ai là CTV | Khách (tài khoản khách) của từng website | Tài khoản builder Eraweb (cùng tài khoản với khách hàng, web designer) |
| Ai quản trị | Admin của từng website (manage4 › Marketing › Affiliate) | Nhân sự Eraweb ở `/developer` (sau này là `platform.eraweb.io`) |
| Dữ liệu | Schema riêng của từng website (`era_affiliate_*`) | Tập trung ở schema `public` (`era_saas_affiliate_*`) |
| Cookie giới thiệu | `era_aff` (14 ngày) | `era_saas_aff` (14 ngày) |
| Tính hoa hồng khi | Khách đặt đơn trên website | Khách thanh toán **lần đầu** hóa đơn gói |
| Bật / tắt | Công tắc theo từng website (`aff_enabled`) | Cấu hình hệ thống `aff_mode` (`off` / `saas`) |
| Cổng CTV | `<domain website>/affiliate` (client4) | `app.eraweb.io/affiliate` (manage4, khu builder) |

## Thuật ngữ

- **CTV (Cộng tác viên / đối tác):** người chia sẻ link giới thiệu để nhận hoa hồng.
- **Mã giới thiệu (ref):** mã riêng của CTV, gắn trên link `?ref=<mã>`.
- **Nguồn (source):** kênh CTV chia sẻ link (`?source=zalo`...). 9 nguồn cố định: facebook, zalo, tiktok, youtube, instagram, messenger, email, website, other.
- **Click:** một lần khách mở link giới thiệu.
- **Hoa hồng tạm giữ (pending):** đã ghi nhận nhưng chưa rút được, chờ hết thời gian giữ hoặc admin duyệt.
- **Số dư khả dụng (available):** tiền CTV rút được. Có thể **âm** (= nợ) khi hoa hồng đã rút bị thu hồi.
- **Phiếu chi (payout):** lệnh rút tiền do CTV tạo hoặc admin tạo hộ.
- **Sổ cái (transactions):** mọi thay đổi số dư đều ghi một dòng, chỉ thêm, không sửa / xóa.

## Luồng tổng quát

1. **Admin** cấu hình hoa hồng, chiến dịch.
2. **CTV** đăng ký, lấy link / mã giảm giá.
3. **Khách** mở link → cookie 14 ngày.
4. **Khách mua / thanh toán** → hoa hồng **Tạm giữ**.
5. Hết hạn giữ hoặc admin duyệt → **Số dư khả dụng**. (Đơn hủy / hoàn tiền → hoa hồng bị hủy hoặc thu hồi.)
6. **CTV tạo phiếu chi.**
7. **Kế toán** chuyển khoản, tải chứng từ, hoàn tất phiếu.

## Đọc tiếp

- [Affiliate của website: quy tắc nghiệp vụ](./website/quy-tac-nghiep-vu)
- [Affiliate SaaS: tổng quan và kiến trúc](./saas/tong-quan-kien-truc)
- [Bảng cấu hình và tham số](./cau-hinh-tham-so)
- [Lịch sử phiên bản](./lich-su-phien-ban)
