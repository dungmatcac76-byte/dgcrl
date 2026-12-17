class_name MonsterAIService
extends RefCounted

static func choose_action(monster: Dictionary, player: Dictionary, occupied: Dictionary, walkable: Dictionary) -> Dictionary:
	if int(monster.get("hp", 0)) <= 0:
		return {"type": "none"}
	if int(monster.get("statuses", {}).get("stun", {}).get("duration", 0)) > 0:
		return {"type": "skip", "reason": "stunned"}
	var from: Vector2i = monster.get("position", Vector2i.ZERO)
	var to: Vector2i = player.get("position", Vector2i.ZERO)
	var distance := maxi(absi(from.x - to.x), absi(from.y - to.y))
	if bool(monster.get("stationary", false)):
		if bool(monster.get("ranged", false)) and distance <= int(monster.get("ranged", 1)):
			return {"type": "ranged_attack", "target": to}
		return {"type": "wait"}
	if distance <= 1:
		return {"type": "melee_attack", "target": to}
	if bool(monster.get("ranged", false)) and distance <= int(monster.get("ranged", 1)):
		return {"type": "ranged_attack", "target": to}
	var candidates: Array[Vector2i] = []
	for direction in [Vector2i.UP, Vector2i.RIGHT, Vector2i.DOWN, Vector2i.LEFT]:
		var next: Vector2i = from + direction
		if not walkable.has(next) or occupied.has(next) or next == to:
			continue
		candidates.append(next)
	if candidates.is_empty():
		return {"type": "wait"}
	candidates.sort_custom(func(a: Vector2i, b: Vector2i) -> bool:
		return maxi(absi(a.x - to.x), absi(a.y - to.y)) < maxi(absi(b.x - to.x), absi(b.y - to.y))
	)
	if bool(monster.get("erratic", false)) and randf() < 0.35:
		return {"type": "move", "position": candidates.pick_random()}
	return {"type": "move", "position": candidates[0]}

static func roll_dodge(monster: Dictionary, accuracy: float = 0.0) -> bool:
	var chance := clampf((float(monster.get("dodge", 0.0)) - accuracy) / 100.0, 0.0, 0.75)
	return randf() < chance
