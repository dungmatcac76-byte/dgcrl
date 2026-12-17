class_name CraftingService
extends RefCounted

static func can_craft(recipe: Dictionary, depth: int, gold: int, materials: Dictionary) -> Dictionary:
	if depth < int(recipe.get("requiredDepth", 1)):
		return {"ok": false, "reason": "depth_locked"}
	if gold < int(recipe.get("gold", 0)):
		return {"ok": false, "reason": "not_enough_gold"}
	for material_id in recipe.get("materials", {}):
		if int(materials.get(material_id, 0)) < int(recipe.materials[material_id]):
			return {"ok": false, "reason": "missing_material", "material_id": material_id}
	return {"ok": true, "reason": ""}

static func craft(recipe: Dictionary, run: Dictionary) -> Dictionary:
	var check := can_craft(recipe, int(run.get("depth", 1)), int(run.get("gold", 0)), run.get("materials", {}))
	if not check.ok:
		return check
	# Validate everything first; mutate only after the transaction is known to succeed.
	run["gold"] = int(run.gold) - int(recipe.get("gold", 0))
	var materials: Dictionary = run.get("materials", {})
	for material_id in recipe.get("materials", {}):
		materials[material_id] = int(materials.get(material_id, 0)) - int(recipe.materials[material_id])
	run["materials"] = materials
	var crafted: Array = run.get("crafted_items", [])
	crafted.append(str(recipe.get("resultItemId", "")))
	run["crafted_items"] = crafted
	return {"ok": true, "item_id": str(recipe.get("resultItemId", "")), "gold_remaining": run.gold}
