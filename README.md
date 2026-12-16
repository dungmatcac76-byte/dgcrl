# AI Dungeon Final Boss

A Vietnamese pixel-art, turn-based dungeon crawler that runs directly in a browser. No dependencies or build step are needed.

## Play

Open `index.html` in a browser. From the main menu choose **Vào trận**, select one of eight classes, then start the run. Explore four biomes with four dungeons each; each biome's fourth dungeon contains its boss. Defeat all enemies and reach the gold exit to progress. Beat the final boss in dungeon 4-4 to win.

### Controls

- **WASD / arrow keys:** move one tile; movement-speed bonuses can grant an extra step. Walking into an enemy attacks it.
- **Space:** use the basic-attack card against an enemy directly ahead.
- **1 / 2:** use the selected class's two skill cards.
- **Q:** use a healing-potion card (two at the start of each run); **3 / 4 / 5:** use the consumable assigned to that quick slot.
- **E:** interact with a nearby event.
- **F:** search the eight surrounding tiles for hidden traps and secret doors; searching consumes a turn.
- **X:** enter Examine mode, then click an explored tile to inspect it without spending a turn.
- **Hunger:** actions gradually reduce satiety; eat ration items from quick slots or rest once beside a campfire. Starvation slowly drains HP.
- **X:** enter Examine mode, then click an explored tile to inspect its terrain, occupants, loot, event, or discovered trap; examining does not consume a turn.
- **R:** reveal the current map (debug/assist).
- Each level grants a skill point shown in the character panel. Open **Cây kỹ năng** when you want to spend it; the branching tree is optional and never interrupts a turn.
- Click a card or use the on-screen directional buttons on touch devices.
- Every move, attack, skill, potion, and completed event advances one turn; visible enemies act after the player.

## Game systems

- Eight class-specific pixel sprites, two active skills, and a passive with three benefits and a drawback per class.
- Four biomes (grassland, desert, library, hell), multi-room floors, unexplored fog of war, and a minimap. Floors use smaller enemy groups, with visible threat priorities and attack telegraphs to help plan target order.
- Events include treasure chests, a mail carrier, traveling merchant, blacksmith, healing spring, deity statues, sacrifice altar, and mercenary encounters.
- Hire one of five mercenaries with gold or challenge one to recruit them; a companion attacks nearby enemies each turn.
- 512 generated pixel-art equipment items across helmet, armor, boots, and accessory slots; five rarity tiers; 18 equipable totems; themed equipment sets activate synergies.
- The blacksmith can craft unlocked recipes, enhance equipment up to five times, salvage spare gear into materials, or reforge an item's primary stat. The enchanter offers random or stat-targeted enchantments and can cleanse curses; each service transaction checks and deducts its gold and materials together.
- Gear, enchantments, curses, and set bonuses feed a capped stat pipeline for combat, elemental damage and resistance, armor penetration, status effects, healing, mana costs, and turn-based movement/cooldowns.
- Earn gold from combat, chests, events, and clearing each dungeon; use the shared balance at shops, altars, and to hire companions. Equipment rarity is fixed by item ID across reloads. Equip items from the inventory panel; each item shows its stats and totems also list their drawback.
- A generated consumable pool includes healing, food rations, combat utilities, revive, smoke, cleansing, shielding, light, and dungeon-key items. Ordinary monsters have a restrained chance to drop a consumable; mini-bosses and bosses guarantee a consumable reward. Chests and event/NPC interactions remain additional sources. Open the inventory to browse equipment and consumables separately; drag consumables to quick slots **3 / 4 / 5** (or tap an item to assign it). Each run starts with two healing potions and no carried consumables. Fire abilities can ignite grass; standing in unburnt grass hides you from nearby enemies.
- The dungeon camera follows the hero closely. Torch, fire, and crystal light reveal nearby rooms; the viewport, minimap, and animated pixel sprites keep exploration focused on the current room.
- The HUD uses a dark, brass-trimmed pixel-RPG layout: character and passive panels sit to the left of the dungeon, with objectives, inventory, and log to the right; combat cards form a compact action bar beneath the map. Mobile layouts stack these regions for readability.
- Enemies have animated idle, movement, and attack motions.
- Procedural floors vary room footprints and corridor widths; narrow chokepoints, small chambers, larger junctions, and winding connections are mixed per floor. Rare optional secret chambers are carved behind concealed wall doors; searching can reveal the entrance, with a hidden chest and a chance of a guardian inside. Event placement reserves combat rooms, and a floor-generation safety check fills missing regular enemy spawns so ordinary floors cannot accidentally become empty. Hidden traps are placed using corridor topology and nearby encounter context rather than scattered uniformly. Normal vision does not reveal them: use Search (**F**) to detect nearby traps before stepping onto them. Trap placement is biome-weighted; scouting effects can reveal traps before entry.
- Examine (**X**) lets you inspect an explored tile without spending a turn, including terrain, visible enemies, loot, events, and detected traps. This is designed as a low-friction information tool rather than a free map reveal.
- Hover or keyboard-focus the basic attack and skill cards to preview the exact target tiles or affected area on the dungeon map. The preview updates with the hero's facing and the selected skill.

- The main menu includes seven persisted settings and credits the game to `dungmatcac76-byte`.

## Grand Codex

Open the **GRAND CODEX** button in the top bar at any time, or interact with the Librarian event inside a dungeon. Its ten sections are assembled from the game's current item, monster, skill, crafting, class, biome, event, and rules data. Search and filters only return entries that have been encountered or discovered.

Codex discovery history is stored separately in `localStorage` under `adfb-grand-codex-v1`; existing game saves are not migrated into it, and no pre-installation discoveries or run history are invented. Enemies are recorded when they become visible, items and materials when acquired, skills when used, and a dungeon when entered or completed. Loot source probabilities are derived from active loot tables where the game exposes enough information; item-specific equipment chances are labeled as source-level chances when ownership and eligibility affect the result.

This is a static site and can be deployed from the repository root on Netlify without a build command.

- **X:** emit a brief cyan 3×3 scan pulse centered on the hero; it is a visual range marker, not a reveal effect.
- **F:** toggle targeted search mode, then click one tile inside the 3×3 area to investigate concealed doors/objects; the search consumes a turn.
- Invisible traps are revealed only by the dedicated **Reveal** potion, not by scan/search. The Scout flask expands vision but does not expose traps.


## Examine địa hình
Nhấn **F** để bật chế độ Examine, sau đó nhấp một ô trong vùng 3×3 quanh nhân vật. Bảng mô tả sẽ cho biết đó là tường, nền đá, cỏ, nước, lửa, vật phẩm, rương, bẫy đã lộ diện hay sinh vật. Examine không tiêu hao lượt; rê chuột lên bản đồ cũng hiện mô tả nhanh.
