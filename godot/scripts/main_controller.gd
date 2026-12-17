extends Node2D

var content_db: GameContentDatabase
var audit_result: Dictionary = {}

func _ready() -> void:
	RenderingServer.set_default_clear_color(Color("#171923"))
	content_db = GameContentDatabase.new()
	audit_result = content_db.load_all()
	if not bool(audit_result.get("ok", false)):
		push_error("DGCRL content audit failed: " + "; ".join(audit_result.get("errors", [])))
	else:
		print("DGCRL authoritative content loaded: ", audit_result.get("summary", {}))
	GameState.start_new_run()
	queue_redraw()

func _draw() -> void:
	var center := get_viewport_rect().size * 0.5
	draw_string(ThemeDB.fallback_font, center + Vector2(-250, -52), "DGCRL — Godot Migration", HORIZONTAL_ALIGNMENT_LEFT, -1, 30, Color("#f4e6b5"))
	if bool(audit_result.get("ok", false)):
		var summary: Dictionary = audit_result.get("summary", {})
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, -8), "Authoritative catalogs loaded and count-checked", HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#a8ddb1"))
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, 24), "92 gear · 13 sets · 40 standalone · 34 crafted · 18 totems", HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("#d7d8e0"))
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, 52), "8 classes · 30 monsters · 4 biomes × 10 floors", HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("#d7d8e0"))
	else:
		draw_string(ThemeDB.fallback_font, center + Vector2(-250, -8), "Catalog audit needs attention", HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color("#ff9a9a"))
		var errors: Array = audit_result.get("errors", [])
		for index in mini(errors.size(), 5):
			draw_string(ThemeDB.fallback_font, center + Vector2(-250, 24 + index * 22), str(errors[index]), HORIZONTAL_ALIGNMENT_LEFT, -1, 12, Color("#ffc0a0"))
	draw_string(ThemeDB.fallback_font, center + Vector2(-250, 118), "Gameplay integration and Godot runtime QA are still in progress.", HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color("#b9c0d4"))
