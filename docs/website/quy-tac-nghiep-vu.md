---
sidebar_position: 1
sidebar_label: 'Quy tắc nghiệp vụ (spec)'
---
# Affiliate của website: quy tắc nghiệp vụ

Áp dụng cho chương trình CTV mà **chủ website** chạy để bán sản phẩm của shop (Affiliate Ver 2.0 + bản nâng cấp 2.1). Số mặc định dưới đây đổi được ở tab Cài đặt (xem [Bảng cấu hình](../cau-hinh-tham-so)).

## 1. Điều kiện để Affiliate chạy

1. **Gói dịch vụ** của website có quyền Affiliate (gói Basic không có).
2. **Công tắc Affiliate của website** đang BẬT (`aff_enabled`). Chi tiết ở [Công tắc theo website](./cong-tac-theo-website).

Gói không cho thì công tắc không cứu được; gói cho mà công tắc TẮT thì cũng không chạy.

## 2. CTV và hồ sơ

- Khách **đã đăng nhập** ở website tự đăng ký làm CTV tại `/affiliate`; hồ sơ ở trạng thái **Chờ duyệt**, admin duyệt thì sang **Hoạt động**; admin có thể **Khóa**.
- Loại CTV: **Cá nhân** hoặc **Doanh nghiệp** (có mã số thuế, tên, địa chỉ). Cá nhân có thể có **cam kết thuế** (không khấu trừ TNCN).
- Mỗi CTV có một **mã giới thiệu** (chữ HOA, không phân biệt hoa thường khi khớp).
- Chỉ CTV **Hoạt động** mới được ghi click, ghi hoa hồng, xem số liệu và rút tiền.

## 3. Ghi nhận click

- Link: `https://<website>/<trang bất kỳ>?ref=<MÃ>&source=<nguồn>`. `source` là một trong 9 nguồn cố định; thiếu = **Trực tiếp** (`direct`); nguồn lạ gom vào **Khác**. Không dùng `utm_source`.
- Mở link thì đặt cookie `era_aff` **14 ngày**, ghi đè cookie cũ (**last-click**: CTV mở link sau cùng thắng).
- **Chống trùng:** cùng CTV + cùng IP + cùng trình duyệt + **cùng nguồn** trong **30 phút** chỉ tính 1 click; khác nguồn thì tính click mới.
- **Không ghi click** khi: mã không tồn tại, CTV không Hoạt động, CTV tự mở link của mình, bot, người đến từ chính website (referrer cùng tên miền), hoặc công tắc Affiliate TẮT. Phản hồi luôn như nhau (không lộ lý do).

## 4. Ghi nhận hoa hồng khi đặt đơn

Hoa hồng được ghi **ngay lúc tạo đơn web**, trong cùng giao dịch tạo đơn. Lỗi phía Affiliate chỉ ghi log, **không bao giờ làm hỏng đơn**.

**Chọn CTV (thứ tự ưu tiên):**
1. **Mã giảm giá gắn CTV** khách nhập ở đơn (mã chung khớp trực tiếp thắng mã cá nhân).
2. **Cookie `era_aff`** (phải có click đúng mã trong 14 ngày).

Ứng viên đầu tiên **hợp lệ** thắng: bỏ CTV không Hoạt động và **CTV tự mua** (người mua trùng tài khoản, SĐT hoặc email với CTV). Ví dụ: mã giảm giá của CTV B thắng cookie của CTV A; B tự mua thì A vẫn được tính.

**Tính tiền:**
- Tiền tính = số khách trả (`amount_to_pay`, rỗng thì tổng đơn) **trừ phí ship**.
- Tỷ lệ từng dòng hàng, cao xuống thấp: **% của liên kết mã giảm giá** > **chiến dịch đang hiệu lực** (lấy mức cao nhất, chỉ chiến dịch áp cho CTV đó) > **% riêng của CTV** > **% mặc định** (3%).
- Dòng không phải sản phẩm chỉ tính khi thắng bằng mã hoặc chiến dịch "Tất cả sản phẩm".
- Làm tròn từng dòng; tổng hoa hồng không vượt số tiền khách trả. Hoa hồng 0đ thì không ghi dòng.
- Mỗi đơn tối đa **một** hoa hồng dương (chặn trùng 3 lớp).

## 5. Vòng đời hoa hồng

| Từ | Sang | Khi nào |
|---|---|---|
| (tạo đơn) | **Tạm giữ** | Ghi hoa hồng lúc tạo đơn |
| Tạm giữ | **Đã duyệt** | Đơn Hoàn tất + hết thời gian giữ, hoặc admin duyệt (đơn đã Hoàn tất) |
| Tạm giữ | **Đã hủy** | Đơn hủy / trả / hoàn đủ / hết hạn thanh toán, hoặc admin hủy |
| Đã duyệt | **Thu hồi** (dòng âm) | Hoàn tiền sau khi đã duyệt; số dư có thể âm = nợ |

- **Thời gian giữ:** hoa hồng ở **Tạm giữ** thêm `aff_auto_settle_days` ngày (mặc định **14**) **kể từ lúc đơn Hoàn tất**; hết hạn thì tự sang **Đã duyệt** (job mỗi giờ, hoặc lúc CTV xem / rút). `0` = duyệt ngay khi Hoàn tất. Nên đặt bằng số ngày đổi trả của shop.
- Admin duyệt tay **chỉ khi đơn đã Hoàn tất** (được duyệt trước hạn giữ).
- **Hoàn tiền một phần:** thu hồi hoa hồng **theo tỷ lệ** tiền hoàn, ghi bằng dòng âm. Ví dụ đơn 500.000đ, hoa hồng 15.000đ: hoàn 200.000đ → còn 9.000đ (thu 6.000đ).
- **Nợ:** hoa hồng đã duyệt bị thu hồi sau khi CTV đã rút → số dư khả dụng **âm**. Hoa hồng mới tự trừ nợ; còn nợ thì **không rút được**.
- Hoa hồng đã nằm trong một phiếu chi thì không đổi trạng thái được.

## 6. Chiến dịch

- Có thời gian bắt đầu / kết thúc, danh sách sản phẩm (hoặc tất cả) và tỷ lệ.
- **CTV áp dụng:** tất cả CTV, hoặc chỉ một số CTV được chọn. Chỉ CTV được áp mới thấy và được tính.
- **Giờ chiến dịch:** nhập và hiển thị theo **giờ Việt Nam**; hệ thống lưu UTC; kết quả không phụ thuộc múi giờ máy chủ. API chỉ nhận giờ có múi giờ (ISO `Z` hoặc `+07:00`).
- Hai chiến dịch trùng thời gian + CTV + sản phẩm: form cảnh báo (không chặn lưu), chiến dịch tỷ lệ cao hơn thắng.

## 7. Rút tiền (phiếu chi)

**CTV tự rút** ở cổng CTV, kiểm theo thứ tự:
1. CTV không Hoạt động → chặn.
2. Còn **nợ** (số dư âm) → chặn.
3. Chưa có tài khoản ngân hàng → chặn.
4. Đang trong **khóa 24 giờ sau khi đổi ngân hàng** → chặn.
5. Dưới **mức rút tối thiểu** (50.000đ) hoặc không đủ trả phí → chặn.
6. Vượt số dư khả dụng → chặn.

Số dư bị trừ **ngay khi tạo phiếu**. Gửi lại cùng yêu cầu (idempotency) không trừ hai lần.

**Tiền thực nhận** = số rút − **phí chuyển khoản** (5.000đ) − **thuế TNCN**.

**Thuế TNCN** (cá nhân không cam kết): 10% trên (số rút − phí) khi **tổng các lần rút trong tháng** (giờ VN, không tính phiếu đã hủy) đạt **ngưỡng 2.000.000đ**; tính cộng dồn nên chia nhỏ không né được thuế. CTV doanh nghiệp hoặc cá nhân có cam kết: thuế 0.

**Admin tạo phiếu hộ** CTV (có xem trước phí / thuế / thực nhận), cùng luật như trên; phiếu ghi nguồn "Admin tạo".

**Hoàn tất phiếu** (đánh dấu Đã thanh toán) yêu cầu:
- **UNC / biên lai chuyển khoản**: bắt buộc với MỌI phiếu.
- CTV doanh nghiệp: thêm **số hóa đơn** và **file hóa đơn**.
- File PDF / JPG / PNG, tối đa 5 MB/file, tối đa 5 file mỗi loại; lưu kho riêng tư, xem qua đường dẫn hết hạn sau 60 giây.

**Hủy phiếu:** số tiền **hoàn lại** số dư khả dụng của CTV; cần ghi lý do. Phiếu đã thanh toán không sửa được. Mọi thao tác trên phiếu ghi **nhật ký**.

## 8. Bảo mật và dữ liệu

- Số tài khoản ngân hàng CTV **che** trên màn admin (bấm biểu tượng mắt mới hiện); file Excel cho kế toán vẫn đủ số.
- Đổi ngân hàng ở cổng CTV cần **OTP**; sau khi đổi khóa rút **24 giờ** và gửi thông báo.
- Lịch sử thanh toán và sổ cái **không xóa được**.
