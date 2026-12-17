class_name EventService
extends RefCounted

const TURN_FREE_EVENTS := [&"examine", &"open_codex", &"close_panel"]
const TURN_COST_EVENTS := [&"chest", &"merchant", &"blacksmith", &"enchanter", &"spring", &"statue", &"sacrifice", &"mercenary"]

static func classify_event(event_id: StringName) -> Dictionary:
	if event_id in TURN_FREE_EVENTS:
		return {"known": true, "consumes_turn": false}
	if event_id in TURN_COST_EVENTS:
		return {"known": true, "consumes_turn": true}
	return {"known": false, "consumes_turn": false}

static func validate_event(event_data: Dictionary) -> Dictionary:
	var event_id := StringName(str(event_data.get("id", "")))
	if event_id == &"":
		return {"ok": false, "reason": "missing_event_id"}
	var classification := classify_event(event_id)
	if not classification.known:
		return {"ok": false, "reason": "unknown_event"}
	return {"ok": true, "consumes_turn": classification.consumes_turn}
