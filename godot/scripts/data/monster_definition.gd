class_name MonsterDefinition
extends Resource

@export var id: StringName
@export var display_name: String
@export var biome_ids: Array[StringName] = []
@export var base_hp: int = 10
@export var base_attack: int = 2
@export var base_defense: int = 0
@export var movement_profile: StringName = &"chase"
@export var passive_ids: Array[StringName] = []
@export var skill_ids: Array[StringName] = []
@export var loot_table_id: StringName
@export var sprite_path: String
