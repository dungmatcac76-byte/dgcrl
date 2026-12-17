# DGCRL Godot migration

## Goal
Port the current JavaScript game from `dungmatcac76-byte-basic-dungeon-crawler` into Godot 4.4+ for desktop and browser. The user-supplied Claude prototype is the playable implementation base. JavaScript remains the source of truth for gameplay and content until each system is ported and verified.

## Imported authoritative content
| Dataset | Count |
|---|---:|
| Random gear | 92 |
| Sets | 13 |
| Standalone Rare+ gear | 40 |
| Crafting-only armor | 34 |
| Totems | 18 |
| Consumable types / usable variants | 16 / 184 |
| Classes / monsters | 8 / 30 |
| Biomes / floors per biome | 4 / 10 |
| Materials / crafting recipes / curses | 46 / 39 / 24 |
| Class combo groups | 8 |
| Mini-boss / boss skill groups | 4 / 4 |

## Imported data files
- `data/items/gear_catalog.json`
- `data/items/consumables_catalog.json`
- `data/world/game_content.json`
- `data/world/boss_skill_catalog.json`
- `data/progression/skill_tree_catalog.json`
- `data/progression/class_tree_designs.json`
- `data/systems/progression_catalog.json`

Catalog source: JavaScript feature branch commit `6d5049c27661dd383dd28b7fc6fbfd79a2227de4`.

## Godot service foundations added
- Content loader and invariant audit.
- Combat resolver with dodge, critical hits, armor penetration, damage reduction, shields and shared status application.
- Monster action selection with stationary/ranged/erratic profiles and dodge support.
- 3×3 examine area; examination itself does not consume a turn.
- Five-branch skill-tree investment, class combos and class tree data.
- Set-bonus counting at 2/3/4 pieces; independent Rare+ items do not activate sets.
- Separate totem equipment service.
- Atomic crafting transaction checks, enchantment validation and weighted loot.
- Consumable use/identification service.
- Procedural room/corridor generation and explicit turn pipeline.
- Trap service separates secret search from Reveal-potion trap detection.
- Biome progression service models ten floors per biome and the floor-five mini-boss milestone.
- Boss phase/telegraph foundation and profile-backed Codex discovery.
- Roguelike Model A persistence boundary: run state resets; profile data persists.

## Claude prototype baseline
The supplied ZIP contains `project.godot`, `main.tscn`, `main.gd` and `README.md`. It is an early playable prototype with eight selectable classes, a small procedural map, three sample monster types, five simple potion types, four gear slots and generated placeholder gear. The placeholder generator is not authoritative and must be replaced by imported catalogs.

## Remaining integration work
The new catalogs and service modules are not all connected to the playable prototype yet. Still required:
1. Wire the imported JSON catalogs into the prototype and replace placeholder class/monster/gear/potion data.
2. Port full JavaScript combat and monster behavior, boss phase mechanics and all passives/skills.
3. Integrate complete skill-tree progression, inventory, equipment, set bonuses, totems, loot and consumables.
4. Port all biome/floor generation, rooms, events, traps, secrets, search and examine interactions.
5. Integrate crafting, enchanting, curses, materials, shops, Codex and Model A profile persistence.
6. Port detailed pixel art, animation, VFX, HUD and sound.
7. Run data audits, Godot 4.4 desktop tests, Web export and browser QA.

## Verification
- Authoritative source counts were checked during extraction.
- Static review only for new GDScript services.
- Godot executable is unavailable in the current environment; no Godot parser, editor, desktop runtime or Web export test has been run.
- Do not mark migration complete until integration and runtime QA pass.
