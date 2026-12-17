class_name GameplayRuntime
extends RefCounted

signal runtime_ready(summary: Dictionary)
signal action_completed(result: Dictionary)

var content: GameContentDatabase
var inventory := InventoryService.new()
var totems := TotemService.new()
var turn_engine := TurnEngine.new()
var examine := ExamineService.new()
var consumable_service := ConsumableService.new()
var equipment: EquipmentService
var run: Dictionary = {}
var initialized := false

func initialize(database: GameContentDatabase) -> Dictionary:
	if database == null or database.item_database == null:
		return {"ok": false, "reason": "content_database_not_ready"}
	content = database
	equipment = EquipmentService.new(content.item_database)
	var set_bonuses: Dictionary = {}
	for set_def in content.gear.get("sets", []):
		var bonuses: Array = set_def.get("bonuses", [])
		set_bonuses[str(set_def.get("id", ""))] = {
			"2": bonuses[1] if bonuses.size() > 1 else {},
			"3": bonuses[2] if bonuses.size() > 2 else {},
			"4": bonuses[3] if bonuses.size() > 3 else {}
		}
	equipment.set_set_bonus_catalog(set_bonuses)
	initialized = true
	runtime_ready.emit({
		"item_definitions": content.item_database.definitions.size(),
		"random_gear": content.gear.get("random_loot", []).size(),
		"crafted_gear": content.gear.get("crafting_only", []).size(),
		"totems": content.gear.get("totems", []).size(),
		"usable_items": content.consumables.get("usable_items", []).size()
	})
	return {"ok": true}

func begin_run(class_id: String, hero_stats: Dictionary = {}) -> Dictionary:
	if not initialized:
		return {"ok": false, "reason": "runtime_not_initialized"}
	var class_def := _find_by_id(content.world.get("classes", []), class_id)
	if class_def.is_empty():
		return {"ok": false, "reason": "unknown_class"}
	inventory.stacks.clear()
	equipment.equipped.clear()
	totems.unequip()
	run = {
		"turn": 0,
		"depth": 1,
		"biome_id": str(content.world.get("biomes", [{}])[0].get("id", "")),
		"is_finished": false,
		"known_potions": [],
		"hero": {
			"class_id": class_id,
			"hp": int(hero_stats.get("hp", class_def.get("stats", {}).get("hp", 20))),
			"max_hp": int(hero_stats.get("max_hp", class_def.get("stats", {}).get("hp", 20))),
			"mana": int(hero_stats.get("mana", 10)),
			"max_mana": int(hero_stats.get("max_mana", 10)),
			"statuses": {},
			"shield": 0,
			"hunger": 100
		},
		"monsters": [],
		"inventory": inventory.to_dict(),
		"equipment": {},
		"player_position": Vector2i.ZERO
	}
	GameState.start_new_run()
	GameState.current_run.player_data = run.hero.duplicate(true)
	return {"ok": true, "class": class_def, "run": run.duplicate(true)}

func add_item(item_id: String, quantity: int = 1) -> Dictionary:
	if not initialized:
		return {"ok": false, "reason": "runtime_not_initialized"}
	if content.item_database.get_definition(StringName(item_id)) == null and _find_by_id(content.consumables.get("usable_items", []), item_id).is_empty():
		return {"ok": false, "reason": "unknown_item"}
	var result := inventory.add_stack(StringName(item_id), quantity)
	run["inventory"] = inventory.to_dict()
	return result

func equip_item(item_id: String) -> Dictionary:
	if not initialized:
		return {"ok": false, "reason": "runtime_not_initialized"}
	if inventory.count(StringName(item_id)) <= 0:
		return {"ok": false, "reason": "item_not_owned"}
	var definition := content.item_database.get_definition(StringName(item_id))
	if definition == null:
		return {"ok": false, "reason": "unknown_item"}
	if definition.category == "totem":
		var raw_totem := content.get_totem_definition(item_id)
		if raw_totem.is_empty():
			return {"ok": false, "reason": "totem_definition_missing"}
		var totem_result := totems.equip(raw_totem)
		if totem_result.ok:
			inventory.remove_stack(StringName(item_id), 1)
		return totem_result
	var instance := ItemInstance.new(StringName(item_id))
	var result := equipment.equip(StringName(definition.category), instance)
	if result.ok:
		inventory.remove_stack(StringName(item_id), 1)
		var replaced: ItemInstance = result.get("replaced")
		if replaced != null:
			inventory.add_stack(replaced.definition_id)
		run["equipment"] = _equipment_to_dict()
		run["inventory"] = inventory.to_dict()
	return result

func roll_loot(source: String, depth: int = 1) -> Dictionary:
	if not initialized:
		return {"ok": false, "reason": "runtime_not_initialized"}
	var catalog := content.gear.duplicate(true)
	catalog["depth"] = depth
	var rolled := LootService.roll_gear(catalog, source)
	if rolled.is_empty():
		return {"ok": true, "dropped": false}
	var add_result := inventory.add_stack(StringName(str(rolled.get("id", ""))))
	run["inventory"] = inventory.to_dict()
	return {"ok": bool(add_result.get("ok", false)), "dropped": true, "item": rolled, "inventory_result": add_result}

func roll_consumable(source: String) -> Dictionary:
	if not initialized:
		return {"ok": false, "reason": "runtime_not_initialized"}
	var table: Dictionary = content.consumables.get("lootTables", {}).get(source, {})
	if table.is_empty() or randf() >= float(table.get("chance", 0.0)):
		return {"ok": true, "dropped": false}
	var rarity := LootService.roll_weighted(table.get("rarityWeights", {}))
	var type_id := LootService.roll_weighted(table.get("typeWeights", {}))
	var candidates: Array = content.consumables.get("usable_items", []).filter(func(item: Dictionary) -> bool:
		return str(item.get("type", "")) == type_id and str(item.get("rarity", "")) == rarity
	)
	if candidates.is_empty():
		candidates = content.consumables.get("usable_items", []).filter(func(item: Dictionary) -> bool:
			return str(item.get("type", "")) == type_id
		)
	if candidates.is_empty():
		return {"ok": false, "reason": "loot_table_has_no_matching_item", "type": type_id, "rarity": rarity}
	var item: Dictionary = candidates.pick_random()
	var added := inventory.add_stack(StringName(str(item.get("id", ""))))
	run["inventory"] = inventory.to_dict()
	return {"ok": bool(added.get("ok", false)), "dropped": true, "item": item, "inventory_result": added}

func throw_consumable(item_id: String, target: Vector2i, enemies: Array, tiles: Dictionary = {}) -> Dictionary:
	if not initialized:
		return {"ok": false, "reason": "runtime_not_initialized"}
	if inventory.count(StringName(item_id)) <= 0:
		return {"ok": false, "reason": "item_not_owned"}
	var item := _find_by_id(content.consumables.get("usable_items", []), item_id)
	if item.is_empty():
		return {"ok": false, "reason": "unknown_consumable"}
	var center: Vector2i = run.get("player_position", Vector2i.ZERO)
	if maxi(absi(target.x - center.x), absi(target.y - center.y)) > 5:
		return {"ok": false, "reason": "out_of_throw_range"}
	var result := turn_engine.resolve_player_action(run, func() -> Dictionary:
		return consumable_service.throw_at(run, item, target, enemies, tiles)
	)
	if result.ok:
		inventory.remove_stack(StringName(item_id), 1)
		run["inventory"] = inventory.to_dict()
	action_completed.emit(result)
	return result

func use_consumable(item_id: String, mode: String = "drink") -> Dictionary:
	if not initialized:
		return {"ok": false, "reason": "runtime_not_initialized"}
	if inventory.count(StringName(item_id)) <= 0:
		return {"ok": false, "reason": "item_not_owned"}
	var item := _find_by_id(content.consumables.get("usable_items", []), item_id)
	if item.is_empty():
		return {"ok": false, "reason": "unknown_consumable"}
	if mode != "drink":
		return {"ok": false, "reason": "throw_action_requires_target_and_projectile_resolution"}
	var result := turn_engine.resolve_player_action(run, func() -> Dictionary:
		return consumable_service.drink(run, item)
	)
	if result.ok:
		inventory.remove_stack(StringName(item_id), 1)
		run["inventory"] = inventory.to_dict()
	action_completed.emit(result)
	return result

func examine_cell(cell: Vector2i, explored: Dictionary, tile_data: Dictionary, entities: Dictionary) -> Dictionary:
	var center: Vector2i = run.get("player_position", Vector2i.ZERO)
	if cell not in ExamineService.get_area(center, explored):
		return {"ok": false, "reason": "outside_examine_area"}
	return {
		"ok": true,
		"description": ExamineService.describe(cell, center, tile_data, entities),
		"consumes_turn": false,
		"highlight_color": ExamineService.HIGHLIGHT_COLOR
	}

func unequip_slot(slot: String) -> Dictionary:
	if not initialized:
		return {"ok": false, "reason": "runtime_not_initialized"}
	if slot == "totem":
		var previous_totem := totems.unequip()
		if not previous_totem.is_empty():
			inventory.add_stack(StringName(str(previous_totem.get("id", ""))))
			run["inventory"] = inventory.to_dict()
		return {"ok": not previous_totem.is_empty(), "item": previous_totem}
	var previous := equipment.unequip(StringName(slot))
	if previous == null:
		return {"ok": false, "reason": "slot_empty"}
	inventory.add_stack(previous.definition_id)
	run["equipment"] = _equipment_to_dict()
	run["inventory"] = inventory.to_dict()
	return {"ok": true, "item": previous.to_dict()}

func get_total_equipment_stats() -> Dictionary:
	if not initialized:
		return {}
	var totals := equipment.get_total_stats()
	_merge_stats(totals, totems.get_stat_modifiers())
	for bonus in equipment.get_active_set_bonuses():
		_merge_stats(totals, bonus.get("effects", {}))
	return totals

func _merge_stats(target: Dictionary, source: Dictionary) -> void:
	for key in source:
		target[key] = float(target.get(key, 0.0)) + float(source[key])

func get_equipment_summary() -> Dictionary:
	if not initialized:
		return {}
	var result := {
		"slots": _equipment_to_dict(),
		"set_counts": equipment.get_active_set_counts(),
		"set_bonuses": equipment.get_active_set_bonuses(),
		"totem": totems.to_dict(),
		"totem_stats": totems.get_stat_modifiers(),
		"total_stats": get_total_equipment_stats()
	}
	return result

func _equipment_to_dict() -> Dictionary:
	var result: Dictionary = {}
	for slot in equipment.equipped:
		var instance: ItemInstance = equipment.equipped[slot]
		result[String(slot)] = instance.to_dict()
	return result

func _find_by_id(entries: Array, target_id: String) -> Dictionary:
	for entry in entries:
		if str(entry.get("id", "")) == target_id:
			return entry.duplicate(true)
	return {}
