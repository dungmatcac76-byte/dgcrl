class_name ItemInstance
extends RefCounted

var instance_id: String
var definition_id: StringName
var rolled_stats: Dictionary = {}
var upgrade_level: int = 0
var affixes: Array[StringName] = []

func _init(p_definition_id: StringName = &"", p_instance_id: String = "") -> void:
	definition_id = p_definition_id
	instance_id = p_instance_id if not p_instance_id.is_empty() else _make_id()

func _make_id() -> String:
	return "%d-%d" % [Time.get_unix_time_from_system(), randi()]

func to_dict() -> Dictionary:
	return {
		"instance_id": instance_id,
		"definition_id": String(definition_id),
		"rolled_stats": rolled_stats.duplicate(true),
		"upgrade_level": upgrade_level,
		"affixes": affixes.map(func(value: StringName) -> String: return String(value))
	}

static func from_dict(data: Dictionary) -> ItemInstance:
	var instance := ItemInstance.new(StringName(data.get("definition_id", "")), str(data.get("instance_id", "")))
	instance.rolled_stats = data.get("rolled_stats", {}).duplicate(true)
	instance.upgrade_level = maxi(0, int(data.get("upgrade_level", 0)))
	for affix in data.get("affixes", []):
		instance.affixes.append(StringName(affix))
	return instance
