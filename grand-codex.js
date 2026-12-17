(function (root) {
  const STORAGE_KEY = "adfb-grand-codex-v1";
  const STATES = ["unknown", "encountered", "discovered", "fully_researched"];
  const STATE_LABELS = {
    unknown: "CHƯA BIẾT",
    encountered: "ĐÃ GẶP",
    discovered: "ĐÃ KHÁM PHÁ",
    fully_researched: "ĐÃ NGHIÊN CỨU"
  };
  const SECTIONS = [
    ["items", "Vật phẩm", "✦"],
    ["monsters", "Quái vật", "☠"],
    ["skills", "Kỹ năng", "⚔"],
    ["equipment", "Trang bị & Build", "⬡"],
    ["materials", "Nguyên liệu", "◇"],
    ["crafting", "Rèn & Phù phép", "⚒"],
    ["curses", "Nguyền & Cường hóa", "☾"],
    ["dungeons", "Dungeon & Trùm", "▣"],
    ["records", "Hồ sơ hành trình", "⌑"],
    ["lore", "Thế giới", "✧"]
  ];
  const SECTION_BY_ID = Object.fromEntries(SECTIONS.map(section => [section[0], section]));
  const STATE_RANK = Object.fromEntries(STATES.map((state, index) => [state, index]));
  const CATEGORY_NAMES = {
    active: "Kỹ năng chủ động", passive: "Nội tại", tree: "Cây kỹ năng",
    gear: "Trang bị", totem: "Totem", consumable: "Vật phẩm dùng được",
    ware: "Hàng thương nhân", recipe: "Công thức", material: "Nguyên liệu",
    monster: "Quái vật", boss: "Trùm", dungeon: "Dungeon", curse: "Lời nguyền",
    enchantment: "Phù phép", build: "Build", mechanic: "Cơ chế", npc: "Nhân vật",
    biome: "Biome", class: "Nhân vật"
  };
  let state = loadState();
  let entries = [];
  let rootElement = null;
  let initialized = false;
  const encounteredInstances = new Set();
  let view = { section: "items", query: "", rarity: "all", category: "all", sort: "name", selected: null, limit: 60 };

  function loadState() {
    const empty = { version: 1, progress: {}, counters: {}, history: [] };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || saved.version !== 1) return empty;
      return {
        version: 1,
        progress: saved.progress && typeof saved.progress === "object" ? saved.progress : {},
        counters: saved.counters && typeof saved.counters === "object" ? saved.counters : {},
        history: Array.isArray(saved.history) ? saved.history.filter(event =>
          event && Number.isFinite(event.at) && typeof event.kind === "string").slice(-500) : []
      };
    } catch {
      return empty;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const warning = rootElement?.querySelector(".codex-storage-warning");
      if (warning) warning.hidden = true;
      return true;
    } catch {
      const warning = rootElement?.querySelector(".codex-storage-warning");
      if (warning) {
        warning.textContent = "Không thể lưu tiến trình Codex trên thiết bị này.";
        warning.hidden = false;
      }
      return false;
    }
  }

  function addEntry(entry) {
    if (!entry || !entry.id || !entry.section || !entry.sourceId) return;
    entries.push({
      rarity: "",
      category: entry.type || "other",
      summary: "",
      description: "",
      sources: [],
      related: [],
      ...entry
    });
  }

  function entryId(type, id) {
    return `${type}:${id}`;
  }

  function questKey(biome, floorIndex) {
    return `${biome.id}-${floorIndex + 1}`;
  }

  function getCurrentItems() {
    return [
      ...GEAR_ITEMS.map(item => ({ ...item, codexType: "gear" })),
      ...TOTEMS.map(item => ({ ...item, codexType: "totem" })),
      ...USABLE_ITEMS.map(item => ({ ...item, codexType: "consumable" }))
    ];
  }

  function consumableChanceFor(source, item) {
    const table = CONSUMABLE_LOOT_TABLES[source];
    if (!table || !table.typeWeights[item.type] || !table.rarityWeights[item.rarity]) return null;
    const typeTotal = Object.values(table.typeWeights).reduce((sum, weight) => sum + weight, 0);
    const rarityTotal = Object.values(table.rarityWeights).reduce((sum, weight) => sum + weight, 0);
    const potionType = item.size === "mini" || item.size === "grand";
    const rarityWeight = potionType
      ? item.size === "grand"
        ? (table.rarityWeights.rare || 0) + (table.rarityWeights.legend || 0) + (table.rarityWeights.mythic || 0)
        : (table.rarityWeights.common || 0) + (table.rarityWeights.uncommon || 0)
      : (table.rarityWeights[item.rarity] || 0);
    const poolSize = USABLE_ITEMS.filter(candidate => candidate.type === item.type &&
      (potionType ? candidate.size === item.size : candidate.rarity === item.rarity)).length;
    if (!typeTotal || !rarityTotal || !poolSize || !rarityWeight) return null;
    return table.chance * table.typeWeights[item.type] / typeTotal *
      rarityWeight / rarityTotal / poolSize;
  }

  function gearSourceInfo(source) {
    const table = GEAR_LOOT_TABLES[source];
    if (!table || !table.chance) return null;
    const labels = {
      chest: "Rương báu (lượt trang bị độc lập)",
      silverChest: "Rương Bạc",
      goldChest: "Rương Vàng"
    };
    return {
      label: labels[source] || source,
      chance: table.chance,
      condition: source === "chest" ? "Lượt trang bị độc lập; nếu thành công, độ hiếm phụ thuộc tầng." :
        "Lượt trang bị riêng; độ hiếm và tập món hợp lệ phụ thuộc tầng/trạng thái sở hữu.",
      related: ["npc:librarian", ...BIOMES.flatMap(biome => biome.floors.map((_, index) =>
        `dungeon:${questKey(biome, index)}`))]
    };
  }

  function sourcesForItem(item) {
    const sources = [];
    if (item.codexType === "gear") {
      for (const source of ["chest", "silverChest", "goldChest"]) {
        const info = gearSourceInfo(source);
        if (info) sources.push(info);
      }
      sources.push({ label: "Người Bán Hàng Rong", condition: "Có thể xuất hiện trong hàng trang bị; giá phụ thuộc độ hiếm.", related: ["event:peddler"] });
      for (const recipe of RPGSystems.CRAFT_RECIPES.filter(recipe => recipe.resultItemId === item.id)) {
        sources.push({ label: `Rèn: ${recipe.name}`, related: [`recipe:${recipe.id}`] });
      }
      if (item.rarity === "rare" || item.rarity === "legend" || item.rarity === "mythic") {
        for (const source of ["silverChest", "goldChest"]) {
          const chance = GEAR_LOOT_TABLES[source].chance;
          sources.push({
            label: source === "silverChest" ? "Rương Bạc (lượt Totem độc lập)" : "Rương Vàng (lượt Totem độc lập)",
            chance: source === "silverChest" ? 0.12 : 0.2,
            condition: "Chỉ áp dụng nếu món này là Totem; tỉ lệ chọn món cụ thể phụ thuộc số Totem chưa sở hữu."
          });
        }
      }
    } else if (item.codexType === "totem") {
      for (const source of ["silverChest", "goldChest"]) {
        const chance = source === "silverChest" ? 0.12 : 0.2;
        const ownedCount = typeof ownedGear === "function" ? ownedGear().filter(owned => owned.id === item.id).length : 0;
        const poolSize = TOTEMS.filter(totem =>
          !(typeof ownedGear === "function" && ownedGear().some(owned => owned.id === totem.id)) &&
          !(typeof currentFloor !== "undefined" && currentFloor?.loot?.some(drop => drop.kind === "gear" && drop.item.id === totem.id))
        ).length;
        sources.push({
          label: source === "silverChest" ? "Rương Bạc" : "Rương Vàng",
          chance: ownedCount ? 0 : chance,
          exactItemChance: !ownedCount && poolSize > 0 ? chance / poolSize : 0,
          condition: poolSize ? `Lượt Totem độc lập; chọn ngẫu nhiên trong ${poolSize} Totem chưa sở hữu.` : "Không thể rơi khi đã sở hữu đủ Totem."
        });
      }
    } else if (item.codexType === "consumable") {
      for (const source of ["chest", "silverChest", "goldChest"]) {
        const chance = consumableChanceFor(source, item);
        if (chance === null) continue;
        const table = CONSUMABLE_LOOT_TABLES[source];
        sources.push({
          label: source === "chest" ? "Rương Thường" : source === "silverChest" ? "Rương Bạc" : "Rương Vàng",
          chance,
          quantity: `${table.quantity[0]}–${table.quantity[1]}`,
          condition: `Một lượt chọn độc lập. Tỉ lệ tính từ trọng số loại (${item.type}), trọng số độ hiếm (${item.rarity}) và ${USABLE_ITEMS.filter(candidate => candidate.type === item.type && candidate.rarity === item.rarity).length} món cùng nhóm.`
        });
      }
      for (const recipe of CONSUMABLE_RECIPES.filter(recipe => recipe.resultId === item.id)) {
        sources.push({ label: `Chế tạo ×${recipe.amount}`, related: [`recipe:${recipe.id}`] });
      }
      if (item.type === "rawMeat") sources.push({
        label: "Sói Xám, Lợn Rừng và Chó Địa Ngục",
        condition: "Một số cá thể có thể rơi Thịt Sống khi bị đánh bại."
      });
      if (item.type === "grilledMeat") sources.push({
        label: "Nướng Thịt Sống",
        condition: "Ném Thịt Sống vào một ô sàn đang cháy để tạo Thịt Nướng."
      });
      if (["silverKey", "goldKey", "blackKey"].includes(item.type)) sources.push({ label: "Người Đưa Thư", condition: "Có thể nhận Chìa Khóa Bạc từ người đưa thư.", related: ["event:mailman"] });
      sources.push({ label: "Người Bán Hàng Rong", condition: "Có thể xuất hiện trong hàng thương nhân; giá mua thay đổi theo độ mạnh món.", related: ["event:peddler"] });
    }
    return sources;
  }

  function buildEntries() {
    entries = [];
    const items = getCurrentItems();
    for (const item of items) {
      const type = item.codexType;
      const equipment = type === "gear" || type === "totem";
      const recipes = type === "gear"
        ? RPGSystems.CRAFT_RECIPES.filter(recipe => recipe.resultItemId === item.id)
        : type === "consumable" ? CONSUMABLE_RECIPES.filter(recipe => recipe.resultId === item.id) : [];
      const related = recipes.map(recipe => `recipe:${recipe.id}`);
      const monsterSources = [];
      addEntry({
        id: entryId("item", item.id), sourceId: item.id, sourceType: type,
        section: "items", type, title: item.name, rarity: item.rarity || "common",
        category: CATEGORY_NAMES[type], slot: item.slot || "", tags: [item.theme, item.tag, item.category].filter(Boolean),
        summary: equipment ? `${item.slot === "totem" ? "Totem" : GEAR_SLOTS.find(slot => slot.id === item.slot)?.name || item.slot} · ${item.description || ""}` :
          `${item.category} · ${item.description || ""}`,
        description: item.description || item.pros?.join(" · ") || "",
        source: item, sources: [...sourcesForItem(item), ...monsterSources],
        related: [...related, ...(equipment ? RPGSystems.ENCHANTABLE_STATS[item.slot] ? ["mechanic:enchanting"] : [] : [])],
        stats: item.stats || {}, acquisition: sourcesForItem(item)
      });
      if (equipment) {
        addEntry({
          id: entryId("equipment", item.id), sourceId: item.id, sourceType: type,
          section: "equipment", type, title: item.name, rarity: item.rarity,
          category: CATEGORY_NAMES[type], slot: item.slot, tags: [item.theme, item.tag].filter(Boolean),
          summary: item.description || "", description: item.description || "",
          source: item, stats: item.stats || {}, sources: sourcesForItem(item),
          related: [...related, "mechanic:enhancing", "mechanic:enchanting"]
        });
      }
    }
    addEntry({
      id: "item:starter-health-potion", sourceId: "starter-health-potion", sourceType: "consumable",
      section: "items", type: "mechanic", category: CATEGORY_NAMES.consumable,
      title: "Bình hồi máu khởi đầu", rarity: "common",
      summary: "Mỗi lần bắt đầu run được cấp 2 bình hồi máu.",
      description: "Đây là vật phẩm khởi đầu riêng của run, không phải một biến thể trong kho 400 consumable. Dùng Q để hồi 40% HP tối đa (28% với Swordsman); mỗi lần dùng tiêu hao một bình.",
      source: { id: "starter-health-potion", type: "heal", quantity: 2 },
      sources: [{ label: "Bắt đầu run", quantity: "2", condition: "Cấp mới khi bắt đầu hành trình." }]
    });

    for (const [id, monster] of Object.entries(MONSTERS)) {
      const biome = BIOMES.find(candidate => candidate.monsters.includes(id) || candidate.boss === id);
      const isBoss = Boolean(monster.boss);
      const materials = isBoss
        ? ["essence", "rareOre", "cursedAsh"]
        : ["scrap", "essence", "cursedAsh"];
      const drops = isBoss
        ? ["Boss death: 2 essence, 1 rare ore and 1 cursed ash (guaranteed).", "Dungeon clear reward: 10 + 5 × floor depth gold (only after the floor is cleared)."]
        : ["Không có trang bị/vật phẩm rơi từ quái trong luật chơi hiện tại.", "Nguyên liệu: scrap 42%, essence 8%, cursed ash 2%; mỗi lượt độc lập."];
      addEntry({
        id: entryId(isBoss ? "boss" : "monster", id),
        sourceId: id, sourceType: isBoss ? "boss" : "monster",
        section: "monsters", type: isBoss ? "boss" : "monster",
        title: monster.name, category: isBoss ? CATEGORY_NAMES.boss : CATEGORY_NAMES.monster,
        rarity: isBoss ? "mythic" : "", tags: [monster.type, ...(monster.poison || monster.effects?.poison ? ["poison"] : []), ...(monster.burn || monster.effects?.burn ? ["fire"] : [])],
        summary: `${monster.type} · HP ${monster.hp} · ATK ${monster.atk} · DEF ${monster.def}`,
        description: monster.desc || "", source: monster, biome,
        stats: { hp: monster.hp, atk: monster.atk, def: monster.def, xp: monster.xp, gold: monster.gold },
        drops, materials,
        sources: isBoss ? [{ label: "Boss dungeon", related: [`dungeon:${questKey(biome || BIOMES[0], 3)}`] }] : [],
        related: [...materials.map(material => `material:${material}`),
          ...(biome ? [ `dungeon:${questKey(biome, Math.max(0, biome.floors.length - 1))}` ] : [])]
      });
    }

    for (const heroClass of CLASSES) {
      heroClass.skills.forEach((skill, index) => {
        addEntry({
          id: entryId("skill", `${heroClass.id}:${skill.id}`), sourceId: skill.id, sourceType: "skill",
          section: "skills", type: "active", title: skill.name, category: CATEGORY_NAMES.active,
          tags: [heroClass.id, skillDamageType(skill.id, heroClass.id), "active"],
          summary: `${heroClass.name} · Hồi chiêu gốc ${skill.cd} lượt · ${skill.desc}`,
          description: skill.desc, source: skill, heroClass, index,
          stats: { cooldown: skill.cd, baseMana: 3 + index * 2, damageType: skillDamageType(skill.id, heroClass.id) },
          related: [`lore:class:${heroClass.id}`, `tree:${heroClass.id}:str`, `tree:${heroClass.id}:agi`, `tree:${heroClass.id}:int`, `tree:${heroClass.id}:def`, `tree:${heroClass.id}:luck`]
        });
      });
      addEntry({
        id: entryId("passive", heroClass.id), sourceId: heroClass.id, sourceType: "passive",
        section: "skills", type: "passive", title: heroClass.passive.name,
        category: CATEGORY_NAMES.passive, tags: [heroClass.id, "passive"],
        summary: heroClass.passive.pros.join(" · "), description: heroClass.passive.con,
        source: heroClass.passive, heroClass, related: [`lore:class:${heroClass.id}`]
      });
      for (const branch of ["str", "agi", "int", "def", "luck"]) {
        const branchIndex = ["str", "agi", "int", "def", "luck"].indexOf(branch);
        addEntry({
          id: `tree:${heroClass.id}:${branch}`, sourceId: `${heroClass.id}:${branch}`,
          sourceType: "tree", section: "skills", type: "tree",
          title: `${heroClass.name} · ${BRANCH_LABELS[branch]}`, category: CATEGORY_NAMES.tree,
          tags: [heroClass.id, branch, "skill tree"],
          summary: `${CLASS_TREE_DESIGNS[heroClass.id][0][branchIndex]} · ${BRANCH_DESCRIPTIONS[branch]}`,
          description: `Cấp 1–5: ${BRANCH_DESCRIPTIONS[branch]} Mốc 2 mở nâng cấp kỹ năng: ${RPGSkills.CLASS_FLAVOR[heroClass.id][branchIndex]} — ${RPGSkills.BRANCH_EFFECTS[branch].text}.`,
          source: { branch, heroClass, branchIndex },
          related: heroClass.skills.map(skill => `skill:${heroClass.id}:${skill.id}`)
        });
      }
    }

    for (const archetype of RPGSystems.ARCHETYPES) {
      const relatedGear = GEAR_ITEMS.filter(item =>
        Object.keys(item.stats || {}).some(stat => archetype.stats.includes(stat)) ||
        (item.tags || []).some(tag => archetype.tags.includes(tag))
      ).slice(0, 8);
      addEntry({
        id: `build:${archetype.id}`, sourceId: archetype.id, sourceType: "build",
        section: "equipment", type: "build", title: archetype.name,
        category: CATEGORY_NAMES.build, tags: [...archetype.stats, ...archetype.tags],
        summary: `Hướng build · ${archetype.stats.join(" · ")}`,
        description: `Archetype được chấm điểm theo trang bị đang mặc. Chỉ số liên quan: ${archetype.stats.join(", ")}. Nhãn: ${archetype.tags.join(", ")}.`,
        source: archetype,
        related: relatedGear.map(item => `item:${item.id}`)
      });
    }
    for (const synergy of RPGSystems.CROSS_SYNERGIES) {
      const relatedGear = GEAR_ITEMS.filter(item => Object.keys(item.stats || {}).some(stat => synergy.requires.includes(stat))).slice(0, 8);
      addEntry({
        id: `build-synergy:${synergy.id}`, sourceId: synergy.id, sourceType: "build",
        section: "equipment", type: "build", title: `Cộng hưởng · ${synergy.name}`,
        category: CATEGORY_NAMES.build, tags: synergy.requires,
        summary: `Ngưỡng: ${synergy.requires.map((stat, index) => `${stat} ${synergy.threshold[index]}`).join(" + ")}`,
        description: `Khi đạt đủ ngưỡng ${synergy.requires.join(" và ")}, cộng hưởng thêm ${formatEffects(synergy.bonus)}.`,
        source: synergy, stats: synergy.bonus,
        related: relatedGear.map(item => `item:${item.id}`)
      });
    }

    for (const material of RPGSystems.MATERIALS) {
      addEntry({
        id: entryId("material", material.id), sourceId: material.id, sourceType: "material",
        section: "materials", type: "material", title: material.name, category: CATEGORY_NAMES.material,
        summary: material.description, description: material.description, source: material,
        rarity: material.id === "cursedAsh" || material.id === "rareOre" ? "rare" : "common",
        related: [
          ...RPGSystems.CRAFT_RECIPES.filter(recipe => recipe.materials[material.id]).map(recipe => `recipe:${recipe.id}`),
          ...CONSUMABLE_RECIPES.filter(recipe => recipe.materials[material.id]).map(recipe => `recipe:${recipe.id}`)
        ]
      });
    }

    for (const recipe of [...RPGSystems.CRAFT_RECIPES, ...CONSUMABLE_RECIPES]) {
      const consumableRecipe = "resultId" in recipe;
      const resultItem = consumableRecipe
        ? USABLE_ITEMS.find(item => item.id === recipe.resultId)
        : GEAR_ITEMS.find(item => item.id === recipe.resultItemId);
      const materials = Object.entries(recipe.materials || {}).map(([id, amount]) =>
        `${RPGSystems.MATERIALS.find(material => material.id === id)?.name || id} ×${amount}`).join(" · ");
      addEntry({
        id: entryId("recipe", recipe.id), sourceId: recipe.id, sourceType: "recipe",
        section: "crafting", type: "recipe", title: recipe.name || resultItem?.name || recipe.id,
        category: CATEGORY_NAMES.recipe, summary: `${recipe.gold} vàng · ${materials || "Không cần nguyên liệu"}`,
        description: `Kết quả: ${resultItem?.name || "Không tìm thấy định nghĩa kết quả"}${consumableRecipe ? ` ×${recipe.amount}` : ""}.` +
          `${recipe.requiredDepth ? ` Mở khóa ở tầng ${recipe.requiredDepth}.` : ""}`,
        source: recipe, related: [
          ...(resultItem ? [`item:${resultItem.id}`] : []),
          ...Object.keys(recipe.materials || {}).map(id => `material:${id}`),
          "npc:blacksmith"
        ]
      });
    }

    addEntry({
      id: "mechanic:enhancing", sourceId: "enhancing", sourceType: "mechanic",
      section: "crafting", type: "mechanic", title: "Cường hóa trang bị", category: CATEGORY_NAMES.mechanic,
      summary: "Tối đa cấp 5; chi phí và nguyên liệu tăng theo cấp hiện tại.",
      description: "Thợ rèn tăng chỉ số chính. Cấp L tốn 20 + 15×L vàng và 2 + L scrap; từ cấp 3 cần thêm 1 quặng hiếm. Mỗi cấp tăng 1 ATK/DEF/crit hoặc 3 HP tối đa. Món có giới hạn cấp 5.",
      source: { maxLevel: 5 }, related: ["npc:blacksmith", "material:scrap", "material:rareOre"]
    });
    addEntry({
      id: "mechanic:enchanting", sourceId: "enchanting", sourceType: "mechanic",
      section: "crafting", type: "mechanic", title: "Phù phép trang bị", category: CATEGORY_NAMES.mechanic,
      summary: "Phù phép ngẫu nhiên hoặc chọn nhóm chỉ số; bậc và trị số vẫn được cuộn.",
      description: `Bậc: ${RPGSystems.ENCHANT_TIERS.map(tier => `${tier.id} ${tier.weight}% trọng số`).join(" · ")}. Lượt ngẫu nhiên dùng các trọng số này; lượt chỉ định đảm bảo nhóm chỉ số chứ không đảm bảo bậc/trị số. Giới hạn slot được lấy từ dữ liệu ENCHANTABLE_STATS.`,
      source: RPGSystems.ENCHANTABLE_STATS, related: ["npc:enchanter", "material:essence"]
    });
    for (const stat of Object.keys(RPGSystems.ENCHANTABLE_STATS)) {
      addEntry({
        id: `enchant-slot:${stat}`, sourceId: stat, sourceType: "enchantment",
        section: "curses", type: "enchantment", title: `Nhóm phù phép · ${stat}`,
        category: CATEGORY_NAMES.enchantment,
        summary: `Chỉ số hợp lệ: ${RPGSystems.ENCHANTABLE_STATS[stat].join(", ")}`,
        description: `Phạm vi cuộn theo dữ liệu hệ thống: ${RPGSystems.ENCHANTABLE_STATS[stat].map(key => `${key} ${RPGSystems.ENCHANT_RANGES[key]?.join("–") || "chưa cấu hình khoảng"}`).join(" · ")}`,
        source: { slot: stat }, related: ["mechanic:enchanting", "npc:enchanter"]
      });
    }
    for (const tier of RPGSystems.ENCHANT_TIERS) {
      addEntry({
        id: `enchant-tier:${tier.id}`, sourceId: tier.id, sourceType: "enchantment",
        section: "curses", type: "enchantment", title: `Bậc phù phép · ${tier.id}`,
        category: CATEGORY_NAMES.enchantment, rarity: tier.id,
        summary: `Trọng số ${tier.weight} · hệ số ${tier.min}–${tier.max}`,
        description: "Mức độ ảnh hưởng được nhân vào khoảng trị số gốc của chỉ số.",
        source: tier, related: ["mechanic:enchanting"]
      });
    }
    for (const curse of RPGSystems.CURSES) {
      addEntry({
        id: entryId("curse", curse.id), sourceId: curse.id, sourceType: "curse",
        section: "curses", type: "curse", title: curse.name, category: CATEGORY_NAMES.curse,
        rarity: curse.severity, summary: `${curse.severity.toUpperCase()} · mặt trái và lợi ích cùng áp dụng`,
        description: `Mặt trái: ${formatEffects(curse.negativeEffects)}. Mặt lợi: ${formatEffects(curse.positiveEffects)}. Tẩy: ${curse.cleanseCost} vàng · ${formatMaterials(curse.cleanseMaterials)}.`,
        source: curse, stats: { ...curse.negativeEffects, ...curse.positiveEffects },
        related: ["npc:enchanter", ...Object.keys(curse.cleanseMaterials).map(id => `material:${id}`)]
      });
    }

    for (const biome of BIOMES) {
      biome.floors.forEach((floor, floorIndex) => {
        const id = questKey(biome, floorIndex);
        const isBossFloor = floorIndex === biome.floors.length - 1;
        addEntry({
          id: `dungeon:${id}`, sourceId: id, sourceType: "dungeon",
          section: "dungeons", type: "dungeon", title: `${biome.name} · ${floor}`,
          category: CATEGORY_NAMES.dungeon, summary: isBossFloor ? `Trùm: ${MONSTERS[biome.boss]?.name || biome.boss}` : biome.subtitle,
          description: `Dungeon ${biome.id} ${floorIndex + 1}/${biome.floors.length}. Quái theo biome: ${biome.monsters.map(monsterId => MONSTERS[monsterId]?.name || monsterId).join(" · ")}. ` +
            `${isBossFloor ? `Trùm: ${MONSTERS[biome.boss]?.name || biome.boss}.` : ""} Thưởng vượt tầng: 10 + 5 × độ sâu vàng.`,
          source: { biome, floor, floorIndex, bossFloor: isBossFloor },
          related: [...biome.monsters.map(monsterId => `${MONSTERS[monsterId]?.boss ? "boss" : "monster"}:${monsterId}`),
            ...(isBossFloor ? [`boss:${biome.boss}`] : [])]
        });
      });
      addEntry({
        id: `lore:biome:${biome.id}`, sourceId: biome.id, sourceType: "biome",
        section: "lore", type: "biome", title: biome.name, category: CATEGORY_NAMES.biome,
        summary: biome.subtitle, description: biome.subtitle, source: biome,
        related: biome.floors.map((_, index) => `dungeon:${questKey(biome, index)}`)
      });
    }
    for (const [id, monster] of Object.entries(MONSTERS)) {
      if (!monster.boss) continue;
      const biome = BIOMES.find(candidate => candidate.boss === id);
      const bossEntry = entries.find(entry => entry.id === `boss:${id}`);
      if (bossEntry) {
        entries.push({
          ...bossEntry, id: `dungeon-boss:${id}`, section: "dungeons",
          title: `${monster.name} · Trùm`, category: CATEGORY_NAMES.boss,
          related: [...bossEntry.related, ...(biome ? [`dungeon:${questKey(biome, 3)}`] : [])]
        });
      }
    }

    for (const heroClass of CLASSES) {
      addEntry({
        id: `lore:class:${heroClass.id}`, sourceId: heroClass.id, sourceType: "class",
        section: "lore", type: "class", title: heroClass.name,
        category: CATEGORY_NAMES.class, summary: heroClass.role, description: heroClass.lore,
        source: heroClass, stats: heroClass.stats,
        related: [...heroClass.skills.map(skill => `skill:${heroClass.id}:${skill.id}`), `passive:${heroClass.id}`]
      });
    }
    for (const [id, info] of Object.entries(EVENT_INFO)) {
      addEntry({
        id: entryId("event", id), sourceId: id, sourceType: "event",
        section: "lore", type: "npc", title: info.name, category: CATEGORY_NAMES.npc,
        summary: id === "librarian" ? "Mở Thư Viện Vĩ Đại; NPC trung lập, không tham chiến." : "Tương tác dungeon",
        description: id === "librarian"
          ? "Mỗi sinh vật đều có điểm yếu. Mỗi di vật đều có câu chuyện. Mỗi kỹ năng đều có mục đích. Tri thức là vũ khí lớn nhất của nhà phiêu lưu."
          : `${info.name} xuất hiện như một tương tác dungeon; phần thưởng/cơ chế phụ thuộc vào sự kiện thực tế.`,
        source: info, related: id === "librarian" ? [] : ["lore:world"]
      });
    }
    for (const id of ["blacksmith", "enchanter"]) {
      const info = EVENT_INFO[id];
      addEntry({
        id: `npc:${id}`, sourceId: id, sourceType: "npc",
        section: "lore", type: "npc", title: info.name, category: CATEGORY_NAMES.npc,
        summary: "Dịch vụ dungeon", description: `${info.name} cung cấp các dịch vụ được kết nối với luật chơi hiện tại.`,
        source: info, related: [`event:${id}`, ...(id === "blacksmith"
          ? RPGSystems.CRAFT_RECIPES.map(recipe => `recipe:${recipe.id}`)
          : ["mechanic:enchanting", ...RPGSystems.CURSES.map(curse => `curse:${curse.id}`)])]
      });
    }
    for (const god of GODS) {
      addEntry({
        id: `lore:god:${god.id}`, sourceId: god.id, sourceType: "god",
        section: "lore", type: "npc", title: god.name, category: CATEGORY_NAMES.npc,
        summary: god.desc, description: god.desc, source: god,
        related: ["event:statue"]
      });
    }
    addEntry({
      id: "lore:world", sourceId: "world", sourceType: "world",
      section: "lore", type: "biome", title: "Vực sâu và những chuyến đi",
      category: "Truyền thuyết", summary: `${BIOMES.length} biome · ${BIOMES.reduce((sum, biome) => sum + biome.floors.length, 0)} dungeon`,
      description: "Biên niên sử được kết thành từ mô tả, dữ liệu biome và quy tắc tiến tầng hiện tại.",
      source: BIOMES, related: BIOMES.map(biome => `lore:biome:${biome.id}`)
    });
    for (const ware of WARES) {
      addEntry({
        id: entryId("ware", ware.id), sourceId: ware.id, sourceType: "ware",
        section: "items", type: "ware", title: ware.name, category: CATEGORY_NAMES.ware,
        summary: `${ware.desc} · ${ware.price} vàng`, description: ware.desc,
        source: ware, sources: [{ label: "Người Bán Hàng Rong", related: ["event:peddler"] }],
        related: ["event:peddler"]
      });
    }
    addEntry({
      id: "npc:librarian", sourceId: "librarian", sourceType: "npc",
      section: "lore", type: "npc", title: "Thủ Thư · Người Giữ Codex",
      category: CATEGORY_NAMES.npc,
      summary: "NPC trung lập mở Thư Viện Vĩ Đại.",
      description: "Mỗi sinh vật đều có điểm yếu. Mỗi di vật đều có câu chuyện. Mỗi kỹ năng đều có mục đích. Tri thức là vũ khí lớn nhất của nhà phiêu lưu.",
      source: EVENT_INFO.librarian, related: SECTIONS.map(section => section[0])
    });
    for (const [id, title, description] of [
      ["records-overview", "Hồ sơ từ ngày Codex được tạo", "Các số liệu và mốc thời gian chỉ bắt đầu được ghi từ lúc hệ thống Codex được thêm vào game."],
      ["records-history", "Biên niên sử", "Danh sách sự kiện thực sự đã xảy ra; không tạo dữ liệu lịch sử trước đó."]
    ]) {
      addEntry({ id: `record:${id}`, sourceId: id, sourceType: "record", section: "records", type: "mechanic",
        title, category: "Hồ sơ", summary: description, description, source: {} });
    }
  }

  function formatEffects(effects) {
    return Object.entries(effects || {}).map(([stat, value]) => `${stat}: ${value > 0 ? "+" : ""}${value}`).join(" · ") || "Không có";
  }

  function formatMaterials(materials) {
    return Object.entries(materials || {}).map(([id, amount]) =>
      `${RPGSystems.MATERIALS.find(material => material.id === id)?.name || id} ×${amount}`).join(" · ") || "Không cần nguyên liệu";
  }

  function getEntry(id) {
    return entries.find(entry => entry.id === id) || null;
  }

  function setDiscovery(id, nextState = "discovered", reason = "", countEncounter = false) {
    if (!STATES.includes(nextState)) return false;
    if (!entries.length) buildEntries();
    const entry = getEntry(id);
    if (!entry) return false;
    const current = state.progress[id] || { state: "unknown", encounterCount: 0, researchProgress: 0 };
    const changed = STATE_RANK[nextState] > STATE_RANK[current.state || "unknown"];
    const updated = {
      ...current,
      state: changed ? nextState : current.state,
      encounterCount: current.encounterCount + (countEncounter ? 1 : 0),
      firstDiscoveredAt: current.firstDiscoveredAt || (nextState !== "unknown" ? Date.now() : undefined),
      researchProgress: nextState === "fully_researched" ? 100 : current.researchProgress || 0
    };
    state.progress[id] = updated;
    if (changed) addHistory("discovery", { entryId: id, title: entry.title, state: updated.state, reason });
    saveState();
    return changed;
  }

  function addHistory(kind, details = {}) {
    state.history.push({ at: Date.now(), kind, ...details });
    if (state.history.length > 500) state.history.splice(0, state.history.length - 500);
    state.counters[kind] = (state.counters[kind] || 0) + 1;
  }

  function record(kind, details = {}) {
    addHistory(kind, details);
    saveState();
  }

  function encounterMonster(id, instanceToken = "unknown") {
    const monster = MONSTERS[id];
    if (!monster) return;
    const instanceKey = `${id}:${instanceToken}`;
    if (encounteredInstances.has(instanceKey)) return;
    encounteredInstances.add(instanceKey);
    setDiscovery(`${monster.boss ? "boss" : "monster"}:${id}`, "encountered", "Gặp trong dungeon", true);
    if (monster.boss) setDiscovery(`dungeon-boss:${id}`, "encountered", "Chạm trán trùm", true);
  }

  function markItem(itemId) {
    if (!entries.length) buildEntries();
    const item = GEAR_ITEMS.find(value => value.id === itemId) ||
      TOTEMS.find(value => value.id === itemId) ||
      USABLE_ITEMS.find(value => value.id === itemId);
    if (!item) return;
    const itemEntry = getEntry(`item:${itemId}`);
    if (itemEntry) setDiscovery(itemEntry.id, "discovered", "Vật phẩm được nhận");
    const equipmentEntry = getEntry(`equipment:${itemId}`);
    if (equipmentEntry) setDiscovery(equipmentEntry.id, "discovered", "Trang bị được nhận");
  }

  function sectionEntries(section) {
    if (section === "equipment") return entries.filter(entry => entry.section === "equipment" ||
      entry.section === "crafting" && entry.type === "build");
    return entries.filter(entry => entry.section === section);
  }

  function progressFor(section) {
    if (!entries.length) buildEntries();
    const list = sectionEntries(section);
    const found = list.filter(entry => (state.progress[entry.id]?.state || "unknown") !== "unknown").length;
    const researched = list.filter(entry => state.progress[entry.id]?.state === "fully_researched").length;
    return { found, total: list.length, researched, percent: list.length ? Math.floor(found / list.length * 100) : 0 };
  }

  function globalProgress() {
    if (!entries.length) buildEntries();
    const relevant = entries.filter(entry => entry.section !== "records");
    const found = relevant.filter(entry => (state.progress[entry.id]?.state || "unknown") !== "unknown").length;
    return { found, total: relevant.length, percent: relevant.length ? Math.floor(found / relevant.length * 100) : 0 };
  }

  function stateOf(entry) {
    const savedState = state.progress[entry.id]?.state;
    return STATES.includes(savedState) ? savedState : "unknown";
  }

  function init() {
    if (initialized) return;
    rootElement = document.querySelector("#codex-root");
    if (!rootElement) return;
    document.querySelectorAll("[data-open-codex]").forEach(button => button.addEventListener("click", () => open()));
    document.addEventListener("keydown", event => {
      if (rootElement.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if ((event.key === "ArrowLeft" || event.key === "ArrowRight") &&
          !event.target.matches("input, textarea, select")) {
        const index = SECTIONS.findIndex(section => section[0] === view.section);
        const next = index + (event.key === "ArrowLeft" ? -1 : 1);
        if (SECTIONS[next]) navigateSection(SECTIONS[next][0]);
        event.preventDefault();
      }
      event.stopImmediatePropagation();
    });
    initialized = true;
  }

  function open(section = view.section, entryIdValue = null) {
    if (!rootElement) init();
    if (!rootElement) return;
    view.section = SECTION_BY_ID[section] ? section : "items";
    view.selected = entryIdValue;
    view.limit = 60;
    view.query = "";
    view.rarity = "all";
    view.category = "all";
    buildEntries();
    setDiscovery("record:records-overview", "discovered", "Thư Viện Vĩ Đại được mở");
    setDiscovery("record:records-history", "discovered", "Thư Viện Vĩ Đại được mở");
    rootElement.hidden = false;
    document.body.classList.add("codex-open");
    render();
  }

  function close() {
    if (!rootElement) return;
    rootElement.hidden = true;
    document.body.classList.remove("codex-open");
  }

  function filteredEntries() {
    const query = view.query.trim().toLocaleLowerCase("vi");
    let result = sectionEntries(view.section);
    if (view.rarity !== "all") result = result.filter(entry => entry.rarity === view.rarity);
    if (view.category !== "all") {
      result = result.filter(entry => entry.category === view.category || entry.type === view.category || entry.slot === view.category);
    }
    if (query) {
      result = result.filter(entry => {
        const searchable = [
          entry.title, entry.id, entry.sourceId, entry.summary, entry.description,
          entry.category, entry.slot, ...(entry.tags || []), ...Object.keys(entry.stats || {})
        ].join(" ").toLocaleLowerCase("vi");
        return searchable.includes(query);
      });
    }
    const rarityOrder = Object.fromEntries(ITEM_RARITIES.map((rarity, index) => [rarity.id, index]));
    result.sort((a, b) => {
      if (view.sort === "rarity") return (rarityOrder[b.rarity] ?? -1) - (rarityOrder[a.rarity] ?? -1) || a.title.localeCompare(b.title, "vi");
      if (view.sort === "discovery") return STATE_RANK[stateOf(b)] - STATE_RANK[stateOf(a)] || a.title.localeCompare(b.title, "vi");
      if (view.sort === "level") return (a.source?.requiredDepth || 0) - (b.source?.requiredDepth || 0) || a.title.localeCompare(b.title, "vi");
      return a.title.localeCompare(b.title, "vi");
    });
    return result;
  }

  function makeButton(label, className, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className || "";
    button.textContent = label;
    if (action) button.addEventListener("click", action);
    return button;
  }

  function showTooltip(element, entry) {
    const tooltip = rootElement.querySelector(".codex-tooltip");
    const discovered = stateOf(entry) !== "unknown";
    tooltip.textContent = discovered ? `${entry.title} — ${entry.summary || entry.description}` : "Chưa được khám phá.";
    tooltip.hidden = false;
    const rect = element.getBoundingClientRect();
    const tipRect = tooltip.getBoundingClientRect();
    tooltip.style.left = `${Math.max(8, Math.min(window.innerWidth - tipRect.width - 8, rect.left + rect.width / 2 - tipRect.width / 2))}px`;
    tooltip.style.top = `${Math.max(8, Math.min(window.innerHeight - tipRect.height - 8, rect.bottom + 8))}px`;
  }

  function bindTooltip(element, entry) {
    element.addEventListener("mouseenter", () => showTooltip(element, entry));
    element.addEventListener("focus", () => showTooltip(element, entry));
    element.addEventListener("mouseleave", () => { rootElement.querySelector(".codex-tooltip").hidden = true; });
    element.addEventListener("blur", () => { rootElement.querySelector(".codex-tooltip").hidden = true; });
  }

  function render() {
    rootElement.replaceChildren();
    const shell = document.createElement("section");
    shell.className = "codex-book";
    shell.setAttribute("role", "dialog");
    shell.setAttribute("aria-modal", "true");
    shell.setAttribute("aria-label", "Thư Viện Vĩ Đại");
    shell.innerHTML = `
      <header class="codex-cover">
        <div class="codex-cover-emblem">✦</div>
        <div><small>THƯ VIỆN CỦA VỰC SÂU</small><h1>THE GRAND CODEX</h1></div>
        <span class="codex-overall-progress"></span>
        <button type="button" class="codex-close" aria-label="Đóng Codex">×</button>
      </header>
      <div class="codex-storage-warning" hidden></div>
      <div class="codex-spread">
        <nav class="codex-navigation" aria-label="Các chương Codex"></nav>
        <main class="codex-page">
          <div class="codex-page-head"><div><small class="codex-kicker"></small><h2 class="codex-section-title"></h2></div><div class="codex-section-progress"></div></div>
          <div class="codex-toolbar">
            <label class="codex-search"><span>⌕</span><input type="search" placeholder="Tìm tên, ID, hiệu ứng..." aria-label="Tìm trong Codex"></label>
            <select class="codex-category-filter" aria-label="Lọc danh mục"><option value="all">Mọi loại</option></select>
            <select class="codex-rarity-filter" aria-label="Lọc độ hiếm"><option value="all">Mọi độ hiếm</option></select>
            <select class="codex-sort" aria-label="Sắp xếp"><option value="name">Tên</option><option value="rarity">Độ hiếm</option><option value="level">Cấp / tầng</option><option value="discovery">Khám phá</option></select>
          </div>
          <div class="codex-columns">
            <section class="codex-entry-column"><div class="codex-entry-count"></div><div class="codex-entry-list"></div><button class="codex-more" type="button" hidden>XEM THÊM</button></section>
            <article class="codex-detail" aria-live="polite"></article>
          </div>
        </main>
      </div>
      <div class="codex-tooltip" role="tooltip" hidden></div>`;
    rootElement.append(shell);
    shell.querySelector(".codex-close").addEventListener("click", close);
    renderNavigation(shell);
    renderSection(shell);
    saveState();
  }

  function renderNavigation(shell) {
    const navigation = shell.querySelector(".codex-navigation");
    const completion = globalProgress();
    navigation.innerHTML = `<div class="codex-librarian"><span class="codex-librarian-sprite"></span><b>Thủ Thư</b><small>Tri thức là vũ khí.</small></div><div class="codex-global-progress"><span>KHÁM PHÁ</span><b>${completion.found}/${completion.total}</b><i><em style="width:${completion.percent}%"></em></i></div>`;
    const librarianPortrait = document.createElement("canvas");
    librarianPortrait.width = librarianPortrait.height = 48;
    SpriteCache.portrait(librarianPortrait, "librarian", 2);
    navigation.querySelector(".codex-librarian-sprite").append(librarianPortrait);
    for (const [id, label, icon] of SECTIONS) {
      const progress = progressFor(id);
      const button = makeButton("", `codex-nav-item${view.section === id ? " active" : ""}`, () => navigateSection(id));
      button.innerHTML = `<span class="codex-nav-icon">${icon}</span><span class="codex-nav-copy"><b></b><small></small></span><i>${progress.found}/${progress.total}</i>`;
      button.querySelector(".codex-nav-copy b").textContent = label;
      button.querySelector(".codex-nav-copy small").textContent = `${progress.percent}% · ${progress.researched} nghiên cứu`;
      navigation.append(button);
    }
  }

  function navigateSection(section) {
    view.section = section;
    view.selected = null;
    view.limit = 60;
    view.query = "";
    view.category = "all";
    view.rarity = "all";
    render();
  }

  function renderSection(shell) {
    const [sectionId, label] = SECTION_BY_ID[view.section];
    const progress = progressFor(sectionId);
    shell.querySelector(".codex-kicker").textContent = "CHƯƠNG";
    shell.querySelector(".codex-section-title").textContent = `${label} (${progress.found}/${progress.total})`;
    shell.querySelector(".codex-section-progress").textContent = `${progress.found}/${progress.total} · ${progress.percent}% KHÁM PHÁ`;
    const categorySelect = shell.querySelector(".codex-category-filter");
    const currentEntries = sectionEntries(sectionId);
    const categories = [...new Set(currentEntries.map(entry => entry.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi"));
    for (const category of categories) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categorySelect.append(option);
    }
    categorySelect.value = categories.includes(view.category) ? view.category : "all";
    const raritySelect = shell.querySelector(".codex-rarity-filter");
    for (const rarity of ITEM_RARITIES) {
      const option = document.createElement("option");
      option.value = rarity.id;
      option.textContent = rarity.name;
      raritySelect.append(option);
    }
    raritySelect.hidden = !currentEntries.some(entry => entry.rarity);
    raritySelect.value = view.rarity;
    shell.querySelector(".codex-sort").value = view.sort;
    const search = shell.querySelector(".codex-search input");
    search.value = view.query;
    search.addEventListener("input", () => { view.query = search.value; view.limit = 60; renderResults(shell); });
    categorySelect.addEventListener("change", () => { view.category = categorySelect.value; view.limit = 60; renderResults(shell); });
    raritySelect.addEventListener("change", () => { view.rarity = raritySelect.value; view.limit = 60; renderResults(shell); });
    shell.querySelector(".codex-sort").addEventListener("change", event => { view.sort = event.target.value; renderResults(shell); });
    shell.querySelector(".codex-more").addEventListener("click", () => { view.limit += 60; renderResults(shell); });
    renderResults(shell);
  }

  function createPreview(entry, target) {
    if (entry.type === "monster" || entry.type === "boss") {
      const canvas = document.createElement("canvas");
      SpriteCache.portrait(canvas, entry.source.sprite, 5);
      target.append(canvas);
    } else if (entry.type === "active") {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 64;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = "#291e19";
      ctx.fillRect(4, 4, 56, 56);
      const icon = createActionModel(entry.source.id, 3);
      ctx.drawImage(icon, 8, 8, 48, 48);
      target.append(canvas);
    } else if (entry.sourceType === "gear" || entry.sourceType === "totem") {
      target.append(createItemModel(entry.source, 3));
    } else if (entry.type === "consumable") {
      target.append(typeof hero !== "undefined" && hero ? itemModel(entry.source, 3) : createConsumableModel(entry.source, 3));
    } else if (entry.type === "class") {
      const canvas = document.createElement("canvas");
      SpriteCache.portrait(canvas, entry.source.sprite, 5);
      target.append(canvas);
    } else if (entry.type === "material") {
      target.append(createMaterialModel(entry.source));
    } else {
      const emblem = document.createElement("span");
      emblem.className = "codex-detail-emblem";
      emblem.textContent = entry.type === "dungeon" ? "▣" : entry.type === "curse" ? "☾" : "✦";
      target.append(emblem);
    }
  }

  function createMaterialModel(material) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const palettes = {
      scrap: ["#6e7775", "#c5c6ad", "#343b3c"],
      essence: ["#49a9d8", "#b8efff", "#235b92"],
      rareOre: ["#8b67be", "#e7c1ff", "#45316e"],
      cursedAsh: ["#d05a3b", "#ffbd56", "#622b36"]
    };
    const patterns = {
      scrap: ["................", "......111.......", "....112221......", "...12222221.....", "...12222221.....", "....122221......", ".....1221.......", "....11111.......", "...1222221......", "..122222221.....", "..122222221.....", "...1222221......", "....11111.......", "................"],
      essence: ["................", ".......1........", "......121.......", ".....12221......", "....1222221.....", "...122222221....", "...122222221....", "....1222221.....", ".....12221......", "......121.......", ".......1........", "................"],
      rareOre: ["................", ".....1111.......", "...11222211.....", "..1222222221....", ".122222222221...", ".122222222221...", "..1222222221....", "...11222211.....", ".....1111.......", "................"],
      cursedAsh: ["................", ".......1........", "......121.......", ".....12221......", "....1222221.....", "...122222221....", "..12222222221...", "..12222222221...", "...122222221....", "....1222221.....", ".....11111......", "................"]
    };
    const colors = palettes[material.id] || palettes.scrap;
    const rows = patterns[material.id] || patterns.scrap;
    ctx.fillStyle = "#19120d";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    rows.forEach((row, y) => [...row].forEach((value, x) => {
      if (value !== ".") {
        ctx.fillStyle = colors[Number(value) - 1];
        ctx.fillRect(x * 4, y * 4, 4, 4);
      }
    }));
    return canvas;
  }

  function renderResults(shell) {
    const list = shell.querySelector(".codex-entry-list");
    const results = filteredEntries();
    shell.querySelector(".codex-entry-count").textContent = `${results.length} ĐỀ MỤC`;
    list.replaceChildren();
    for (const entry of results.slice(0, view.limit)) {
      const discovery = stateOf(entry);
      const card = makeButton("", `codex-entry-card${view.selected === entry.id ? " selected" : ""}`, () => {
        view.selected = entry.id;
        if (discovery === "encountered" || discovery === "discovered") {
          setDiscovery(entry.id, "fully_researched", "Đọc hồ sơ trong Codex");
        }
        render();
      });
      card.setAttribute("aria-label", `${entry.title}, ${STATE_LABELS[discovery]}`);
      card.innerHTML = `<span class="codex-entry-icon"></span><span class="codex-entry-copy"><b></b><small></small></span><span class="codex-entry-state"></span>`;
      createPreview(entry, card.querySelector(".codex-entry-icon"));
      card.querySelector(".codex-entry-copy b").textContent = entry.title;
      card.querySelector(".codex-entry-copy small").textContent = `${entry.category}${entry.rarity ? ` · ${entry.rarity.toUpperCase()}` : ""}`;
      card.querySelector(".codex-entry-state").textContent = STATE_LABELS[discovery];
      card.dataset.state = discovery;
      bindTooltip(card, entry);
      list.append(card);
    }
    const more = shell.querySelector(".codex-more");
    more.hidden = results.length <= view.limit;
    more.textContent = `XEM THÊM · ${Math.min(60, results.length - view.limit)} / CÒN ${results.length - view.limit}`;
    const selected = results.find(entry => entry.id === view.selected);
    renderDetail(shell.querySelector(".codex-detail"), selected || null);
  }

  function appendFact(parent, label, value) {
    if (value === undefined || value === null || value === "") return;
    const row = document.createElement("div");
    row.className = "codex-fact";
    const key = document.createElement("b");
    key.textContent = label;
    const text = document.createElement("span");
    text.textContent = String(value);
    row.append(key, text);
    parent.append(row);
  }

  function renderDetail(target, entry) {
    target.replaceChildren();
    if (!entry) {
      const empty = document.createElement("div");
      empty.className = "codex-detail-empty";
      empty.innerHTML = "<span>✦</span><b>Chọn một trang để đọc</b><small>Những bí mật chưa khám phá sẽ được ghi lại khi bạn chạm trán chúng.</small>";
      target.append(empty);
      return;
    }
    if (stateOf(entry) === "unknown") {
      const hidden = document.createElement("div");
      hidden.className = "codex-detail-empty";
      hidden.innerHTML = "<span>?</span><b>???</b><small>Chưa được khám phá. Hãy chạm trán nó trong dungeon.</small>";
      target.append(hidden);
      return;
    }
    const page = document.createElement("div");
    page.className = "codex-detail-page";
    page.innerHTML = `<div class="codex-detail-heading"><div class="codex-detail-preview"></div><div><small class="codex-detail-type"></small><h3></h3><span class="codex-state-chip"></span></div></div><p class="codex-detail-summary"></p><div class="codex-detail-facts"></div><div class="codex-detail-sources"></div><div class="codex-detail-links"></div><div class="codex-research-area"></div>`;
    const details = state.progress[entry.id] || {};
    page.querySelector(".codex-detail-type").textContent = entry.category;
    page.querySelector("h3").textContent = entry.title;
    page.querySelector(".codex-state-chip").textContent = STATE_LABELS[stateOf(entry)];
    page.querySelector(".codex-detail-summary").textContent = entry.description || entry.summary || "Không có mô tả bổ sung trong dữ liệu game.";
    createPreview(entry, page.querySelector(".codex-detail-preview"));
    const facts = page.querySelector(".codex-detail-facts");
    appendFact(facts, "ID nguồn", entry.sourceId);
    if (entry.rarity) appendFact(facts, "Độ hiếm", ITEM_RARITIES.find(rarity => rarity.id === entry.rarity)?.name || entry.rarity);
    if (entry.slot) appendFact(facts, "Vị trí", GEAR_SLOTS.find(slot => slot.id === entry.slot)?.name || entry.slot);
    if (entry.type === "monster" || entry.type === "boss") {
      appendFact(facts, "Loại", entry.source.type);
      appendFact(facts, "HP / ATK / DEF", `${entry.source.hp} / ${entry.source.atk} / ${entry.source.def}`);
      appendFact(facts, "XP / vàng", `${entry.source.xp} XP · ${entry.source.gold.join("–")} vàng`);
      appendFact(facts, "Hành vi", [entry.source.fast && "nhanh", entry.source.ranged && `tầm xa ${entry.source.ranged}`, entry.source.stationary && "đứng yên", entry.source.charge && "lao tới", entry.source.regen && `hồi ${entry.source.regen}/lượt`, entry.source.poison && "độc", entry.source.burn && "bỏng", entry.source.summon && "triệu hồi"].filter(Boolean).join(" · ") || "Di chuyển/đánh thường theo AI hiện tại");
      appendFact(facts, "Drops thực tế", entry.drops.join(" "));
    } else if (entry.type === "active") {
      appendFact(facts, "Nhân vật", entry.heroClass.name);
      appendFact(facts, "Sát thương", entry.stats.damageType);
      appendFact(facts, "Hồi chiêu gốc", `${entry.stats.cooldown} lượt; có thể được giảm bởi class/trang bị`);
      appendFact(facts, "Năng lượng", `${entry.stats.baseMana} MP cơ bản; chỉ số trang bị có thể đổi chi phí`);
      appendFact(facts, "Nâng cấp hiện có", "Mốc cây kỹ năng cấp 2, dữ liệu hiệu ứng hiển thị ở các nhánh liên quan.");
    } else if (entry.type === "passive") {
      appendFact(facts, "Lợi ích", entry.source.pros.join(" · "));
      appendFact(facts, "Đánh đổi", entry.source.con);
    } else if (entry.type === "tree") {
      appendFact(facts, "Nhánh", BRANCH_LABELS[entry.source.branch]);
      appendFact(facts, "Hiệu ứng thật", RPGSkills.BRANCH_EFFECTS[entry.source.branch].text);
      appendFact(facts, "Mốc", "Điểm thuộc nhánh tăng từ cấp 1 đến 5; node kỹ năng thực tế mở tại cấp 2.");
    } else if (entry.stats && Object.keys(entry.stats).length) {
      appendFact(facts, "Chỉ số", formatEffects(entry.stats));
      if (entry.source?.enchantments?.length) appendFact(facts, "Phù phép", entry.source.enchantments.map(enchantment => `${enchantment.stat} ${enchantment.value} (${enchantment.tier})`).join(" · "));
      if (entry.source?.curses?.length) appendFact(facts, "Lời nguyền", entry.source.curses.map(curse => RPGSystems.CURSES.find(definition => definition.id === curse.id)?.name || curse.id).join(" · "));
      if (entry.source?.enhancementLevel !== undefined) appendFact(facts, "Cường hóa", `${entry.source.enhancementLevel}/5`);
    }
    if (entry.materials?.length) appendFact(facts, "Nguyên liệu rơi", entry.materials.map(id => RPGSystems.MATERIALS.find(material => material.id === id)?.name || id).join(" · "));
    if (entry.type === "dungeon") {
      appendFact(facts, "Biome", entry.source.biome.name);
      appendFact(facts, "Quái vật", entry.source.biome.monsters.map(id => MONSTERS[id]?.name || id).join(" · "));
      if (entry.source.bossFloor) appendFact(facts, "Trùm", MONSTERS[entry.source.biome.boss]?.name || entry.source.biome.boss);
      appendFact(facts, "Mức độ", `${settings.difficulty} · số phòng/quái/sự kiện theo luật sinh dungeon hiện tại`);
    }
    if (entry.type === "material") {
      appendFact(facts, "Số lượng đang mang", (typeof hero !== "undefined" && hero?.materials?.[entry.source.id]) || 0);
      appendFact(facts, "Nguồn", entry.source.id === "essence" ? "Quái thường 8%; boss 2 chắc chắn." :
        entry.source.id === "scrap" ? "Quái thường 42%; tháo dỡ đồ." :
          entry.source.id === "rareOre" ? "Boss 1 chắc chắn; tháo dỡ/công thức." : "Quái thường 2%; boss 1 chắc chắn; hệ tháo dỡ.");
    }
    if (entry.type === "recipe") {
      appendFact(facts, "Chi phí", `${entry.source.gold} vàng · ${formatMaterials(entry.source.materials)}`);
      if (entry.source.requiredDepth) appendFact(facts, "Mở khóa tầng", entry.source.requiredDepth);
    }
    if (entry.type === "curse") {
      appendFact(facts, "Mặt trái", formatEffects(entry.source.negativeEffects));
      appendFact(facts, "Mặt lợi", formatEffects(entry.source.positiveEffects));
      appendFact(facts, "Tẩy lời nguyền", `${entry.source.cleanseCost} vàng · ${formatMaterials(entry.source.cleanseMaterials)}`);
    }
    if (entry.type === "enchantment") appendFact(facts, "Nguồn cấu hình", entry.summary);
    if (entry.section === "records") renderRecordsFacts(entry, facts);

    if (entry.sources?.length) renderSources(page, entry.sources);
    if (entry.type === "monster" || entry.type === "boss") renderMonsterDrops(page, entry);
    renderCrossReferences(page, entry);
    const discoveredAt = details.firstDiscoveredAt ? new Date(details.firstDiscoveredAt).toLocaleString("vi-VN") : "Chưa ghi nhận";
    appendFact(facts, "Lần đầu ghi nhận", discoveredAt);
    if (details.encounterCount) appendFact(facts, "Số lần chạm trán", details.encounterCount);
    const researchArea = page.querySelector(".codex-research-area");
    if (stateOf(entry) !== "fully_researched") {
      researchArea.append(makeButton("ĐÁNH DẤU ĐÃ NGHIÊN CỨU", "codex-study-button", () => {
        setDiscovery(entry.id, "fully_researched", "Người chơi nghiên cứu hồ sơ");
        render();
      }));
    }
    target.append(page);
  }

  function renderRecordsFacts(entry, facts) {
    const counters = state.counters;
    const uniqueMonsters = new Set(state.history.filter(event => event.kind === "monster-killed").map(event => event.id)).size;
    appendFact(facts, "Quái đã hạ (từ Codex)", counters["monster-killed"] || 0);
    appendFact(facts, "Loài đã hạ", `${uniqueMonsters}/${Object.keys(MONSTERS).length}`);
    appendFact(facts, "Boss đã hạ", counters["boss-killed"] || 0);
    appendFact(facts, "Vật phẩm nhận", counters["item-collected"] || 0);
    appendFact(facts, "Vật phẩm chế tạo", counters["item-crafted"] || 0);
    appendFact(facts, "Phù phép", counters.enchanted || 0);
    appendFact(facts, "Lời nguyền đã tẩy", counters["curse-cleansed"] || 0);
    appendFact(facts, "Dungeon hoàn thành", counters["dungeon-cleared"] || 0);
    appendFact(facts, "Vàng nhận", state.history.filter(event => event.kind === "gold-earned").reduce((sum, event) => sum + (event.amount || 0), 0));
    appendFact(facts, "Vàng chi", state.history.filter(event => event.kind === "gold-spent").reduce((sum, event) => sum + (event.amount || 0), 0));
    appendFact(facts, "Dữ liệu lịch sử", "Chỉ ghi từ thời điểm Codex được cài đặt; không giả định lịch sử trước đây.");
    if (entry.id.endsWith("records-history")) {
      const recent = state.history.slice(-30).reverse().map(event =>
        `${new Date(event.at).toLocaleString("vi-VN")} · ${event.kind}${event.title ? ` · ${event.title}` : ""}`);
      appendFact(facts, "30 mốc gần nhất", recent.join(" | ") || "Chưa ghi nhận sự kiện.");
    }
  }

  function renderSources(page, sources) {
    const wrapper = document.createElement("section");
    wrapper.className = "codex-related-block";
    const heading = document.createElement("h4");
    heading.textContent = "NGUỒN NHẬN / ĐIỀU KIỆN";
    wrapper.append(heading);
    for (const source of sources) {
      const row = document.createElement("div");
      row.className = "codex-source-row";
      const label = document.createElement("b");
      label.textContent = source.label;
      const details = document.createElement("small");
      const fields = [];
      if (Number.isFinite(source.chance)) fields.push(`${(source.chance * 100).toLocaleString("vi-VN", { maximumFractionDigits: 4 })}% lượt chọn`);
      if (source.quantity) fields.push(`số lượng ${source.quantity}`);
      if (source.condition) fields.push(source.condition);
      details.textContent = fields.join(" · ") || "Nguồn lấy từ định nghĩa game.";
      row.append(label, details);
      wrapper.append(row);
      for (const id of source.related || []) {
        const ref = getEntry(id);
        if (ref) wrapper.append(makeButton(`MỞ · ${ref.title}`, "codex-inline-link", () => open(ref.section, ref.id)));
      }
    }
    page.querySelector(".codex-detail-sources").append(wrapper);
  }

  function renderMonsterDrops(page, entry) {
    const wrapper = document.createElement("section");
    wrapper.className = "codex-related-block";
    wrapper.innerHTML = "<h4>BẢNG RƠI THỰC TẾ</h4>";
    for (const drop of entry.drops || []) {
      const row = document.createElement("div");
      row.className = "codex-source-row";
      const label = document.createElement("b");
      label.textContent = drop;
      row.append(label);
      wrapper.append(row);
    }
    if (!entry.source.boss) {
      const sources = [
        { id: "material:scrap", chance: 0.42 },
        { id: "material:essence", chance: 0.08 },
        { id: "material:cursedAsh", chance: 0.02 }
      ];
      for (const source of sources) {
        const material = getEntry(source.id);
        if (!material) continue;
        const ref = makeButton(`${material.title} · ${(source.chance * 100).toFixed(0)}% · ×1`, "codex-inline-link", () => open("materials", material.id));
        wrapper.append(ref);
      }
    } else {
      for (const id of ["material:essence", "material:rareOre", "material:cursedAsh"]) {
        const material = getEntry(id);
        if (material) wrapper.append(makeButton(`${material.title} · đảm bảo`, "codex-inline-link", () => open("materials", id)));
      }
    }
    page.querySelector(".codex-detail-sources").append(wrapper);
  }

  function renderCrossReferences(page, entry) {
    const wrapper = document.createElement("section");
    wrapper.className = "codex-related-block";
    const heading = document.createElement("h4");
    heading.textContent = "THAM CHIẾU LIÊN QUAN";
    wrapper.append(heading);
    let count = 0;
    for (const id of [...new Set(entry.related || [])]) {
      if (SECTION_BY_ID[id]) {
        count++;
        wrapper.append(makeButton(`↗ ${SECTION_BY_ID[id][1]}`, "codex-inline-link", () => open(id)));
        continue;
      }
      const related = getEntry(id);
      if (!related) continue;
      count++;
      const button = makeButton(`↗ ${related.title}`, "codex-inline-link", () => open(related.section, related.id));
      button.disabled = stateOf(related) === "unknown";
      button.title = button.disabled ? "Chưa khám phá" : "Mở trang tham chiếu";
      wrapper.append(button);
    }
    if (!count) {
      const empty = document.createElement("small");
      empty.textContent = "Chưa có liên kết dữ liệu cho mục này.";
      wrapper.append(empty);
    }
    page.querySelector(".codex-detail-links").append(wrapper);
  }

  function openLibrarian() {
    open("items");
  }

  function activeEntries() {
    buildEntries();
    return entries.slice();
  }

  root.RPGCodex = Object.freeze({
    init, open, close, openLibrarian, buildEntries: activeEntries,
    setDiscovery, encounterMonster, markItem, record,
    sectionProgress: progressFor, globalProgress, getState: () => JSON.parse(JSON.stringify(state))
  });
  init();
})(globalThis);
