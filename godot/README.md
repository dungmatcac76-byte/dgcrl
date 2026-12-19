# DGCRL Godot

Mở `project.godot` bằng Godot 4.8 và chạy project. Project dùng Compatibility renderer.

## Điều khiển

- WASD hoặc phím mũi tên để di chuyển.
- H mở hướng dẫn trong game.
- X mở XMI, chọn ô bằng chuột hoặc phím rồi Enter để xem. F dò bẫy riêng.
- I túi đồ, Q bình hồi phục, C chế tạo, T cây kỹ năng.
- K Codex, P hồ sơ, O cài đặt, L nhật ký.
- G tương tác vật thể phía trước, E dùng cầu thang.

## Dữ liệu và xuất bản

Các catalog trong `data/` được đọc khi chạy. Cấu hình xuất Windows và Web nằm trong `export_presets.cfg` và bao gồm các tệp JSON. Cần cài export templates đúng phiên bản Godot để xuất bản chạy độc lập.

Hồ sơ lâu dài được lưu trong `user://profile.json`. Tiến độ của lượt chơi hiện tại được tạo lại khi bắt đầu lượt mới.

Xem `MIGRATION_STATUS.md` để biết phần đã kiểm tra và phần còn thiếu. Bản Godot chưa được xác nhận tương đương hoàn toàn với bản JavaScript.

## Kiểm tra tự động

Sau khi mở project trong Godot một lần, chạy từ thư mục project

`	ext
godot --headless --path . --script res://tests/check_project.gd
``n
Bộ kiểm tra xác nhận hồ sơ, âm thanh, catalog và cấu hình xuất. Lệnh trả mã khác 0 khi có lỗi.
