(function (root) {
  const RARITIES = ["common", "uncommon", "rare", "legend", "mythic"];
  const SLOTS = ["weapon", "helmet", "armor", "boots", "accessory", "totem"];
  const STAT_RULES = {
    maxHp: { min: 1, max: 9999, round: "floor" },
    atk: { min: 0, max: 999, round: "round" },
    def: { min: 0, max: 999, round: "round" },
    crit: { min: 0, max: 75, round: "round" },
    critDamage: { min: 1, max: 4, round: "fraction" },
    dodge: { min: 0, max: 75, round: "round" },
    attackSpeed: { min: 0, max: 2, round: "fraction" },
    moveSpeed: { min: 0.5, max: 2, round: "fraction" },
    regen: { min: 0, max: 20, round: "fraction" },
    maxMana: { min: 0, max: 999, round: "round" },
    manaRegen: { min: 0, max: 20, round: "fraction" },
    cooldownReduction: { min: 0, max: 0.4, round: "fraction" },
    manaCost: { min: -0.75, max: 2, round: "fraction" },
    physicalDamage: { min: -0.5, max: 2, round: "fraction" },
    shadowDamage: { min: -0.5, max: 2, round: "fraction" },
    fireDamage: { min: -0.5, max: 2, round: "fraction" },
    iceDamage: { min: -0.5, max: 2, round: "fraction" },
    lightningDamage: { min: -0.5, max: 2, round: "fraction" },
    armorPenetration: { min: 0, max: 0.75, round: "fraction" },
    elementalPenetration: { min: 0, max: 0.75, round: "fraction" },
    damageReduction: { min: 0, max: 0.65, round: "fraction" },
    physicalResistance: { min: 0, max: 0.75, round: "fraction" },
    fireResistance: { min: 0, max: 0.75, round: "fraction" },
    iceResistance: { min: 0, max: 0.75, round: "fraction" },
    lightningResistance: { min: 0, max: 0.75, round: "fraction" },
    shadowResistance: { min: 0, max: 0.75, round: "fraction" },
    lifeSteal: { min: 0, max: 0.35, round: "fraction" },
    lifeOnHit: { min: 0, max: 20, round: "fraction" },
    healingBonus: { min: -0.5, max: 1, round: "fraction" },
    statusChance: { min: 0, max: 0.75, round: "fraction" },
    statusDuration: { min: 0, max: 5, round: "round" }
  };
  const PERCENT_STATS = new Set([
    "attackSpeed", "moveSpeed", "cooldownReduction", "physicalDamage", "shadowDamage",
    "fireDamage", "iceDamage", "lightningDamage", "armorPenetration", "elementalPenetration",
    "damageReduction", "physicalResistance", "fireResistance", "iceResistance", "lightningResistance",
    "shadowResistance", "lifeSteal", "healingBonus", "statusChance", "skillDamage", "gold", "goldPct", "maxHpPct", "manaCost"
  ]);
  const ARCHETYPES = [
    { id: "blood-reaper", name: "Huyết Nguyệt", stats: ["leech", "regen", "lifeSteal", "healingBonus"], tags: ["leech", "regen"] },
    { id: "shadow-assassin", name: "Bóng Đêm", stats: ["crit", "critDamage", "dodge", "shadowDamage"], tags: ["dodge", "crit"] },
    { id: "elemental-master", name: "Nguyên Tố", stats: ["fireDamage", "iceDamage", "lightningDamage", "elementalPenetration"], tags: ["burn", "frost", "echo"] },
    { id: "iron-guardian", name: "Thành Đồng", stats: ["def", "maxHp", "damageReduction", "ward"], tags: ["tank", "ward"] },
    { id: "berserker", name: "Cuồng Chiến", stats: ["atk", "attackSpeed", "crit"], tags: ["burn", "stagger"] },
    { id: "soul-summoner", name: "Triệu Hồn", stats: ["maxMana", "manaRegen", "cooldownReduction", "skillDamage"], tags: ["echo", "ward"] }
  ];
  const CROSS_SYNERGIES = [
    { id: "blood-tempo", name: "Huyết Tốc", requires: ["lifeSteal", "attackSpeed"], threshold: [0.05, 0.1], bonus: { lifeOnHit: 1 } },
    { id: "fatal-precision", name: "Đòn Kết Liễu", requires: ["crit", "critDamage"], threshold: [10, 0.25], bonus: { physicalDamage: 0.08 } },
    { id: "void-piercer", name: "Xuyên Bóng", requires: ["shadowDamage", "armorPenetration"], threshold: [0.1, 0.1], bonus: { shadowDamage: 0.06 } },
    { id: "living-bulwark", name: "Pháo Đài Sinh Mệnh", requires: ["maxHp", "damageReduction"], threshold: [8, 0.1], bonus: { healingBonus: 0.08 } },
    { id: "arcane-cycle", name: "Vòng Tuần Hoàn", requires: ["maxMana", "cooldownReduction"], threshold: [8, 0.1], bonus: { manaRegen: 1 } },
    { id: "elemental-affliction", name: "Dị Thường Nguyên Tố", requires: ["fireDamage", "statusChance"], threshold: [0.1, 0.15], bonus: { statusDuration: 1 } }
  ];
  const ENCHANTABLE_STATS = {
    weapon: ["atk", "crit", "critDamage", "attackSpeed", "lifeSteal", "physicalDamage", "shadowDamage", "fireDamage", "iceDamage", "lightningDamage", "armorPenetration"],
    helmet: ["maxHp", "def", "crit", "cooldownReduction", "maxMana", "manaRegen"],
    armor: ["maxHp", "def", "damageReduction", "physicalResistance", "fireResistance", "iceResistance"],
    boots: ["moveSpeed", "dodge", "attackSpeed", "statusChance"],
    accessory: ["atk", "crit", "critDamage", "lifeSteal", "shadowDamage", "fireDamage", "iceDamage", "lightningDamage", "armorPenetration", "elementalPenetration", "cooldownReduction"],
    totem: ["atk", "def", "maxHp", "lifeSteal", "regen", "goldPct"]
  };
  const ENCHANT_TIERS = [
    { id: "common", weight: 52, min: 0.65, max: 1 },
    { id: "uncommon", weight: 27, min: 0.9, max: 1.35 },
    { id: "rare", weight: 15, min: 1.15, max: 1.75 },
    { id: "epic", weight: 5, min: 1.5, max: 2.2 },
    { id: "legendary", weight: 1, min: 1.9, max: 2.7 }
  ];
  const ENCHANT_RANGES = {
    atk: [1, 4], def: [1, 3], maxHp: [3, 12], crit: [2, 8], critDamage: [0.08, 0.3],
    dodge: [2, 7], attackSpeed: [0.03, 0.12], moveSpeed: [0.03, 0.12], regen: [0.3, 1.5], goldPct: [0.03, 0.12],
    maxMana: [3, 12], manaRegen: [0.3, 1.5], cooldownReduction: [0.02, 0.1],
    damageReduction: [0.02, 0.09], physicalResistance: [0.04, 0.12], fireResistance: [0.04, 0.12], iceResistance: [0.04, 0.12],
    physicalDamage: [0.04, 0.16], shadowDamage: [0.04, 0.16],
    fireDamage: [0.04, 0.16], iceDamage: [0.04, 0.16], lightningDamage: [0.04, 0.16],
    armorPenetration: [0.03, 0.12], elementalPenetration: [0.03, 0.12], lifeSteal: [0.015, 0.07],
    lifeOnHit: [0.5, 2], healingBonus: [0.04, 0.16], statusChance: [0.04, 0.15], statusDuration: [1, 2]
  };
  const MATERIALS = [
    { id: "scrap", name: "Mảnh Kim Loại", sprite: "gear", description: "Vật liệu cơ bản để rèn và cường hóa." },
    { id: "essence", name: "Tinh Chất Ma Thuật", sprite: "crystal", description: "Tinh chất dùng để phù phép trang bị." },
    { id: "rareOre", name: "Quặng Hiếm", sprite: "ore", description: "Quặng quý dùng cho trang bị cấp cao." },
    { id:"cursedAsh",name:"Tro Nguyền",sprite:"fire",description:"Tro tàn để tẩy lời nguyền." },
    { id:"slimeGel",name:"Gel Slime",sprite:"slime",description:"Chất kết dính lấy từ slime." },
    { id:"beastHide",name:"Da Thú",sprite:"hide",description:"Da thô từ goblin và thú nhỏ." },
    { id:"venomSac",name:"Túi Nọc",sprite:"poison",description:"Túi độc của rắn và bọ cạp." },
    { id:"chitin",name:"Giáp Xác Côn Trùng",sprite:"chitin",description:"Mảnh vỏ cứng từ côn trùng." },
    { id:"wolfPelt",name:"Da Sói",sprite:"hide",description:"Da sói dày, giữ nhiệt tốt." },
    { id:"sporeSac",name:"Túi Bào Tử",sprite:"spore",description:"Bào tử nấm có đặc tính ma thuật." },
    { id:"boarTusk",name:"Nanh Lợn Rừng",sprite:"fang",description:"Nanh chắc khỏe dùng gia cố giáp." },
    { id:"feather",name:"Lông Cánh",sprite:"feather",description:"Lông của quái vật bay." },
    { id:"bone",name:"Xương Cổ",sprite:"bone",description:"Xương từ xác sống." },
    { id:"ancientCloth",name:"Vải Liệm Cổ",sprite:"cloth",description:"Vải bọc của xác ướp." },
    { id:"thornFiber",name:"Sợi Gai",sprite:"thorn",description:"Sợi thực vật sắc bén." },
    { id:"burrowScale",name:"Vảy Độn Thổ",sprite:"scale",description:"Vảy cứng từ sâu cát." },
    { id:"arcanePage",name:"Trang Sách Ma",sprite:"page",description:"Mảnh giấy phép thuật." },
    { id:"wraithDust",name:"Bụi U Linh",sprite:"dust",description:"Tàn dư của linh hồn." },
    { id:"demonHorn",name:"Sừng Ác Quỷ",sprite:"horn",description:"Sừng quỷ chứa năng lượng hắc ám." },
    { id:"bossCore",name:"Lõi Trùm",sprite:"core",description:"Lõi năng lượng của boss." }
  ];
  MATERIALS.push(...(root.CRAFTED_ARMOR_BLUEPRINTS || [])
    .filter(blueprint => !MATERIALS.some(material => material.id === blueprint.materialId))
    .map(blueprint => ({
      id: blueprint.materialId, name: "Nguyên Liệu " + blueprint.name,
      sprite: "material", description: "Nguyên liệu độc quyền rơi từ " + blueprint.monsterId + "; dùng để rèn " + blueprint.name + "."
    })));
  const CRAFT_RECIPES = [
    { id: "craft-iron-helm", name: "Mũ Thành Đồng", resultItemId: "gear-helmet-001", materials: { scrap: 4 }, gold: 20, requiredDepth: 1 },
    { id: "craft-vital-armor", name: "Giáp Rễ Sống", resultItemId: "gear-armor-001", materials: { scrap: 5, essence: 1 }, gold: 35, requiredDepth: 2 },
    { id: "craft-wind-boots", name: "Ủng Bước Gió", resultItemId: "gear-boots-001", materials: { scrap: 4, essence: 2 }, gold: 40, requiredDepth: 3 },
    { id: "craft-lucky-charm", name: "Bùa Tầm Bảo", resultItemId: "gear-accessory-001", materials: { essence: 3 }, gold: 45, requiredDepth: 4 },
    { id:"craft-boss-relic",name:"Di Vật Kẻ Chinh Phục",resultItemId:"gear-accessory-128",materials:{rareOre:2,essence:4},gold:100,requiredDepth:8 },
    { id:"craft-wolf-warden",name:"Giáp Hộ Vệ Bầy Sói",resultItemId:"crafted-wolf-warden",materials:{wolfPelt:5,beastHide:3,boarTusk:1},gold:65,requiredDepth:2 },
    { id:"craft-venom-stalker",name:"Giáp Kẻ Săn Nọc",resultItemId:"crafted-venom-stalker",materials:{venomSac:4,chitin:3,slimeGel:2},gold:85,requiredDepth:4 },
    { id:"craft-ashen-plate",name:"Giáp Tro Tàn",resultItemId:"crafted-ashen-plate",materials:{cursedAsh:3,bossCore:1,rareOre:3},gold:140,requiredDepth:8 },
    { id:"craft-spore-mantle",name:"Áo Choàng Bào Tử",resultItemId:"crafted-spore-mantle",materials:{sporeSac:4,arcanePage:2,essence:2},gold:105,requiredDepth:6 }
  ];
  CRAFT_RECIPES.push(...(root.CRAFTED_ARMOR_BLUEPRINTS || []).map(blueprint => ({
    id: "recipe-" + blueprint.id, name: blueprint.name, resultItemId: blueprint.id,
    materials: { [blueprint.materialId]: blueprint.materialQty, ...(blueprint.requiredDepth >= 4 ? { essence: 1 } : {}) },
    gold: 45 + blueprint.requiredDepth * 9, requiredDepth: blueprint.requiredDepth
  })));
  const CURSE_SPECS = [
    ["frail-soul", "Linh Hồn Mong Manh", "severe", { maxHpPct: -0.18 }, { maxMana: 8 }],
    ["weakened-body", "Thân Thể Suy Yếu", "moderate", { def: -2 }, { atk: 2 }],
    ["blood-debt", "Nợ Máu", "moderate", { regen: -1 }, { leech: 0.06 }],
    ["heavy-burden", "Gánh Nặng", "moderate", { moveSpeed: -0.12 }, { def: 2 }],
    ["fragile-mind", "Tâm Trí Rạn Vỡ", "moderate", { maxMana: -6 }, { crit: 5 }],
    ["hollow-vitality", "Sinh Lực Rỗng", "major", { maxHpPct: -0.12 }, { healingBonus: 0.2 }],
    ["diminished-edge", "Lưỡi Cùn", "minor", { atk: -2 }, { def: 1 }],
    ["broken-fortune", "Vận Mệnh Vỡ", "moderate", { crit: -6 }, { critDamage: 0.3 }],
    ["fading-shadow", "Bóng Mờ", "moderate", { shadowDamage: -0.15 }, { physicalDamage: 0.15 }],
    ["sealed-power", "Phong Ấn Sức Mạnh", "major", { skillDamage: -0.2 }, { maxHp: 10 }],
    ["unstable-enchantment", "Phù Phép Bất Ổn", "moderate", { crit: -4 }, { atk: 2 }],
    ["corrupted-defense", "Phòng Ngự Tha Hóa", "moderate", { physicalResistance: -0.15 }, { fireResistance: 0.12 }],
    ["blood-hunger", "Cơn Đói Máu", "moderate", { regen: -1 }, { lifeSteal: 0.08 }],
    ["berserkers-debt", "Món Nợ Cuồng Chiến", "major", { damageReduction: -0.12 }, { atk: 3 }],
    ["soul-drain", "Linh Hồn Cạn Kiệt", "moderate", { maxMana: -8 }, { manaRegen: 1.5 }],
    ["shadow-pursuit", "Săn Đuổi Bóng Tối", "moderate", { physicalDamage: -0.08 }, { shadowDamage: 0.18 }],
    ["last-stand", "Trận Cuối", "moderate", { atk: -1 }, { damageReduction: 0.1 }],
    ["echoing-pain", "Dư Âm Đau Đớn", "major", { damageReduction: -0.1 }, { skillDamage: 0.18 }],
    ["crimson-pact", "Khế Ước Đỏ", "severe", { maxHpPct: -0.22 }, { lifeSteal: 0.14 }],
    ["glass-soul", "Linh Hồn Thủy Tinh", "severe", { damageReduction: -0.18 }, { critDamage: 0.55 }],
    ["greedy-fortune", "Tài Lộc Tham Lam", "moderate", { salvageYield: -0.25 }, { goldPct: 0.25 }],
    ["unstable-soul", "Linh Hồn Bất Ổn", "major", { manaCost: 0.25 }, { skillDamage: 0.22 }],
    ["cursed-momentum", "Đà Nguyền", "moderate", { dodge: -5 }, { attackSpeed: 0.1 }],
    ["eternal-burden", "Gánh Nặng Vĩnh Cửu", "severe", { atk: -3 }, { def: 5 }]
  ];
  const CURSES = CURSE_SPECS.map(([id, name, severity, negative, positive]) => ({
    id, name, severity, negativeEffects: negative, positiveEffects: positive,
    cleanseCost: severity === "minor" ? 25 : severity === "moderate" ? 45 : severity === "major" ? 75 : 110,
    cleanseMaterials: severity === "minor" ? { cursedAsh: 1 } : { cursedAsh: 2, essence: 1 }
  }));
  const ENCHANT_RNG = {
    roll(random = Math.random) {
      const total = ENCHANT_TIERS.reduce((sum, tier) => sum + tier.weight, 0);
      let value = random() * total;
      for (const tier of ENCHANT_TIERS) {
        value -= tier.weight;
        if (value < 0) return tier;
      }
      return ENCHANT_TIERS[0];
    },
    create(stat, source = "random", random = Math.random) {
      const range = ENCHANT_RANGES[stat];
      if (!range) return null;
      const tier = this.roll(random);
      const magnitude = range[0] + random() * (range[1] - range[0]);
      const value = Number((magnitude * (tier.min + random() * (tier.max - tier.min))).toFixed(3));
      return { id: `enchant-${Date.now().toString(36)}-${Math.floor(random() * 1e6).toString(36)}`, stat, value, tier: tier.id, source };
    }
  };

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function calculateFinalStat(baseValue, modifiers = [], stat = "") {
    const values = modifiers.filter(modifier => modifier && Number.isFinite(modifier.value));
    const flat = values.filter(modifier => modifier.type === "flat").reduce((sum, modifier) => sum + modifier.value, 0);
    const percentage = values.filter(modifier => modifier.type === "percentage").reduce((sum, modifier) => sum + modifier.value, 0);
    const multipliers = values.filter(modifier => modifier.type === "multiplier")
      .reduce((product, modifier) => product * clamp(modifier.value, 0.25, 2.5), 1);
    const rule = STAT_RULES[stat] || { min: -9999, max: 9999, round: "fraction" };
    const result = clamp((Number(baseValue) + flat) * (1 + clamp(percentage, -0.75, 2)) * multipliers, rule.min, rule.max);
    return rule.round === "floor" ? Math.floor(result) : rule.round === "round" ? Math.round(result) : Number(result.toFixed(3));
  }

  function calculateModifierValue(modifiers = [], stat = "") {
    const values = modifiers.filter(modifier => modifier && Number.isFinite(modifier.value));
    const additive = values.filter(modifier => modifier.type !== "multiplier").reduce((sum, modifier) => sum + modifier.value, 0);
    const multiplier = values.filter(modifier => modifier.type === "multiplier")
      .reduce((product, modifier) => product * clamp(modifier.value, 0.25, 2.5), 1);
    const rule = STAT_RULES[stat] || { min: -9999, max: 9999 };
    return Number(clamp(additive * multiplier, rule.min, rule.max).toFixed(3));
  }

  function modifiersFromItem(item, source = "equipment") {
    const modifiers = [];
    for (const [stat, value] of Object.entries(item?.stats || {})) {
      if (!Number.isFinite(value)) continue;
      const percentage = stat.endsWith("Pct") || PERCENT_STATS.has(stat);
      const normalizedStat = stat.endsWith("Pct") ? stat.slice(0, -3) : stat;
      modifiers.push({ id: `${item.id}:${stat}`, stat: normalizedStat, value, type: percentage ? "percentage" : "flat", source });
    }
    for (const affix of item?.affixes || []) {
      if (affix && Number.isFinite(affix.value)) modifiers.push({ id: affix.id, stat: affix.stat, value: affix.value, type: affix.type || "flat", source });
    }
    for (const enchantment of item?.enchantments || []) {
      if (enchantment && Number.isFinite(enchantment.value)) modifiers.push({ id: enchantment.id, stat: enchantment.stat, value: enchantment.value, type: enchantment.type || (PERCENT_STATS.has(enchantment.stat) ? "percentage" : "flat"), source: "enchantment" });
    }
    for (const curse of item?.curses || []) {
      const definition = CURSES.find(entry => entry.id === curse.id);
      if (!definition) continue;
      for (const [stat, value] of Object.entries(definition.negativeEffects)) modifiers.push({ id: `${curse.id}:negative:${stat}`, stat: stat.endsWith("Pct") ? stat.slice(0, -3) : stat, value, type: stat.endsWith("Pct") || PERCENT_STATS.has(stat) ? "percentage" : "flat", source: "curse" });
      for (const [stat, value] of Object.entries(definition.positiveEffects)) modifiers.push({ id: `${curse.id}:positive:${stat}`, stat: stat.endsWith("Pct") ? stat.slice(0, -3) : stat, value, type: stat.endsWith("Pct") || PERCENT_STATS.has(stat) ? "percentage" : "flat", source: "curse" });
    }
    return modifiers;
  }

  function validateItemDefinitions(items) {
    const errors = [];
    const ids = new Set();
    for (const item of items || []) {
      if (!item || typeof item.id !== "string" || !item.id) { errors.push("Item is missing an ID."); continue; }
      if (ids.has(item.id)) errors.push(`Duplicate item ID: ${item.id}`);
      ids.add(item.id);
      if (!SLOTS.includes(item.slot)) errors.push(`Invalid slot for ${item.id}: ${item.slot}`);
      if (!RARITIES.includes(item.rarity)) errors.push(`Invalid rarity for ${item.id}: ${item.rarity}`);
      if (!item.model && !item.sprite) errors.push(`Missing model reference for ${item.id}`);
      for (const [stat, value] of Object.entries(item.stats || {})) {
        if (!STAT_RULES[stat] && !/^[a-z][A-Za-z0-9]*$/.test(stat)) errors.push(`Invalid stat name on ${item.id}: ${stat}`);
        if (!Number.isFinite(value)) errors.push(`Invalid stat value on ${item.id}: ${stat}`);
      }
    }
    return { valid: errors.length === 0, errors, count: ids.size };
  }

  function evaluateBuild(items) {
    const list = items || [];
    const affinity = Object.fromEntries(ARCHETYPES.map(archetype => {
      const tagScore = list.reduce((sum, item) => sum + (archetype.tags.includes(item.theme) || archetype.tags.includes(item.tag) ? 2 : 0), 0);
      const statScore = list.reduce((sum, item) => sum + archetype.stats.reduce((part, stat) => part + Math.abs(item.stats?.[stat] || 0) + (item.enchantments || []).filter(enchant => enchant.stat === stat).reduce((total, enchant) => total + Math.abs(enchant.value), 0), 0), 0);
      return [archetype.id, tagScore + statScore];
    }));
    return ARCHETYPES.map(archetype => ({ id: archetype.id, name: archetype.name, score: Number(affinity[archetype.id].toFixed(2)) }))
      .sort((a, b) => b.score - a.score);
  }

  function crossSynergies(items) {
    const modifiers = [];
    const stats = {};
    for (const item of items || []) {
      for (const modifier of modifiersFromItem(item)) stats[modifier.stat] = (stats[modifier.stat] || 0) + modifier.value;
    }
    for (const rule of CROSS_SYNERGIES) {
      if (rule.requires.every((stat, index) => stats[stat] >= rule.threshold[index])) {
        for (const [stat, value] of Object.entries(rule.bonus)) modifiers.push({ id: rule.id, stat, value, type: stat.endsWith("Pct") || stat.endsWith("Damage") ? "percentage" : "flat", source: "build-synergy" });
      }
    }
    return modifiers;
  }

  function canEnchant(item, stat) {
    return Boolean(item && ENCHANTABLE_STATS[item.slot]?.includes(stat) &&
      !(item.enchantments || []).some(enchantment => enchantment.stat === stat));
  }

  function validateSystemData(items, classes, monsters, animations = []) {
    const result = validateItemDefinitions(items);
    const errors = [...result.errors];
    const classIds = new Set((classes || []).map(entry => entry.id));
    for (const monster of Object.values(monsters || {})) {
      if (!monster.sprite) errors.push(`Monster ${monster.name || "unknown"} is missing a sprite reference.`);
    }
    for (const animation of animations) {
      if (!animation.id || !animation.frameCount || animation.frameDuration <= 0) errors.push(`Invalid animation definition: ${animation.id || "unknown"}`);
    }
    for (const recipe of CRAFT_RECIPES) {
      if (!(items || []).some(item => item.id === recipe.resultItemId)) errors.push(`Recipe ${recipe.id} references missing item ${recipe.resultItemId}`);
    }
    if (!classIds.size) errors.push("No playable class definitions found.");
    return { valid: errors.length === 0, errors, itemCount: result.count, curseCount: CURSES.length, recipeCount: CRAFT_RECIPES.length };
  }

  root.RPGSystems = Object.freeze({
    RARITIES, SLOTS, STAT_RULES, PERCENT_STATS, ARCHETYPES, CROSS_SYNERGIES, ENCHANTABLE_STATS,
    ENCHANT_TIERS, ENCHANT_RANGES, MATERIALS, CRAFT_RECIPES, CURSES,
    clamp, calculateFinalStat, calculateModifierValue, modifiersFromItem, validateItemDefinitions,
    evaluateBuild, crossSynergies, canEnchant, validateSystemData, ENCHANT_RNG
  });
})(globalThis);
