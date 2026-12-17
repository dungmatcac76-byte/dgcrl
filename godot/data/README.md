# Godot data catalog contract

The current JavaScript feature branch is the authoritative source for migrated content. JSON files are exported with stable IDs and source branch/commit metadata. Do not regenerate item names or balance values from the Claude prototype's placeholder gear generator.

## Imported catalogs

- `items/gear_catalog.json`: root object containing rarity/slot/theme definitions, 92 random-loot gear items, 13 set definitions with 2/3/4-piece effects, 34 crafting-only armor definitions, 18 totems and gear loot tables.
- `items/consumables_catalog.json`: 16 consumable types, 184 usable item variants and six source loot tables.
- `world/game_content.json`: eight classes, 30 monsters, four biome definitions with ten named floors each, gods, wares and event definitions.
- `world/boss_skill_catalog.json`: mini-boss and boss skill/telegraph definitions.
- `progression/skill_tree_catalog.json`: five branch effects, class flavor and class-specific skill combos.
- `progression/class_tree_designs.json`: named class tree nodes, build titles, mercenaries and equipment synergy definitions.
- `systems/progression_catalog.json`: stat rules, materials, recipes, enchantment ranges and curses.

## Invariants

- Random gear loot: exactly 92 definitions.
- Set gear: 13 sets, 4 pieces each (helmet, armor, boots, accessory).
- Independent Rare+ gear: 40 definitions; no `setId` and no set bonuses.
- Totems: 18 definitions; separate from the four regular equipment slots.
- Crafting-only armor: 34 definitions; never enters random loot or set bonuses.
- A gear item cannot be both random-loot and crafting-only.
- Consumables and materials are not equipable.
- Never reuse display names as IDs. IDs are permanent machine identifiers.
- Preserve source effect payloads; unmapped fields must be retained and reported rather than silently discarded.

The catalog loader validates expected counts and key invariants. Full gameplay integration and runtime QA remain separate completion gates.
