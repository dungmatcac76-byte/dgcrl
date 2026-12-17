class_name TrapService
extends RefCounted

static func trigger(tile: Dictionary, actor: Dictionary) -> Dictionary:
	if not bool(tile.get("trap_hidden", false)) and not bool(tile.get("trap_revealed", false)):
		return {"triggered": false}
	if bool(tile.get("trap_disarmed", false)):
		return {"triggered": false}
	var trap: Dictionary = tile.get("trap", {"type": "damage", "value": 4})
	tile["trap_triggered"] = true
	match str(trap.get("type", "damage")):
		"poison":
			CombatService.apply_status(actor, "poison", int(trap.get("duration", 3)), float(trap.get("potency", 1.0)))
		"slow":
			CombatService.apply_status(actor, "slow", int(trap.get("duration", 2)))
		_:
			actor["hp"] = maxi(0, int(actor.get("hp", 0)) - int(trap.get("value", 4)))
	return {"triggered": true, "trap": trap}

static func reveal_with_potion(tiles: Dictionary, center: Vector2i, radius: int = 4) -> Array[Vector2i]:
	var revealed: Array[Vector2i] = []
	for position in tiles:
		var tile: Dictionary = tiles[position]
		if bool(tile.get("trap_hidden", false)) and maxi(absi(position.x - center.x), absi(position.y - center.y)) <= radius:
			tile["trap_revealed"] = true
			revealed.append(position)
	return revealed

static func search_for_secrets(tiles: Dictionary, center: Vector2i, radius: int = 2) -> Array[Vector2i]:
	var found: Array[Vector2i] = []
	for position in tiles:
		var tile: Dictionary = tiles[position]
		if bool(tile.get("secret", false)) and maxi(absi(position.x - center.x), absi(position.y - center.y)) <= radius:
			tile["secret_discovered"] = true
			found.append(position)
	# Search intentionally does not reveal hidden traps.
	return found
