class_name SetBonusService
extends RefCounted

static func count_equipped_sets(equipped_items: Array) -> Dictionary:
	var counts: Dictionary = {}
	for item in equipped_items:
		var set_id := str(item.get("setId", item.get("set_id", "")))
		if set_id.is_empty():
			continue
		counts[set_id] = int(counts.get(set_id, 0)) + 1
	return counts

static func active_bonuses(equipped_items: Array, set_catalog: Array) -> Array[Dictionary]:
	var counts := count_equipped_sets(equipped_items)
	var result: Array[Dictionary] = []
	for set in set_catalog:
		var set_id := str(set.get("id", ""))
		var count := int(counts.get(set_id, 0))
		if count <= 0:
			continue
		var tiers: Array = set.get("bonuses", [])
		for threshold in range(2, 5):
			if count >= threshold and threshold - 1 < tiers.size():
				result.append({"set_id": set_id, "pieces": threshold, "effects": tiers[threshold - 1].duplicate(true)})
	return result
