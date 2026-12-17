class_name TotemService
extends RefCounted

var equipped_totem: Dictionary = {}

func equip(totem: Dictionary) -> Dictionary:
	if totem.is_empty() or not str(totem.get("id", "")).begins_with("totem-"):
		return {"ok": false, "reason": "invalid_totem"}
	var previous := equipped_totem.duplicate(true)
	equipped_totem = totem.duplicate(true)
	return {"ok": true, "replaced": previous}

func unequip() -> Dictionary:
	var previous := equipped_totem.duplicate(true)
	equipped_totem.clear()
	return previous

func get_stat_modifiers() -> Dictionary:
	var result: Dictionary = {}
	for stat in equipped_totem.get("stats", {}):
		result[stat] = float(result.get(stat, 0.0)) + float(equipped_totem.stats[stat])
	return result

func get_tradeoff_text() -> String:
	return str(equipped_totem.get("con", ""))

func to_dict() -> Dictionary:
	return equipped_totem.duplicate(true)
