class_name ExamineService
extends RefCounted

const EXAMINE_RADIUS := 1
const HIGHLIGHT_COLOR := Color(0.15, 0.65, 1.0, 0.28)

static func get_area(center: Vector2i, explored: Dictionary) -> Array[Vector2i]:
	var cells: Array[Vector2i] = []
	for y in range(center.y - EXAMINE_RADIUS, center.y + EXAMINE_RADIUS + 1):
		for x in range(center.x - EXAMINE_RADIUS, center.x + EXAMINE_RADIUS + 1):
			var cell := Vector2i(x, y)
			if explored.has(cell):
				cells.append(cell)
	return cells

static func describe(cell: Vector2i, player_position: Vector2i, tile_data: Dictionary, entity_data: Dictionary) -> String:
	if cell == player_position:
		return "Vị trí của bạn."
	if entity_data.has(cell):
		var entity: Dictionary = entity_data[cell]
		return str(entity.get("name", "Thực thể")) + " · HP " + str(entity.get("hp", "?"))
	if not tile_data.has(cell):
		return "Khu vực chưa được khám phá."
	var raw_tile: Variant = tile_data[cell]
	var tile: Dictionary = raw_tile if raw_tile is Dictionary else {"type": str(raw_tile)}
	if bool(tile.get("trap_hidden", false)):
		return "Nền đất có dấu hiệu bất thường, nhưng chưa thể xác định."
	if bool(tile.get("secret", false)):
		return "Bức tường có dấu hiệu khác thường."
	return str(tile.get("description", "Nền địa hình bình thường."))

static func consumes_turn() -> bool:
	return false

