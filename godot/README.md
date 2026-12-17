# DGCRL Godot 4

This folder contains the Godot migration workspace. The authoritative design and content source is the JavaScript development branch `dungmatcac76-byte-basic-dungeon-crawler`; this migration must preserve its gameplay and data instead of reviving the obsolete legacy item-count README.

## Authoritative data imported
- `data/items/gear_catalog.json`: 92 random-loot gear items, 13 sets, 34 crafting-only armor definitions, 18 totems, loot tables and set effects.
- `data/items/consumables_catalog.json`: 16 consumable types, 184 usable variants and six loot-source tables.
- `data/world/game_content.json`: 8 classes, 30 monsters, four biome definitions and ten floors per biome.
- `data/world/boss_skill_catalog.json`: mini-boss and boss skill definitions.
- `data/progression/class_tree_designs.json`: class-specific tree names, build titles, mercenaries and synergies.
- `data/progression/skill_tree_catalog.json`: five-branch skill-tree effects and class-specific combo definitions.
- `data/systems/progression_catalog.json`: materials, crafting recipes, enchantment rules, stat rules and curses.

All catalogs include their source branch and source commit metadata. Use `GameContentDatabase` to load and audit them.

## Run
Open `project.godot` in Godot 4.4+. The project uses the Compatibility renderer. The current migration scene loads the catalogs and displays an invariant audit summary.

The Claude-provided early prototype `dgcrl-godot-dot4.zip` is the gameplay implementation base. It is not a completed port: its three sample monsters, five simple potion types and generated gear are placeholders and must be replaced by the imported catalog data.

## Migration modules
- `scripts/services/content_database.gd`: catalog loading and count/invariant audit.
- `scripts/services/set_bonus_service.gd`, `totem_service.gd`: set tiers and separate Totem slot.
- `scripts/services/trap_service.gd`, `boss_encounter_service.gd`, `biome_progression_service.gd`: traps, boss phases and ten-floor progression.
- `scripts/services/enchantment_service.gd`, `codex_service.gd`, `event_service.gd`: enchantment, Codex discovery and event turn-cost contracts.
- `combat_service.gd`, `monster_ai_service.gd`: combat, dodge and monster action selection.
- `examine_service.gd`: 3×3 examine area and no-turn inspection contract.
- `skill_tree_service.gd`: five branches and class combos.
- `crafting_service.gd`, `loot_service.gd`, `consumable_service.gd`: economy and item workflows.
- `dungeon_generation_service.gd`, `turn_engine.gd`: world and turn foundations.
- `services/save_service.gd` + `autoload/game_state.gd`: Roguelike Model A persistence boundary.

## Persistence contract — Model A
A new run discards floor, enemies, drops, inventory, equipment, temporary statuses and run-only progression. The permanent profile retains Codex discoveries, statistics, unlocks and settings.

## Important
The imported content datasets and service foundations are in place, but not every service is yet wired into the playable Claude prototype. Do not mark the migration complete until all gameplay/UI/assets are integrated and both desktop and Web builds pass runtime QA.
