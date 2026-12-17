class_name RunState
extends RefCounted

var run_id: String = ""
var depth: int = 1
var biome_id: StringName
var player_data: Dictionary = {}
var inventory: Array[Dictionary] = []
var equipment: Dictionary = {}
var discovered_rooms: Array[Vector2i] = []
var run_flags: Dictionary = {}
var is_finished: bool = false

func reset() -> void:
	run_id = ""
	depth = 1
	biome_id = &""
	player_data.clear()
	inventory.clear()
	equipment.clear()
	discovered_rooms.clear()
	run_flags.clear()
	is_finished = false
