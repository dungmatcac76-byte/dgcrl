class_name ItemDatabase
extends RefCounted

var definitions: Dictionary = {}

func load_json_catalog(path: String) -> Dictionary:
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		return {"ok": false, "errors": ["Cannot open item catalog: " + path]}
	var parsed: Variant = JSON.parse_string(file.get_as_text())
	if typeof(parsed) != TYPE_ARRAY:
		return {"ok": false, "errors": ["Item catalog root must be an array."]}
	var next: Dictionary = {}
	var errors: Array[String] = []
	for index in parsed.size():
		var row: Variant = parsed[index]
		if typeof(row) != TYPE_DICTIONARY:
			errors.append("Entry %d is not an object." % index)
			continue
		var item_id := StringName(str(row.get("id", "")))
		if item_id == &"":
			errors.append("Entry %d has no id." % index)
			continue
		if next.has(item_id):
			errors.append("Duplicate item id: " + String(item_id))
			continue
		var slot := str(row.get("slot", ""))
		var rarity := str(row.get("rarity", ""))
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
		definition.passive_effects = row.get("passive_effects", []).duplicate(true)
		definition.set_id = StringName(str(row.get("set_id", "")))
		definition.random_loot = bool(row.get("random_loot", false))
		definition.crafting_only = bool(row.get("crafting_only", false))
		definition.icon_path = str(row.get("icon_path", ""))
		definition.visual_profile = StringName(str(row.get("visual_profile", "")))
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
