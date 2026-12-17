# Godot data catalog contract

All runtime content is loaded from data files; do not hard-code item names or balance values in gameplay scripts.

## Item catalog

Expected file: `data/items/items.json` (JSON array).

Each entry:
- `id`: stable unique identifier.
- `name`: Vietnamese display name.
- `slot`: helmet, armor, boots, accessory, totem, consumable, or material.
- `rarity`: common, uncommon, rare, legend, mythic, or none.
- `stats`: numeric stat dictionary.
- `passive_effects`: structured effect list.
- `set_id`: only for actual set pieces.
- `random_loot`: whether the item may enter the random loot pool.
- `crafting_only`: whether the item is obtained only through crafting.
- `visual_profile`: stable visual motif identifier.

## Invariants

- Random gear loot: 92 definitions.
- Set gear: 13 sets, 4 pieces each (helmet, armor, boots, accessory).
- Independent Rare+ gear: 40 definitions; these must have an empty `set_id`.
- Totems: 18 definitions; separate from the four regular equipment slots.
- Crafting-only gear: 34 definitions; never enters random loot.
- Rare+ standalone gear never activates set bonuses.
- A gear item cannot be both random-loot and crafting-only.
- Consumables and materials are not equipable.
- Never reuse display names as IDs. IDs are permanent machine identifiers.

The importer must preserve source IDs and effect payloads exactly. If a source field cannot be mapped, keep it in an `legacy_data` field and report it; do not silently discard it.
