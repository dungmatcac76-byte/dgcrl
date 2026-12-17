# DGCRL Godot migration

## Goal
Port the current JavaScript branch `dungmatcac76-byte-basic-dungeon-crawler` into Godot 4.4+ for desktop and browser. The JavaScript branch is the authoritative gameplay/content reference. The Claude prototype supplied as `dgcrl-godot-dot4.zip` is the implementation base, not an alternate design specification.

## Source of truth
- JavaScript source branch: `dungmatcac76-byte-basic-dungeon-crawler`.
- Source commit imported in the current catalogs: `4957bd7da5903354eb280a5d5bb1ff784d715b8f`.
- Current project contract: 92 random gear items, 13 sets, 40 standalone Rare+ pieces, 18 totems, 34 crafting-only armor definitions.
- The old 512-item README is obsolete and has been replaced on the JavaScript branch and synchronized to this migration branch.

## Imported authoritative content
| Dataset | Imported count |
|---|---:|
| Random gear | 92 |
| Set definitions | 13 |
| Crafting-only armor | 34 |
| Totems | 18 |
| Usable item variants | 184 |
| Consumable types | 16 |
| Classes | 8 |
| Monsters | 30 |
| Biomes | 4 |
| Floors per biome | 10 |
| Materials | 46 |
| Crafting recipes | 39 |
| Curses | 24 |
| Class combo groups | 8 |

Data files:
- `data/items/gear_catalog.json`
- `data/items/consumables_catalog.json`
- `data/world/game_content.json`
- `data/progression/skill_tree_catalog.json`
- `data/systems/progression_catalog.json`

## Godot modules added
- Content loader and invariant audit.
- Combat resolver with dodge, crit, armor penetration, damage reduction and shield absorption.
- Monster action selector with stationary/ranged/erratic profiles and dodge support.
- 3×3 examine-area contract; examination itself does not consume a turn.
- Five-branch skill-tree investment and class-combo evaluation.
- Atomic crafting transaction checks.
- Source-aware weighted loot selection.
- Consumable drink/identification service.
- Procedural room/corridor generator.
- Explicit turn-resolution pipeline and separate profile/run state.

## Claude prototype baseline
The supplied ZIP contains `project.godot`, `main.tscn`, `main.gd` and `README.md`. Its `main.gd` is a playable early prototype with eight selectable classes, a small procedural map, three placeholder monster types, five simple potion types, four gear slots and generated placeholder gear. It is not the full JavaScript game and its gear generator is not authoritative. Continue extending this codebase; do not use its placeholder content as the final catalog.

## Remaining integration work
The imported datasets and service modules are not yet all connected to the Claude prototype's scene/controller. The following still require implementation and verification:
1. Wire all imported content into the playable controller and replace placeholder classes/monsters/gear/potions.
2. Port full JavaScript combat, all monster passives/skills/dodge behavior, boss phases/telegraphs and the complete turn pipeline.
3. Port the 5-branch class-specific skill trees, combos and respec flow.
4. Port the full biome/floor generation, floor-5 mini-boss milestone, boss-specific skills, events, hidden rooms, traps, search and 3×3 examine interaction.
5. Port all consumable actions, quick slots, unidentified potion rules, loot tables, inventory, totems and set bonuses.
6. Port crafting, enchanting, curses, materials, shops, events, Grand Codex and Model A profile persistence.
7. Replace placeholder visuals with the detailed pixel-art assets, animation, VFX, HUD and sound from the current game design.
8. Run automated data audits, Godot 4.4 desktop tests, Web export and browser QA.

## Verification status
- Content source counts were extracted from the JavaScript branch and checked before upload.
- Static source review only for the new GDScript modules.
- Godot executable is unavailable in the current environment; no Godot parser, editor, desktop runtime or Web export test has been run.
- Do not mark the migration complete until the remaining integration work and runtime QA are actually finished.
