# DGCRL — Dungeon Crawler Roguelike

DGCRL là game dungeon crawler roguelike góc nhìn pixel-art, chiến đấu theo lượt, phát triển nhân vật theo class/skill tree và thu thập trang bị. Nhánh này là **nhánh phát triển chính của phiên bản JavaScript**; mọi thay đổi gameplay đã thống nhất được triển khai tại đây trước khi đối chiếu và chuyển sang Godot.

> **Phạm vi dữ liệu chuẩn:** phiên bản thiết kế hiện tại dùng **92 món random loot**, không phải số liệu trong tài liệu cũ. Con số trong tài liệu cũ đã lỗi thời và không còn là chuẩn của dự án.

## Trạng thái dự án

- **JavaScript source branch:** `dungmatcac76-byte-basic-dungeon-crawler`
- **Pull request:** [#2 — Expand dungeon crawler RPG systems](https://github.com/dungmatcac76-byte/dgcrl/pull/2) — Draft, chưa merge.
- **Godot migration:** được phát triển riêng trên nhánh `godot-migration`, dựa trên nhánh JavaScript này; không chỉnh sửa trực tiếp `main`.
- JavaScript là nguồn đối chiếu gameplay và dữ liệu. Godot là bản chuyển đổi runtime, không phải dự án thiết kế lại.

## Nội dung trang bị — chuẩn hiện tại

### Random loot: 92 món

| Nhóm | Số lượng | Quy tắc |
|---|---:|---|
| Common sets | 8 bộ × 4 món = 32 | Mũ, giáp, giày, phụ kiện |
| Uncommon sets | 5 bộ × 4 món = 20 | Mũ, giáp, giày, phụ kiện |
| Rare standalone | 24 | Trang bị độc lập, không thuộc set |
| Legendary standalone | 12 | Trang bị độc lập, không thuộc set |
| Mythic standalone | 4 | Trang bị độc lập, không thuộc set |
| **Tổng random loot** | **92** | **52 món thuộc set + 40 món độc lập** |

- Có **13 set**; mỗi set có bonus theo mốc **2/3/4 món**.
- 40 món Rare+ độc lập không có `setId`, không nhận set bonus.
- Trang bị thông thường chỉ có bốn slot: **Helmet, Armor, Boots, Accessory**. Không có slot vũ khí.
- **Totem là hệ trang bị riêng**, không chiếm slot phụ kiện và không bị gộp vào 92 random loot.
- Có **18 Totem** với hiệu ứng và đánh đổi riêng.
- Có **34 món giáp crafting-only** (4 món chế tác thủ công và 30 blueprint gắn với quái). Chúng không rơi từ random loot và không tham gia set bonus.
- Tổng nguồn định nghĩa ở ba nhóm trên là **144**: 92 random loot + 34 crafting-only + 18 Totem. Không cộng trùng các món thuộc set.

## Hệ thống gameplay

### Nhân vật và chiến đấu
- 8 class, mỗi class có bộ kỹ năng và passive riêng.
- Skill tree gồm 5 nhánh: Strength, Agility, Intelligence, Defense và Luck; có nâng cấp nhánh, phối hợp build và hiệu ứng cộng hưởng.
- Combat theo lượt; mục tiêu, vùng ảnh hưởng, trạng thái và hồi chiêu phải hiển thị rõ để người chơi có thể lập kế hoạch.
- Quái cần có bộ skill/passive đa dạng theo từng loài; cơ chế né tránh (dodge) là một passive cần được xét trong hệ chiến đấu, không chỉ tăng HP/ATK cho quái.

### Dungeon và tiến trình
- Thế giới được chia theo biome; thiết kế tiến trình hiện tại hướng tới **10 dungeon mỗi biome**.
- Mốc tầng 5 có mini-boss; boss cuối biome có bộ kỹ năng riêng, hoạt ảnh và cơ chế chiến đấu riêng.
- Dungeon tạo ngẫu nhiên, gồm nhiều phòng, đường nối, sự kiện, rương, bẫy, phòng bí mật và phần thưởng.
- Bẫy có thể được giấu có chủ ý; tìm kiếm/khảo sát và thuốc Reveal là các cơ chế khác nhau, không được đánh đồng.
- Fog of war, minimap, ánh sáng và khám phá từng khu vực là một phần của vòng lặp roguelike.

### Khảo sát và tương tác
- Hệ thống khảo sát ô cần dùng vùng **3×3 quanh nhân vật**, có highlight xanh nước biển và thao tác chọn ô rõ ràng.
- Phân biệt khảo sát thông tin, tìm kiếm bí mật và phát hiện bẫy; không để thao tác khảo sát tự động tiết lộ mọi loại bí mật.
- Các tương tác môi trường, NPC, sự kiện, rương, công tắc và phòng bí mật phải dùng chung quy tắc lượt chơi nhất quán.

### Vật phẩm sử dụng được
- Thuốc và consumable là các vật phẩm riêng với trang bị; hỗ trợ uống, ném, quick slot và nhận diện thuốc chưa biết.
- Loot table cần phân biệt nguồn rơi, độ hiếm, loại vật phẩm và giới hạn theo tầng/đối tượng.
- Quái thường, elite, mini-boss và boss không nên dùng chung một loot profile đơn giản.

### Crafting, enchantment và Codex
- Blacksmith/crafting hỗ trợ công thức, vật liệu, nâng cấp, salvage và reforge.
- Enchantment và curse có tác động rõ ràng lên chỉ số; mọi giao dịch phải kiểm tra đủ vàng/vật liệu trước khi trừ tài nguyên.
- Grand Codex ghi nhận khám phá theo dữ liệu thực tế của lượt chơi; không tự bịa lịch sử khám phá hoặc phần thưởng chưa nhận.

### Lưu tiến trình — Roguelike Model A
- **Run state reset sau mỗi lượt chơi:** tầng, bản đồ, quái, loot, túi đồ trong run, trang bị đang mặc và trạng thái chiến đấu.
- **Profile state được lưu lâu dài:** Codex, thống kê, cài đặt và nội dung đã mở khóa theo thiết kế.
- Không mang nguyên trạng inventory/equipment của run cũ sang run mới.

## Hướng chuyển đổi sang Godot

Bản Godot phải kế thừa nội dung và hành vi từ nhánh JavaScript này, đồng thời chia thành module có trách nhiệm rõ ràng:

- Core: run state, turn system, combat, event dispatcher.
- Entities: player, monster, elite, miniboss, boss.
- Items: item definitions/instances, gear, set bonus, totems, consumables, loot tables.
- World: biome, floor progression, room generation, traps, secrets, events.
- Progression: classes, skill tree, synergies, crafting, enchantment, curses, Codex.
- Presentation: pixel art, animation, VFX, audio, HUD, inventory và responsive UI.
- Platform: desktop và web export; save profile tách khỏi run state.

**Không được dùng prototype Godot cũ làm chuẩn nội dung.** Prototype Claude trong file `dgcrl-godot-dot4.zip` là nền kỹ thuật để tiếp tục phát triển; các hệ thống và dữ liệu phải được cập nhật theo nhánh JavaScript hiện tại.

## Chạy phiên bản JavaScript

Mở `index.html` bằng trình duyệt hiện đại. Đây là static web project, không cần bước build. Xem hướng dẫn điều khiển trong GUIDE trong game để tránh tài liệu phím tắt bị lệch khi gameplay thay đổi.

## Nguyên tắc phát triển

1. Không sửa trực tiếp `main`; mọi thay đổi đi qua nhánh phát triển và pull request.
2. Không dùng dữ liệu README cũ (đặc biệt con số 512) làm nguồn sự thật.
3. Không tự ý thay đổi các quyết định gameplay đã chốt.
4. Tách rõ nội dung đã triển khai, nội dung đang chuyển đổi và nội dung chưa được kiểm thử.
5. Không tuyên bố Godot runtime hoặc Web export đã chạy thành công nếu chưa thực sự kiểm thử bằng Godot.
