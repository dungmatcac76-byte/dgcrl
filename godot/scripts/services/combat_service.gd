class_name CombatService
extends RefCounted

static func roll_dodge(defender: Dictionary, attacker: Dictionary = {}) -> bool:
	var dodge := float(defender.get("dodge", 0.0))
	var accuracy := float(attacker.get("accuracy", 0.0))
	var chance := clampf((dodge - accuracy) / 100.0, 0.0, 0.75)
	return randf() < chance

static func calculate_damage(attacker: Dictionary, defender: Dictionary, options: Dictionary = {}) -> Dictionary:
	if roll_dodge(defender, attacker):
		return {"hit": false, "dodged": true, "damage": 0, "critical": false}
	var base := maxf(0.0, float(attacker.get("atk", 0.0)))
	var multiplier := maxf(0.0, float(options.get("multiplier", 1.0)))
	var penetration := maxf(0.0, float(attacker.get("armor_penetration", 0.0)))
	var defense := maxf(0.0, float(defender.get("def", 0.0)) - penetration)
	var critical := randf() < clampf(float(attacker.get("crit", 0.0)) / 100.0, 0.0, 0.75)
	var crit_multiplier := maxf(1.0, float(attacker.get("crit_damage", 1.6))) if critical else 1.0
	var raw := base * multiplier * crit_multiplier
	var reduced := maxf(1.0, raw - defense)
	var reduction := clampf(float(defender.get("damage_reduction", 0.0)), 0.0, 0.85)
	var damage := maxi(1, roundi(reduced * (1.0 - reduction)))
	return {"hit": true, "dodged": false, "damage": damage, "critical": critical}

static func apply_status(target: Dictionary, status_id: String, duration: int, potency: float = 1.0) -> void:
	if duration <= 0:
		return
	var statuses: Dictionary = target.get("statuses", {})
	var current: Dictionary = statuses.get(status_id, {"duration": 0, "potency": 0.0})
	current["duration"] = maxi(int(current.get("duration", 0)), duration)
	current["potency"] = maxf(float(current.get("potency", 0.0)), potency)
	statuses[status_id] = current
	target["statuses"] = statuses

static func apply_damage(target: Dictionary, damage: int) -> Dictionary:
	var shield := maxi(0, int(target.get("shield", 0)))
	var absorbed := mini(shield, maxi(0, damage))
	target["shield"] = shield - absorbed
	var hp_damage := maxi(0, damage - absorbed)
	target["hp"] = maxi(0, int(target.get("hp", 0)) - hp_damage)
	return {"absorbed": absorbed, "hp_damage": hp_damage, "defeated": int(target.get("hp", 0)) <= 0}

static func apply_status(target: Dictionary, status_id: String, duration: int, potency: float = 1.0) -> void:
	if duration <= 0:
		return
	var statuses: Dictionary = target.get("statuses", {})
	var current: Dictionary = statuses.get(status_id, {"duration": 0, "potency": 0.0})
	current["duration"] = maxi(int(current.get("duration", 0)), duration)
	current["potency"] = maxf(float(current.get("potency", 0.0)), potency)
	statuses[status_id] = current
	target["statuses"] = statuses
