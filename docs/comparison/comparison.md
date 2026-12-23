# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo `#b3121b` cho tên ứng dụng, nút chính (`Đặt phòng này`, `Đặt phòng`) và gạch chân mục điều hướng đang chọn. | Mở cả 3 màn, kiểm tra màu nút chính và tab đang chọn. | Không đạt (dùng xanh `#2563eb`) | Đạt (`#b3121b`) | `rooms-a.png` vs `rooms-b.png` |
| 2 | Thanh điều hướng trên cùng gồm tên `Đặt phòng họp` và 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`. | Quan sát thanh điều hướng trên cùng. | Không đạt (thiếu tên `Đặt phòng họp`, dùng nút tab rời) | Đạt | `rooms-a.png` vs `rooms-b.png` |
| 3 | Mọi danh sách (`Phòng họp`, `Lịch của tôi`) trình bày bằng lưới thẻ (card), không dùng `<table>`. | Kiểm tra DOM và giao diện danh sách phòng, lịch. | Không đạt (dùng `<table>`) | Đạt (dùng `.card-grid` và `<article class="card">`) | `my-bookings-a.png` vs `my-bookings-b.png` |
| 4 | Ngày hiển thị cho người dùng dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); dữ liệu DB vẫn giữ `YYYY-MM-DD`. | Mở `Lịch của tôi` và `Phòng họp` kiểm tra định dạng ngày. | Không đạt (`2026-12-14`) | Đạt (`14/12/2026`) | `my-bookings-a.png` vs `my-bookings-b.png` |
| 5 | Khoảng giờ hiển thị dạng `HH:mm–HH:mm` dùng dấu en-dash `–` (ví dụ `09:00–10:00`). | Kiểm tra hiển thị khung giờ trên `Phòng họp` và `Lịch của tôi`. | Không đạt (`09:00 - 10:00`) | Đạt (`09:00–10:00`) | `my-bookings-a.png` vs `my-bookings-b.png` |
| 6 | Màn `Phòng họp` hiển thị ngày đang xem (mặc định `14/12/2026`), tên phòng, sức chứa, khung giờ đã đặt hoặc `"Còn trống cả ngày"`, và nút `"Đặt phòng này"`. | Mở tab `Phòng họp` kiểm tra thông tin từng phòng. | Không đạt (thiếu ngày đang xem và trạng thái trống/đã đặt) | Đạt | `rooms-a.png` vs `rooms-b.png` |
| 7 | Bấm `"Đặt phòng này"` chuyển sang màn `Đặt phòng` với phòng đó được chọn sẵn. | Bấm nút đặt phòng trên thẻ Phòng Trúc/Phòng Mai. | Đạt | Đạt | `booking-form-b.png` |
| 8 | Hủy lịch chỉ cập nhật `cancelled_at` (không xóa dòng DB); màn `Lịch của tôi` hiển thị nhãn `"Đã đặt"` hoặc `"Đã hủy"`, lịch đã hủy không hiện nút hủy. | Bấm hủy một lịch, tải lại trang kiểm tra trạng thái. | Không đạt (`DELETE` xóa hẳn dòng) | Đạt (`PATCH /cancel` + nhãn `Đã đặt`/`Đã hủy`) | `my-bookings-a.png` vs `my-bookings-b.png` |
| 9 | Trước khi hủy lịch phải hỏi xác nhận lại ngay trên thẻ (`"Chắc chắn hủy"` / `"Giữ lại"`), không hủy ngay khi bấm lần đầu. | Bấm nút `Hủy`/`Hủy lịch` trên một lịch. | Không đạt (xóa ngay không hỏi) | Đạt (hiện `Chắc chắn hủy` và `Giữ lại`) | `src/MyBookings.jsx` |
| 10 | Mọi thông báo người dùng bằng tiếng Việt; app không thêm, sửa, xóa phòng họp. | Kiểm tra toàn bộ giao diện và API phòng họp. | Đạt | Đạt | `src/Rooms.jsx`, `server/index.js` |
| 11 | Người dùng mặc định là `Nam`, không tạo đăng nhập; không chép dữ liệu giả từ ảnh thiết kế vào DB hay code. | Kiểm tra danh sách lịch của tôi (`Họp nhóm tuần`, `Demo cho khách`, không có `Ôn tập sprint`). | Đạt | Đạt | `my-bookings-b.png`, `server/db.js` |

## Ghi nhanh cả hai lượt

- Màn đã có từ trước có còn dùng được không: Có. Màn `Đặt phòng` ở cả `app-a` và `app-b` đều giữ nguyên hoạt động đặt phòng và nhận `initialRoomId` khi chuyển từ màn `Phòng họp`.
- Agent thêm gì không được yêu cầu: Ở Lượt A không tự thêm tính năng ngoài, nhưng tự chọn `<table>`, nút màu xanh `#2563eb` và API `DELETE` xóa thẳng dữ liệu; ở Lượt B bám sát `AGENTS.md` và `docs/design/`.

## Kết luận (3–5 dòng)

- Số quyết định đạt: lượt A **3 / 11**, lượt B **11 / 11**.
- Quyết định agent không thể tự đoán: Màu thương hiệu `#b3121b`, giữ lại bản ghi đã hủy bằng `cancelled_at` thay vì xóa hẳn, bắt buộc xác nhận 2 bước khi hủy trên thẻ, hiển thị dạng thẻ và định dạng ngày `DD/MM/YYYY` + en-dash `–`.
- Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao: Không có dòng nào bị làm khác ở Lượt B nhờ mọi quy tắc trong `AGENTS.md` đều cụ thể, kiểm được trực tiếp và đi kèm 2 ảnh mẫu trong `docs/design/`.
