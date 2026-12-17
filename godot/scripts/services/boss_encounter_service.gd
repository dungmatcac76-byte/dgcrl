class_name BossEncounterService
extends RefCounted

var mini_boss_skills: Dictionary = {}
var boss_skills: Dictionary = {}

func load_catalog(data: Dictionary) -> void:
	mini_boss_skills = data.get("mini_boss_skills", {})
	boss_skills = data.get("boss_skills", {})

func update_phase(boss: Dictionary) -> int:
	var hp_ratio := float(boss.get("hp", 1)) / maxf(1.0, float(boss.get("max_hp", 1)))
	var phase := 1 if hp_ratio > 0.66 else 2 if hp_ratio > 0.33 else 3
	boss["phase"] = phase
	return phase

func choose_telegraph(boss: Dictionary, is_miniboss: bool = false) -> Dictionary:
	var catalog := mini_boss_skills if is_miniboss else boss_skills
	var boss_id := str(boss.get("id", ""))
	var skills: Array = catalog.get(boss_id, catalog.get("default", []))
	if skills.is_empty():
		return {}
	var phase := update_phase(boss)
	var eligible := skills.filter(func(skill: Dictionary) -> bool:
		return int(skill.get("phase", 1)) <= phase
	)
	if eligible.is_empty():
		eligible = skills
	var selected: Dictionary = eligible.pick_random()
	boss["telegraph"] = selected.duplicate(true)
	return selected
