# Trạng thái chuyển đổi DGCRL

## Nguồn và phạm vi

Bản Godot nằm trên nhánh `godot-migration`. Bản web tham chiếu là `web-dungeon-crawler`; các catalog đã nhập vẫn giữ metadata nguồn riêng. Thiết kế đã thống nhất có ưu tiên khi khác bản web.

## Dữ liệu đã nhập

- 8 lớp, 30 quái, 4 biome × 10 tầng.
- 92 trang bị ngẫu nhiên, 13 bộ, 34 giáp chế tạo và 18 Totem.
- 16 loại và 184 biến thể vật phẩm tiêu hao.
- 46 nguyên liệu, 39 công thức, 24 lời nguyền.

Số lượng catalog không xác nhận mọi tính năng đã nối vào gameplay.

## Đã kiểm tra

- Godot 4.8 kiểm tra 30 script thành công.
- Khởi động game, vào tầng 1 và mở các màn hình Codex, hồ sơ, cài đặt, hướng dẫn.
- XMI chọn ô không di chuyển nhân vật. Nhật ký có phân trang.
- Nhạc nền theo biome và âm thanh giao diện có tùy chọn bật/tắt và âm lượng lưu trong hồ sơ.
- Gói dữ liệu Windows và Web xuất được và chạy thử headless bằng Godot.

## Chưa xác nhận hoặc còn thiếu

- Chưa chạy trọn 40 tầng và chưa kiểm thử đầy đủ mọi lớp, sự kiện, vật phẩm và công thức.
- Quầy bán hàng hiện mới có một phần danh mục. Một số sự kiện và tương tác trang bị còn thiếu.
- Chưa xác nhận đầy đủ hình ảnh, hiệu ứng và âm thanh so với bản web.
- Chưa xuất bản thực thi Windows hoặc HTML và chưa kiểm thử trên trình duyệt. Việc đó cần export templates phù hợp.
