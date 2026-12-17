class_name EquipmentService
extends RefCounted

signal equipment_changed

const EQUIPMENT_SLOTS: Array[StringName] = [&"helmet", &"armor", &"boots", &"accessory"]

var database: ItemDatabase
var equipped: Dictionary = {}
var set_bonus_catalog: Dictionary = {}

func _init(p_database: ItemDatabase = null) -> void:
	database = p_database

func equip(slot: StringName, instance: ItemInstance) -> Dictionary:
	if slot not in EQUIPMENT_SLOTS:
		return {"ok": false, "reason": "invalid_slot"}
	if instance == null or database == null:
		return {"ok": false, "reason": "missing_item_or_database"}
	var definition := database.get_definition(instance.definition_id)
	if definition == null:
		return {"ok": false, "reason": "unknown_item"}
	if definition.category != String(slot):
		return {"ok": false, "reason": "slot_mismatch"}
	var previous: ItemInstance = equipped.get(slot)
	equipped[slot] = instance
	equipment_changed.emit()
	return {"ok": true, "replaced": previous}

func unequip(slot: StringName) -> ItemInstance:
	if not equipped.has(slot):
		return null
	var previous: ItemInstance = equipped[slot]
	equipped.erase(slot)
	equipment_changed.emit()
	return previous

func set_set_bonus_catalog(catalog: Dictionary) -> void:
	set_bonus_catalog = catalog.duplicate(true)
	equipment_changed.emit()

func get_active_set_counts() -> Dictionary:
	var counts: Dictionary = {}
	for instance in equipped.values():
		var definition := database.get_definition(instance.definition_id) if database != null else null
		if definition == null or definition.set_id == &"":
			continue
		var set_id := String(definition.set_id)
		counts[set_id] = int(counts.get(set_id, 0)) + 1
	return counts

func get_active_set_bonuses() -> Array[Dictionary]:
	var active: Array[Dictionary] = []
	for set_id in get_active_set_counts():
		var count := int(get_active_set_counts()[set_id])
		var tiers: Dictionary = set_bonus_catalog.get(set_id, {})
		for threshold in [2, 3, 4]:
			if count >= threshold and tiers.has(str(threshold)):
				active.append({
					"set_id": set_id,
					"pieces": threshold,
					"effects": tiers[str(threshold)].duplicate(true)
				})
	return active

func get_total_stats() -> Dictionary:
	var totals: Dictionary = {}
	for slot in equipped:
		var instance: ItemInstance = equipped[slot]
		var definition := database.get_definition(instance.definition_id) if database != null else null
		if definition == null:
			continue
		_add_stats(totals, definition.stats)
		_add_stats(totals, instance.rolled_stats)
	return totals

func _add_stats(target: Dictionary, source: Dictionary) -> void:
	for key in source:
		target[key] = float(target.get(key, 0.0)) + float(source[key])
