class_name TurnEngine
extends RefCounted

signal turn_advanced(turn_number: int)

func resolve_player_action(run: Dictionary, action: Callable) -> Dictionary:
	if bool(run.get("is_finished", false)):
		return {"ok": false, "reason": "run_finished"}
	var action_result: Variant = action.call()
	if typeof(action_result) == TYPE_DICTIONARY and not bool(action_result.get("ok", true)):
		return action_result
	if typeof(action_result) == TYPE_DICTIONARY and not bool(action_result.get("consumes_turn", true)):
		return action_result
	run["turn"] = int(run.get("turn", 0)) + 1
	_tick_statuses(run)
	_resolve_monster_phase(run)
	_tick_hunger(run)
	turn_advanced.emit(int(run.turn))
	return {"ok": true, "turn": int(run.turn), "action": action_result}

func _tick_statuses(run: Dictionary) -> void:
	var actors: Array = [run.get("hero", {})]
	actors.append_array(run.get("monsters", []))
	for actor in actors:
		var statuses: Dictionary = actor.get("statuses", {})
		for status_id in statuses.keys():
			var status: Dictionary = statuses[status_id]
			status["duration"] = int(status.get("duration", 0)) - 1
			if status.duration <= 0:
				statuses.erase(status_id)
			else:
				statuses[status_id] = status
		actor["statuses"] = statuses

func _resolve_monster_phase(run: Dictionary) -> void:
	# Monster-specific action selection is delegated to MonsterAIService.
	# The scene/controller applies returned actions to its tile map and combat state.
	run["monster_phase_pending"] = true

func _tick_hunger(run: Dictionary) -> void:
	var hero: Dictionary = run.get("hero", {})
	if not hero.has("hunger"):
		return
	hero["hunger"] = maxi(0, int(hero.hunger) - 1)
	if int(hero.hunger) == 0:
		hero["hp"] = maxi(0, int(hero.hp) - 1)
	run["hero"] = hero
