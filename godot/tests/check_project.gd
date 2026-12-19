extends SceneTree

const ProfileService := preload("res://scripts/services/save_service.gd")
const AudioService := preload("res://scripts/services/interface_audio.gd")
const ContentDatabase := preload("res://scripts/services/content_database.gd")

var failures: Array[String] = []
var checks := 0

func _initialize() -> void:
	_check_profile()
	_check_audio()
	_check_content()
	_check_export_presets()
	if failures.is_empty():
		print("DGCRL checks passed: %d" % checks)
		quit(0)
	else:
		for failure in failures:
			printerr("FAIL: " + failure)
		printerr("DGCRL checks failed: %d/%d" % [failures.size(), checks])
		quit(1)

func expect(condition: bool, label: String) -> void:
	checks += 1
	if not condition:
		failures.append(label)

func _check_profile() -> void:
	var service := ProfileService.new()
	var migrated: Dictionary = service._migrate_profile({
		"statistics": {"runs_started": 3, "runs_lost": -4},
		"codex": {"monsters": ["slime", "slime", 5], "items": "invalid"},
		"settings": {"music_enabled": false, "volume": 1.8, "show_grid": "invalid"},
		"unlocks": ["entry", "entry", 8]
	})
	expect(migrated.statistics.runs_started == 3, "Profile preserves statistics")
	expect(migrated.statistics.runs_lost == 0, "Profile clamps negative statistics")
	expect(migrated.codex.monsters == ["slime"], "Profile removes duplicate and invalid entries")
	expect(migrated.codex.items is Array, "Profile repairs invalid category")
	expect(migrated.settings.music_enabled == false, "Profile preserves audio toggle")
	expect(is_equal_approx(float(migrated.settings.volume), 1.0), "Profile clamps volume")
	expect(not migrated.settings.has("show_grid"), "Profile ignores invalid setting")
	expect(migrated.unlocks == ["entry"], "Profile normalizes unlocks")
	service.free()

func _check_audio() -> void:
	var audio := AudioService.new()
	for track in AudioService.TRACKS:
		var stream: AudioStreamWAV = audio._make_track(AudioService.TRACKS[track])
		expect(stream.data.size() > 0, "Audio samples: " + str(track))
		expect(stream.loop_mode == AudioStreamWAV.LOOP_FORWARD, "Audio loop: " + str(track))
	audio.set_volume(0.0)
	expect(is_finite(audio.music.volume_db), "Mute volume is finite")
	audio.set_volume(1.0)
	expect(audio.music.volume_db > -13.0, "Volume changes playback level")
	audio.music.free()
	audio.effects.free()
	audio.free()

func _check_content() -> void:
	var database := ContentDatabase.new()
	var result: Dictionary = database.load_all()
	expect(bool(result.get("ok", false)), "Catalog load: " + str(result.get("errors", [])))
	if not result.get("ok", false):
		return
	expect(database.world.get("biomes", []).size() == 4, "Four biomes")
	for biome in database.world.get("biomes", []):
		expect(biome.get("floors", []).size() == 10, "Ten floors: " + str(biome.get("id", "")))
	for path in [
		"res://data/items/consumables_catalog.json",
		"res://data/items/gear_catalog.json",
		"res://data/visuals/sprites.json",
		"res://scenes/main.tscn"
	]:
		expect(FileAccess.file_exists(path), "Resource exists: " + path)

func _check_export_presets() -> void:
	var config := ConfigFile.new()
	var error := config.load("res://export_presets.cfg")
	expect(error == OK, "Export presets load")
	if error != OK:
		return
	for section in ["preset.0", "preset.1"]:
		expect(config.has_section(section), "Export section exists: " + section)
		if config.has_section(section):
			expect(str(config.get_value(section, "include_filter", "")).contains("*.json"), "JSON included: " + section)
