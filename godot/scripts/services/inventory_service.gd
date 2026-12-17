class_name InventoryService
extends RefCounted

signal inventory_changed

var max_slots: int = 24
var stacks: Array[Dictionary] = []

func add_stack(item_id: StringName, quantity: int = 1, max_stack: int = 99) -> Dictionary:
	if item_id == &"" or quantity <= 0:
		return {"ok": false, "added": 0, "reason": "invalid_input"}
	var remaining := quantity
	for stack in stacks:
		if StringName(stack.get("item_id", "")) != item_id:
			continue
		var room := maxi(0, max_stack - int(stack.get("quantity", 0)))
		var moved := mini(room, remaining)
		stack["quantity"] = int(stack.get("quantity", 0)) + moved
		remaining -= moved
		if remaining == 0:
			inventory_changed.emit()
			return {"ok": true, "added": quantity, "overflow": 0}
	while remaining > 0 and stacks.size() < max_slots:
		var moved := mini(max_stack, remaining)
		stacks.append({"item_id": String(item_id), "quantity": moved})
		remaining -= moved
	inventory_changed.emit()
	return {"ok": remaining == 0, "added": quantity - remaining, "overflow": remaining}

func remove_stack(item_id: StringName, quantity: int = 1) -> bool:
	if quantity <= 0 or count(item_id) < quantity:
		return false
	var remaining := quantity
	for index in range(stacks.size() - 1, -1, -1):
		if StringName(stacks[index].get("item_id", "")) != item_id:
			continue
		var moved := mini(int(stacks[index].quantity), remaining)
		stacks[index].quantity = int(stacks[index].quantity) - moved
		remaining -= moved
		if int(stacks[index].quantity) <= 0:
			stacks.remove_at(index)
		if remaining == 0:
			break
	inventory_changed.emit()
	return true

func count(item_id: StringName) -> int:
	var total := 0
	for stack in stacks:
		if StringName(stack.get("item_id", "")) == item_id:
			total += int(stack.get("quantity", 0))
	return total

func has_space_for(item_id: StringName, quantity: int = 1, max_stack: int = 99) -> bool:
	if quantity <= 0:
		return true
	var capacity := 0
	for stack in stacks:
		if StringName(stack.get("item_id", "")) == item_id:
			capacity += maxi(0, max_stack - int(stack.get("quantity", 0)))
	return capacity + maxi(0, max_slots - stacks.size()) * max_stack >= quantity

func to_dict() -> Dictionary:
	return {"max_slots": max_slots, "stacks": stacks.duplicate(true)}

func load_dict(data: Dictionary) -> void:
	max_slots = clampi(int(data.get("max_slots", 24)), 1, 200)
	stacks.clear()
	for raw in data.get("stacks", []):
		if typeof(raw) != TYPE_DICTIONARY:
			continue
		var item_id := str(raw.get("item_id", ""))
		var quantity := int(raw.get("quantity", 0))
		if not item_id.is_empty() and quantity > 0:
			stacks.append({"item_id": item_id, "quantity": quantity})
	stacks.resize(mini(stacks.size(), max_slots))
	inventory_changed.emit()
