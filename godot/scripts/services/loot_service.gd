class_name LootService
extends RefCounted

static func roll_weighted(weights: Dictionary) -> String:
	var total := 0.0
	for value in weights.values():
		total += maxf(0.0, float(value))
	if total <= 0.0:
		return ""
	var roll := randf() * total
	for key in weights:
		roll -= maxf(0.0, float(weights[key]))
		if roll <= 0.0:
			return str(key)
	return str(weights.keys().back())

static func roll_gear(catalog: Dictionary, source: String, owned_ids: Array[String] = []) -> Dictionary:
	var table: Dictionary = catalog.get("loot_tables", {}).get(source, {})
	if table.is_empty() or randf() >= float(table.get("chance", 0.0)):
		return {}
	var candidates: Array = catalog.get("random_loot", []).filter(func(item: Dictionary) -> bool:
		return str(item.get("id", "")) not in owned_ids
	)
	if candidates.is_empty():
		return {}
	var rarity := roll_weighted(_rarity_weights_for_depth(int(catalog.get("depth", 1)), source))
	var matching := candidates.filter(func(item: Dictionary) -> bool:
		return str(item.get("rarity", "")) == rarity
	)
	if matching.is_empty():
		matching = candidates
	return matching.pick_random()

static func _rarity_weights_for_depth(depth: int, source: String) -> Dictionary:
	var scale := maxf(1.0, float(depth))
	if source == "boss" or source == "specialChest":
		return {"common": 10.0, "uncommon": 25.0, "rare": 35.0, "legend": minf(25.0, scale * 1.4), "mythic": minf(5.0, scale * 0.2)}
	return {"common": 55.0, "uncommon": 30.0, "rare": 12.0, "legend": minf(3.0, scale * 0.18), "mythic": minf(0.5, scale * 0.025)}
