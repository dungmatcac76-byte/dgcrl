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
	var magnitude := float(item.get("magnitude", item.get("effect", 1.0)))
	var potency := float(item.get("potency", 1.0))
	match type_id:
		"heal":
			hero["hp"] = mini(int(hero.get("max_hp", 1)), int(hero.get("hp", 1)) + ceili(float(hero.get("max_hp", 1)) * minf(0.9, magnitude)))
		"poison":
			statuses["poison"] = {"duration": mini(9, ceili(magnitude)), "potency": potency}
			hero["hp"] = maxi(1, int(hero.get("hp", 1)) - maxi(1, ceili(potency)))
		"fire":
			statuses["burn"] = {"duration": 3, "potency": 1.0}
			hero["hidden"] = false
		"stun":
			statuses["stun"] = {"duration": 2, "potency": 1.0}
		"smoke":
			statuses["blind"] = {"duration": 4, "potency": 1.0}
		"revive":
			if bool(hero.get("revive_charge", false)):
				return {"ok": false, "reason": "revive_already_active", "consumes_turn": false}
			hero["revive_charge"] = true
		"antidote":
			statuses.erase("poison")
		"purge":
			for status_id in ["poison", "burn", "blind", "sticky", "slow", "stun"]:
				statuses.erase(status_id)
		"cleanse":
			for status_id in ["poison", "burn", "blind"]:
				statuses.erase(status_id)
			hero["hp"] = mini(int(hero.get("max_hp", 1)), int(hero.get("hp", 1)) + ceili(float(hero.get("max_hp", 1)) * minf(0.25, 0.06 * potency)))
		"ward":
			hero["shield"] = int(hero.get("shield", 0)) + ceili(magnitude)
			statuses["shielded"] = {"duration": 3 + floori(potency), "potency": magnitude}
		"scout":
			run["scout_reveal"] = {"center": run.get("player_position", Vector2i.ZERO), "radius": 4, "turns": 6 + ceili(potency)}
		"reveal":
			var traps: Array = run.get("traps", [])
			var revealed := 0
			var center: Vector2i = run.get("player_position", Vector2i.ZERO)
			for trap in traps:
				var position: Vector2i = trap.get("position", Vector2i.ZERO)
				if not bool(trap.get("revealed", false)) and maxi(absi(position.x - center.x), absi(position.y - center.y)) <= maxi(3, ceili(magnitude)):
					trap["revealed"] = true
					revealed += 1
			run["traps"] = traps
			run["last_reveal_count"] = revealed
		"ration":
			hero["hunger"] = mini(100, int(hero.get("hunger", 0)) + ceili(magnitude))
		"torch":
			run["torch_turns"] = maxi(int(run.get("torch_turns", 0)), ceili(magnitude))
		"identify":
			run["identify_charges"] = int(run.get("identify_charges", 0)) + 1
		"key":
			return {"ok": false, "reason": "key_requires_locked_target", "consumes_turn": false}
		_:
			return {"ok": false, "reason": "unsupported_consumable_type", "type": type_id, "consumes_turn": false}
	hero["statuses"] = statuses
	run["hero"] = hero
	identify_type(run, type_id)
	return {"ok": true, "consumes_turn": true, "identified": type_id}

static func throw_at(run: Dictionary, item: Dictionary, target: Vector2i, enemies: Array, tiles: Dictionary) -> Dictionary:
	var type_id := str(item.get("type", ""))
	var magnitude := float(item.get("magnitude", 1.0))
	var affected: Array = []
	var radius := 1
	if type_id == "stun":
		radius = 2
	for enemy in enemies:
		var position: Vector2i = enemy.get("position", Vector2i.ZERO)
		if maxi(absi(position.x - target.x), absi(position.y - target.y)) > radius or int(enemy.get("hp", 0)) <= 0:
			continue
		match type_id:
			"fire":
				enemy["burn"] = maxi(int(enemy.get("burn", 0)), mini(6, ceili(magnitude)))
				enemy["hp"] = maxi(0, int(enemy.get("hp", 0)) - maxi(1, ceili(magnitude * 1.6) - int(enemy.get("def", 0))))
			"poison":
				enemy["poison"] = maxi(int(enemy.get("poison", 0)), mini(9, ceili(magnitude)))
			"stun":
				enemy["stun"] = maxi(int(enemy.get("stun", 0)), mini(5, ceili(magnitude)))
				enemy["hp"] = maxi(0, int(enemy.get("hp", 0)) - maxi(1, ceili(magnitude * 1.5) - int(enemy.get("def", 0))))
			_:
				continue
		affected.append(enemy)
	if type_id not in ["fire", "poison", "stun", "smoke", "scout", "reveal"]:
		return {"ok": false, "reason": "unsupported_throw_type"}
	if type_id == "smoke":
		var hero: Dictionary = run.get("hero", {})
		var statuses: Dictionary = hero.get("statuses", {})
		statuses["invisible"] = {"duration": mini(8, ceili(magnitude)), "potency": 1.0}
		hero["statuses"] = statuses
		run["hero"] = hero
	elif type_id == "scout":
		run["scout_reveal"] = {"center": target, "radius": 4, "turns": 6 + ceili(float(item.get("potency", 1.0)))}
	elif type_id == "reveal":
		var traps: Array = run.get("traps", [])
		for trap in traps:
			var position: Vector2i = trap.get("position", Vector2i.ZERO)
			if maxi(absi(position.x - target.x), absi(position.y - target.y)) <= maxi(3, ceili(magnitude)):
				trap["revealed"] = true
		run["traps"] = traps
	return {"ok": true, "consumes_turn": true, "affected": affected.size(), "identified": type_id}
