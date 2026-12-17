extends Node2D

func _ready() -> void:
	RenderingServer.set_default_clear_color(Color("#171923"))
	GameState.start_new_run()
	queue_redraw()

func _draw() -> void:
	var center := get_viewport_rect().size * 0.5
	draw_string(ThemeDB.fallback_font, center + Vector2(-210, -12), "DGCRL — Godot Migration", HORIZONTAL_ALIGNMENT_LEFT, -1, 28, Color("#f4e6b5"))
	draw_string(ThemeDB.fallback_font, center + Vector2(-210, 28), "Core scaffold ready. Gameplay systems are being migrated in modules.", HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("#b9c0d4"))
