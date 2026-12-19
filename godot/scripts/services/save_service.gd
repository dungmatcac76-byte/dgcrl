extends Node

const PROFILE_PATH := "user://profile.json"
const PROFILE_VERSION := 1

var profile: Dictionary = {
	"schema_version": PROFILE_VERSION,
	"codex": {"monsters": [], "items": [], "biomes": []},
	"statistics": {"runs_started": 0, "runs_won": 0, "runs_lost": 0, "deepest_floor": 0},
	"unlocks": [],
	"settings": {}
}

func _ready() -> void:
	load_profile()

func load_profile() -> void:
	if not FileAccess.file_exists(PROFILE_PATH):
		return
	var file := FileAccess.open(PROFILE_PATH, FileAccess.READ)
	if file == null:
		push_warning("DGCRL: Could not open profile save.")
		return
	var parsed: Variant = JSON.parse_string(file.get_as_text())
	if typeof(parsed) != TYPE_DICTIONARY:
		push_warning("DGCRL: Profile save is invalid; using a fresh profile.")
		return
	profile = _migrate_profile(parsed)

func save_profile() -> bool:
	profile["schema_version"] = PROFILE_VERSION
	var file := FileAccess.open(PROFILE_PATH, FileAccess.WRITE)
	if file == null:
		push_error("DGCRL: Could not write profile save.")
		return false
	file.store_string(JSON.stringify(profile, "\t"))
	return file.get_error() == OK

func record_run_started() -> void:
	profile["statistics"]["runs_started"] = int(profile["statistics"].get("runs_started", 0)) + 1
	save_profile()

func record_run_finished(won: bool, deepest_floor: int) -> void:
	var stats: Dictionary = profile["statistics"]
	var key := "runs_won" if won else "runs_lost"
	stats[key] = int(stats.get(key, 0)) + 1
	stats["deepest_floor"] = maxi(int(stats.get("deepest_floor", 0)), deepest_floor)
	save_profile()

func register_codex_entry(category: String, entry_id: String) -> void:
	if not profile["codex"].has(category):
		return
	var entries: Array = profile["codex"][category]
	if not entries.has(entry_id):
		entries.append(entry_id)
		entries.sort()
		save_profile()

func _migrate_profile(data: Dictionary) -> Dictionary:
	var migrated := profile.duplicate(true)
	var stats: Variant = data.get("statistics", {})
	if stats is Dictionary:
		for key in migrated["statistics"]:
			var value: Variant = stats.get(key, 0)
			if value is int or value is float:
				migrated["statistics"][key] = maxi(0, int(value))
	var codex: Variant = data.get("codex", {})
	if codex is Dictionary:
		for category in migrated["codex"]:
			var entries: Variant = codex.get(category, [])
			if entries is Array:
				var clean: Array = []
				for entry in entries:
					if entry is String and not clean.has(entry):
						clean.append(entry)
				clean.sort()
				migrated["codex"][category] = clean
	var settings: Variant = data.get("settings", {})
	if settings is Dictionary:
		for key in settings:
			if settings[key] is bool:
				migrated["settings"][key] = settings[key]
			elif key == "volume" and (settings[key] is int or settings[key] is float):
				migrated["settings"][key] = clampf(float(settings[key]), 0.0, 1.0)
	var unlocks: Variant = data.get("unlocks", [])
	if unlocks is Array:
		for entry in unlocks:
			if entry is String and not migrated["unlocks"].has(entry):
				migrated["unlocks"].append(entry)
	migrated["schema_version"] = PROFILE_VERSION
	return migrated

