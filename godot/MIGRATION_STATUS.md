# DGCRL Godot migration

## Goal
Rebuild the existing DGCRL game in Godot 4.4+ for both desktop and browser. The JavaScript game remains the authoritative source for existing game design and content until each system has been migrated and verified.

## Non-negotiable design contracts
- Roguelike persistence model A: run state is temporary and is discarded on a new run.
- Permanent profile persists: Codex discoveries, statistics, unlocks, and settings.
- Equipment slots remain helmet, armor, boots, accessory. Totems are a separate equipment system.
- Random loot, set equipment, independent Rare+ items, crafting-only gear, and consumables remain distinct data categories.
- Rare+ independent items must not receive a set_id or activate set bonuses.
- PC and browser builds share the same gameplay code and data.
- Keep the JavaScript implementation intact during migration; do not replace or merge it into main prematurely.

## Current baseline
- Claude ZIP contains only four files: project.godot, main.tscn, main.gd, README.md.
- It is a small playable prototype, not a complete port.
- The prototype uses one large main.gd and generated placeholder gear names; it does not contain the authoritative DGCRL item catalogue or full progression/content systems.
- Godot executable is not installed in the current build environment, so editor/runtime validation must be performed in Godot 4.4+.

## Migration sequence
1. Foundation and contracts: project settings, state ownership, save service, data resources.
2. Content extraction: import authoritative item, set, totem, crafting, consumable, class, skill, monster, boss, biome, loot-table, and Codex definitions from the JS branch.
3. Gameplay modules: turn engine, combat/status, player/class abilities, AI/passives/dodge, inventory/equipment/set bonuses, consumables, crafting.
4. World generation: rooms, corridors, floor progression, biome rules, traps, secrets, events, stairs, fog/examine.
5. Progression and profile: five-branch skill tree, Codex, statistics, unlocks, profile migration.
6. Presentation: detailed pixel art assets, animation, VFX, UI, audio.
7. Verification: automated data-contract tests, gameplay integration tests, Godot desktop export, Web export and browser QA.

## Completion rule
A feature is not marked complete merely because a data structure or placeholder exists. It must be connected to gameplay and covered by a relevant test or an explicitly recorded manual QA check.
