extends Node2D

var content_db: GameContentDatabase
var gameplay: GameplayRuntime
var audit_result: Dictionary = {}

func _ready() -> void:
	RenderingServer.set_default_clear_color(Color("#171923"))
	content_db = GameContentDatabase.new()
	audit_result = content_db.load_all()
	if not bool(audit_result.get("ok", false)):
		push_error("DGCRL content audit failed: " + "; ".join(audit_result.get("errors", [])))
	else:
		gameplay = GameplayRuntime.new()
		var runtime_result := gameplay.initialize(content_db)
		if not runtime_result.ok:
			push_error("DGCRL runtime initialization failed: " + str(runtime_result))
		else:
			print("DGCRL runtime initialized: ", runtime_result)
			var classes: Array = content_db.world.get("classes", [])
			if not classes.is_empty():
				var first_class: Dictionary = classes[0]
				var run_result := gameplay.begin_run(str(first_class.get("id", "")))
				print("DGCRL new run contract: ", run_result.get("ok", false))
	queue_redraw()

func _draw() -> void:
	var center := get_viewport_rect().size * 0.5
	draw_string(ThemeDB.fallback_font, center + Vector2(-250, -52), "DGCRL — Godot Migration Runtime", HORIZONTAL_ALIGNMENT_LEFT, -1, 30, Color("#f4e6b5"))
	if bool(audit_result.get("ok", false)) and gameplay != null and gameplay.initialized:
		var summary: Dictionary = audit_result.get("summary", {})
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, -8), "Authoritative content loaded and normalized", HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#a8ddb1"))
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, 24), "92 gear · 13 sets · 40 standalone · 34 crafted · 18 totems", HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("#d7d8e0"))
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, 52), "8 classes · 30 monsters · 4 biomes × 10 floors", HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("#d7d8e0"))
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, 82), "Inventory / equipment / sets / totems / loot / examine wired through runtime facade", HORIZONTAL_ALIGNMENT_LEFT, -1, 13, Color("#b9c0d4"))
	else:
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, -8), "Runtime initialization needs attention", HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#ff9a9a"))
		var errors: Array = audit_result.get("errors", [])
		for index in mini(errors.size(), 5):
			draw_string(ThemeDB.fallback_font, center + Vector2(-250, 24 + index * 22), str(errors[index]), HORIZONTAL_ALIGNMENT_LEFT, -1, 12, Color("#ffc0a0"))
	draw_string(ThemeDB.fallback_font, center + Vector2(-250, 118), "Full scene/gameplay parity and Godot runtime QA remain in progress.", HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color("#b9c0d4"))
