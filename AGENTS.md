# Quy ước dự án Đặt phòng họp

1. Màu chủ đạo `#b3121b` cho tên ứng dụng, nút chính (`Đặt phòng này`, `Đặt phòng`) và gạch chân mục điều hướng đang chọn.
2. Thanh điều hướng trên cùng gồm tên `Đặt phòng họp` và 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`.
3. Mọi danh sách (`Phòng họp`, `Lịch của tôi`) trình bày bằng lưới thẻ (card), không dùng `<table>`.
4. Ngày hiển thị cho người dùng dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); dữ liệu DB vẫn giữ `YYYY-MM-DD`.
5. Khoảng giờ hiển thị dạng `HH:mm–HH:mm` dùng dấu en-dash `–` (ví dụ `09:00–10:00`).
6. Màn `Phòng họp` hiển thị ngày đang xem (mặc định `2026-12-14` -> `14/12/2026`), tên phòng, sức chứa, khung giờ đã đặt hoặc `"Còn trống cả ngày"`, và nút `"Đặt phòng này"`.
7. Bấm `"Đặt phòng này"` chuyển sang màn `Đặt phòng` với phòng đó được chọn sẵn.
8. Hủy lịch chỉ cập nhật `cancelled_at` (không xóa dòng DB); màn `Lịch của tôi` hiển thị nhãn `"Đã đặt"` hoặc `"Đã hủy"`, lịch đã hủy không hiện nút hủy.
9. Trước khi hủy lịch phải hỏi xác nhận lại ngay trên thẻ (`"Chắc chắn hủy"` / `"Giữ lại"`), không hủy ngay khi bấm lần đầu.
10. Mọi thông báo người dùng bằng tiếng Việt; app không thêm, sửa, xóa phòng họp.
11. Người dùng mặc định là `Nam`, không tạo đăng nhập; không chép dữ liệu giả từ ảnh thiết kế vào DB hay code.
