class_name SkillTreeService
extends RefCounted

const BRANCHES := [&"str", &"agi", &"int", &"def", &"luck"]
const MAX_RANK := 10

var catalog: Dictionary = {}
var class_id: StringName = &""
var ranks: Dictionary = {"str": 0, "agi": 0, "int": 0, "def": 0, "luck": 0}
var points: int = 0

func configure(data: Dictionary, selected_class: StringName) -> void:
	catalog = data
	class_id = selected_class

func invest(branch: StringName) -> Dictionary:
	if branch not in BRANCHES:
		return {"ok": false, "reason": "invalid_branch"}
	if points <= 0:
		return {"ok": false, "reason": "no_skill_points"}
	if int(ranks.get(String(branch), 0)) >= MAX_RANK:
		return {"ok": false, "reason": "branch_maxed"}
	ranks[String(branch)] = int(ranks.get(String(branch), 0)) + 1
	points -= 1
	return {"ok": true, "rank": ranks[String(branch)], "points_left": points}

func active_combos() -> Array:
	var combos: Array = catalog.get("class_combos", {}).get(String(class_id), [])
	return combos.filter(func(combo: Dictionary) -> bool:
		for branch in combo.get("required", {}):
			if int(ranks.get(branch, 0)) < int(combo.required[branch]):
				return false
		return true
	)

func combo_damage_bonus(skill_id: String) -> float:
	var best := 0.0
	for combo in active_combos():
		if str(combo.get("skillId", "")) == skill_id:
			best = maxf(best, float(combo.get("damageBonus", 0.0)))
	return best

func respec_cost() -> int:
	var spent := 0
	for value in ranks.values():
		spent += int(value)
	return 30 + spent * 20 if spent > 0 else 0
