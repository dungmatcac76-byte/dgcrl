class_name BiomeProgressionService
extends RefCounted

const FLOORS_PER_BIOME := 10
const MINIBOSS_FLOOR := 5
const BIOME_ORDER := [&"grass", &"desert", &"library", &"hell"]

static func get_floor_kind(local_floor: int) -> StringName:
	if local_floor == MINIBOSS_FLOOR:
		return &"miniboss"
	if local_floor >= FLOORS_PER_BIOME:
		return &"boss"
	return &"normal"

static func global_depth(biome_index: int, local_floor: int) -> int:
	return maxi(0, biome_index) * FLOORS_PER_BIOME + clampi(local_floor, 1, FLOORS_PER_BIOME)

static func next_floor(biome_index: int, local_floor: int) -> Dictionary:
	if local_floor < FLOORS_PER_BIOME:
		return {"biome_index": biome_index, "local_floor": local_floor + 1, "completed_biome": false}
	if biome_index + 1 < BIOME_ORDER.size():
		return {"biome_index": biome_index + 1, "local_floor": 1, "completed_biome": true}
	return {"biome_index": biome_index, "local_floor": FLOORS_PER_BIOME, "completed_biome": true, "game_complete": true}
