class_name DungeonGenerationService
extends RefCounted

static func generate(width: int, height: int, room_count: int = 8, min_room: Vector2i = Vector2i(4, 4), max_room: Vector2i = Vector2i(8, 7)) -> Dictionary:
	var floor_tiles: Dictionary = {}
	var rooms: Array[Rect2i] = []
	for index in room_count:
		var room_width := randi_range(min_room.x, max_room.x)
		var room_height := randi_range(min_room.y, max_room.y)
		var x := randi_range(1, maxi(1, width - room_width - 1))
		var y := randi_range(1, maxi(1, height - room_height - 1))
		var candidate := Rect2i(x, y, room_width, room_height)
		var overlaps := false
		for room in rooms:
			if room.grow(1).intersects(candidate):
				overlaps = true
				break
		if overlaps:
			continue
		rooms.append(candidate)
		for ty in range(candidate.position.y, candidate.end.y):
			for tx in range(candidate.position.x, candidate.end.x):
				floor_tiles[Vector2i(tx, ty)] = "floor"
		if rooms.size() > 1:
			_carve_corridor(floor_tiles, rooms[rooms.size() - 2].get_center(), candidate.get_center())
	if rooms.size() < 2:
		return {"ok": false, "reason": "not_enough_rooms"}
	return {"ok": true, "tiles": floor_tiles, "rooms": rooms, "start": rooms[0].get_center(), "exit": rooms.back().get_center()}

static func _carve_corridor(tiles: Dictionary, start: Vector2i, finish: Vector2i) -> void:
	var cursor := start
	while cursor.x != finish.x:
		tiles[cursor] = "floor"
		cursor.x += 1 if finish.x > cursor.x else -1
	while cursor.y != finish.y:
		tiles[cursor] = "floor"
		cursor.y += 1 if finish.y > cursor.y else -1
	tiles[finish] = "floor"
