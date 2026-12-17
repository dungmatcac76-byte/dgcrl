class_name GameContentDatabase
extends RefCounted

const GEAR_PATH := "res://data/items/gear_catalog.json"
const CONSUMABLE_PATH := "res://data/items/consumables_catalog.json"
const WORLD_PATH := "res://data/world/game_content.json"
const SKILL_PATH := "res://data/progression/skill_tree_catalog.json"
const SYSTEM_PATH := "res://data/systems/progression_catalog.json"
const BOSS_PATH := "res://data/world/boss_skill_catalog.json"
const CLASS_TREE_PATH := "res://data/progression/class_tree_designs.json"

var gear: Dictionary = {}
var consumables: Dictionary = {}
var world: Dictionary = {}
var skills: Dictionary = {}
var systems: Dictionary = {}
var boss_skills: Dictionary = {}
var class_trees: Dictionary = {}
var item_database: ItemDatabase

func load_all() -> Dictionary:
	var errors: Array[String] = []
	var results := [
		_load_into(GEAR_PATH, gear),
		_load_into(CONSUMABLE_PATH, consumables),
		_load_into(WORLD_PATH, world),
		_load_into(SKILL_PATH, skills),
		_load_into(SYSTEM_PATH, systems),
		_load_into(BOSS_PATH, boss_skills),
		_load_into(CLASS_TREE_PATH, class_trees)
	]
	for result in results:
		if not bool(result.get("ok", false)):
			errors.append_array(result.get("errors", []))
	if not errors.is_empty():
		return {"ok": false, "errors": errors}
	var item_db_result := _build_item_database()
	if not bool(item_db_result.get("ok", false)):
		errors.append_array(item_db_result.get("errors", []))
	if not errors.is_empty():
		return {"ok": false, "errors": errors}
	return validate_all()

func _load_into(path: String, target: Dictionary) -> Dictionary:
	if not FileAccess.file_exists(path):
		return {"ok": false, "errors": ["Missing catalog: " + path]}
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		return {"ok": false, "errors": ["Cannot read catalog: " + path]}
	var parsed: Variant = JSON.parse_string(file.get_as_text())
	if typeof(parsed) != TYPE_DICTIONARY:
		return {"ok": false, "errors": ["Catalog root must be an object: " + path]}
	target.clear()
	target.merge(parsed, true)
	return {"ok": true, "errors": []}

func _build_item_database() -> Dictionary:
	item_database = ItemDatabase.new()
	var result: Dictionary = item_database.load_authoritative_gear(gear)
	if not bool(result.get("ok", false)):
		return result
	var expected := 92 + 34 + 18
	if int(result.get("count", 0)) != expected:
		return {"ok": false, "errors": ["Normalized gear database count mismatch: expected %d, got %d" % [expected, int(result.get("count", 0))]]}
	return result

func validate_all() -> Dictionary:
	var errors: Array[String] = []
	_expect_count(errors, "random gear", gear.get("random_loot", []), 92)
	_expect_count(errors, "crafting-only armor", gear.get("crafting_only", []), 34)
	_expect_count(errors, "totems", gear.get("totems", []), 18)
	_expect_count(errors, "gear sets", gear.get("sets", []), 13)
	_expect_count(errors, "consumable types", consumables.get("types", []), 16)
	_expect_count(errors, "usable item variants", consumables.get("usable_items", []), 184)
	_expect_count(errors, "classes", world.get("classes", []), 8)
	_expect_count(errors, "monsters", world.get("monsters", {}), 30)
	_expect_count(errors, "crafting recipes", systems.get("craft_recipes", []), 39)
	_expect_count(errors, "materials", systems.get("materials", []), 46)
	_expect_count(errors, "curses", systems.get("curses", []), 24)
	_expect_count(errors, "class combo groups", skills.get("class_combos", {}), 8)
	var ids := {}
	for item in gear.get("random_loot", []):
		var item_id := str(item.get("id", ""))
		if item_id.is_empty() or ids.has(item_id):
			errors.append("Missing or duplicate random gear ID: " + item_id)
		ids[item_id] = true
		if bool(item.get("craftedOnly", false)):
			errors.append("Crafting-only item leaked into random loot: " + item_id)
	for item in gear.get("random_loot", []):
		if str(item.get("id", "")).begins_with("unique-") and not str(item.get("setId", "")).is_empty():
			errors.append("Standalone Rare+ item must not have setId: " + str(item.get("id")))
	for biome in world.get("biomes", []):
		if biome.get("floors", []).size() != 10:
			errors.append("Biome must contain 10 floors: " + str(biome.get("id", "unknown")))
	if errors.is_empty():
		return {"ok": true, "errors": [], "summary": {
			"random_loot": 92, "sets": 13, "standalone_rare_plus": 40,
			"crafting_only": 34, "totems": 18, "classes": 8,
			"monsters": 30, "biomes": 4, "floors_per_biome": 10,
			"usable_item_variants": 184,
			"normalized_item_definitions": item_database.definitions.size()
		}}
	return {"ok": false, "errors": errors}

func _expect_count(errors: Array[String], label: String, value: Variant, expected: int) -> void:
	var actual: int = value.size() if value is Array or value is Dictionary else -1
	if actual != expected:
		errors.append("%s count mismatch: expected %d, got %d" % [label, expected, actual])

func get_gear_definition(item_id: String) -> Dictionary:
	for item in gear.get("random_loot", []) + gear.get("crafting_only", []):
		if str(item.get("id", "")) == item_id:
			return item
	return {}

func get_totem_definition(item_id: String) -> Dictionary:
	for item in gear.get("totems", []):
		if str(item.get("id", "")) == item_id:
			return item
	return {}
