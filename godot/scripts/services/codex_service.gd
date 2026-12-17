class_name CodexService
extends RefCounted

static func discover(category: String, entry_id: String) -> bool:
	var codex: Dictionary = SaveService.profile.get("codex", {})
	if not codex.has(category) or entry_id.is_empty():
		return false
	var entries: Array = codex[category]
	if entry_id in entries:
		return false
	entries.append(entry_id)
	entries.sort()
	codex[category] = entries
	SaveService.profile["codex"] = codex
	SaveService.save_profile()
	return true

static func has_discovered(category: String, entry_id: String) -> bool:
	var codex: Dictionary = SaveService.profile.get("codex", {})
	return entry_id in codex.get(category, [])
