class_name ConsumableService
extends RefCounted

static func identify_type(run: Dictionary, type_id: String) -> void:
	var known: Array = run.get("known_potions", [])
	if type_id not in known:
		known.append(type_id)
	run["known_potions"] = known

static func drink(run: Dictionary, item: Dictionary) -> Dictionary:
	var type_id := str(item.get("type", ""))
	var hero: Dictionary = run.get("hero", {})
	var statuses: Dictionary = hero.get("statuses", {})
	match type_id:
		"heal":
			hero.hp = mini(int(hero.get("max_hp", 1)), int(hero.get("hp", 1)) + roundi(float(hero.get("max_hp", 1)) * float(item.get("effect", 0.22))))
		"cleanse", "purge", "antidote":
			statuses.erase("poison")
			statuses.erase("burn")
			statuses.erase("blind")
			statuses.erase("slow")
		"ward":
			hero.shield = int(hero.get("shield", 0)) + int(item.get("effect", 4))
		"smoke":
			statuses["invisible"] = {"duration": 3, "potency": 1.0}
		"fire":
			statuses["burn"] = {"duration": 2, "potency": 1.0}
		"poison":
			statuses["poison"] = {"duration": 3, "potency": 1.0}
		"stun":
			statuses["stun"] = {"duration": 2, "potency": 1.0}
		"revive":
			hero["revive_charges"] = int(hero.get("revive_charges", 0)) + 1
		_:
			return {"ok": false, "reason": "unsupported_consumable"}
	hero["statuses"] = statuses
	run["hero"] = hero
	identify_type(run, type_id)
	return {"ok": true, "consumes_turn": true, "identified": type_id}
