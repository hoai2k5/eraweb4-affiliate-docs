---
sidebar_position: 2
sidebar_label: 'Quy tắc nghiệp vụ (spec)'
---
# Affiliate SaaS: quy tắc nghiệp vụ

## 1. CTV
- CTV là **tài khoản builder** Eraweb. Tự đăng ký ở dashboard (tài khoản cần đã xác minh email / SĐT) → **Chờ duyệt** → admin duyệt. Admin cũng có thể cấp quyền CTV theo email.
- Trạng thái: Chờ duyệt, Hoạt động, Bị khóa. Chỉ CTV Hoạt động xem số liệu và rút tiền.
- Mã CTV dạng `REF<id><5 ký tự>`.

## 2. Gắn khách vào CTV
Khách mở link `?ref=` → cookie `era_saas_aff` 14 ngày → khi **tạo tài khoản mới** (form đăng ký, hoặc khách ErawebX nâng cấp bằng email / Google), hệ thống gắn khách vào CTV nếu:
- `aff_mode` = `saas`;
- tài khoản **vừa tạo** (trong 30 phút);
- CTV tồn tại và Hoạt động;
- **không tự giới thiệu** (trùng tài khoản, email hoặc SĐT với CTV);
- khách **chưa gắn** CTV nào (**mỗi khách chỉ 1 người giới thiệu**, gắn một lần).

Lỗi khi gắn không làm hỏng việc đăng ký.

## 3. Hoa hồng
- Chỉ tính **lần thanh toán ĐẦU TIÊN** của khách đã gắn, trong **90 ngày** kể từ ngày đăng ký (quá hạn: khách "Hết hạn", không hoa hồng).
- Tiền tính = tổng (đơn giá × số lượng) các **dòng gói** của hóa đơn, **trước VAT**. Mặc định giá gói **chưa gồm VAT** (`aff_saas_vat_rate` = 0) nên không chia; chỉ khi đặt VAT > 0 thì chia (1 + VAT%).
- Tỷ lệ: **% riêng của CTV** thắng **% chung**. % chung mặc định **0** = chỉ CTV có % riêng mới được ghi, khách khác giữ chờ.
- Hóa đơn có **giảm giá / coupon** hoặc không có dòng gói: **không đoán**, admin ghi tay ("Ghi nhận TT").
- CTV **bị khóa** vẫn được ghi (kèm ghi chú để admin xem); CTV **chưa duyệt** thì giữ chờ.

**Điểm ghi nhận:** nhân sự đánh dấu hóa đơn gói "đã thanh toán" (0 → 1) ở admin, hoặc bấm "Ghi nhận TT". Ghi trong cùng giao dịch; lỗi không làm hỏng việc cập nhật hóa đơn.

## 4. Vòng đời hoa hồng
- Ra ở **Chờ duyệt**, cộng số dư chờ.
- **Duyệt** chỉ từ **ngày khách thanh toán + 15 ngày** (kiểm ở máy chủ; không có job tự duyệt). **Hủy** bất cứ lúc nào.
- Bỏ đánh dấu đã thanh toán (1 → 0): hoa hồng còn chờ thì **tự hủy**, khách về chờ thanh toán; hoa hồng đã duyệt thì **không tự thu hồi**, gắn cờ "cần xem lại".
- Hoàn tiền một phần: admin hủy tay.

## 5. Rút tiền
- Công thức **giống Affiliate của website**: tối thiểu 50.000đ, phí 5.000đ, thuế TNCN 10% khi tổng rút trong tháng (giờ VN, sau phí) đạt 2.000.000đ; doanh nghiệp / có cam kết: không khấu trừ.
- **Mỗi CTV chỉ 1 phiếu chờ xử lý** tại một thời điểm; tạo thêm bị từ chối ("Bạn đang có 1 yêu cầu rút tiền đang xử lý").
- Đổi ngân hàng → khóa rút **24 giờ**.
- Gửi lại cùng yêu cầu không trừ hai lần; hủy phiếu hoàn số dư.

## 6. Bảo mật và hiển thị
- Danh tính CTV chỉ lấy từ **phiên đăng nhập**; mọi id gửi từ trình duyệt bị bỏ qua.
- Yêu cầu ghi phải **cùng nguồn** (chống giả mạo từ trang khác).
- Thông tin khách giới thiệu (tên, email, SĐT) **bị che** khi CTV xem; số tài khoản chỉ hiện 4 số cuối.
- Không gửi ZNS cho Affiliate SaaS (tắt).
