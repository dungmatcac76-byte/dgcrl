# MURIM — Design Foundation & Code Audit

> Trạng thái: tài liệu nền thiết kế. Branch `Murim` được tách từ `web-dungeon-crawler`. Chưa thay gameplay hoặc asset hiện hữu trong commit khởi tạo này.

## 1. Mục tiêu chuyển đổi

Murim là một bản tái chủ đề và mở rộng của DGCRL: giữ nguyên lõi roguelike dungeon crawler theo lượt, cấu trúc 10 tầng/biome, chọn nhân vật, cài đặt, khám phá, fog of war, loot, trang bị, crafting, skill tree, sự kiện và Model A (run reset; profile/settings/Codex được lưu). Không biến game thành action RPG thời gian thực.

Điểm thay đổi lớn:
- Fantasy dungeon crawler -> võ hiệp/tu tiên, giang hồ, tông môn, ma đạo, linh thú và bí cảnh.
- 8 class cũ -> 8 môn phái/nhân vật có bản sắc chiến đấu riêng.
- Thêm slot vũ khí thật sự, khoảng 40 vũ khí với rarity và chỉ số.
- Mỗi biome có hệ quái, miniboss tầng 5, final boss tầng 10, đấu trường và thanh máu boss riêng.
- Toàn bộ map, quái, vật phẩm, kỹ năng và VFX phải cùng một ngôn ngữ pixel art; không để nhân vật pixel-art nhưng địa hình/skill lại là mảng vector hoặc hiệu ứng gradient.

## 2. Kiểm kê code nền đã review

### Nền tảng hiện có có thể kế thừa
- `game.js` (~6,673 dòng): vòng lặp game, state run/floor, tạo phòng và dungeon, lượt chơi, di chuyển, chiến đấu, quái, loot, tương tác, HUD, inventory, settings, boss arena, fog/minimap, skill targeting và input.
- `data.js`: 8 class, định nghĩa quái, 4 biome × 10 tầng, NPC/event data, thần và shop.
- `sprites.js`: sprite nhân vật/quái/sự kiện theo bảng ký tự pixel + palette; đây là nguồn tốt để tái sử dụng cấu trúc sprite và renderer.
- `gear.js`: rarity, slot, set, unique gear, loot table, totem và item model.
- `consumables.js`, `potions.js`: thuốc ẩn danh/nhận diện, ném/uống, vật phẩm dùng được, nguyên liệu và đồ ăn.
- `rpg-systems.js`: quy tắc chỉ số, rarity, crafting, vật liệu, enchantment, curse, kiểm tra dữ liệu.
- `rpg-skills.js`: 5 nhánh chỉ số, nâng cấp, combo build theo class.
- `combat-animation.js`: hệ phát hiệu ứng/đạn/animation dùng chung.
- `grand-codex.js`: Codex, khám phá, ghi nhận quái/vật phẩm/lịch sử.
- `item-window.js`: cửa sổ xem vật phẩm.
- `style.css` + `index.html`: toàn bộ menu, setting, HUD và layout.

### Các vấn đề kiến trúc cần xử lý trong quá trình chuyển đổi
1. `game.js` đang ôm quá nhiều trách nhiệm. Không viết lại toàn bộ một lần; chuyển từng nhóm dữ liệu/logic sang module sau khi có test và giữ nguyên API tương thích.
2. Nội dung game hiện gắn chặt ID và tên fantasy cũ trong `data.js`, `gear.js`, `game.js`, `grand-codex.js` và sprite keys. Đổi tên hiển thị không đủ: phải lập bảng mapping ID để tránh hỏng save/Codex/loot/animation.
3. Sprite nhân vật/quái được tạo từ pixel grid, nhưng nhiều địa hình và hiệu ứng vẫn được vẽ bằng các lớp hình khối, fillRect, gradient hoặc primitive canvas. Đó là lý do chất pixel-art giữa nhân vật, map và skill chưa đồng nhất.
4. Animation system hiện là bộ phát hiệu ứng dùng chung; cần thêm animation profile/sprite frame riêng cho từng skill, quái, boss và vũ khí thay vì chỉ đổi màu hạt/đường vẽ.
5. Hệ trang bị hiện có Helmet/Armor/Boots/Accessory và Totem riêng, chưa có slot vũ khí. Cần thêm weapon instance, weapon definition, weapon slot, weapon model, loot/crafting/Codex và quy tắc tương thích class.
6. UI hiện có enemy health display, nhưng boss cần một lớp HUD riêng: tên, danh hiệu, thanh HP dài, phase/telegraph và phản hồi khi chuyển phase.
7. Boss/miniboss hiện đã có data và logic riêng, nhưng phải xác minh lại tính độc lập của từng boss và tính đầy đủ của skill/telegraph khi tái chủ đề; không chỉ đổi sprite/name.
8. Nội dung README và tên sản phẩm cũ không đồng bộ hoàn toàn với nhánh phát triển. Murim cần tài liệu và ID/data làm nguồn sự thật riêng.

## 3. Tám môn phái — đề xuất mapping

Mỗi môn phái là một nhân vật chọn được, có đúng 2 kỹ năng chủ động + 1 nội tại. Giữ nguyên nền class/skill tree/combo cũ nhưng thiết kế lại skill theo võ học, khí kình, kiếm ý, độc công và thân pháp.

| Môn phái | Vai trò / phong cách | Nền class có thể tái sử dụng |
|---|---|---|
| Võ Đang | Thái Cực, kiếm khí, phản kích, hóa giải đòn | Swordsman / Crusader |
| Hoa Sơn | Kiếm pháp tốc độ cao, liên chiêu, phá thế | Swordsman / Berserker |
| Đường Môn | Ám khí, độc, bẫy, đánh tầm xa | Archer / Witch |
| Ma Giáo | Huyết khí, ma công, hút sinh lực, áp chế | Witch / Assassin |
| Thiếu Lâm | Côn pháp, quyền chưởng, hộ thể, khống chế | Mace / Crusader |
| Bách Kiếm | Ngự kiếm, kiếm trận, nhiều kiếm ảnh đánh nhiều mục tiêu | Mage / Swordsman |
| Côn Luân (tạm đề xuất) | Lôi/ băng kiếm khí, khống chế khu vực, bộc phát nguyên tố | Mage / Archer |
| Nga Mi | Kiếm pháp linh hoạt, hồi phục, hộ thân và phản chế | Crusader / Assassin |

**Tên môn phái thứ 7 chưa được người chơi xác nhận.** Côn Luân chỉ là phương án tạm để hoàn thiện khung 8 nhân vật; không khóa tên này nếu chưa được duyệt. “Phật giáo” nên dùng tên võ lâm cụ thể là **Thiếu Lâm** nếu ý người chơi là tăng lữ võ thuật.

## 4. Tiến trình thế giới — 3 biome đầu

Mỗi biome có 10 tầng. Tầng 5 là miniboss; tầng 10 là final boss. Tầng thường có 5–6 loài quái, được phối hợp bằng đội hình/biến thể chứ không chỉ tăng chỉ số.

### Biome I — Quỷ Động
Không khí: hang động âm u, tà khí, đèn hồn, tế đàn bỏ hoang, địa cung và dấu tích Ma Giáo.

Quái thường:
1. Chó Quỷ — áp sát nhanh, để lại vệt hỏa sát.
2. Cương Thi — chậm, lì đòn, có thể hồi phục hoặc gây thi khí.
3. Vũ Nữ Oán Hồn — linh thể di chuyển bất định, mê hoặc/đánh dấu mục tiêu.
4. Đệ tử Ma Giáo — chiến binh hình người, dùng đao/ma công; khác hoàn toàn class người chơi Ma Giáo.
5. Cổ Trùng — đàn trùng hoặc mẫu trùng, gây độc/ăn mòn và kiểm soát ô đứng.

Boss:
- Tầng 5: Phó Giáo Chủ Ma Giáo — boss hình người, có tên, thanh máu dài, nhiều chiêu có báo trước; đổi phase khi HP giảm.
- Tầng 10: Ma Thần — final boss khổng lồ, arena riêng, nhiều phase và chiêu diện rộng có đường thoát rõ.

### Biome II — Tuyệt Tình Cốc
Không khí: núi non trùng điệp, vách đá, cầu gỗ, rừng trúc, mây mù nhiều lớp theo chiều sâu nhưng tile vẫn phải pixel-art rõ nét.

Quái thường:
1. Sơn Tặc — cướp đường, áp sát hoặc ném ám khí.
2. Kiếm Sĩ Hắc Hóa — võ giả bị Ma Giáo đầu độc/tha hóa, kiếm chiêu lỗi nhịp và bộc phát bất ổn.
3. Tà Tu — tu sĩ hắc đạo tu luyện bằng huyết khí, nguyền rủa hoặc hiến tế; không phải thành viên Ma Giáo.
4. Sói Núi — săn theo bầy, truy đuổi và bao vây.
5. Rắn Độc — đánh nhanh, độc và né tránh cao.
6. Lợn Rừng — lấy đà húc, phá hàng và đẩy lùi.

Boss dự kiến:
- Tầng 5: Hoa Sơn Trục Đồ — cựu đệ tử bị trục xuất, kiếm pháp biến dị; có kiếm trận/kiếm khí và một cơ chế phản đòn riêng.
- Tầng 10: **đang có xung đột thiết kế cần chốt**. Mô tả hiện tại vừa gọi Bạch Hổ Sơn Thần là boss tầng 10, vừa nói final boss biome II là Rồng. Không tự ý bỏ một trong hai. Có thể chọn Bạch Hổ làm miniboss/guardian phụ và Rồng làm final boss, hoặc giữ Bạch Hổ là final boss; cần xác nhận trước khi triển khai.

### Biome III — Ma Thú Sơn Lâm
Không khí: rừng nguyên sinh, linh mạch, cây cổ thụ, đá có phù văn, sương linh khí và vùng đất bị ma thú chiếm giữ.

Quái thường:
1. Khuyển Hỏa — chó ma thú phun hỏa, để lại vùng cháy.
2. Voi Đất — thân hình lớn, giáp đất, dậm đất tạo sóng chấn.
3. Phượng Hoàng Điện — chim linh thú hệ sét, lao xuyên tuyến và đánh dấu điểm sét.
4. Rết Độc — nhiều đốt, độc, có thể trườn qua khe hẹp.
5. Hùng Thú — gấu ma thú; đề xuất năng lực trọng lực/địa chấn, đập đất tạo vùng chậm và hất lùi.

Boss:
- Tầng 5: Hoa Độc Cổ Mộc — thực vật boss hoàn toàn mới, không tái sử dụng thiết kế Treant cũ. Dùng nụ hoa độc, phấn hoa, rễ khóa đường và chu kỳ nở/khép để tạo nhịp chiến đấu khác biệt.
- Tầng 10: chưa được xác định. Không tự ý lấy Rồng/Bạch Hổ làm boss biome III khi chưa chốt vị trí.

## 5. Quy chuẩn boss

Mọi miniboss/final boss phải có:
- Tên riêng và danh hiệu xuất hiện rõ.
- Thanh HP dài, riêng biệt, luôn đọc được; không phụ thuộc thanh máu nhỏ trên đầu quái thường.
- Arena/không gian chiến đấu có nhận diện riêng.
- Ít nhất 3–5 kỹ năng có vai trò khác nhau: áp sát, diện rộng, kiểm soát, triệu hồi/phòng thủ hoặc phase signature.
- Telegraphed attack: báo vùng nguy hiểm trước khi gây sát thương, luôn có phương án né/chặn hợp lệ.
- Animation/VFX riêng theo từng skill, hit reaction, phase transition và death sequence.
- Không chỉ tăng HP/ATK để biến quái thường thành boss.

## 6. Vũ khí — slot mới và danh mục 40 món

Vũ khí là slot độc lập. Mỗi môn phái có một vũ khí khởi đầu phù hợp, nhưng vũ khí khởi đầu chỉ là lựa chọn ban đầu; người chơi có thể nhặt, mua, chế tạo và thay vũ khí trong run. Cần quy định rõ weapon scaling, tầm đánh, loại đòn thường, hiệu ứng đặc biệt, class affinity và model.

Danh sách nền đề xuất:
1. Trường kiếm
2. Đoản kiếm
3. Trọng kiếm
4. Song kiếm
5. Cổ kiếm
6. Kiếm bản rộng
7. Kiếm mềm
8. Phi kiếm
9. Đao đơn
10. Đại đao
11. Song đao
12. Trảm mã đao
13. Thương dài
14. Hỏa tiêm thương
15. Phương thiên họa kích
16. Đoản thương
17. Thiết côn
18. Trường côn
19. Tề mi côn
20. Thiền trượng
21. Thiết phiến
22. Ngọc phiến
23. Độc châm
24. Phi tiêu
25. Tụ tiễn
26. Liên nỏ
27. Độc tiêu
28. Kim tiền tiêu
29. Phi đao
30. Song hoàn
31. Nhuyễn tiên
32. Xích sắt
33. Câu liêm
34. Thiết trảo
35. Hộ thủ quyền sáo
36. Chùy đồng
37. Lưu tinh chùy
38. Cửu tiết tiên
39. Kiếm trận phù khí
40. Linh kiếm bản mệnh

Rarity dùng đúng hệ thống rarity hiện có trong `rpg-systems.js`/`gear.js` (Common, Uncommon, Rare, Legendary, Mythic), không tự tạo rarity thứ sáu. Phân phối và chỉ số cuối cùng sẽ cân bằng sau khi kiểm tra loot tables, crafting và tỉ lệ rơi thực tế. Vũ khí Mythic/Legendary phải có cơ chế riêng, không chỉ cộng số lớn.

## 7. Sự kiện cũ -> sự kiện Murim

Giữ nguyên chức năng gameplay, thay vỏ bọc và lời thoại:
- Chest thường/bạc/vàng -> rương bí cảnh, hòm đồng/linh thiết, bảo khố; giữ khóa tương ứng.
- Mailman -> truyền tin đệ tử/phi kiếm truyền thư.
- Peddler -> thương nhân giang hồ.
- Blacksmith -> lò rèn linh khí.
- Enchanter -> trận sư khắc phù/văn.
- Spring -> linh tuyền.
- Statue -> bia đá truyền thừa hoặc tượng tổ sư; lựa chọn ban phước có cái giá rõ ràng.
- Sacrifice -> tế đàn huyết khế/đổi vật lấy linh lực.
- Mercenary -> tán tu đồng hành/thuê hộ pháp.
- Relic trader -> người buôn cổ vật/bí bảo.
- Hidden switch -> cơ quan đá, trận nhãn hoặc phù văn ẩn.
- Secret rooms, traps, portals, poison/fire/chasm challenges, mimic, floor caches và các event khác phải được giữ lại, đổi cách giải thích cho hợp bí cảnh/giang hồ; không được âm thầm xóa event.

## 8. Pixel-art direction

Quy chuẩn bắt buộc:
- Vẽ asset trên lưới pixel cố định (ví dụ 16×16/24×24/32×32 tùy loại), palette giới hạn, silhouette rõ.
- Map tiles, props, weapons, enemies, bosses, projectiles, impact frames và VFX đều là sprite pixel-art có frame; không lấy các khối màu chồng lên nhau làm asset hoàn chỉnh.
- Scale nguyên lần (2×/3×/4×), nearest-neighbor; không blur, anti-alias hoặc gradient làm mềm cạnh pixel.
- Tách foreground/background và parallax bằng tile/sprite pixel-art, không làm mờ thành mảng sương vector.
- VFX lớn được ghép từ nhiều frame pixel-art có timing rõ; giữ hiệu ứng bùng nổ nhưng không che vùng telegraph.
- Mỗi skill có silhouette và palette riêng: người chơi nhìn được đó là chiêu gì trước cả khi đọc chữ.
- Giữ sprite grid renderer hiện tại nếu đáp ứng được; bổ sung sprite sheets/frame data và tile atlas. Không bắt đầu bằng việc thay toàn bộ renderer.

## 9. Kế hoạch triển khai an toàn

1. **Audit & contract:** khóa danh sách class/biome/boss/weapon/event; tạo ID map cũ -> mới. Giải quyết xung đột boss Biome II và xác nhận môn phái thứ 7.
2. **Data-first conversion:** thay dữ liệu `CLASSES`, `MONSTERS`, `BIOMES`, event names và Codex labels; giữ nguyên ID tương thích hoặc cung cấp migration map.
3. **Weapon system:** thêm slot, definitions, instances, equip/unequip, stats, loot, shop, crafting, inventory UI, save/Codex và sprite model.
4. **Boss framework:** boss HUD, phases, arena hooks, telegraph schema, skill animation profile.
5. **Pixel art pass:** tile atlas, environment props, weapons, monsters, boss sprites, skill/VFX frames.
6. **Events and items:** đổi theme toàn bộ NPC/event/consumables/materials/crafting recipes; giữ nguyên hành vi đã có.
7. **Balance & QA:** syntax, static checks, unit/helper tests, smoke test browser, full run 10 tầng/biome, boss telegraphs, weapon loot/equip, settings persistence, fog/minimap, Codex, Model A reset.

### Quy tắc không hồi quy
- Không sửa `main`, `web-dungeon-crawler` hoặc `godot-migration` khi làm Murim.
- Không xóa hoặc làm mất settings, menu, input, minimap, fog, turn loop, inventory, skill tree, Codex, crafting, loot, chest/key, events hay save profile.
- Không tuyên bố đã kiểm thử runtime nếu chỉ mới kiểm tra cú pháp.
- Không đổi cơ chế chiến đấu theo lượt thành realtime.
- Chỉ chuyển đổi từng hệ thống có kiểm tra sau mỗi giai đoạn; không rewrite toàn bộ `game.js` một lượt.


---

## 10. Implementation progress — first vertical slice

Branch `Murim` now contains the first playable-data conversion layer:

- Eight sect identities are mapped onto the existing eight combat archetypes. Existing class IDs remain stable to preserve hard-coded combat modifiers, skill-tree profiles and compatibility.
- Each sect has exactly two active skills and one passive, with Murim names and descriptions.
- First three biomes now use new monster pools, floor names and palettes.
- Biome I has bespoke pixel-grid sprites for its five regular monsters and two named bosses.
- Biome II final boss is set to **Cốc Long**. **Bạch Hổ Sơn Thần** remains defined as a guardian/optional encounter concept, but is not yet inserted into floor spawning.
- Biome III's final boss is temporarily named **Linh Thú Vương** until its identity and moveset are designed in a later pass.
- A separate weapon slot is present. Every sect starts with one of its designated weapons. The catalog contains 40 weapon definitions with rarity distribution: Common 20, Uncommon 10, Rare 6, Legendary 3, Mythic 1.
- Weapon item models now use dedicated pixel-grid silhouettes; weapons can be looted, equipped, and contribute stats through the existing equipment modifier pipeline.
- Named encounters have a separate long boss HP bar, title and HP readout. The three new minibosses and three new final bosses each have their own move-set definitions.
- The first three biomes have new deterministic pixel-cluster floor and wall tile rendering. Murim combat VFX now use stepped pixel particles instead of the older smooth primitive shapes.
- Existing event functions remain intact but event names, selected descriptions and event sprites are re-themed as sect relics, formation nodes, spirit springs, spirit forges and traveling cultivators.

### Deliberately incomplete

- Biome IV is still the legacy biome. Its Murim replacement has not been designed or implemented.
- Biome II's White Tiger guardian has not yet been wired into an encounter.
- Biome III's final boss is a placeholder, not a finished boss concept.
- The current Murim hero and several monster sprites still use recolored legacy silhouettes. The bespoke sprite-sheet/art pass for all eight sects, all Biome II/III monsters, all bosses, weapons and skill animation frames remains outstanding.
- The event text pass is partial; the event mechanics are preserved, but some Codex, Guide and workshop wording still needs a complete Murim language pass.
- Weapon types currently have distinct definitions, names, pixel models and stat profiles. Their individual move patterns, reach, class affinity, crafting recipes and unique active/passive effects are a later gameplay pass.

### Verification performed

- JavaScript syntax compilation passed for `game.js`, `gear.js`, `rpg-systems.js`, `murim-theme.js`, `murim-equipment.js` and `murim-runtime.js`.
- A data harness verified 8 sects, 2 active skills each, all first-three-biome monster/sprite references, all 40 weapon definitions, all eight starter weapon IDs, rarity distribution, and all three miniboss/final-boss skill sets.
- No browser runtime or full 40-floor playthrough has been performed yet.


## 11. Implementation progress — fourth-biome conversion

Biome IV is now converted to **Cửu Thiên Tiên Cung**, completing the four-biome Murim data roster:

- Six regular enemies: Thiên Binh, Kiếm Linh, Lôi Hạc, Hồn Đăng, Ngọc Khôi Lỗi and Tàn Tiên.
- Floor 5 miniboss: **Thiên Kiếm Thống Lĩnh**, with three dedicated moves.
- Floor 10 final boss: **Huyền Thiên Đế**, with five dedicated moves.
- The biome has its own ten floor names, monster pool and environment palette.
- Eight bespoke pixel-grid sprite definitions were added for this roster (six regular enemies and two bosses).

The fourth biome's data and sprite references are now defined, but its browser rendering, boss telegraphs, arena flow and balance still require runtime validation. The existing engine's shared boss/telegraph handlers are being reused; no claim of a full encounter playtest is made.


## 10. Visual production log — 26/12/2026

The Murim branch now has an original-art implementation pass in code. This is not a claim that the entire game is finished or that every animation has been replaced.

### Implemented in this pass
- `murim-theme.js`: replaced the eight playable sect silhouettes with distinct 16×16 pixel-grid character models and dedicated palettes.
- Added distinct pixel-grid models for the missing Biome II and III creature roster: bandit, corrupted cultivator, evil cultivator, mountain wolf, venom serpent, mountain boar, Huashan exile, white tiger, mountain dragon, fire hound, earth elephant, thunder phoenix, poison centipede, spirit bear, poison bloom and beast lord.
- Replaced several Murim event/NPC recolours with original in-project models: message scroll, spirit forge, rune master, spirit spring, ancestral stele, blood-contract altar, wandering guard, relic broker, formation stone and wandering merchant.
- Kept existing sprite IDs and the SpriteCache API intact to avoid breaking class/monster references.
- `murim-art.js` + `game.js` + `combat-animation.js`: connected sect-specific, frame-based pixel effects to the skill cast and impact pipeline.\n- `murim-tile-art.js`: added two authored 8×8 floor patterns and two wall patterns for each of the four biomes, plus pixel-grid water/ember overlays; the renderer uses native 24×24 tiles.\n- `murim-art.js`: upgraded the initial skill-effect atlas to 12×12 pixel grids with three frames per effect family (24 frames total).

### Art direction references
Visual research focused on readable wuxia character silhouettes, distinct robe/headwear shapes, compact sprite-sheet framing and consistent palette separation. The project models are newly authored pixel grids; reference images are not copied or embedded as third-party artwork.

### Remaining work — do not mark complete
1. Expand the four biome tile atlases with edge transitions, corners, doors, stairs, bridges and more terrain variants; the current pass covers base floor/wall patterns and water/ember overlays.
2. Replace remaining legacy/recoloured non-Murim event and monster sprites.
3. Expand character and monster animation from pose transforms into dedicated idle, move, attack, hit and death frame sets.
4. Expand skill and boss-phase frame sequences; the current skill atlas has three frames per effect family and is not yet a complete animation library.
5. Audit item/gear icons and UI portraits for consistent pixel scale and silhouette. (No third-party artwork is copied into the repository.)
6. Run a full browser playtest across all four biomes; syntax checks alone do not establish visual or runtime correctness.


## 2026-12-26 — Class-select silhouette correction

- Reworked the eight selectable sect sprite grids in `murim-theme.js` so their outer contours differ, not just their palettes.
- Visual identities now emphasize: Wudang wide balanced sleeves; Huashan tapered robe and trailing side panels; Tangmen compact hooded profile; Demonic Cult broad mantle; Shaolin stockier shoulder/body mass; Hundred Swords layered floating silhouette; Kunlun long narrow trailing robe; Emei flowing skirt and side drapes.
- Kept the existing sprite IDs, palette pipeline, 12×12 grid size, class data, and combat integration unchanged.
- External asset review found a single unarmed martial-artist pack under CC BY 4.0, but it is one character rather than a coherent eight-character roster. It was not falsely presented as eight unique source models and was not imported in this pass.
- Validation: JavaScript parse passed; all inspected character grid rows are 12 cells wide. Browser screenshot/playtest and visual review remain pending.
