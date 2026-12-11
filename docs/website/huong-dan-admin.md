---
sidebar_position: 2
sidebar_label: 'Hướng dẫn cho Admin'
---
# Hướng dẫn vận hành cho Admin website

Vào **manage4 › Marketing › Affiliate**. Có 6 tab: Đối tác, Chiến dịch, Hoa hồng, Thanh toán, Mã giảm giá, Cài đặt. Mỗi tab theo quyền riêng (xem / sửa); tab không có quyền hiện khung "không có quyền". Báo cáo ở **Báo cáo › Affiliate** (quyền riêng).

## Giai đoạn 1: Thiết lập

### 1. Bật chương trình và cấu hình (tab Cài đặt)
- **Công tắc "Chương trình Cộng tác viên"** ở đầu trang: Bật để CTV vào cổng, ghi click và hoa hồng. Tắt để tạm dừng (xem [Công tắc theo website](./cong-tac-theo-website)).
- **Hoa hồng mặc định (%)**: mặc định 3%.
- **Thời gian tự động tất toán (ngày)**: số ngày giữ hoa hồng sau khi đơn Hoàn tất, mặc định 14. Nên đặt bằng thời gian đổi trả của shop. 0 = duyệt ngay khi đơn Hoàn tất.
- **Số tiền rút tối thiểu**, **Phí rút tiền**, **Thuế suất TNCN**, **Ngưỡng tính thuế TNCN** (theo tháng).
- **Liên kết chính sách Affiliate**: đường dẫn ngoài `https://…` hoặc trang trong web `/…`, hoặc chọn một bài viết. Hiện ở form đăng ký và cổng CTV. Bỏ trống thì ẩn.

### 2. Thông báo Zalo (ZNS)
Cấu hình mẫu tin ở mục ZNS của website. Xem [Thông báo ZNS](./thong-bao-zns).

## Giai đoạn 2: Quản lý CTV và chiến dịch

### 3. Đối tác (CTV)
- Duyệt / khóa / mở lại hồ sơ CTV; đặt **% hoa hồng riêng** cho từng CTV.
- Thêm CTV thủ công (chọn khách đã có tài khoản).
- Xem số dư khả dụng, số dư tạm giữ; huy hiệu **"Nợ"** khi số dư âm; bộ lọc "Đang nợ".
- Hồ sơ CTV có khối **"Hiệu quả theo nguồn (90 ngày)"**.

### 4. Chiến dịch
- Tạo chiến dịch: tên, thời gian bắt đầu / kết thúc (**giờ Việt Nam**), tỷ lệ, sản phẩm (hoặc tất cả).
- **CTV áp dụng**: bật "Áp dụng cho tất cả CTV" hoặc chọn từng CTV (bắt buộc chọn ít nhất một khi tắt).
- Form cảnh báo vàng khi chiến dịch trùng thời gian + CTV + sản phẩm (không chặn lưu).

### 5. Mã giảm giá gắn CTV
Gán mã giảm giá cho CTV kèm tỷ lệ riêng. Khách nhập mã này thì đơn được tính cho CTV đó, **thắng cả cookie** của CTV khác.

## Giai đoạn 3: Theo dõi

### 6. Hoa hồng
- Trạng thái: **Tạm giữ**, **Đã duyệt**, **Đã hủy**. Thẻ "Đang tạm giữ" = tổng hoa hồng chưa vào số dư khả dụng.
- **Duyệt sớm**: chỉ khi đơn đã Hoàn tất. **Hủy**: bất cứ lúc nào (hủy hoa hồng đã duyệt khi CTV đã rút → CTV bị ghi nợ; hộp xác nhận báo rõ).
- Dòng **"Điều chỉnh do hoàn tiền"** (số âm) đi theo dòng gốc, không duyệt / hủy riêng.

### 7. Báo cáo (Báo cáo › Affiliate)
Thẻ tổng (doanh thu, hoa hồng, CTV hoạt động, phiếu chờ), biểu đồ theo ngày, top CTV, top sản phẩm và khối **"Theo nguồn"** (xem [Báo cáo theo nguồn](./bao-cao-theo-nguon)). Khoảng ngày tối đa 366 ngày.

## Giai đoạn 4: Tài chính

### 8. Thanh toán (phiếu chi)
- Danh sách phiếu: **Chờ xử lý**, **Đã thanh toán**, **Đã hủy**; cột Nguồn (CTV tự rút / Admin tạo); cột Chứng từ ("UNC 1 · HĐ 1").
- **Tạo phiếu chi** hộ CTV: chọn CTV, nhập số tiền, xem trước phí / thuế / thực nhận. Số dư bị trừ ngay.
- **Xử lý phiếu**: chuyển khoản theo tài khoản của CTV (số tài khoản che, bấm mắt để hiện) → tải **UNC / biên lai** (bắt buộc), với CTV doanh nghiệp thêm **số hóa đơn** + **file hóa đơn** → "Xác nhận xử lý". Nút bị mờ kèm lý do khi thiếu.
- **Hủy phiếu**: chọn "Hủy phiếu và hoàn tiền", nhập lý do; tiền về lại số dư khả dụng của CTV.
- **Xuất Excel**: lọc theo trạng thái, ngày, loại CTV; tối đa 5.000 phiếu một lần.
- Mỗi phiếu có **Nhật ký thao tác**.
