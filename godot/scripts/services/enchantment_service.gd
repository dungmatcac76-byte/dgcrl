class_name EnchantmentService
extends RefCounted

static func can_enchant(item: Dictionary, stat: String, catalog: Dictionary) -> bool:
	var allowed: Array = catalog.get("enchantable_stats", {}).get(str(item.get("slot", "")), [])
	if stat not in allowed:
		return false
	for existing in item.get("enchantments", []):
		if str(existing.get("stat", "")) == stat:
			return false
	return true

static func roll_enchantment(item: Dictionary, catalog: Dictionary) -> Dictionary:
	var allowed: Array = catalog.get("enchantable_stats", {}).get(str(item.get("slot", "")), [])
	var available: Array = []
	for stat in allowed:
		if can_enchant(item, str(stat), catalog):
			available.append(str(stat))
	if available.is_empty():
		return {"ok": false, "reason": "no_eligible_stat"}
	var stat: String = available.pick_random()
	var range_values: Array = catalog.get("enchant_ranges", {}).get(stat, [1, 1])
	var value := randf_range(float(range_values[0]), float(range_values[1]))
	return {"ok": true, "enchantment": {"stat": stat, "value": snappedf(value, 0.01)}}
