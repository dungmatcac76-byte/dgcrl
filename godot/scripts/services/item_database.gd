class_name ItemDatabase
extends RefCounted

var definitions: Dictionary = {}

func load_json_catalog(path: String) -> Dictionary:
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		return {"ok": false, "errors": ["Cannot open item catalog: " + path]}
	var parsed: Variant = JSON.parse_string(file.get_as_text())
	if typeof(parsed) == TYPE_ARRAY:
		return load_entries(parsed)
	if typeof(parsed) == TYPE_DICTIONARY:
		var entries: Array = []
		_append_catalog_entries(entries, parsed.get("random_loot", []))
		_append_catalog_entries(entries, parsed.get("crafting_only", []))
		_append_catalog_entries(entries, parsed.get("totems", []), "totem")
		return load_entries(entries)
	return {"ok": false, "errors": ["Unsupported item catalog root: " + path]}

func load_authoritative_gear(catalog: Dictionary) -> Dictionary:
	var entries: Array = []
	_append_catalog_entries(entries, catalog.get("random_loot", []))
	_append_catalog_entries(entries, catalog.get("crafting_only", []))
	_append_catalog_entries(entries, catalog.get("totems", []), "totem")
	return load_entries(entries)

func _append_catalog_entries(target: Array, source: Variant, fallback_slot: String = "") -> void:
	if not source is Array:
		return
	for raw in source:
		if fallback_slot != "" and raw is Dictionary and not raw.has("slot") and not raw.has("category"):
			var normalized: Dictionary = raw.duplicate(true)
			normalized["slot"] = fallback_slot
			target.append(normalized)
		else:
			target.append(raw)

func load_entries(entries: Array) -> Dictionary:
	var next: Dictionary = {}
	var errors: Array[String] = []
	for index in entries.size():
		var raw: Variant = entries[index]
		if typeof(raw) != TYPE_DICTIONARY:
			errors.append("Entry %d is not an object." % index)
			continue
		var row: Dictionary = raw
		var item_id := StringName(str(row.get("id", "")))
		if item_id == &"":
			errors.append("Entry %d has no id." % index)
			continue
		if next.has(item_id):
			errors.append("Duplicate item id: " + String(item_id))
			continue
		var slot := str(row.get("slot", row.get("category", "")))
		var rarity := str(row.get("rarity", "common"))
		if slot not in ["helmet", "armor", "boots", "accessory", "totem", "consumable", "material"]:
			errors.append("Invalid slot/category for " + String(item_id))
			continue
		if rarity not in ["common", "uncommon", "rare", "legend", "mythic", "none"]:
			errors.append("Invalid rarity for " + String(item_id))
			continue
		var definition := ItemDefinition.new()
		definition.id = item_id
		definition.display_name = str(row.get("name", item_id))
		definition.category = slot
		definition.rarity = rarity if rarity != "none" else "common"
		definition.description = str(row.get("description", ""))
		definition.stats = row.get("stats", {}).duplicate(true)
		definition.passive_effects = row.get("passive_effects", row.get("passiveEffects", [])).duplicate(true)
		definition.set_id = StringName(str(row.get("set_id", row.get("setId", ""))))
		definition.random_loot = bool(row.get("random_loot", row.get("randomLoot", false)))
		definition.crafting_only = bool(row.get("crafting_only", row.get("craftedOnly", false)))
		definition.icon_path = str(row.get("icon_path", row.get("iconPath", "")))
		definition.visual_profile = StringName(str(row.get("visual_profile", row.get("model", ""))))
		if definition.rarity in ["rare", "legend", "mythic"] and definition.set_id != &"":
			errors.append("Rare+ standalone item must not have set_id: " + String(item_id))
			continue
		if definition.random_loot and definition.crafting_only:
			errors.append("Item cannot be both random loot and crafting-only: " + String(item_id))
			continue
		next[item_id] = definition
	if not errors.is_empty():
		return {"ok": false, "errors": errors}
	definitions = next
	return {"ok": true, "count": definitions.size(), "errors": []}

func get_definition(item_id: StringName) -> ItemDefinition:
	return definitions.get(item_id) as ItemDefinition

func all_definitions() -> Array[ItemDefinition]:
	var result: Array[ItemDefinition] = []
	for value in definitions.values():
		result.append(value as ItemDefinition)
	return result

