extends Node2D

const TILE := 32.0
const MAP_W := 31
const MAP_H := 23
const MAP_ORIGIN := Vector2(420, 360)
const BIOME_ORDER := ["grass", "desert", "library", "hell"]
const BIOME_COLORS := {"grass": Color("#42613c"), "desert": Color("#887044"), "library": Color("#4e466e"), "hell": Color("#794444")}

var content_db: GameContentDatabase
var sprite_catalog: Dictionary = {}
var gameplay: GameplayRuntime
var classes: Array = []
var class_index := 0
var selected_class: Dictionary = {}
var run: Dictionary = {}
var tiles: Dictionary = {}
var world_objects: Dictionary = {}
var explored: Dictionary = {}
var visible_tiles: Dictionary = {}
var rooms: Array = []
var player := Vector2i.ZERO
var stairs := Vector2i.ZERO
var monsters: Array[Dictionary] = []
var inventory_items: Array[String] = []
var craft_recipes: Array = []
var selected_recipe := 0
var log_lines: Array[String] = []
var mode := "title"
var examine_flash := false
var selected_item := 0
var skill_cooldowns := [0, 0]
var facing := Vector2i.DOWN
var trap_search_flash := false
var skill_tree := SkillTreeService.new()
var selected_branch := 0
var current_skill_id := ""

var interface_audio := preload("res://scripts/services/interface_audio.gd").new()

func _input(event: InputEvent) -> void:
	var pressed: bool = (event is InputEventKey and event.pressed and not event.echo) or (event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT)
	if not pressed:
		return
	interface_audio.begin()
	var is_menu := mode != "play"
	if event is InputEventKey and mode == "play":
		is_menu = event.keycode in [KEY_I, KEY_C, KEY_T, KEY_K, KEY_P, KEY_O, KEY_L, KEY_H]
	elif event is InputEventMouseButton and mode == "play":
		is_menu = event.position.x >= 840 or examine_flash
	if is_menu and bool(SaveService.profile.get("settings", {}).get("ui_sound_enabled", true)):
		interface_audio.click()

var camera_position := Vector2.ZERO
var camera_from := Vector2.ZERO
var camera_target := Vector2.ZERO
var camera_elapsed := 0.0
var camera_depth := -1
var camera_initialized := false

var ambient_time := 0.0
var ambient_redraw := 0.0
var wall_tiles: Dictionary = {}
var light_texture: ImageTexture

func _update_ambient(delta: float) -> void:
	if mode != "play" or not bool(SaveService.profile.get("settings", {}).get("smooth_camera", true)):
		return
	ambient_time = fmod(ambient_time + delta, 3600.0)
	ambient_redraw += delta
	if ambient_redraw >= 0.125:
		ambient_redraw = fmod(ambient_redraw, 0.125)
		queue_redraw()

func _rebuild_wall_tiles() -> void:
	wall_tiles.clear()
	for raw in explored:
		var cell: Vector2i = raw
		if not tiles.has(cell):
			continue
		for dy in range(-1, 2):
			for dx in range(-1, 2):
				if dx == 0 and dy == 0:
					continue
				var neighbor := cell + Vector2i(dx, dy)
				if not tiles.has(neighbor):
					wall_tiles[neighbor] = bool(wall_tiles.get(neighbor, false)) or visible_tiles.has(cell)

func _light_glow_texture() -> ImageTexture:
	if light_texture != null:
		return light_texture
	var image := Image.create_empty(64, 64, false, Image.FORMAT_RGBA8)
	for y in 64:
		for x in 64:
			var distance := Vector2(x - 31.5, y - 31.5).length() / 31.5
			var alpha := pow(maxf(0.0, 1.0 - distance), 2.0) * 0.32
			image.set_pixel(x, y, Color(1.0, 1.0, 1.0, alpha))
	light_texture = ImageTexture.create_from_image(image)
	return light_texture

func _draw_player_glow(palette: Dictionary) -> void:
	var center := MAP_ORIGIN + Vector2(TILE * 0.5, TILE * 0.5) + (_render_camera_position() - Vector2(player)) * TILE
	var pulse := 1.0 + sin(ambient_time * 4.0) * 0.025
	var size := Vector2.ONE * TILE * 6.0 * pulse
	var tint := Color(str(palette.get("accent", "#f4e27a")))
	draw_texture_rect(_light_glow_texture(), Rect2(center - size * 0.5, size), false, tint)


func _update_camera(delta: float) -> void:
	if mode != "play":
		if mode == "title":
			camera_initialized = false
		return
	var target := Vector2(player)
	var depth := int(run.get("depth", 1))
	var smooth := bool(SaveService.profile.get("settings", {}).get("smooth_camera", true))
	if not camera_initialized or camera_depth != depth or not smooth:
		camera_position = target
		camera_target = target
		camera_from = target
		camera_depth = depth
		camera_initialized = true
		camera_elapsed = 0.18
		return
	if target != camera_target:
		camera_from = camera_position
		camera_target = target
		camera_elapsed = 0.0
	if camera_elapsed < 0.18:
		camera_elapsed = minf(0.18, camera_elapsed + delta)
		camera_position = camera_from.lerp(camera_target, camera_elapsed / 0.18)
		queue_redraw()

func _render_camera_position() -> Vector2:
	return camera_position if camera_initialized else Vector2(player)


func _process(delta: float) -> void:
	_update_camera(delta)
	_update_ambient(delta)
	var track := "menu"
	var in_run := mode in ["play", "inventory", "crafting", "skills", "shop", "log", "dead", "won"] or (mode in ["codex", "profile", "settings"] and library_return == "play") or (mode == "help" and help_return == "play")
	if in_run:
		track = BIOME_ORDER[mini(int(run.get("biome_index", 0)), 3)]
	interface_audio.set_volume(float(SaveService.profile.get("settings", {}).get("volume", 0.7)))
	interface_audio.update_track(track, bool(SaveService.profile.get("settings", {}).get("music_enabled", true)))


func _ready() -> void:
	add_child(interface_audio)
	RenderingServer.set_default_clear_color(Color("#10131a"))
	texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	var visual_file := FileAccess.open("res://data/visuals/sprites.json", FileAccess.READ)
	if visual_file != null:
		var visual_data: Variant = JSON.parse_string(visual_file.get_as_text())
		if visual_data is Dictionary:
			sprite_catalog = visual_data.get("sprites", {})
	content_db = GameContentDatabase.new()
	var result := content_db.load_all()
	if not result.get("ok", false):
		push_error("DGCRL content load failed: " + str(result.get("errors", [])))
		return
	gameplay = GameplayRuntime.new()
	var init := gameplay.initialize(content_db)
	if not init.get("ok", false):
		push_error("DGCRL runtime init failed: " + str(init))
		return
	classes = content_db.world.get("classes", [])
	_add_log("Chọn class bằng ←/→, Enter để bắt đầu.")
	queue_redraw()

func _unhandled_key_input(event: InputEvent) -> void:
	if not event is InputEventKey or not event.pressed or event.echo:
		return
	var key: int = event.keycode
	if mode == "help":
		_handle_help_key(key)
		return
	if mode == "title":
		if key == KEY_LEFT or key == KEY_A:
			class_index = posmod(class_index - 1, classes.size())
		elif key == KEY_RIGHT or key == KEY_D:
			class_index = posmod(class_index + 1, classes.size())
		elif key == KEY_ENTER or key == KEY_SPACE:
			_start_run()
		elif key == KEY_H:
			_open_help()
		elif key == KEY_K:
			_open_library("codex")
		elif key == KEY_P:
			_open_library("profile")
		elif key == KEY_O:
			_open_library("settings")
		elif key == KEY_ESCAPE:
			get_tree().quit()
		queue_redraw()
		return
	if mode == "dead" or mode == "won":
		if key == KEY_ENTER or key == KEY_SPACE:
			mode = "title"
			queue_redraw()
		return
	if mode == "crafting":
		_handle_crafting_key(key)
		return
	if mode == "skills":
		_handle_skill_tree_key(key)
		return
	if mode == "codex" or mode == "profile" or mode == "settings":
		_handle_library_key(key)
		return
	if mode == "shop":
		_handle_shop_key(key)
		return
	if mode == "log":
		_handle_log_key(key)
		return
	if mode == "inventory":
		_handle_inventory_key(key)
		return
	if mode != "play":
		return
	if examine_flash:
		_handle_examine_key(key)
		return
	if key == KEY_UP or key == KEY_W:
		_player_action(Vector2i.UP)
	elif key == KEY_DOWN or key == KEY_S:
		_player_action(Vector2i.DOWN)
	elif key == KEY_LEFT or key == KEY_A:
		_player_action(Vector2i.LEFT)
	elif key == KEY_RIGHT or key == KEY_D:
		_player_action(Vector2i.RIGHT)
	elif key == KEY_SPACE:
		_attack_in_facing()
	elif key == KEY_1 or key == KEY_2:
		_use_skill(int(key - KEY_1))
	elif key == KEY_Q:
		_use_first_potion()
	elif key == KEY_E:
		_use_stairs()
	elif key == KEY_X:
		examine_flash = true
		examine_cursor = player
		_add_log("XMI: chọn ô bằng chuột hoặc phím, Enter để xem.")

	elif key == KEY_F:
		_search_traps()
	elif key == KEY_G:
		_interact_with_world_object()
	elif key == KEY_I:
		mode = "inventory"
	elif key == KEY_C:
		_open_crafting()
	elif key == KEY_H:
		_open_help()
	elif key == KEY_T:
		mode = "skills"
	elif key == KEY_L:
		log_page = 0
		mode = "log"
	elif key == KEY_K:
		_open_library("codex")
	elif key == KEY_P:
		_open_library("profile")
	elif key == KEY_O:
		_open_library("settings")
	elif key == KEY_ESCAPE:
		mode = "title"
	queue_redraw()
var examine_cursor := Vector2i.ZERO

func _inspect_at(cell: Vector2i) -> void:
	var entities: Dictionary = {}
	for mob in monsters:
		if int(mob.get("hp", 0)) > 0:
			entities[mob.get("position", Vector2i.ZERO)] = mob
	var result := gameplay.examine_cell(cell, explored, tiles, entities)
	if not result.get("ok", false):
		return
	var description := str(result.get("description", ""))
	if world_objects.has(cell) and not bool(world_objects[cell].get("opened", false)):
		var event_id := str(world_objects[cell].get("id", ""))
		description = str(content_db.world.get("events", {}).get(event_id, {}).get("name", event_id))
	elif cell == stairs:
		description = "Cầu thang xuống tầng tiếp theo."
	_add_log("XMI: " + description)
	examine_flash = false
	queue_redraw()

func _handle_examine_key(key: int) -> void:
	var direction := Vector2i.ZERO
	match key:
		KEY_UP, KEY_W: direction = Vector2i.UP
		KEY_DOWN, KEY_S: direction = Vector2i.DOWN
		KEY_LEFT, KEY_A: direction = Vector2i.LEFT
		KEY_RIGHT, KEY_D: direction = Vector2i.RIGHT
		KEY_ENTER, KEY_SPACE:
			_inspect_at(examine_cursor)
			return
		KEY_ESCAPE, KEY_X:
			examine_flash = false
			queue_redraw()
			return
	if direction != Vector2i.ZERO:
		var next := examine_cursor + direction
		if maxi(absi(next.x - player.x), absi(next.y - player.y)) <= 1 and explored.has(next):
			examine_cursor = next
	queue_redraw()

func _map_cell_at(at: Vector2) -> Vector2i:
	var zoom := 1.5 if bool(SaveService.profile.get("settings", {}).get("large_map", true)) else 1.0
	var local := (at - Vector2(420, 364)) / zoom + Vector2(TILE * 0.5, TILE * 0.5)
	var world := _render_camera_position() + local / TILE
	return Vector2i(floori(world.x), floori(world.y))


var log_page := 0
const LOG_PAGE_SIZE := 12

func _handle_log_key(key: int) -> void:
	var pages := maxi(1, ceili(float(log_lines.size()) / LOG_PAGE_SIZE))
	if key == KEY_ESCAPE or key == KEY_L:
		mode = "play"
	elif key == KEY_UP or key == KEY_W or key == KEY_PAGEUP:
		log_page = maxi(0, log_page - 1)
	elif key == KEY_DOWN or key == KEY_S or key == KEY_PAGEDOWN:
		log_page = mini(pages - 1, log_page + 1)
	queue_redraw()

func _draw_log_history() -> void:
	_draw_library_panel("NHẬT KÝ", "↑ ↓ / Page Up / Page Down đổi trang · L / Esc đóng")
	var pages := maxi(1, ceili(float(log_lines.size()) / LOG_PAGE_SIZE))
	draw_string(ThemeDB.fallback_font, Vector2(190, 145), "Trang %d/%d · Mới nhất trước" % [log_page + 1, pages], HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#b9c0d4"))
	for row in LOG_PAGE_SIZE:
		var index := log_page * LOG_PAGE_SIZE + row
		if index >= log_lines.size():
			break
		draw_string(ThemeDB.fallback_font, Vector2(200, 185 + row * 34), log_lines[index], HORIZONTAL_ALIGNMENT_LEFT, 880, 17, Color("#d7d8e0"))


var help_return := "title"
var help_page := 0
const HELP_PAGES := [
	[
		["Di chuyển", "W A S D hoặc các phím mũi tên"],
		["Hành động", "Space · phím 1 / 2 cho kỹ năng"],
		["Tương tác", "G · đứng cạnh vật thể và hướng về phía đó"],
		["Cầu thang", "E · khi đứng trên cầu thang"],
		["XMI", "X · chọn ô 3×3 bằng chuột hoặc phím, Enter để xem"],
		["Dò bẫy", "F · tìm riêng các bẫy gần bạn"]
	],
	[
		["Túi đồ", "I · chọn bằng ↑ ↓, Enter để dùng"],
		["Hồi phục nhanh", "Q · dùng bình hồi phục đầu tiên"],
		["Chế tạo", "C · xem công thức và nguyên liệu"],
		["Nhánh kỹ năng", "T · mở cây kỹ năng"],
		["Codex / Hồ sơ", "K / P · xem tiến độ đã lưu"],
		["Cài đặt / Nhật ký", "O / L · tùy chọn và lịch sử lượt chơi"]
	]
]

func _open_help() -> void:
	help_return = mode
	help_page = 0
	mode = "help"
	queue_redraw()

func _handle_help_key(key: int) -> void:
	if key == KEY_ESCAPE or key == KEY_H:
		mode = help_return
	elif key in [KEY_LEFT, KEY_A, KEY_PAGEUP]:
		help_page = posmod(help_page - 1, HELP_PAGES.size())
	elif key in [KEY_RIGHT, KEY_D, KEY_PAGEDOWN]:
		help_page = posmod(help_page + 1, HELP_PAGES.size())
	queue_redraw()

func _draw_help() -> void:
	_draw_library_panel("HƯỚNG DẪN", "← → đổi trang · H / Esc đóng")
	draw_string(ThemeDB.fallback_font, Vector2(200, 150), "Trang %d/%d" % [help_page + 1, HELP_PAGES.size()], HORIZONTAL_ALIGNMENT_LEFT, -1, 17, Color("#b9c0d4"))
	for i in HELP_PAGES[help_page].size():
		var row: Array = HELP_PAGES[help_page][i]
		var y: int = 200 + i * 62
		draw_string(ThemeDB.fallback_font, Vector2(200, y), str(row[0]), HORIZONTAL_ALIGNMENT_LEFT, 250, 19, Color("#f4e6b5"))
		draw_string(ThemeDB.fallback_font, Vector2(465, y), str(row[1]), HORIZONTAL_ALIGNMENT_LEFT, 600, 17, Color("#d7d8e0"))


func _send_menu_key(key: Key) -> void:
	var event := InputEventKey.new()
	event.keycode = key
	event.pressed = true
	_unhandled_key_input(event)

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventMouseButton and event.pressed and event.button_index in [MOUSE_BUTTON_WHEEL_UP, MOUSE_BUTTON_WHEEL_DOWN]:
		var up: bool = event.button_index == MOUSE_BUTTON_WHEEL_UP
		if mode in ["inventory", "crafting", "codex", "shop", "settings", "skills"]:
			_send_menu_key(KEY_UP if up else KEY_DOWN)
			get_viewport().set_input_as_handled()
		elif mode == "log":
			_send_menu_key(KEY_PAGEUP if up else KEY_PAGEDOWN)
			get_viewport().set_input_as_handled()
		elif mode == "help":
			_send_menu_key(KEY_LEFT if up else KEY_RIGHT)
			get_viewport().set_input_as_handled()
		return
	if not event is InputEventMouseButton or not event.pressed or event.button_index != MOUSE_BUTTON_LEFT:
		return
	var at: Vector2 = get_global_transform_with_canvas().affine_inverse() * event.position
	if mode == "title":
		if Rect2(350, 525, 125, 40).has_point(at):
			_send_menu_key(KEY_LEFT)
		elif Rect2(485, 525, 125, 40).has_point(at):
			_send_menu_key(KEY_RIGHT)
		elif Rect2(620, 525, 310, 40).has_point(at):
			_send_menu_key(KEY_ENTER)
		elif Rect2(350, 580, 180, 40).has_point(at):
			_send_menu_key(KEY_K)
		elif Rect2(540, 580, 180, 40).has_point(at):
			_send_menu_key(KEY_P)
		elif Rect2(730, 580, 200, 40).has_point(at):
			_send_menu_key(KEY_O)
		elif Rect2(350, 635, 580, 40).has_point(at):
			_send_menu_key(KEY_H)
	elif mode == "play":
		if Rect2(650, 24, 160, 36).has_point(at) and not examine_flash:
			_send_menu_key(KEY_H)
		elif Rect2(865, 565, 160, 32).has_point(at) and not examine_flash:
			_send_menu_key(KEY_L)
		elif examine_flash and Rect2(24, 72, 792, 584).has_point(at):
			var cell := _map_cell_at(at)
			if maxi(absi(cell.x - player.x), absi(cell.y - player.y)) <= 1:
				_inspect_at(cell)
		elif Rect2(865, 420, 110, 32).has_point(at):
			_send_menu_key(KEY_K)
		elif Rect2(983, 420, 110, 32).has_point(at):
			_send_menu_key(KEY_P)
		elif Rect2(1101, 420, 110, 32).has_point(at):
			_send_menu_key(KEY_O)
	elif mode == "shop" and Rect2(190, 165, 750, 320).has_point(at):
		var index := floori((at.y - 165) / 40.0)
		if index < _shop_stock().size():
			shop_index = index
			if event.double_click:
				_send_menu_key(KEY_ENTER)
	elif mode == "inventory" and Rect2(270, 180, 750, 392).has_point(at):
		var row := floori((at.y - 180) / 28.0)
		var index := floori(float(selected_item) / 14.0) * 14 + row
		if index < inventory_items.size():
			selected_item = index
			if event.double_click:
				_send_menu_key(KEY_ENTER)
	elif mode == "crafting" and Rect2(190, 175, 450, 392).has_point(at):
		var row := floori((at.y - 175) / 28.0)
		var index := floori(float(selected_recipe) / 14.0) * 14 + row
		if index < craft_recipes.size():
			selected_recipe = index
			craft_feedback = ""
			if event.double_click:
				_send_menu_key(KEY_ENTER)
	elif mode == "codex":
		if Rect2(190, 125, 750, 40).has_point(at):
			codex_tab = clampi(floori((at.x - 190) / 250.0), 0, 2)
			codex_row = 0
		elif Rect2(190, 197, 440, 372).has_point(at):
			var index := floori(float(codex_row) / CODEX_PAGE_SIZE) * CODEX_PAGE_SIZE + floori((at.y - 197) / 31.0)
			if index < _codex_entries().size():
				codex_row = index
	elif mode == "settings" and Rect2(190, 155, 890, 384).has_point(at):
		settings_row = clampi(floori((at.y - 155) / 48.0), 0, 7)
		if settings_row == 6:
			var settings: Dictionary = SaveService.profile["settings"]
			settings["volume"] = clampf(snappedf((at.x - 610.0) / 400.0, 0.1), 0.0, 1.0)
			SaveService.save_profile()
		else:
			_send_menu_key(KEY_ENTER)
	queue_redraw()

func _draw_menu_button(area: Rect2, label: String) -> void:
	draw_rect(area, Color("#293447"), true)
	draw_rect(area, Color("#53677f"), false, 1.0)
	draw_string(ThemeDB.fallback_font, area.position + Vector2(0, 26), label, HORIZONTAL_ALIGNMENT_CENTER, area.size.x, 16, Color("#e1e9f7"))


func _start_run() -> void:
	selected_class = classes[class_index]
	var begun := gameplay.begin_run(str(selected_class.id))
	if not begun.get("ok", false):
		_add_log("Không thể bắt đầu run: " + str(begun.get("reason", "unknown")))
		return
	SaveService.record_run_started()
	run = gameplay.run
	var base_stats: Dictionary = selected_class.get("stats", {})
	run["hero"].merge({"atk": base_stats.get("atk", 4), "def": base_stats.get("def", 0), "crit": base_stats.get("crit", 0), "dodge": base_stats.get("dodge", 0), "crit_damage": base_stats.get("critMult", 1.6)}, true)
	run["depth"] = 1
	run["biome_index"] = 0
	run["local_floor"] = 1
	run["hero"]["xp"] = 0
	run["hero"]["level"] = 1
	run["hero"]["gold"] = 0
	run["gold"] = 0
	run["materials"] = {}
	run["hero"]["next_xp"] = 10
	run["hero"]["statuses"] = {}
	inventory_items.clear()
	skill_cooldowns = [0, 0]
	skill_tree.configure(content_db.skills, StringName(str(selected_class.get("id", ""))))
	skill_tree.ranks = {"str": 0, "agi": 0, "int": 0, "def": 0, "luck": 0}
	skill_tree.points = 0
	log_lines.clear()
	mode = "play"
	_generate_floor()
	_add_log("Run bắt đầu · " + str(selected_class.get("name", "")))
	_add_log("WASD/←↑↓→ di chuyển · Space đánh · 1/2 kỹ năng · Q bình máu · X examine · E qua cửa")

func _generate_floor() -> void:
	var generated: Dictionary = {}
	for attempt in 8:
		generated = DungeonGenerationService.generate(MAP_W, MAP_H, 8, Vector2i(4, 4), Vector2i(8, 6))
		if generated.get("ok", false):
			break
	if not generated.get("ok", false):
		generated = DungeonGenerationService.generate(MAP_W, MAP_H, 5, Vector2i(4, 4), Vector2i(7, 5))
	tiles = generated.get("tiles", {})
	rooms = generated.get("rooms", [])
	player = generated.get("start", Vector2i(2, 2))
	stairs = generated.get("exit", player)
	for trap_index in randi_range(2, 4):
		var trap_position: Vector2i = _find_open_tile(stairs)
		if trap_position != player and trap_position != stairs:
			tiles[trap_position] = {"type": "floor", "trap_hidden": true, "trap": {"type": ["damage", "poison", "slow"].pick_random(), "value": 3 + int(run.get("depth", 1)) / 3, "duration": 3, "potency": 1}}
	run["player_position"] = player
	run["walkable"] = tiles
	run["monsters"] = []
	monsters.clear()
	world_objects.clear()

	explored.clear()
	visible_tiles.clear()
	examine_flash = false
	_refresh_fog()
	var biome_id: String = BIOME_ORDER[mini(int(run.get("biome_index", 0)), 3)]
	SaveService.register_codex_entry("biomes", biome_id)
	var biome: Dictionary = {}
	for entry in content_db.world.get("biomes", []):
		if entry.get("id", "") == biome_id:
			biome = entry
	var floor_no := int(run.get("local_floor", 1))
	var boss_id := str(biome.get("boss", ""))
	if floor_no == 10:
		_spawn_monster(boss_id, _find_open_tile(stairs), 2.8)
	elif floor_no == 5:
		_spawn_monster(boss_id, _find_open_tile(stairs), 1.7)
	else:
		var options: Array = biome.get("monsters", [])
		var count := randi_range(4, 6)
		for i in count:
			if options.size() > 0:
				_spawn_monster(str(options.pick_random()), _find_open_tile(stairs), 1.0 + float(run.get("depth", 1)) * 0.045)
	_place_floor_events()
	_add_log("Tầng %d · %s · %d quái" % [run.get("depth", 1), biome.get("floors", ["Dungeon"])[floor_no - 1], monsters.size()])

func _spawn_monster(monster_id: String, at: Vector2i, scale: float) -> void:
	var raw: Dictionary = content_db.world.get("monsters", {}).get(monster_id, {})
	if raw.is_empty():
		return
	var mob := raw.duplicate(true)
	mob["id"] = monster_id
	mob["hp"] = maxi(1, roundi(float(raw.get("hp", 1)) * scale))
	mob["max_hp"] = mob.hp
	mob["atk"] = maxi(1, roundi(float(raw.get("atk", 1)) * (1.0 + float(run.get("depth", 1)) * 0.025)))
	mob["position"] = at
	mob["alive"] = true
	mob["statuses"] = {}
	monsters.append(mob)

func _find_open_tile(avoid: Vector2i) -> Vector2i:
	var candidates: Array[Vector2i] = []
	for pos in tiles:
		if pos is Vector2i and pos != player and pos != avoid and not world_objects.has(pos) and pos not in monsters.map(func(m): return m.get("position", Vector2i.ZERO)):
			if pos.distance_to(player) > 5:
				candidates.append(pos)
	return candidates.pick_random() if not candidates.is_empty() else player + Vector2i.RIGHT

func _place_floor_events() -> void:
	var event_ids := ["chest", "rareChest", "spring", "statue", "mailman", "peddler", "relicTrader"]
	var event_count := 2 if int(run.get("local_floor", 1)) not in [5, 10] else 1
	for event_index in event_count:
		var event_id: String = event_ids.pick_random()
		var at := _find_open_tile(stairs)
		if at != player and at != stairs:
			world_objects[at] = {"id": event_id, "opened": false}

func _interact_with_world_object() -> void:
	var target := player + facing
	if not world_objects.has(target):
		_add_log("Không có vật thể để tương tác phía trước.")
		return
	var event: Dictionary = world_objects[target]
	var event_id := str(event.get("id", ""))
	if bool(event.get("opened", false)):
		_add_log("Vật thể này đã được sử dụng.")
		return
	if event_id == "peddler" or event_id == "relicTrader":
		_open_peddler(target)
		return
	var hero: Dictionary = run.hero
	match event_id:
		"chest", "rareChest", "specialChest", "hiddenChest":
			var gear := gameplay.roll_loot(event_id, int(run.get("depth", 1)))
			if gear.get("ok", false) and gear.get("dropped", false):
				var gear_id := str(gear.item.get("id", ""))
				inventory_items.append(gear_id)
				SaveService.register_codex_entry("items", gear_id)
				_add_log("Mở rương: nhận " + str(gear.item.get("name", gear_id)))
			else:
				_change_gold(randi_range(4, 12))
				_add_log("Mở rương: nhận vàng.")
			var usable := gameplay.roll_consumable(event_id)
			if usable.get("ok", false) and usable.get("dropped", false):
				var usable_id := str(usable.item.get("id", ""))
				inventory_items.append(usable_id)
				SaveService.register_codex_entry("items", usable_id)
				_add_log("Rương còn có " + str(usable.item.get("name", usable_id)))
		"mailman":
			hero["xp"] = int(hero.get("xp", 0)) + 25
			_change_gold(12)
			for item in content_db.consumables.get("usable_items", []):
				if str(item.get("type", "")) != "heal" or str(item.get("rarity", "")) != "common":
					continue
				var item_id := str(item.get("id", ""))
				if gameplay.inventory.has_space_for(StringName(item_id)):
					var added := gameplay.add_item(item_id)
					if added.get("ok", false):
						_refresh_inventory_list()
						SaveService.register_codex_entry("items", item_id)
				break
			_gain_levels()
			_add_log("Nhận thư: +25 XP · +12 vàng · bình hồi phục nếu còn chỗ.")
		"spring":
			var fraction := 0.25 if str(selected_class.get("id", "")) == "witch" else 0.5
			var healing := ceili(float(hero.get("max_hp", 1)) * fraction)
			hero["hp"] = mini(int(hero.max_hp), int(hero.hp) + healing)
			var statuses: Dictionary = hero.get("statuses", {})
			statuses.erase("poison")
			statuses.erase("burn")
			hero["statuses"] = statuses
			event["uses"] = int(event.get("uses", 0)) + 1
			event["opened"] = int(event.uses) >= 2
			world_objects[target] = event
			_add_log("Suối tiên hồi máu và giải độc. Còn %d lần." % maxi(0, 2 - int(event.uses)))
			_complete_event_turn()
			return

		"statue":
			var cost := 0 if str(selected_class.get("id", "")) == "crusader" else 5
			if int(hero.get("gold", 0)) < cost:
				_add_log("Tượng thần yêu cầu %d vàng." % cost)
				return
			_change_gold(-cost)
			var blessing: String = ["atk_bonus", "dodge_bonus", "crit_bonus"].pick_random()
			hero[blessing] = int(hero.get(blessing, 0)) + 1
			_add_log("Tượng thần ban phước: %s +1." % blessing)
		_:
			_add_log("Sự kiện chưa được triển khai: " + event_id)
	event["opened"] = true
	world_objects[target] = event
	_complete_event_turn()

var shop_position := Vector2i.ZERO
var shop_index := 0
var shop_feedback := ""
const SHOP_WARES := [
	{"id": "potion", "name": "Bình Máu", "price": 18},
	{"id": "elixir", "name": "Tiên Dược", "price": 45},
	{"id": "boots", "name": "Giày Nhẹ", "price": 35},
	{"id": "map", "name": "Bản Đồ Tầng", "price": 15},
	{"id": "antidote", "name": "Thuốc Giải", "price": 12},
	{"id": "tome", "name": "Sách Kinh Nghiệm", "price": 40}
]

func _open_peddler(at: Vector2i) -> void:
	shop_position = at
	shop_index = 0
	shop_feedback = ""
	var event: Dictionary = world_objects[at]
	if not event.has("stock"):
		var stock: Array = []
		if str(event.get("id", "")) == "peddler":
			for ware in SHOP_WARES:
				stock.append({"kind": "ware", "id": ware.id, "name": ware.name, "price": ware.price, "sold": false})
		var usable: Array = content_db.consumables.get("usable_items", [])
		for i in 2:
			if usable.is_empty():
				break
			var item: Dictionary = usable.pick_random()
			var known: Array = run.get("known_potions", [])
			var identified := known.has(str(item.get("type", "")))
			var price := 30
			if identified:
				price = ceili(14 + float(item.get("magnitude", 1)) * 5) if str(event.get("id", "")) == "relicTrader" else ceili(12 + float(item.get("magnitude", 1)) * 6)
			stock.append({"kind": "usable", "id": item.id, "name": item.name if identified else "Bình chưa rõ", "price": price, "sold": false})
		event["stock"] = stock
		world_objects[at] = event
	mode = "shop"
	queue_redraw()

func _shop_stock() -> Array:
	return world_objects.get(shop_position, {}).get("stock", [])

func _buy_shop_item() -> void:
	var stock := _shop_stock()
	if shop_index < 0 or shop_index >= stock.size():
		return
	var entry: Dictionary = stock[shop_index]
	if bool(entry.get("sold", false)):
		shop_feedback = "Món này đã bán."
		return
	var price := int(entry.get("price", 0))
	if int(run.get("gold", 0)) < price:
		shop_feedback = "Không đủ vàng."
		return
	var item_to_add := ""
	if entry.kind == "usable":
		item_to_add = str(entry.id)
	elif entry.id == "potion":
		for item in content_db.consumables.get("usable_items", []):
			if str(item.get("type", "")) == "heal" and str(item.get("rarity", "")) == "common":
				item_to_add = str(item.id)
				break
		if item_to_add.is_empty():
			shop_feedback = "Không tìm thấy bình hồi phục."
			return
	if not item_to_add.is_empty():
		if not gameplay.inventory.has_space_for(StringName(item_to_add)):
			shop_feedback = "Túi đồ đã đầy."
			return
		var added := gameplay.add_item(item_to_add)
		if not added.get("ok", false):
			shop_feedback = "Không thể thêm vào túi."
			return
		_refresh_inventory_list()
		SaveService.register_codex_entry("items", item_to_add)
	else:
		var hero: Dictionary = run.hero
		match str(entry.id):
			"elixir":
				hero["max_hp"] = int(hero.max_hp) + 4
				hero["hp"] = int(hero.hp) + 4
			"boots":
				hero["dodge"] = float(hero.get("dodge", 0)) + 4
			"map":
				for pos in tiles:
					explored[pos] = true
				_rebuild_wall_tiles()
			"antidote":
				hero["hp"] = mini(int(hero.max_hp), int(hero.hp) + 8)
				var statuses: Dictionary = hero.get("statuses", {})
				for status in ["poison", "burn", "blind"]:
					statuses.erase(status)
				hero["statuses"] = statuses
			"tome":
				hero["xp"] = int(hero.get("xp", 0)) + ceili(float(hero.get("next_xp", 10)) * 0.6)
				_gain_levels()
			_:
				shop_feedback = "Món hàng chưa có hiệu ứng."
				return
	_change_gold(-price)
	entry["sold"] = true
	stock[shop_index] = entry
	world_objects[shop_position]["stock"] = stock
	shop_feedback = "Đã mua " + str(entry.name)
	_add_log(shop_feedback)
	mode = "play"
	_complete_event_turn()
	if mode == "play":
		mode = "shop"
	queue_redraw()

func _handle_shop_key(key: int) -> void:
	var count := _shop_stock().size()
	if key == KEY_ESCAPE or key == KEY_G:
		mode = "play"
	elif key == KEY_UP or key == KEY_W:
		shop_index = posmod(shop_index - 1, maxi(1, count))
		shop_feedback = ""
	elif key == KEY_DOWN or key == KEY_S:
		shop_index = posmod(shop_index + 1, maxi(1, count))
		shop_feedback = ""
	elif key == KEY_ENTER or key == KEY_SPACE:
		_buy_shop_item()
	queue_redraw()

func _draw_shop() -> void:
	var shop_name := "NGƯỜI BUÔN DI VẬT" if str(world_objects.get(shop_position, {}).get("id", "")) == "relicTrader" else "NGƯỜI BÁN HÀNG RONG"
	_draw_library_panel(shop_name, "↑ ↓ chọn · Enter mua · G / Esc đóng")
	draw_string(ThemeDB.fallback_font, Vector2(190, 145), "Vàng: %d" % int(run.get("gold", 0)), HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color("#f3d57a"))
	var stock := _shop_stock()
	for i in stock.size():
		var entry: Dictionary = stock[i]
		var label := ("%s · %d vàng" % [entry.name, entry.price]) if not bool(entry.get("sold", false)) else (str(entry.name) + " · Đã bán")
		var color := Color("#a8ddb1") if i == shop_index else Color("#d7d8e0")
		draw_string(ThemeDB.fallback_font, Vector2(200, 190 + i * 40), ("› " if i == shop_index else "  ") + label, HORIZONTAL_ALIGNMENT_LEFT, -1, 18, color)
	draw_string(ThemeDB.fallback_font, Vector2(190, 600), shop_feedback, HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#f3d57a"))


func _change_gold(amount: int) -> void:
	var total := maxi(0, int(run.get("gold", 0)) + amount)
	run["gold"] = total
	run.hero["gold"] = total


func _complete_event_turn() -> void:
	run["turn"] = int(run.get("turn", 0)) + 1
	_tick_player_needs()
	_tick_skill_cooldowns()
	_sync_runtime_world()
	_resolve_enemies()
	queue_redraw()
func _player_action(direction: Vector2i) -> void:
	var target := player + direction
	if world_objects.has(target) and not bool(world_objects[target].get("opened", false)):
		facing = direction
		_add_log("Có vật thể phía trước; nhấn G để tương tác.")
		return
	for i in monsters.size():
		if monsters[i].get("position", Vector2i.ZERO) == target and int(monsters[i].get("hp", 0)) > 0:
			_attack_monster(i, 1.0)
			return
	if not tiles.has(target):
		return
	var trap_tile: Dictionary = tiles[target] if tiles[target] is Dictionary else {"type": tiles[target]}
	var trap_result := TrapService.trigger(trap_tile, run.get("hero", {}))
	if trap_result.get("triggered", false):
		tiles[target] = trap_tile
		_add_log("Bẫy đã kích hoạt!")
	facing = direction
	player = target
	run["player_position"] = player
	run["turn"] = int(run.get("turn", 0)) + 1
	_tick_player_needs()
	examine_flash = false
	_refresh_fog()
	_tick_skill_cooldowns()
	_sync_runtime_world()
	_resolve_enemies()
	queue_redraw()

func _attack_in_facing() -> void:
	var target := player + facing
	for i in monsters.size():
		var mob_position: Vector2i = monsters[i].get("position", Vector2i.ZERO)
		if int(monsters[i].get("hp", 0)) > 0 and mob_position == target:
			_attack_monster(i, 1.0)
			return
	_add_log("Không có mục tiêu phía trước.")
func _attack_monster(index: int, multiplier: float) -> void:
	var hero: Dictionary = run.get("hero", {})
	var class_stats: Dictionary = selected_class.get("stats", {})
	var gear_stats: Dictionary = gameplay.get_total_equipment_stats()
	var class_id := str(selected_class.get("id", ""))
	var missing_health := 1.0 - float(hero.get("hp", 1)) / maxf(1.0, float(hero.get("max_hp", 1)))
	var rage_atk := floori(missing_health / 0.2) if class_id == "berserker" else 0
	var attacker := {"atk": float(class_stats.get("atk", 4)) + float(gear_stats.get("atk", 0)) + int(skill_tree.ranks.get("str", 0)) + rage_atk, "crit": float(class_stats.get("crit", 0)) + float(gear_stats.get("crit", 0)) + int(skill_tree.ranks.get("luck", 0)) * 4, "crit_damage": float(class_stats.get("critMult", 1.6)), "accuracy": float(gear_stats.get("accuracy", 0))}
	if class_id == "mace":
		attacker.crit = 0
	if bool(hero.get("guaranteed_crit", false)):
		attacker.crit = 100
	var mob: Dictionary = monsters[index]
	var actual_multiplier := multiplier
	if class_id == "swordsman" and float(hero.get("hp", 0)) / maxf(1.0, float(hero.get("max_hp", 1))) >= 0.8:
		actual_multiplier *= 1.2
	elif class_id == "archer":
		actual_multiplier *= 0.75
		if int(mob.get("hp", 0)) == int(mob.get("max_hp", 0)):
			actual_multiplier *= 1.5
	elif class_id == "crusader" and str(mob.get("type", "")) in ["undead", "demon"]:
		actual_multiplier *= 1.5
	var result := CombatService.calculate_damage(attacker, mob, {"multiplier": actual_multiplier})
	if result.get("hit", false):
		CombatService.apply_damage(mob, int(result.get("damage", 1)))
		if int(mob.get("thorns", 0)) > 0:
			CombatService.apply_damage(hero, int(mob.thorns))
			_add_log("Gai của %s gây %d sát thương." % [mob.get("name", "quái"), mob.thorns])
		if bool(hero.get("guaranteed_crit", false)):
			hero["guaranteed_crit"] = false
		if class_id == "mace" and randf() < 0.2:
			CombatService.apply_status(mob, "stun", 1)
			hero.hp = mini(int(hero.get("max_hp", 1)), int(hero.get("hp", 1)) + 2)
		if class_id == "witch" and randf() < 0.35:
			CombatService.apply_status(mob, "poison", 3, 1.0)
		if class_id == "berserker":
			hero.hp = mini(int(hero.get("max_hp", 1)), int(hero.get("hp", 1)) + roundi(float(result.damage) * 0.1))
		_add_log("%s nhận %d sát thương%s." % [mob.get("name", mob.id), result.damage, " chí mạng" if result.critical else ""])
	else:
		_add_log(str(mob.get("name", "Quái")) + " né được đòn đánh.")
	if int(mob.get("hp", 0)) <= 0:
		_add_log("Đã hạ " + str(mob.get("name", "quái")) + "!")
		var hero_data: Dictionary = run.hero
		hero_data["xp"] = int(hero_data.get("xp", 0)) + int(mob.get("xp", 1))
		_change_gold(randi_range(1, 3))
		var run_materials: Dictionary = run.get("materials", {})
		run_materials["scrap"] = int(run_materials.get("scrap", 0)) + 1
		if randf() < 0.25:
			run_materials["essence"] = int(run_materials.get("essence", 0)) + 1
		for blueprint in content_db.gear.get("blueprints", []):
			if str(blueprint.get("monsterId", "")) == str(mob.get("id", "")):
				var material_id := str(blueprint.get("materialId", ""))
				run_materials[material_id] = int(run_materials.get(material_id, 0)) + 1
				break
		run["materials"] = run_materials
		_gain_levels()
		SaveService.register_codex_entry("monsters", str(mob.id))
		var source := "boss" if int(run.get("local_floor", 1)) in [5, 10] else "monster"
		var loot := gameplay.roll_loot(source, int(run.get("depth", 1)))
		if loot.get("ok", false) and loot.get("dropped", false):
			var gear_id := str(loot.item.get("id", ""))
			inventory_items.append(gear_id)
			SaveService.register_codex_entry("items", gear_id)
			_add_log("Nhặt được " + str(loot.item.get("name", "vật phẩm")))
		var consumable := gameplay.roll_consumable("monster")
		if consumable.get("ok", false) and consumable.get("dropped", false):
			var consumable_id := str(consumable.item.get("id", ""))
			inventory_items.append(consumable_id)
			SaveService.register_codex_entry("items", consumable_id)
			_add_log("Nhặt được " + str(consumable.item.get("name", "vật phẩm")))
		monsters[index]["hp"] = 0
		monsters[index]["alive"] = false
		if monsters.all(func(m): return int(m.get("hp", 0)) <= 0):
			_add_log("Khu vực đã sạch. Đi tới cửa cầu thang và nhấn E.")
	run["turn"] = int(run.get("turn", 0)) + 1
	_tick_player_needs()
	_tick_skill_cooldowns()
	_sync_runtime_world()
	_resolve_enemies()
	queue_redraw()

func _gain_levels() -> void:
	var hero: Dictionary = run.hero
	while int(hero.get("xp", 0)) >= int(hero.get("next_xp", 10)):
		hero["xp"] = int(hero.xp) - int(hero.next_xp)
		hero["level"] = int(hero.get("level", 1)) + 1
		skill_tree.points += 1
		hero["next_xp"] = int(hero.get("next_xp", 10)) + int(hero.get("level", 1)) * 8
		hero["max_hp"] = int(hero.get("max_hp", 20)) + 3
		hero["hp"] = mini(int(hero.max_hp), int(hero.get("hp", 1)) + 3)
		_add_log("Lên cấp %d · +3 HP tối đa" % hero.level)

func _resolve_enemies() -> void:
	if mode != "play":
		return
	_sync_runtime_world()
	var hero: Dictionary = run.get("hero", {})
	var occupied: Dictionary = {}
	for mob in monsters:
		if int(mob.get("hp", 0)) > 0:
			occupied[mob.get("position", Vector2i.ZERO)] = true
	for index in monsters.size():
		var mob: Dictionary = monsters[index]
		if int(mob.get("hp", 0)) <= 0:
			continue
		if bool(mob.get("boss", false)):
			var summon_every := int(mob.get("summonEvery", 0))
			var last_summon := int(mob.get("last_summon_turn", 0))
			if summon_every > 0 and int(run.get("turn", 0)) > 0 and int(run.turn) - last_summon >= summon_every:
				var summon_ids: Array = mob.get("summon", [])
				var spawn_tiles: Array[Vector2i] = []
				var boss_pos: Vector2i = mob.get("position", Vector2i.ZERO)
				for direction in [Vector2i.UP, Vector2i.RIGHT, Vector2i.DOWN, Vector2i.LEFT]:
					var spawn_pos: Vector2i = boss_pos + direction
					if tiles.has(spawn_pos) and not occupied.has(spawn_pos) and spawn_pos != player:
						spawn_tiles.append(spawn_pos)
				if not summon_ids.is_empty() and not spawn_tiles.is_empty():
					_spawn_monster(str(summon_ids.pick_random()), spawn_tiles.pick_random(), 1.0)
					mob["last_summon_turn"] = int(run.turn)
					_add_log("%s triệu hồi trợ thủ!" % mob.get("name", "Boss"))
			var pending_skill: Dictionary = mob.get("telegraph", {})
			if not pending_skill.is_empty():
				_resolve_boss_telegraph(mob, pending_skill)
				mob.erase("telegraph")
			else:
				var chosen_skill := gameplay.boss_service.choose_telegraph(mob, int(run.get("local_floor", 1)) == 5)
				if not chosen_skill.is_empty():
					mob["telegraph"] = chosen_skill
					_add_log("%s chuẩn bị %s! Né khỏi vùng báo trước." % [mob.get("name", "Boss"), chosen_skill.get("name", "đòn đánh")])
			monsters[index] = mob
			continue
		var mob_statuses: Dictionary = mob.get("statuses", {})
		var stunned_this_turn := int(mob_statuses.get("stun", {}).get("duration", 0)) > 0
		for status_name in mob_statuses.keys():
			var status_data: Dictionary = mob_statuses[status_name]
			if str(status_name) in ["poison", "burn"]:
				CombatService.apply_damage(mob, maxi(1, ceili(float(status_data.get("potency", 1)))))
			status_data["duration"] = int(status_data.get("duration", 1)) - 1
			if int(status_data.duration) <= 0:
				mob_statuses.erase(status_name)
			else:
				mob_statuses[status_name] = status_data
		mob["statuses"] = mob_statuses
		if int(mob.get("hp", 0)) <= 0:
			monsters[index] = mob
			continue
		if stunned_this_turn:
			monsters[index] = mob
			continue
		if int(mob.get("regen", 0)) > 0:
			mob["hp"] = mini(int(mob.get("max_hp", mob.hp)), int(mob.hp) + int(mob.regen))
		var action := MonsterAIService.choose_action(mob, {"position": player}, occupied, tiles)
		match str(action.get("type", "none")):
			"melee_attack", "ranged_attack":
				var multiplier := 0.8 if str(action.get("type", "")) == "ranged_attack" else 1.0
				var attack := CombatService.calculate_damage(mob, hero, {"multiplier": multiplier})
				if attack.get("hit", false):
					CombatService.apply_damage(hero, int(attack.damage))
					if int(mob.get("poison", 0)) > 0:
						CombatService.apply_status(hero, "poison", int(mob.poison), 1.0)
					if bool(mob.get("sticky", false)):
						CombatService.apply_status(hero, "slow", 1)
					if bool(mob.get("steal", false)) and int(hero.get("gold", 0)) > 0:
						var stolen := mini(int(hero.gold), randi_range(1, 3))
						_change_gold(-stolen)
						_add_log("%s trộm %d vàng." % [mob.get("name", "Quái"), stolen])
					_add_log("%s đánh bạn %d sát thương." % [mob.get("name", "Quái"), attack.damage])
				else:
					_add_log("Bạn né được đòn của %s." % mob.get("name", "quái"))
			"move":
				occupied.erase(mob.get("position", Vector2i.ZERO))
				mob["position"] = action.get("position", mob.get("position", Vector2i.ZERO))
				occupied[mob["position"]] = true
		monsters[index] = mob
	run["hero"] = hero
	_sync_runtime_world()
	if int(hero.get("hp", 0)) <= 0:
		mode = "dead"
		GameState.finish_run(false)
		SaveService.record_run_finished(false, int(run.get("depth", 1)))
		_add_log("Bạn đã gục ngã. Enter để bắt đầu run mới.")
	queue_redraw()

func _apply_monster_death_effect(mob: Dictionary) -> void:
	var distance := maxi(absi(player.x-int(mob.get("position", Vector2i.ZERO).x)), absi(player.y-int(mob.get("position", Vector2i.ZERO).y)))
	if distance > 1:
		return
	var burst := int(mob.get("deathBurst", 0))
	if burst > 0:
		CombatService.apply_damage(run.hero, burst)
		_add_log("%s phát nổ khi bị hạ, gây %d sát thương." % [mob.get("name", "Quái"), burst])
	var poison_duration := int(mob.get("deathPoison", 0))
	if poison_duration > 0:
		CombatService.apply_status(run.hero, "poison", poison_duration, 1.0)
func _resolve_boss_telegraph(boss: Dictionary, skill: Dictionary) -> void:
	var shape := str(skill.get("shape", "burst"))
	var target_in_area := false
	var boss_position: Vector2i = boss.get("position", Vector2i.ZERO)
	var distance := maxi(absi(player.x-boss_position.x), absi(player.y-boss_position.y))
	if shape == "line":
		target_in_area = (player.x == boss_position.x or player.y == boss_position.y) and distance <= int(skill.get("length", 4))
	elif shape == "cross":
		target_in_area = player.x == boss_position.x or player.y == boss_position.y
	else:
		target_in_area = distance <= int(skill.get("radius", 1))
	if not target_in_area:
		_add_log("Né được đòn %s của %s." % [skill.get("name", "boss"), boss.get("name", "Boss")])
		return
	var multiplier := float(skill.get("damage", 0.75))
	var attack := CombatService.calculate_damage(boss, run.hero, {"multiplier": multiplier})
	if attack.get("hit", false):
		CombatService.apply_damage(run.hero, int(attack.get("damage", 1)))
		var status_id := str(skill.get("status", ""))
		if not status_id.is_empty():
			CombatService.apply_status(run.hero, status_id, int(skill.get("statusTurns", 1)))
		_add_log("%s tung %s gây %d sát thương." % [boss.get("name", "Boss"), skill.get("name", "đòn đánh"), attack.get("damage", 0)])
	else:
		_add_log("Bạn né được %s." % skill.get("name", "đòn đánh"))
func _sync_runtime_world() -> void:
	if gameplay == null:
		return
	run["player_position"] = player
	run["walkable"] = tiles
	run["monsters"] = monsters.duplicate(true)
	gameplay.run = run

func _search_traps() -> void:
	trap_search_flash = true
	var found := TrapService.reveal_with_potion(tiles, player, 4)
	_add_log("Dò bẫy: phát hiện %d bẫy trong vùng." % found.size())
	queue_redraw()
func _next_step(from: Vector2i, to: Vector2i) -> Vector2i:
	var options := [from + Vector2i.UP, from + Vector2i.DOWN, from + Vector2i.LEFT, from + Vector2i.RIGHT]
	options.sort_custom(func(a, b): return a.distance_to(to) < b.distance_to(to))
	for option in options:
		if tiles.has(option):
			return option
	return from

func _use_skill(skill_index: int) -> void:
	if skill_index < 0 or skill_index >= selected_class.get("skills", []).size():
		return
	var skill: Dictionary = selected_class.skills[skill_index]
	if skill_cooldowns[skill_index] > 0:
		_add_log("Kỹ năng đang hồi chiêu: %d lượt." % skill_cooldowns[skill_index])
		return
	var mana_cost := int(skill.get("mana", 0))
	if int(run.hero.get("mana", 0)) < mana_cost:
		_add_log("Không đủ mana.")
		return
	var skill_id := str(skill.get("id", ""))
	current_skill_id = skill_id
	var targets: Array[int] = []
	var target_index := _nearest_living_monster(5)
	var consumed := false
	match skill_id:
		"stunStrike", "judgement":
			var index := _monster_at(player + facing)
			if index >= 0:
				targets.append(index)
				_apply_skill_hit(index, 1.85 if skill_id == "stunStrike" else 2.0, "stun" if skill_id == "stunStrike" else "", 2)
				consumed = true
		"quake", "whirl":
			for i in monsters.size():
				if int(monsters[i].get("hp", 0)) <= 0:
					continue
				var pos: Vector2i = monsters[i].get("position", Vector2i.ZERO)
				var distance := maxi(absi(pos.x-player.x), absi(pos.y-player.y))
				if distance <= (2 if skill_id == "quake" else 1):
					targets.append(i)
					_apply_skill_hit(i, 1.25 if skill_id == "quake" else 1.5, "stun" if skill_id == "quake" else "", 2)
			consumed = not targets.is_empty()
		"lunge", "pierceShot":
			var limit := 4 if skill_id == "lunge" else 7
			for distance in range(1, limit + 1):
				var index := _monster_at(player + facing * distance)
				if index >= 0 and not targets.has(index):
					targets.append(index)
					_apply_skill_hit(index, 2.4 if skill_id == "lunge" else 1.65)
					if skill_id == "lunge":
						break
			consumed = not targets.is_empty()
		"arrowRain":
			for i in monsters.size():
				var pos: Vector2i = monsters[i].get("position", Vector2i.ZERO)
				if int(monsters[i].get("hp", 0)) > 0 and maxi(absi(pos.x-player.x), absi(pos.y-player.y)) <= 5:
					targets.append(i)
					_apply_skill_hit(i, 1.05)
			consumed = not targets.is_empty()
		"fireball":
			if target_index >= 0 and maxi(absi(Vector2i(monsters[target_index].position).x-player.x), absi(Vector2i(monsters[target_index].position).y-player.y)) <= 6:
				var center: Vector2i = monsters[target_index].position
				for i in monsters.size():
					var pos: Vector2i = monsters[i].get("position", Vector2i.ZERO)
					if int(monsters[i].get("hp", 0)) > 0 and maxi(absi(pos.x-center.x), absi(pos.y-center.y)) <= 1:
						targets.append(i)
						_apply_skill_hit(i, 2.0, "burn", 3, 2.0)
				consumed = true
		"frost":
			for i in monsters.size():
				var pos: Vector2i = monsters[i].get("position", Vector2i.ZERO)
				if int(monsters[i].get("hp", 0)) > 0 and maxi(absi(pos.x-player.x), absi(pos.y-player.y)) <= 3:
					targets.append(i)
					_apply_skill_hit(i, 1.2, "stun", 2)
			consumed = not targets.is_empty()
		"curse", "drain", "execute":
			if target_index >= 0:
				targets.append(target_index)
				var multiplier := 1.1 if skill_id == "curse" else 1.85 if skill_id == "drain" else 2.25
				if skill_id == "execute" and bool(monsters[target_index].get("boss", false)):
					multiplier = 3.25
				var dealt := _apply_skill_hit(target_index, multiplier, "poison" if skill_id == "curse" else "", 5, 1.0)
				if skill_id == "drain":
					run.hero.hp = mini(int(run.hero.max_hp), int(run.hero.hp) + roundi(dealt * 0.7))
				consumed = true
		"holyShield":
			run.hero.shield = int(run.hero.get("shield", 0)) + 10 + 2 * int(selected_class.stats.get("def", 0))
			CombatService.apply_status(run.hero, "reflect", 3, 0.3)
			run.hero.hp = mini(int(run.hero.max_hp), int(run.hero.hp) + 3)
			consumed = true
		"rage":
			CombatService.apply_status(run.hero, "rage", 4, 0.75)
			consumed = true
		"vanish":
			CombatService.apply_status(run.hero, "invisible", 4)
			run.hero["guaranteed_crit"] = true
			consumed = true
		"leap":
			var landing := player
			for distance in range(1, 4):
				var next_pos := player + facing * distance
				if not tiles.has(next_pos) or _monster_at(next_pos) >= 0:
					break
				landing = next_pos
			if landing != player:
				player = landing
				for i in monsters.size():
					var pos: Vector2i = monsters[i].get("position", Vector2i.ZERO)
					if int(monsters[i].get("hp", 0)) > 0 and maxi(absi(pos.x-player.x), absi(pos.y-player.y)) <= 1:
						targets.append(i)
						_apply_skill_hit(i, 1.8, "stun", 1)
				consumed = true
	if not consumed:
		_add_log("Kỹ năng chưa có mục tiêu hợp lệ.")
		return
	run.hero.mana = int(run.hero.mana) - mana_cost
	var cooldown_reduction := int(skill_tree.active_combos().any(func(combo): return combo.get("skillId", "") == skill_id and int(combo.get("effects", {}).get("cooldownReduction", 0)) > 0))
	skill_cooldowns[skill_index] = maxi(1, int(skill.get("cd", 1)) - cooldown_reduction - (1 if str(selected_class.get("id", "")) == "mage" else 0))
	_add_log("Dùng kỹ năng: " + str(skill.get("name", skill_id)))
	_complete_skill_turn()

func _monster_at(position: Vector2i) -> int:
	for i in monsters.size():
		if int(monsters[i].get("hp", 0)) > 0 and monsters[i].get("position", Vector2i.ZERO) == position:
			return i
	return -1

func _nearest_living_monster(max_range: int) -> int:
	var best := -1
	var best_distance := max_range + 1
	for i in monsters.size():
		if int(monsters[i].get("hp", 0)) <= 0:
			continue
		var pos: Vector2i = monsters[i].get("position", Vector2i.ZERO)
		var distance := maxi(absi(pos.x-player.x), absi(pos.y-player.y))
		if distance < best_distance:
			best = i
			best_distance = distance
	return best

func _apply_skill_hit(index: int, multiplier: float, status_id: String = "", duration: int = 0, potency: float = 1.0) -> int:
	if index < 0 or index >= monsters.size() or int(monsters[index].get("hp", 0)) <= 0:
		return 0
	var hero_stats: Dictionary = selected_class.get("stats", {})
	var mob: Dictionary = monsters[index]
	var rank_str := int(skill_tree.ranks.get("str", 0))
	var rank_luck := int(skill_tree.ranks.get("luck", 0))
	var attacker := {"atk": float(hero_stats.get("atk", 4)) + rank_str + float(run.hero.get("atk_bonus", 0)), "crit": float(hero_stats.get("crit", 0)) + rank_luck * 4, "crit_damage": float(hero_stats.get("critMult", 1.6))}
	if bool(run.hero.get("guaranteed_crit", false)):
		attacker.crit = 100.0
	var skill_bonus := 1.0 + float(skill_tree.ranks.get("int", 0)) * 0.08 + skill_tree.combo_damage_bonus(current_skill_id)
	if str(selected_class.get("id", "")) == "mage":
		skill_bonus += 0.25
	var result := CombatService.calculate_damage(attacker, mob, {"multiplier": multiplier * skill_bonus})
	if not result.get("hit", false):
		return 0
	CombatService.apply_damage(mob, int(result.damage))
	if not status_id.is_empty():
		CombatService.apply_status(mob, status_id, duration, potency)
	monsters[index] = mob
	if int(mob.get("hp", 0)) <= 0:
		mob["alive"] = false
		monsters[index] = mob
		var hero: Dictionary = run.hero
		hero.xp = int(hero.get("xp", 0)) + int(mob.get("xp", 1))
		_change_gold(randi_range(1, 3))
		_gain_levels()
		SaveService.register_codex_entry("monsters", str(mob.get("id", "")))
		var loot := gameplay.roll_loot("boss" if mob.get("boss", false) else "monster", int(run.get("depth", 1)))
		if loot.get("ok", false) and loot.get("dropped", false):
			inventory_items.append(str(loot.item.get("id", "")))
		var consumable := gameplay.roll_consumable("monster")
		if consumable.get("ok", false) and consumable.get("dropped", false):
			inventory_items.append(str(consumable.item.get("id", "")))
	return int(result.damage)

func _complete_skill_turn() -> void:
	run["turn"] = int(run.get("turn", 0)) + 1
	_tick_player_needs()
	_tick_skill_cooldowns()
	_refresh_fog()
	_sync_runtime_world()
	_resolve_enemies()
	queue_redraw()
func _use_first_potion() -> void:
	for item_id in inventory_items:
		var item := _find_consumable(item_id)
		if str(item.get("type", "")) == "heal":
			_drink_selected(item_id)
			return
	_add_log("Không có bình hồi máu trong túi.")

func _tick_player_needs() -> void:
	var hero: Dictionary = run.get("hero", {})
	hero["hunger"] = maxi(0, int(hero.get("hunger", 100)) - 1)
	if int(hero.get("hunger", 0)) == 0:
		CombatService.apply_damage(hero, 1)
	var statuses: Dictionary = hero.get("statuses", {})
	for status_id in statuses.keys():
		var status: Dictionary = statuses[status_id]
		if status_id == "poison" or status_id == "burn":
			CombatService.apply_damage(hero, maxi(1, ceili(float(status.get("potency", 1)))))
		status["duration"] = int(status.get("duration", 1)) - 1
		if int(status.duration) <= 0:
			statuses.erase(status_id)
		else:
			statuses[status_id] = status
	hero["statuses"] = statuses
	run["hero"] = hero

func _tick_skill_cooldowns() -> void:
	for i in 2:
		skill_cooldowns[i] = maxi(0, skill_cooldowns[i] - 1)

func _use_stairs() -> void:
	if player != stairs:
		_add_log("Bạn cần đứng trên ô cầu thang.")
		return
	if monsters.any(func(m): return int(m.get("hp", 0)) > 0):
		_add_log("Còn quái trong tầng này.")
		return
	if int(run.get("local_floor", 1)) == 10 and int(run.get("biome_index", 0)) == 3:
		mode = "won"
		GameState.finish_run(true)
		SaveService.record_run_finished(true, int(run.get("depth", 1)))
		_add_log("Bạn đã hoàn thành 40 tầng. Run kết thúc!")
		return
	var next := BiomeProgressionService.next_floor(int(run.get("biome_index", 0)), int(run.get("local_floor", 1)))
	run["biome_index"] = int(next.biome_index)
	run["local_floor"] = int(next.local_floor)
	run["depth"] = int(run.get("depth", 1)) + 1
	_generate_floor()
	queue_redraw()

func _refresh_fog() -> void:
	visible_tiles.clear()
	for y in range(-5, 6):
		for x in range(-5, 6):
			var p := player + Vector2i(x, y)
			if p.distance_to(player) <= 5.5 and tiles.has(p):
				visible_tiles[p] = true
				explored[p] = true
	_rebuild_wall_tiles()

func _find_consumable(item_id: String) -> Dictionary:
	for item in content_db.consumables.get("usable_items", []):
		if str(item.get("id", "")) == item_id:
			return item
	return {}

func _refresh_inventory_list() -> void:
	inventory_items.clear()
	for stack in gameplay.inventory.stacks:
		for i in int(stack.get("quantity", 0)):
			inventory_items.append(str(stack.get("item_id", "")))
	selected_item = clampi(selected_item, 0, maxi(0, inventory_items.size() - 1))
	run["inventory"] = gameplay.inventory.to_dict()

func _drink_selected(item_id: String) -> void:
	var item := _find_consumable(item_id)
	if item.is_empty() or gameplay.inventory.count(StringName(item_id)) <= 0:
		_add_log("Không tìm thấy bình này trong túi.")
		return
	var result := ConsumableService.drink(run, item)
	if not result.get("ok", false):
		_add_log("Chưa thể dùng: " + str(result.get("reason", "")))
		return
	gameplay.inventory.remove_stack(StringName(item_id), 1)
	_refresh_inventory_list()
	_add_log("Đã dùng " + str(item.get("name", item_id)))
	mode = "play"
	_complete_event_turn()

func _handle_inventory_key(key: int) -> void:
	if key == KEY_ESCAPE or key == KEY_I:
		mode = "play"
	elif key == KEY_UP or key == KEY_W:
		selected_item = posmod(selected_item - 1, maxi(1, inventory_items.size()))
	elif key == KEY_DOWN or key == KEY_S:
		selected_item = posmod(selected_item + 1, maxi(1, inventory_items.size()))
	elif (key == KEY_ENTER or key == KEY_U) and not inventory_items.is_empty():
		var item_id := inventory_items[mini(selected_item, inventory_items.size() - 1)]
		if not _find_consumable(item_id).is_empty():
			_drink_selected(item_id)
		elif key == KEY_ENTER:
			var result := gameplay.equip_item(item_id)
			if result.get("ok", false):
				_refresh_inventory_list()
				_add_log("Đã trang bị " + item_id)
			else:
				_add_log("Chưa thể trang bị vật phẩm này.")
	queue_redraw()


func _handle_skill_tree_key(key: int) -> void:
	if key == KEY_T or key == KEY_ESCAPE:
		mode = "play"
	elif key == KEY_UP or key == KEY_W:
		selected_branch = posmod(selected_branch - 1, SkillTreeService.BRANCHES.size())
	elif key == KEY_DOWN or key == KEY_S:
		selected_branch = posmod(selected_branch + 1, SkillTreeService.BRANCHES.size())
	elif key == KEY_ENTER:
		var branch: StringName = SkillTreeService.BRANCHES[selected_branch]
		var result := skill_tree.invest(branch)
		if result.get("ok", false):
			if branch == &"def":
				run.hero.max_hp = int(run.hero.get("max_hp", 1)) + 2
				run.hero.hp = int(run.hero.get("hp", 1)) + 2
			_add_log("Tăng nhánh %s lên bậc %d." % [String(branch).to_upper(), result.rank])
		else:
			_add_log("Chưa thể đầu tư: " + str(result.get("reason", "")))
	queue_redraw()

var library_return := "title"
var codex_tab := 0
var codex_row := 0
var settings_row := 0
const CODEX_CATEGORIES := ["monsters", "items", "biomes"]
const CODEX_LABELS := ["Sinh vật", "Vật phẩm", "Khu vực"]
const CODEX_PAGE_SIZE := 12

func _open_library(screen: String) -> void:
	library_return = mode
	mode = screen
	codex_tab = 0
	codex_row = 0
	settings_row = 0

func _handle_library_key(key: int) -> void:
	if key == KEY_ESCAPE or (mode == "codex" and key == KEY_K) or (mode == "profile" and key == KEY_P) or (mode == "settings" and key == KEY_O):
		mode = library_return
	elif mode == "codex":
		if key == KEY_LEFT or key == KEY_A:
			codex_tab = posmod(codex_tab - 1, CODEX_CATEGORIES.size())
			codex_row = 0
		elif key == KEY_RIGHT or key == KEY_D:
			codex_tab = posmod(codex_tab + 1, CODEX_CATEGORIES.size())
			codex_row = 0
		else:
			var entries: Array = _codex_entries()
			if not entries.is_empty():
				if key == KEY_UP or key == KEY_W:
					codex_row = posmod(codex_row - 1, entries.size())
				elif key == KEY_DOWN or key == KEY_S:
					codex_row = posmod(codex_row + 1, entries.size())
	elif mode == "settings":
		if key == KEY_UP or key == KEY_W or key == KEY_DOWN or key == KEY_S:
			settings_row = posmod(settings_row + (1 if key == KEY_DOWN or key == KEY_S else -1), 8)
		elif settings_row == 6 and key in [KEY_LEFT, KEY_A, KEY_RIGHT, KEY_D]:
			var settings: Dictionary = SaveService.profile["settings"]
			var delta := 0.1 if key == KEY_RIGHT or key == KEY_D else -0.1
			settings["volume"] = clampf(snappedf(float(settings.get("volume", 0.7)) + delta, 0.1), 0.0, 1.0)
			SaveService.save_profile()
		elif (key == KEY_ENTER or key == KEY_SPACE) and settings_row == 7:
			var settings: Dictionary = SaveService.profile["settings"]
			settings["smooth_camera"] = not bool(settings.get("smooth_camera", true))
			SaveService.save_profile()
		elif (key == KEY_ENTER or key == KEY_SPACE) and settings_row < 6:
			var setting: String = ["show_grid", "show_log", "large_map", "show_minimap", "music_enabled", "ui_sound_enabled"][settings_row]
			var settings: Dictionary = SaveService.profile["settings"]
			settings[setting] = not bool(settings.get(setting, true))
			SaveService.save_profile()
	queue_redraw()

func _codex_entries() -> Array:
	var category: String = CODEX_CATEGORIES[codex_tab]
	var entries: Array = SaveService.profile.get("codex", {}).get(category, []).duplicate()
	entries.sort()
	return entries

func _codex_label(id: String) -> String:
	if codex_tab == 0:
		var mob: Dictionary = content_db.world.get("monsters", {}).get(id, {})
		return str(mob.get("name", id))
	if codex_tab == 1:
		var item: ItemDefinition = content_db.item_database.get_definition(StringName(id))
		if item != null:
			return item.display_name
		var usable := _find_consumable(id)
		return str(usable.get("name", id))
	for biome in content_db.world.get("biomes", []):
		if str(biome.get("id", "")) == id:
			return str(biome.get("name", id))
	return id

func _draw_library_panel(title: String, hint: String) -> void:
	draw_rect(Rect2(0, 0, 1280, 720), Color("#10131a"), true)
	draw_rect(Rect2(150, 60, 980, 600), Color("#191e29"), true)
	draw_string(ThemeDB.fallback_font, Vector2(190, 105), title, HORIZONTAL_ALIGNMENT_LEFT, -1, 24, Color("#f4e6b5"))
	draw_string(ThemeDB.fallback_font, Vector2(190, 630), hint, HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#b9c0d4"))

func _draw_codex() -> void:
	_draw_library_panel("CODEX", "← → đổi mục · ↑ ↓ chọn · K / Esc đóng")
	for i in CODEX_LABELS.size():
		draw_string(ThemeDB.fallback_font, Vector2(190 + i * 250, 150), CODEX_LABELS[i], HORIZONTAL_ALIGNMENT_LEFT, -1, 19, Color("#a8ddb1") if i == codex_tab else Color("#b9c0d4"))
	var entries: Array = _codex_entries()
	if entries.is_empty():
		draw_string(ThemeDB.fallback_font, Vector2(190, 205), "Chưa khám phá mục nào.", HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color.WHITE)
		return
	var page := floori(float(codex_row) / CODEX_PAGE_SIZE)
	draw_string(ThemeDB.fallback_font, Vector2(190, 185), "Trang %d/%d · %d mục" % [page + 1, ceili(float(entries.size()) / CODEX_PAGE_SIZE), entries.size()], HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("#b9c0d4"))
	for i in CODEX_PAGE_SIZE:
		var index := page * CODEX_PAGE_SIZE + i
		if index >= entries.size():
			break
		var label := _codex_label(str(entries[index]))
		draw_string(ThemeDB.fallback_font, Vector2(200, 220 + i * 31), ("› " if index == codex_row else "  ") + label, HORIZONTAL_ALIGNMENT_LEFT, 430, 17, Color("#a8ddb1") if index == codex_row else Color.WHITE)
	_draw_codex_detail(str(entries[codex_row]))

func _draw_codex_detail(id: String) -> void:
	draw_rect(Rect2(650, 175, 430, 420), Color("#151b25"))
	if codex_tab == 0:
		var mob: Dictionary = content_db.world.get("monsters", {}).get(id, {})
		if mob.is_empty():
			return
		draw_string(ThemeDB.fallback_font, Vector2(675, 215), str(mob.get("name", id)), HORIZONTAL_ALIGNMENT_LEFT, 380, 22, Color("#f4e6b5"))
		_draw_pixel_sprite(str(mob.get("sprite", id)), Rect2(760, 245, 180, 180))
		draw_string(ThemeDB.fallback_font, Vector2(675, 475), "Đã ghi nhận trong hành trình.", HORIZONTAL_ALIGNMENT_LEFT, 380, 17, Color("#b9c0d4"))
	elif codex_tab == 1:
		draw_string(ThemeDB.fallback_font, Vector2(675, 215), _codex_label(id), HORIZONTAL_ALIGNMENT_LEFT, 380, 21, Color("#f4e6b5"))
		var usable := _find_consumable(id)
		if not usable.is_empty():
			draw_multiline_string(ThemeDB.fallback_font, Vector2(675, 265), str(usable.get("description", "")), HORIZONTAL_ALIGNMENT_LEFT, 375, 17, -1, Color("#d7d8e0"))
		else:
			draw_string(ThemeDB.fallback_font, Vector2(675, 265), "Đã ghi nhận trong hành trình.", HORIZONTAL_ALIGNMENT_LEFT, 380, 17, Color("#b9c0d4"))
	else:
		for biome in content_db.world.get("biomes", []):
			if str(biome.get("id", "")) != id:
				continue
			draw_string(ThemeDB.fallback_font, Vector2(675, 215), str(biome.get("name", id)), HORIZONTAL_ALIGNMENT_LEFT, 380, 22, Color("#f4e6b5"))
			draw_multiline_string(ThemeDB.fallback_font, Vector2(675, 250), str(biome.get("subtitle", "")), HORIZONTAL_ALIGNMENT_LEFT, 375, 16, -1, Color("#b9c0d4"))
			var floors: Array = biome.get("floors", [])
			for i in floors.size():
				draw_string(ThemeDB.fallback_font, Vector2(675, 295 + i * 27), "%d · %s" % [i + 1, floors[i]], HORIZONTAL_ALIGNMENT_LEFT, 380, 15, Color("#d7d8e0"))
			break


func _draw_profile() -> void:
	_draw_library_panel("HỒ SƠ", "P / Esc đóng")
	var stats: Dictionary = SaveService.profile.get("statistics", {})
	var lines := [
		"Số lượt chơi: %d" % int(stats.get("runs_started", 0)),
		"Hoàn thành: %d" % int(stats.get("runs_won", 0)),
		"Thất bại: %d" % int(stats.get("runs_lost", 0)),
		"Tầng sâu nhất: %d" % int(stats.get("deepest_floor", 0)),
		"Mục đã mở khóa: %d" % SaveService.profile.get("unlocks", []).size()
	]
	for i in lines.size():
		draw_string(ThemeDB.fallback_font, Vector2(200, 185 + i * 45), lines[i], HORIZONTAL_ALIGNMENT_LEFT, -1, 20, Color.WHITE)

func _draw_settings() -> void:
	_draw_library_panel("CÀI ĐẶT", "↑ ↓ chọn · Enter bật/tắt · ← → âm lượng · O / Esc đóng")
	var labels := ["Đường lưới bản đồ", "Nhật ký trong trò chơi", "Phóng to bản đồ", "Bản đồ thu nhỏ", "Nhạc nền", "Âm thanh giao diện"]
	var keys := ["show_grid", "show_log", "large_map", "show_minimap", "music_enabled", "ui_sound_enabled"]
	var settings: Dictionary = SaveService.profile.get("settings", {})
	for i in labels.size():
		var state := "Bật" if bool(settings.get(keys[i], true)) else "Tắt"
		draw_string(ThemeDB.fallback_font, Vector2(200, 185 + i * 48), ("%s%s · %s" % ["› " if i == settings_row else "  ", labels[i], state]), HORIZONTAL_ALIGNMENT_LEFT, -1, 20, Color("#a8ddb1") if i == settings_row else Color.WHITE)


	draw_string(ThemeDB.fallback_font, Vector2(200, 473), ("› " if settings_row == 6 else "  ") + "Âm lượng · %d%%" % roundi(float(settings.get("volume", 0.7)) * 100), HORIZONTAL_ALIGNMENT_LEFT, -1, 20, Color("#a8ddb1") if settings_row == 6 else Color.WHITE)
	draw_rect(Rect2(610, 455, 400, 20), Color("#354052"))
	draw_rect(Rect2(610, 455, 400 * float(settings.get("volume", 0.7)), 20), Color("#a8ddb1"))
	var smooth := bool(settings.get("smooth_camera", true))
	draw_string(ThemeDB.fallback_font, Vector2(200, 521), ("%sChuyển động mượt · %s" % ["› " if settings_row == 7 else "  ", "Bật" if smooth else "Tắt"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 20, Color("#a8ddb1") if settings_row == 7 else Color.WHITE)

func _draw_skill_tree() -> void:
	draw_rect(Rect2(0, 0, 1280, 720), Color("#10131a"), true)
	draw_rect(Rect2(180, 70, 920, 580), Color("#191e29"), true)
	draw_string(ThemeDB.fallback_font, Vector2(265, 130), "SKILL TREE · ↑↓ chọn · Enter đầu tư · T đóng", HORIZONTAL_ALIGNMENT_LEFT, -1, 22, Color("#f4e6b5"))
	draw_string(ThemeDB.fallback_font, Vector2(265, 166), "Điểm kỹ năng: %d" % skill_tree.points, HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color("#f3d57a"))
	var labels := ["STR · Sức mạnh", "AGI · Nhanh nhẹn", "INT · Trí tuệ", "DEF · Phòng ngự", "LUCK · Vận may"]
	for i in SkillTreeService.BRANCHES.size():
		var branch: StringName = SkillTreeService.BRANCHES[i]
		var color := Color("#a8ddb1") if i == selected_branch else Color.WHITE
		draw_string(ThemeDB.fallback_font, Vector2(285, 220 + i * 48), ("› " if i == selected_branch else "  ") + labels[i] + "  ·  Rank %d/10" % int(skill_tree.ranks.get(String(branch), 0)), HORIZONTAL_ALIGNMENT_LEFT, -1, 18, color)
	var combos := skill_tree.active_combos()
	if not combos.is_empty():
		draw_string(ThemeDB.fallback_font, Vector2(650, 220), "COMBO ĐANG KÍCH HOẠT", HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#f3c76b"))
		for i in mini(combos.size(), 7):
			draw_string(ThemeDB.fallback_font, Vector2(650, 250 + i * 34), str(combos[i].get("name", "")), HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color.WHITE)
func _open_crafting() -> void:
	craft_recipes.clear()
	for recipe in content_db.systems.get("craft_recipes", []):
		var result_id := str(recipe.get("resultItemId", ""))
		if content_db.item_database.get_definition(StringName(result_id)) != null:
			craft_recipes.append(recipe)
	selected_recipe = 0
	mode = "crafting"

var craft_feedback := ""

func _handle_crafting_key(key: int) -> void:
	if key == KEY_C or key == KEY_ESCAPE:
		mode = "play"
	elif key == KEY_UP or key == KEY_W:
		selected_recipe = posmod(selected_recipe - 1, maxi(1, craft_recipes.size()))
		craft_feedback = ""
	elif key == KEY_DOWN or key == KEY_S:
		selected_recipe = posmod(selected_recipe + 1, maxi(1, craft_recipes.size()))
		craft_feedback = ""
	elif key == KEY_ENTER and not craft_recipes.is_empty():
		var recipe: Dictionary = craft_recipes[selected_recipe]
		var item_id := str(recipe.get("resultItemId", ""))
		if not gameplay.inventory.has_space_for(StringName(item_id)):
			craft_feedback = "Túi đồ đã đầy."
		else:
			var result := CraftingService.craft(recipe, run)
			if result.get("ok", false):
				var added := gameplay.add_item(item_id)
				if added.get("ok", false):
					_refresh_inventory_list()
					SaveService.register_codex_entry("items", item_id)
					run.hero["gold"] = int(run.get("gold", 0))
					craft_feedback = "Đã chế tạo " + str(recipe.get("name", item_id))
					_add_log(craft_feedback)
				else:
					craft_feedback = "Không thể thêm vật phẩm vào túi."
			else:
				craft_feedback = _craft_reason(result)
	queue_redraw()

func _craft_reason(result: Dictionary) -> String:
	match str(result.get("reason", "")):
		"depth_locked":
			return "Chưa đạt tầng yêu cầu."
		"not_enough_gold":
			return "Không đủ vàng."
		"missing_material":
			return "Thiếu vật liệu: " + str(result.get("material_id", ""))
	return "Chưa thể chế tạo."

func _material_name(id: String) -> String:
	for material in content_db.systems.get("materials", []):
		if str(material.get("id", "")) == id:
			return str(material.get("name", id))
	return id


func _add_log(message: String) -> void:
	log_lines.push_front(message)
	while log_lines.size() > 200:
		log_lines.pop_back()

func _draw() -> void:
	if mode == "help":
		_draw_help()
		return
	if mode == "log":
		_draw_log_history()
		return
	if mode == "shop":
		_draw_shop()
		return
	if mode == "codex":
		_draw_codex()
		return
	if mode == "profile":
		_draw_profile()
		return
	if mode == "settings":
		_draw_settings()
		return
	if mode == "title":
		_draw_title()
		return
	_draw_game()
	if mode == "inventory":
		_draw_inventory()
	elif mode == "crafting":
		_draw_crafting()
	elif mode == "skills":
		_draw_skill_tree()
	elif mode == "codex":
		_draw_codex()
	elif mode == "dead" or mode == "won":
		draw_rect(Rect2(330, 250, 620, 190), Color("#131722"), true)
		draw_string(ThemeDB.fallback_font, Vector2(390, 315), "RUN HOÀN THÀNH" if mode == "won" else "BẠN ĐÃ GỤC NGÃ", HORIZONTAL_ALIGNMENT_LEFT, -1, 32, Color("#f4e6b5"))
		draw_string(ThemeDB.fallback_font, Vector2(390, 370), "Nhấn Enter để trở về chọn class", HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color.WHITE)

func _draw_title() -> void:
	draw_string(ThemeDB.fallback_font, Vector2(430, 105), "DUNGEON CRAWLER", HORIZONTAL_ALIGNMENT_LEFT, -1, 38, Color("#f4e6b5"))
	draw_string(ThemeDB.fallback_font, Vector2(462, 145), "40 tầng · 4 biome · roguelike theo lượt", HORIZONTAL_ALIGNMENT_LEFT, -1, 17, Color("#b9c0d4"))
	if classes.is_empty():
		return
	var c: Dictionary = classes[class_index]
	draw_rect(Rect2(350, 205, 580, 300), Color("#202532"), true)
	draw_string(ThemeDB.fallback_font, Vector2(395, 270), str(c.get("name", "")), HORIZONTAL_ALIGNMENT_LEFT, -1, 32, Color("#f4e6b5"))
	draw_string(ThemeDB.fallback_font, Vector2(395, 310), str(c.get("role", "")), HORIZONTAL_ALIGNMENT_LEFT, -1, 19, Color("#9ec6ff"))
	_draw_pixel_sprite(str(c.get("sprite", c.get("id", "mace"))), Rect2(735, 260, 150, 150))
	draw_string(ThemeDB.fallback_font, Vector2(395, 350), "HP %d   ATK %d   DEF %d" % [c.stats.get("hp", 20), c.stats.get("atk", 4), c.stats.get("def", 0)], HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color.WHITE)
	draw_string(ThemeDB.fallback_font, Vector2(395, 395), str(c.get("passive", {}).get("name", "")), HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color("#f3c76b"))
	for i in mini(c.get("skills", []).size(), 2):
		draw_string(ThemeDB.fallback_font, Vector2(395, 430 + i * 27), "%d · %s" % [i + 1, c.skills[i].get("name", "")], HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#d7d8e0"))
	_draw_menu_button(Rect2(350, 525, 125, 40), "← Trước")
	_draw_menu_button(Rect2(485, 525, 125, 40), "Sau →")
	_draw_menu_button(Rect2(620, 525, 310, 40), "Enter · Bắt đầu")
	_draw_menu_button(Rect2(350, 580, 180, 40), "K · Codex")
	_draw_menu_button(Rect2(540, 580, 180, 40), "P · Hồ sơ")
	_draw_menu_button(Rect2(730, 580, 200, 40), "O · Cài đặt")
	_draw_menu_button(Rect2(350, 635, 580, 40), "H · Hướng dẫn")

func _draw_minimap() -> void:
	if not bool(SaveService.profile.get("settings", {}).get("show_minimap", true)):
		return
	var panel := Rect2(36, 498, 190, 146)
	draw_rect(panel, Color("#151b25"))
	draw_rect(panel, Color("#48556b"), false, 1.0)
	draw_string(ThemeDB.fallback_font, Vector2(46, 519), "Bản đồ đã khám phá", HORIZONTAL_ALIGNMENT_LEFT, -1, 13, Color("#b9c0d4"))
	var origin := Vector2(47, 526)
	var cell := 4.5
	for pos in explored:
		if not tiles.has(pos):
			continue
		var color := Color("#61748a") if visible_tiles.has(pos) else Color("#354356")
		if pos == stairs:
			color = Color("#ffe78a")
		if pos == player:
			color = Color("#a8ddb1")
		draw_rect(Rect2(origin + Vector2(pos) * cell, Vector2.ONE * (cell - 0.5)), color)


func _biome_palette(biome_id: String) -> Dictionary:
	for entry in content_db.world.get("biomes", []):
		if str(entry.get("id", "")) == biome_id:
			return entry.get("colors", {})
	return {}

func _draw_wall_tiles(palette: Dictionary, biome: String, bounds: Rect2) -> void:

	var top := Color(str(palette.get("wallTop", "#2a4a2c")))
	var face := Color(str(palette.get("wallFace", "#5c6b4a")))
	var line := Color(str(palette.get("wallLine", "#46533a")))
	var moss := Color(str(palette.get("wallMoss", "#4f8a3c")))
	for raw in wall_tiles:
		var cell: Vector2i = raw
		if not bounds.has_point(Vector2(cell)):
			continue
		var px := MAP_ORIGIN + Vector2(cell - player) * TILE
		var shade := 1.0 if bool(wall_tiles[cell]) else 0.48
		var pattern := cell.x * 13 + cell.y * 7
		draw_rect(Rect2(px, Vector2(TILE, TILE)), top * shade)
		draw_rect(Rect2(px + Vector2(1, 5), Vector2(TILE - 2, TILE - 7)), face * shade)
		draw_rect(Rect2(px + Vector2(2, 14), Vector2(TILE - 4, 2)), line * shade)
		draw_rect(Rect2(px + Vector2(10, 6), Vector2(2, 8)), line * shade)
		draw_rect(Rect2(px + Vector2(22, 16), Vector2(2, 11)), line * shade)
		if biome == "library":
			draw_rect(Rect2(px + Vector2(3, 17), Vector2(24, 9)), line * shade)
			var spines := [Color("#9b3945"), Color("#d0ad58"), Color("#526d78"), Color("#6d8b55")]
			for i in 4:
				draw_rect(Rect2(px + Vector2(5 + i * 5, 18 + i % 2), Vector2(3, 7 - i % 2)), spines[i] * shade)
		elif biome == "hell":
			draw_rect(Rect2(px + Vector2(6, 7), Vector2(2, 6)), moss * shade)
			draw_rect(Rect2(px + Vector2(8, 12), Vector2(4, 2)), moss * shade)
			draw_rect(Rect2(px + Vector2(11, 14), Vector2(2, 4)), moss * shade)
		elif biome == "desert":
			draw_rect(Rect2(px + Vector2(4, 9), Vector2(18, 1)), moss * shade)
			draw_rect(Rect2(px + Vector2(8, 19), Vector2(14, 1)), moss * shade)
		elif posmod(pattern, 4) == 0:
			draw_rect(Rect2(px + Vector2(4, 6), Vector2(7, 2)), moss * shade)
			draw_rect(Rect2(px + Vector2(6, 8), Vector2(3, 3)), moss * shade)

func _draw_stair_tile(px: Vector2) -> void:
	draw_rect(Rect2(px + Vector2(5, 5), Vector2(22, 23)), Color("#302a22"))
	for i in 4:
		draw_rect(Rect2(px + Vector2(7, 7 + i * 5), Vector2(18, 3)), Color("#d2ac57").darkened(i * 0.1))
		draw_rect(Rect2(px + Vector2(7, 7 + i * 5), Vector2(18, 1)), Color("#ffe2a0").darkened(i * 0.1))

func _draw_floor_detail(px: Vector2, pattern: int, biome: String, tile_color: Color, palette: Dictionary) -> void:
	var light := Color(str(palette.get("speck", "#5f9a48")))
	var dark := tile_color.darkened(0.22)
	var offset := Vector2(4 + posmod(pattern * 3, 17), 5 + posmod(pattern * 5, 16))
	match biome:
		"grass":
			if posmod(pattern, 3) != 0:
				var sway := roundi(sin(ambient_time * 2.0 + pattern * 0.1)) if bool(SaveService.profile.get("settings", {}).get("smooth_camera", true)) else 0
				draw_rect(Rect2(px + offset, Vector2(2, 5)), light)
				draw_rect(Rect2(px + offset + Vector2(3 + sway, 2), Vector2(2, 4)), light)
				draw_rect(Rect2(px + offset + Vector2(-3, 3), Vector2(2, 3)), light)
			if posmod(pattern, 11) == 0:
				draw_rect(Rect2(px + Vector2(22, 8), Vector2(3, 3)), Color(str(palette.get("flower", "#f4e27a"))))
				draw_rect(Rect2(px + Vector2(20, 10), Vector2(2, 2)), Color(str(palette.get("flower2", "#f08cb0"))))
		"desert":
			draw_rect(Rect2(px + offset, Vector2(8, 2)), light)
			draw_rect(Rect2(px + offset + Vector2(4, 3), Vector2(7, 2)), dark)
		"library":
			draw_rect(Rect2(px + Vector2(3, 15), Vector2(25, 1)), dark)
			draw_rect(Rect2(px + Vector2(10 + posmod(pattern, 3) * 4, 3), Vector2(1, 12)), dark)
			draw_rect(Rect2(px + offset, Vector2(3, 2)), light)
		"hell":
			draw_rect(Rect2(px + offset, Vector2(2, 6)), light)
			draw_rect(Rect2(px + offset + Vector2(2, 4), Vector2(5, 2)), light)
			draw_rect(Rect2(px + offset + Vector2(5, 6), Vector2(2, 4)), dark)


func _fit_label(text: String, width: float, font_size: int) -> String:
	var font := ThemeDB.fallback_font
	if font.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, font_size).x <= width:
		return text
	var shortened := text
	while not shortened.is_empty() and font.get_string_size(shortened + "…", HORIZONTAL_ALIGNMENT_LEFT, -1, font_size).x > width:
		shortened = shortened.left(shortened.length() - 1)
	return shortened + "…"

func _draw_hud_bar(area: Rect2, current: float, maximum: float, color: Color) -> void:
	draw_rect(area, Color("#303a4b"))
	var ratio := clampf(current / maxf(1.0, maximum), 0.0, 1.0)
	if ratio > 0:
		var fill := Rect2(area.position, Vector2(roundf(area.size.x * ratio), area.size.y))
		draw_rect(fill, color)
		draw_rect(Rect2(fill.position, Vector2(fill.size.x, minf(2.0, fill.size.y))), color.lightened(0.25))
	draw_rect(area, Color("#48556b"), false, 1.0)


func _draw_game() -> void:
	var biome: String = BIOME_ORDER[mini(int(run.get("biome_index", 0)), 3)]
	var palette := _biome_palette(biome)
	draw_rect(Rect2(24, 72, 792, 584), Color(str(palette.get("fog", "#151b25"))))
	var zoom := 1.5 if bool(SaveService.profile.get("settings", {}).get("large_map", true)) else 1.0
	var camera_offset := (Vector2(player) - _render_camera_position()) * TILE * zoom
	draw_set_transform((Vector2(420, 364) - (MAP_ORIGIN + Vector2(TILE * 0.5, TILE * 0.5)) * zoom + camera_offset).round(), 0.0, Vector2.ONE * zoom)
	var camera := _render_camera_position()
	var half_view := Vector2(396, 292) / (TILE * zoom) + Vector2.ONE * 2.0
	var bounds := Rect2(camera - half_view, half_view * 2.0)
	_draw_wall_tiles(palette, biome, bounds)
	for pos in tiles:
		if not explored.has(pos) or not bounds.has_point(Vector2(pos)):
			continue
		var px := MAP_ORIGIN + Vector2(pos - player) * TILE
		var pattern: int = pos.x * 13 + pos.y * 7 + int(run.get("depth", 1)) * 3
		var shade: float = 1.0 if visible_tiles.has(pos) else 0.48
		var floor_key := "floor2" if posmod(pattern, 4) > 1 else "floor"
		var tile_color := Color(str(palette.get(floor_key, "#3f6b34"))) * shade
		draw_rect(Rect2(px, Vector2(TILE, TILE)), tile_color, true)
		if bool(SaveService.profile.get("settings", {}).get("show_grid", true)):
			draw_rect(Rect2(px, Vector2(TILE, TILE)), tile_color.darkened(0.08), false, 1.0)
		_draw_floor_detail(px, pattern, biome, tile_color, palette)
		var edge_color := Color(str(palette.get("wallLine", "#46533a"))) * shade
		if not tiles.has(pos + Vector2i.UP):
			draw_rect(Rect2(px, Vector2(TILE - 1, 2)), edge_color, true)
		if not tiles.has(pos + Vector2i.DOWN):
			draw_rect(Rect2(px + Vector2(0, TILE - 3), Vector2(TILE - 1, 2)), edge_color, true)
		if not tiles.has(pos + Vector2i.LEFT):
			draw_rect(Rect2(px, Vector2(2, TILE - 1)), edge_color, true)
		if not tiles.has(pos + Vector2i.RIGHT):
			draw_rect(Rect2(px + Vector2(TILE - 3, 0), Vector2(2, TILE - 1)), edge_color, true)
		if tiles[pos] is Dictionary and bool(tiles[pos].get("trap_revealed", false)):
			draw_rect(Rect2(px + Vector2(11, 11), Vector2(10, 10)), Color("#e55d61"), true)
		if pos == stairs:
			_draw_stair_tile(px)
		if examine_flash and maxi(absi(pos.x-player.x), absi(pos.y-player.y)) <= 1:
			draw_rect(Rect2(px, Vector2(TILE - 1, TILE - 1)), Color(0.2, 0.65, 1.0, 0.34), true)
			if pos == examine_cursor:
				draw_rect(Rect2(px, Vector2(TILE - 1, TILE - 1)), Color("#bce8ff"), false, 2.0)
	_draw_player_glow(palette)
	for event_position in world_objects:
		var event: Dictionary = world_objects[event_position]
		if bool(event.get("opened", false)) or not visible_tiles.has(event_position):
			continue
		var event_id := str(event.get("id", ""))
		var event_definition: Dictionary = content_db.world.get("events", {}).get(event_id, {})
		var event_sprite := str(event_definition.get("sprite", "chest"))
		var event_center := MAP_ORIGIN + Vector2(event_position-player)*TILE + Vector2(TILE*0.5,TILE*0.5)
		_draw_pixel_sprite(event_sprite, Rect2(event_center-Vector2(13,13),Vector2(26,26)))
	for mob in monsters:
		var p: Vector2i = mob.get("position", Vector2i.ZERO)
		if int(mob.get("hp", 0)) > 0 and visible_tiles.has(p):
			var center := MAP_ORIGIN + Vector2(p - player) * TILE + Vector2(TILE * 0.5, TILE * 0.5)
			_draw_pixel_sprite(str(mob.get("sprite", mob.get("id", "slime"))), Rect2(center - Vector2(16, 18), Vector2(32, 36)))
	var player_px := MAP_ORIGIN + Vector2(TILE * 0.5, TILE * 0.5) + (_render_camera_position() - Vector2(player)) * TILE
	_draw_pixel_sprite(str(selected_class.get("sprite", selected_class.get("id", "mace"))), Rect2(player_px - Vector2(16, 19), Vector2(32, 38)))
	draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
	draw_rect(Rect2(0, 0, 1280, 72), Color("#10131a"))
	draw_rect(Rect2(0, 656, 1280, 64), Color("#10131a"))
	draw_rect(Rect2(0, 72, 24, 584), Color("#10131a"))
	draw_rect(Rect2(816, 72, 464, 584), Color("#10131a"))
	draw_rect(Rect2(24, 72, 792, 584), Color("#48556b"), false, 1.0)
	_draw_minimap()
	draw_string(ThemeDB.fallback_font, Vector2(24, 52), "DGCRL · BẢN ĐỒ", HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color("#b9c0d4"))
	for entry in content_db.world.get("biomes", []):
		if str(entry.get("id", "")) == biome:
			var floor_name := str(entry.get("floors", [])[int(run.get("local_floor", 1)) - 1])
			draw_string(ThemeDB.fallback_font, Vector2(200, 52), _fit_label(floor_name, 425, 16), HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#d7d8e0"))
			break
	_draw_menu_button(Rect2(650, 24, 160, 36), "H · Hướng dẫn")
	draw_rect(Rect2(840, 72, 400, 584), Color("#191e29"), true)
	draw_rect(Rect2(840, 72, 400, 584), Color("#48556b"), false, 1.0)
	var hero: Dictionary = run.get("hero", {})
	var biome_name := biome.capitalize()
	for entry in content_db.world.get("biomes", []):
		if str(entry.get("id", "")) == biome:
			biome_name = str(entry.get("name", biome_name))
			break
	draw_string(ThemeDB.fallback_font, Vector2(865, 105), _fit_label("%s · %d/40" % [biome_name, run.get("depth", 1)], 350, 22), HORIZONTAL_ALIGNMENT_LEFT, -1, 22, Color("#f4e6b5"))
	draw_string(ThemeDB.fallback_font, Vector2(865, 140), "%s · Lv.%d · Lượt %d" % [selected_class.get("name", ""), hero.get("level", 1), run.get("turn", 0)], HORIZONTAL_ALIGNMENT_LEFT, 355, 16, Color("#d7d8e0"))
	draw_string(ThemeDB.fallback_font, Vector2(865, 165), "HP %d/%d" % [hero.get("hp", 0), hero.get("max_hp", 1)], HORIZONTAL_ALIGNMENT_LEFT, 160, 15, Color("#ffb4a9"))
	draw_string(ThemeDB.fallback_font, Vector2(1045, 165), "Mana %d/%d" % [hero.get("mana", 0), hero.get("max_mana", 1)], HORIZONTAL_ALIGNMENT_LEFT, 160, 15, Color("#a9c9ff"))
	_draw_hud_bar(Rect2(865, 176, 160, 12), float(hero.get("hp", 0)), float(hero.get("max_hp", 1)), Color("#d96363"))
	_draw_hud_bar(Rect2(1045, 176, 160, 12), float(hero.get("mana", 0)), float(hero.get("max_mana", 1)), Color("#628bd7"))
	draw_string(ThemeDB.fallback_font, Vector2(865, 216), "XP %d/%d · Vàng %d" % [hero.get("xp", 0), hero.get("next_xp", 10), hero.get("gold", 0)], HORIZONTAL_ALIGNMENT_LEFT, 350, 15, Color("#f3d57a"))
	_draw_hud_bar(Rect2(865, 225, 340, 6), float(hero.get("xp", 0)), float(hero.get("next_xp", 10)), Color("#b9954e"))
	for i in 2:
		var skill: Dictionary = selected_class.skills[i]
		draw_string(ThemeDB.fallback_font, Vector2(865, 262 + i * 28), _fit_label("%d · %s (%d mana)" % [i + 1, skill.get("name", "Skill"), skill.get("mana", 0)], 350, 14), HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color("#a9c9ff"))
	draw_string(ThemeDB.fallback_font, Vector2(865, 330), "Quái còn lại: %d" % monsters.filter(func(m): return int(m.get("hp", 0)) > 0).size(), HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#ffaaaa"))
	draw_string(ThemeDB.fallback_font, Vector2(865, 370), "I túi đồ · Q bình máu · C chế tạo · T skill tree", HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color("#d7d8e0"))
	draw_string(ThemeDB.fallback_font, Vector2(865, 408), "E cầu thang · G tương tác · X XMI · F dò bẫy", HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color("#d7d8e0"))

	_draw_menu_button(Rect2(865, 420, 110, 32), "Codex")
	_draw_menu_button(Rect2(983, 420, 110, 32), "Hồ sơ")
	_draw_menu_button(Rect2(1101, 420, 110, 32), "Cài đặt")

	draw_string(ThemeDB.fallback_font, Vector2(865, 615), "TIẾN TRÌNH · BIOME %d/4" % (int(run.get("biome_index", 0)) + 1), HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color("#b9c0d4"))
	for i in 10:
		var filled := i < int(run.get("local_floor", 1))
		var color := Color("#a8ddb1") if filled else Color("#354052")
		if i == 4 or i == 9:
			color = Color("#f3c76b") if filled else Color("#5b4d38")
		draw_rect(Rect2(865 + i * 34, 632, 28, 9), color)
	_draw_menu_button(Rect2(865, 565, 160, 32), "L · Nhật ký")
	for i in mini(log_lines.size(), 4) if bool(SaveService.profile.get("settings", {}).get("show_log", true)) else 0:
		draw_string(ThemeDB.fallback_font, Vector2(865, 465 + i * 27), log_lines[i].left(45), HORIZONTAL_ALIGNMENT_LEFT, -1, 13, Color("#c7ccd8"))

func _draw_inventory() -> void:
	draw_rect(Rect2(220, 90, 840, 540), Color("#10131a"), true)
	draw_string(ThemeDB.fallback_font, Vector2(270, 145), "TÚI ĐỒ · ↑↓ chọn · Enter dùng/trang bị · I đóng", HORIZONTAL_ALIGNMENT_LEFT, -1, 22, Color("#f4e6b5"))
	if inventory_items.is_empty():
		draw_string(ThemeDB.fallback_font, Vector2(280, 210), "Túi đồ đang trống.", HORIZONTAL_ALIGNMENT_LEFT, -1, 17, Color.WHITE)
		return
	var page := floori(float(selected_item) / 14.0)
	draw_string(ThemeDB.fallback_font, Vector2(280, 173), "Trang %d/%d" % [page + 1, ceili(float(inventory_items.size()) / 14.0)], HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color("#b9c0d4"))
	for row in 14:
		var i := page * 14 + row
		if i >= inventory_items.size():
			break
		var item_id := inventory_items[i]
		var def: ItemDefinition = content_db.item_database.get_definition(StringName(item_id))
		var usable := _find_consumable(item_id)
		var label := item_id if def == null else def.display_name
		if not usable.is_empty():
			label = str(usable.get("name", item_id))
		draw_string(ThemeDB.fallback_font, Vector2(280, 205 + row * 28), ("› " if i == selected_item else "  ") + label, HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#9ec6ff") if i == selected_item else Color.WHITE)

func _draw_crafting() -> void:
	draw_rect(Rect2(150, 60, 980, 600), Color("#10131a"), true)
	draw_string(ThemeDB.fallback_font, Vector2(200, 110), "CHẾ TẠO · ↑↓ chọn · Enter chế tạo · C đóng", HORIZONTAL_ALIGNMENT_LEFT, -1, 22, Color("#f4e6b5"))
	var page := floori(float(selected_recipe) / 14.0)
	draw_string(ThemeDB.fallback_font, Vector2(200, 150), "Vàng: %d · Trang %d/%d" % [run.get("gold", 0), page + 1, maxi(1, ceili(float(craft_recipes.size()) / 14.0))], HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#f3d57a"))
	for row in 14:
		var i := page * 14 + row
		if i >= craft_recipes.size():
			break
		var recipe: Dictionary = craft_recipes[i]
		var color := Color("#a8ddb1") if i == selected_recipe else Color.WHITE
		var line := ("› " if i == selected_recipe else "  ") + str(recipe.get("name", recipe.get("id", "")))
		draw_string(ThemeDB.fallback_font, Vector2(200, 195 + row * 28), line, HORIZONTAL_ALIGNMENT_LEFT, 440, 16, color)
	if craft_recipes.is_empty():
		draw_string(ThemeDB.fallback_font, Vector2(200, 195), "Chưa có công thức hợp lệ.", HORIZONTAL_ALIGNMENT_LEFT, -1, 17, Color.WHITE)
		return
	var recipe: Dictionary = craft_recipes[selected_recipe]
	draw_rect(Rect2(665, 165, 420, 425), Color("#191e29"), true)
	draw_string(ThemeDB.fallback_font, Vector2(685, 202), "YÊU CẦU", HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color("#f4e6b5"))
	draw_string(ThemeDB.fallback_font, Vector2(685, 240), "Tầng %d · %d vàng" % [recipe.get("requiredDepth", 1), recipe.get("gold", 0)], HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color.WHITE)
	var y := 280
	var owned: Dictionary = run.get("materials", {})
	for id in recipe.get("materials", {}):
		var needed := int(recipe.materials[id])
		var have := int(owned.get(id, 0))
		draw_string(ThemeDB.fallback_font, Vector2(685, y), "%s · %d/%d" % [_material_name(str(id)), have, needed], HORIZONTAL_ALIGNMENT_LEFT, 380, 16, Color("#a8ddb1") if have >= needed else Color("#ffaaa5"))
		y += 28
	var check := CraftingService.can_craft(recipe, int(run.get("depth", 1)), int(run.get("gold", 0)), owned)
	var status := "Có thể chế tạo" if check.get("ok", false) else _craft_reason(check)
	draw_string(ThemeDB.fallback_font, Vector2(685, 530), status, HORIZONTAL_ALIGNMENT_LEFT, 380, 16, Color("#a8ddb1") if check.get("ok", false) else Color("#ffaaa5"))
	draw_string(ThemeDB.fallback_font, Vector2(200, 632), craft_feedback, HORIZONTAL_ALIGNMENT_LEFT, 870, 16, Color("#f3d57a"))


var sprite_texture_cache: Dictionary = {}

func _sprite_texture(sprite_name: String) -> ImageTexture:
	if sprite_texture_cache.has(sprite_name):
		return sprite_texture_cache[sprite_name]
	var sprite: Dictionary = sprite_catalog.get(sprite_name, {})
	var rows: Array = sprite.get("rows", [])
	if rows.is_empty():
		return null
	var width := 0
	for row in rows:
		width = maxi(width, str(row).length())
	if width == 0:
		return null
	var height := rows.size()
	var image := Image.create_empty(width + 2, height + 2, false, Image.FORMAT_RGBA8)
	image.fill(Color.TRANSPARENT)
	var outline := Color("#140e1a")
	for y in range(-1, height + 1):
		for x in range(-1, width + 1):
			if _sprite_pixel_filled(rows, x, y):
				continue
			if _sprite_pixel_filled(rows, x - 1, y) or _sprite_pixel_filled(rows, x + 1, y) or _sprite_pixel_filled(rows, x, y - 1) or _sprite_pixel_filled(rows, x, y + 1):
				image.set_pixel(x + 1, y + 1, outline)
	var palette: Dictionary = sprite.get("palette", {})
	var colors: Dictionary = {}
	for key in palette:
		colors[key] = Color(str(palette[key]))
	for y in height:
		var row := str(rows[y])
		for x in row.length():
			var pixel := row.substr(x, 1)
			if pixel != ".":
				image.set_pixel(x + 1, y + 1, colors.get(pixel, Color.MAGENTA))
	var texture := ImageTexture.create_from_image(image)
	sprite_texture_cache[sprite_name] = texture
	return texture

func _draw_pixel_sprite(sprite_name: String, area: Rect2) -> void:
	var texture := _sprite_texture(sprite_name)
	if texture == null:
		draw_rect(area, Color("#d84e62"))
		return
	draw_texture_rect(texture, area, false)


func _sprite_pixel_filled(rows: Array, x: int, y: int) -> bool:
	if y < 0 or y >= rows.size():
		return false
	var row := str(rows[y])
	return x >= 0 and x < row.length() and row.substr(x, 1) != "."
