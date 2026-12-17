class_name ItemDefinition
extends Resource

@export var id: StringName
@export var display_name: String
@export_enum("helmet", "armor", "boots", "accessory", "totem", "consumable", "material") var category: String = "armor"
@export_enum("common", "uncommon", "rare", "legendary", "mythic") var rarity: String = "common"
@export var description: String
@export var stats: Dictionary = {}
@export var passive_effects: Array[Dictionary] = []
@export var set_id: StringName
@export var random_loot: bool = false
@export var crafting_only: bool = false
@export var icon_path: String
@export var visual_profile: StringName
