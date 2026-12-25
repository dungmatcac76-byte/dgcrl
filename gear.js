const ITEM_RARITIES = [
  { id: "common", name: "THƯỜNG", color: "#b9b6aa", power: 1 },
  { id: "uncommon", name: "BẤT THƯỜNG", color: "#76d39a", power: 1.35 },
  { id: "rare", name: "HIẾM", color: "#73b5ff", power: 1.8 },
  { id: "legend", name: "HUYỀN THOẠI", color: "#d792ff", power: 2.45 },
  { id: "mythic", name: "THẦN THOẠI", color: "#ffb951", power: 3.3 }
];

const GEAR_SLOTS = [
  { id: "helmet", name: "Mũ", models: ["helm", "crown", "mask", "hood", "horns", "circlet", "cap", "visor"] },
  { id: "armor", name: "Giáp", models: ["chest", "robe", "plate", "coat", "scale", "mantle", "leather", "mail", "bastion", "dragonhide", "duelist", "runic", "spiked", "vanguard", "platedrobe", "corsair"] },
  { id: "boots", name: "Chân", models: ["boots", "greaves", "sandals", "shoes", "sabaton", "treads", "wraps", "steps"] },
  { id: "accessory", name: "Phụ kiện", models: ["ring", "amulet", "orb", "charm", "relic", "brooch", "crystal", "seal"] }
];

const GEAR_THEMES = [
  { name: "Huyết Nguyệt", tag: "leech", colors: ["#e34d56", "#741d34", "#ffb36b"] },
  { name: "Rễ Sống", tag: "regen", colors: ["#79cf64", "#28583b", "#d0f18a"] },
  { name: "Thành Đồng", tag: "tank", colors: ["#a6b0bd", "#4d586b", "#f0d47a"] },
  { name: "Bão Tố", tag: "crit", colors: ["#7ad7ed", "#315e9c", "#e7f8ff"] },
  { name: "Độc Xà", tag: "poison", colors: ["#a8e260", "#456426", "#e9c45d"] },
  { name: "Tro Tàn", tag: "burn", colors: ["#ff8745", "#8d382d", "#ffd56d"] },
  { name: "Băng Kính", tag: "frost", colors: ["#92d9ff", "#416baf", "#e8fbff"] },
  { name: "Tầm Bảo", tag: "gold", colors: ["#f1d466", "#96702a", "#fff1a1"] },
  { name: "Bóng Đêm", tag: "dodge", colors: ["#ba8bf4", "#4b326f", "#ece0ff"] },
  { name: "Hư Không", tag: "echo", colors: ["#ef77cb", "#753e84", "#ffe4fa"] },
  { name: "Khai Sơn", tag: "stagger", colors: ["#e29b61", "#774733", "#ffe0a2"] },
  { name: "Linh Hồn", tag: "ward", colors: ["#75dbc4", "#276765", "#d6fff5"] }
];

const GEAR_SET_DEFINITIONS = [
  { id: "leech", name: "Huyết Nguyệt", rarity: "common", colors: ["#e34d56", "#741d34", "#ffb36b"] },
  { id: "regen", name: "Rễ Sống", rarity: "common", colors: ["#79cf64", "#28583b", "#d0f18a"] },
  { id: "tank", name: "Thành Đồng", rarity: "common", colors: ["#a6b0bd", "#4d586b", "#f0d47a"] },
  { id: "crit", name: "Bão Tố", rarity: "common", colors: ["#7ad7ed", "#315e9c", "#e7f8ff"] },
  { id: "poison", name: "Độc Xà", rarity: "common", colors: ["#a8e260", "#456426", "#e9c45d"] },
  { id: "burn", name: "Tro Tàn", rarity: "common", colors: ["#ff8745", "#8d382d", "#ffd56d"] },
  { id: "frost", name: "Băng Kính", rarity: "common", colors: ["#92d9ff", "#416baf", "#e8fbff"] },
  { id: "gold", name: "Tầm Bảo", rarity: "common", colors: ["#f1d466", "#96702a", "#fff1a1"] },
  { id: "dodge", name: "Bóng Đêm", rarity: "uncommon", colors: ["#ba8bf4", "#4b326f", "#ece0ff"] },
  { id: "echo", name: "Hư Không", rarity: "uncommon", colors: ["#ef77cb", "#753e84", "#ffe4fa"] },
  { id: "stagger", name: "Khai Sơn", rarity: "uncommon", colors: ["#e29b61", "#774733", "#ffe0a2"] },
  { id: "ward", name: "Linh Hồn", rarity: "uncommon", colors: ["#75dbc4", "#276765", "#d6fff5"] },
  { id: "ancient", name: "Cổ Đại", rarity: "uncommon", colors: ["#c5a56f", "#57452f", "#f5dfa7"] }
];

const GEAR_SET_PROFILES = {
  leech:   [{ atk: 1 }, { def: 1, maxHp: 3 }, { dodge: 1 }, { leech: 0.03 }],
  regen:   [{ maxHp: 4 }, { def: 1, regen: 0.25 }, { regen: 0.5 }, { regen: 0.25 }],
  tank:    [{ def: 1 }, { def: 2, maxHp: 3 }, { def: 1 }, { ward: 2 }],
  crit:    [{ crit: 2 }, { atk: 1 }, { crit: 2 }, { crit: 2 }],
  poison:  [{ poisonChance: 0.04 }, { def: 1 }, { dodge: 1 }, { poisonChance: 0.05 }],
  burn:    [{ atk: 1 }, { atk: 1, def: 1 }, { atk: 1 }, { fireDamage: 0.03 }],
  frost:   [{ def: 1 }, { def: 1, maxHp: 3 }, { dodge: 1 }, { ward: 2 }],
  gold:    [{ goldPct: 0.05 }, { def: 1 }, { dodge: 1 }, { goldPct: 0.08 }],
  dodge:   [{ dodge: 2 }, { def: 1 }, { dodge: 3 }, { crit: 2 }],
  echo:    [{ maxMana: 3 }, { skillDamage: 0.03 }, { cd: 0.1 }, { manaRegen: 0.25 }],
  stagger: [{ atk: 1 }, { atk: 1, def: 1 }, { atk: 1 }, { stagger: 0.05 }],
  ward:    [{ ward: 2 }, { def: 1, ward: 2 }, { ward: 2 }, { ward: 3 }],
  ancient: [{ maxHp: 4 }, { def: 1, maxMana: 3 }, { regen: 0.25 }, { ward: 2 }]
};

const GEAR_UNIQUE_GROUPS = [
  { rarity: "rare", colors: ["#d7a75c", "#62452b", "#fff0a8"], models: ["visor", "scale", "treads", "relic"],
    names: ["Mặt Nạ Kẻ Dẫn Đường", "Giáp Cát Lưu", "Ủng Gió Lạc Đường", "La Bàn Mặt Trời"],
    stats: [{ crit: 3, dodge: 2 }, { def: 3, maxHp: 8 }, { dodge: 5 }, { goldPct: 0.12, crit: 2 }] },
  { rarity: "rare", colors: ["#83b9a1", "#315c50", "#d6ffe4"], models: ["hood", "mantle", "wraps", "crystal"],
    names: ["Mũ Trùm Rêu Biếc", "Áo Choàng Thủy Mạch", "Băng Quấn Suối Ngầm", "Thủy Tinh Sinh Trưởng"],
    stats: [{ regen: 0.5, maxHp: 4 }, { def: 2, regen: 1 }, { dodge: 2, regen: 0.5 }, { maxHp: 8, regen: 0.5 }] },
  { rarity: "rare", colors: ["#9aa7c8", "#424c69", "#e0e8ff"], models: ["circlet", "plate", "greaves", "seal"],
    names: ["Vòng Trán Thiên Văn", "Giáp Phiến Lưu Tinh", "Hộ Chân Sao Băng", "Ấn Chú Quỹ Đạo"],
    stats: [{ crit: 4 }, { def: 2, skillDamage: 0.05 }, { dodge: 3 }, { cd: 0.2, maxMana: 5 }] },
  { rarity: "rare", colors: ["#c47b62", "#66352f", "#ffd4a2"], models: ["horns", "coat", "sabaton", "orb"],
    names: ["Sừng Tro Đỏ", "Chiến Bào Lưu Đày", "Chiến Ngoa Tàn Hỏa", "Hỏa Châu Câm Lặng"],
    stats: [{ atk: 2, fireResistance: 0.08 }, { def: 3, fireDamage: 0.06 }, { dodge: 2, fireResistance: 0.08 }, { fireDamage: 0.1, maxMana: 4 }] },
  { rarity: "rare", colors: ["#70b9c5", "#28566b", "#d4fbff"], models: ["mask", "mail", "sandals", "brooch"],
    names: ["Mặt Nạ Hải Triều", "Giáp Vảy Biển Sâu", "Dép San Hô", "Trâm Ngọc Thủy Triều"],
    stats: [{ ward: 3, maxHp: 4 }, { def: 3, ward: 3 }, { dodge: 3 }, { ward: 5, regen: 0.5 }] },
  { rarity: "rare", colors: ["#a58bc8", "#493b70", "#f0e2ff"], models: ["crown", "robe", "boots", "orb"],
    names: ["Vương Miện Mắt Bão", "Pháp Bào Tâm Lốc", "Ủng Gió Xoáy", "Di Vật Tâm Phong"],
    stats: [{ crit: 3, maxMana: 4 }, { def: 2, skillDamage: 0.07 }, { dodge: 4 }, { crit: 4, cd: 0.1 }] },
  { rarity: "legend", colors: ["#d8a15b", "#69452b", "#fff0b0"], models: ["crown", "bastion", "greaves", "seal"],
    names: ["Vương Miện Nhật Thực", "Giáp Vương Triều Tàn Quang", "Hộ Chân Hoàng Hôn", "Ấn Tín Nhật Thực"],
    stats: [{ crit: 5, maxHp: 6 }, { def: 5, damageReduction: 0.04 }, { dodge: 5, atk: 1 }, { crit: 5, ward: 4 }] },
  { rarity: "legend", colors: ["#8fc9e8", "#365a91", "#e4f8ff"], models: ["circlet", "robe", "steps", "crystal"],
    names: ["Miện Thiên Không", "Pháp Y Thánh Tích", "Bước Chân Tầng Mây", "Tinh Thạch Thiên Khải"],
    stats: [{ maxMana: 10, skillDamage: 0.08 }, { def: 3, ward: 5, skillDamage: 0.08 }, { dodge: 5, cd: 0.2 }, { maxMana: 12, manaRegen: 1 }] },
  { rarity: "legend", colors: ["#bd8c83", "#59353c", "#ffe0c9"], models: ["horns", "dragonhide", "sabaton", "amulet"],
    names: ["Sừng Long Cốt", "Giáp Vảy Cự Long", "Ủng Long Tích", "Tâm Ngọc Cự Long"],
    stats: [{ atk: 3, def: 2 }, { def: 6, maxHp: 12 }, { atk: 2, dodge: 3 }, { maxHp: 10, fireResistance: 0.12 }] },
  { rarity: "mythic", colors: ["#f1c86d", "#75502d", "#fff8c7"], models: ["crown", "vanguard", "sabaton", "relic"],
    names: ["Miện Thiên Mệnh", "Giáp Khai Nguyên", "Thần Ngoa Vạn Giới", "Tâm Ấn Sáng Thế"],
    stats: [{ crit: 7, maxMana: 10, maxHp: 8 }, { def: 8, maxHp: 22, damageReduction: 0.08 }, { atk: 3, dodge: 7, cd: 0.2 }, { ward: 10, skillDamage: 0.12, regen: 1 }] }
];

const GEAR_STAT_LABELS = {
  atk: "ATK", def: "GIÁP", maxHp: "HP tối đa", crit: "chí mạng", dodge: "né tránh",
  leech: "hút máu", regen: "hồi HP/lượt", ward: "khiên", goldPct: "vàng",
  poisonChance: "gây độc", fireDamage: "sát thương lửa", fireResistance: "kháng lửa",
  skillDamage: "sát thương kỹ năng", maxMana: "MP tối đa", manaRegen: "hồi MP/lượt",
  cd: "giảm hồi chiêu", stagger: "% choáng", damageReduction: "giảm sát thương"
};

function gearHash(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) hash = Math.imul(hash ^ text.charCodeAt(index), 16777619);
  return hash >>> 0;
}

function gearRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let result = value;
    result = Math.imul(result ^ result >>> 15, result | 1);
    result ^= result + Math.imul(result ^ result >>> 7, result | 61);
    return ((result ^ result >>> 14) >>> 0) / 4294967296;
  };
}

function describeGearStats(stats) {
  return Object.entries(stats).map(([key, value]) => {
    const label = GEAR_STAT_LABELS[key] || key;
    const percentage = ["crit", "dodge", "leech", "goldPct", "poisonChance", "fireDamage", "fireResistance", "skillDamage", "damageReduction"].includes(key);
    const shown = percentage ? Math.round(value * (key === "crit" || key === "dodge" ? 1 : 100)) : value;
    return `${shown > 0 ? "+" : ""}${shown}${percentage ? "%" : ""} ${label}`;
  }).join(" · ");
}

function createGearItem({ id, slot, rarity, name, model, colors, stats, setId = null }) {
  return {
    id, slot, rarity, name, ...(setId ? { setId, theme: setId } : {}),
    colors, model, stats, description: describeGearStats(stats)
  };
}

const GEAR_ITEMS = (() => {
  const items = [];
  const slotOrder = GEAR_SLOTS.map(slot => slot.id);
  for (let setIndex = 0; setIndex < GEAR_SET_DEFINITIONS.length; setIndex++) {
    const set = GEAR_SET_DEFINITIONS[setIndex];
    for (let index = 0; index < slotOrder.length; index++) {
      const slot = slotOrder[index];
      const slotLabel = ["Mũ", "Giáp", "Ủng", "Phụ kiện"][index];
      const model = GEAR_SLOTS[index].models[(index * 3 + setIndex) % GEAR_SLOTS[index].models.length];
      const profile = GEAR_SET_PROFILES[set.id][index];
      const scale = set.rarity === "uncommon" ? 1.25 : 1;
      const stats = Object.fromEntries(Object.entries(profile).map(([key, value]) =>
        [key, Number((value * scale).toFixed(2))]));
      items.push(createGearItem({
        id: `set-${set.id}-${slot}`, slot, rarity: set.rarity,
        name: `${slotLabel} ${set.name}`, model, colors: set.colors, stats, setId: set.id
      }));
    }
  }
  let uniqueIndex = 0;
  for (const group of GEAR_UNIQUE_GROUPS) {
    const scale = group.rarity === "rare" ? 1 : group.rarity === "legend" ? 1.25 : 1.55;
    for (let index = 0; index < 4; index++) {
      const slot = slotOrder[index];
      const stats = Object.fromEntries(Object.entries(group.stats[index]).map(([key, value]) =>
        [key, Number((value * scale).toFixed(2))]));
      items.push(createGearItem({
        id: `unique-${group.rarity}-${String(++uniqueIndex).padStart(2, "0")}`,
        slot, rarity: group.rarity, name: group.names[index],
        model: group.models[index], colors: group.colors, stats
      }));
    }
  }
  const counts = items.reduce((result, item) => {
    result[item.rarity] = (result[item.rarity] || 0) + 1;
    return result;
  }, {});
  if (items.length !== 92 || counts.common !== 32 || counts.uncommon !== 20 ||
      counts.rare !== 24 || counts.legend !== 12 || counts.mythic !== 4) {
    throw new Error(`Unexpected core gear distribution: ${JSON.stringify(counts)}`);
  }
  return items;
})();
GEAR_ITEMS.push(
{id:"crafted-wolf-warden",craftedOnly:true,slot:"armor",rarity:"legend",name:"Giáp Hộ Vệ Bầy Sói",theme:"dodge",tag:"dodge",model:"scale",colors:["#6c6254","#24252a","#d7bd8a"],stats:{def:4,maxHp:12,dodge:5},visualEffect:"wolf",description:"+4 giáp · +12 HP · +5% né tránh"},
{id:"crafted-venom-stalker",craftedOnly:true,slot:"armor",rarity:"legend",name:"Giáp Kẻ Săn Nọc",theme:"poison",tag:"poison",model:"leather",colors:["#7d9651","#26331f","#c8df79"],stats:{def:3,poisonResistance:0.25,dodge:3,atk:-1},visualEffect:"venom",description:"+3 giáp · +25% kháng độc · +3% né tránh · −1 ATK"},
{id:"crafted-ashen-plate",craftedOnly:true,slot:"armor",rarity:"mythic",name:"Giáp Tro Tàn",theme:"burn",tag:"burn",model:"plate",colors:["#9b5140","#38201f","#ffb45e"],stats:{def:6,maxHp:18,fireResistance:0.3,dodge:-5},visualEffect:"ember",description:"+6 giáp · +18 HP · +30% kháng lửa · −5% né tránh"},
{id:"crafted-spore-mantle",craftedOnly:true,slot:"armor",rarity:"legend",name:"Áo Choàng Bào Tử",theme:"ward",tag:"ward",model:"mantle",colors:["#82925a","#293322","#d7e7a0"],stats:{def:2,maxMana:10,manaRegen:1,poisonResistance:0.15,atk:-1},visualEffect:"spore",description:"+2 giáp · +10 MP · +1 hồi MP/lượt · +15% kháng độc · −1 ATK"}
);
// One monster-specific craftable armor for every biome monster and the event mimic.
globalThis.CRAFTED_ARMOR_BLUEPRINTS = [{"monsterId":"slime","materialId":"slimeGel","name":"Áo Giáp Gel Ngưng Tụ","requiredDepth":1,"model":"scale","colors":["#68c7a0","#235d50","#b4ffe0"],"theme":"ward","stats":{"def":2,"maxHp":8,"regen":1},"visualEffect":"spore","materialQty":4,"id":"crafted-slime-armor","rarity":"rare"},{"monsterId":"goblin","materialId":"goblinToken","name":"Áo Da Kẻ Trộm Cỏ","requiredDepth":1,"model":"leather","colors":["#78934a","#354323","#d4c27a"],"theme":"dodge","stats":{"def":2,"dodge":6,"goldPct":0.08},"visualEffect":"wolf","materialQty":4,"id":"crafted-goblin-armor","rarity":"rare"},{"monsterId":"snake","materialId":"snakeScale","name":"Giáp Vảy Xà Độc","requiredDepth":2,"model":"scale","colors":["#80a64d","#344d27","#d8ef83"],"theme":"poison","stats":{"def":3,"poisonResistance":0.18,"dodge":2},"visualEffect":"venom","materialQty":4,"id":"crafted-snake-armor","rarity":"rare"},{"monsterId":"bee","materialId":"waspCarapace","name":"Giáp Phiến Ong Bắp Cày","requiredDepth":2,"model":"mail","colors":["#d5ae45","#59451f","#fff0a0"],"theme":"crit","stats":{"def":2,"crit":5,"dodge":3},"visualEffect":"ember","materialQty":4,"id":"crafted-bee-armor","rarity":"rare"},{"monsterId":"wolf","materialId":"wolfPelt","name":"Giáp Da Sói Xám","requiredDepth":2,"model":"coat","colors":["#777d86","#343a44","#d5dce5"],"theme":"dodge","stats":{"def":3,"maxHp":10,"dodge":5},"visualEffect":"wolf","materialQty":4,"id":"crafted-wolf-armor","rarity":"rare"},{"monsterId":"mushroom","materialId":"toxicCap","name":"Áo Choàng Mũ Nấm Độc","requiredDepth":3,"model":"mantle","colors":["#a16a87","#452b48","#e5b4d0"],"theme":"poison","stats":{"def":2,"maxMana":8,"manaRegen":1,"poisonResistance":0.12},"visualEffect":"spore","materialQty":4,"id":"crafted-mushroom-armor","rarity":"rare"},{"monsterId":"boar","materialId":"boarPlate","name":"Giáp Nanh Lợn Rừng","requiredDepth":3,"model":"plate","colors":["#986d49","#483326","#e0b887"],"theme":"tank","stats":{"def":4,"maxHp":12,"atk":1},"visualEffect":"ember","materialQty":4,"id":"crafted-boar-armor","rarity":"rare"},{"monsterId":"treantKing","materialId":"treantHeartwood","name":"Giáp Tâm Mộc Cổ Thụ","requiredDepth":4,"model":"plate","colors":["#5e8b4b","#233c2a","#c5e68b"],"theme":"regen","stats":{"def":5,"maxHp":20,"regen":2,"poisonResistance":0.1},"visualEffect":"spore","materialQty":1,"id":"crafted-treantKing-armor","rarity":"rare"},{"monsterId":"scorpion","materialId":"scorpionShell","name":"Giáp Mai Bọ Cạp","requiredDepth":5,"model":"scale","colors":["#c08b45","#694522","#f2cb75"],"theme":"poison","stats":{"def":4,"poisonResistance":0.22,"atk":1},"visualEffect":"venom","materialQty":4,"id":"crafted-scorpion-armor","rarity":"legend"},{"monsterId":"vulture","materialId":"vultureFeather","name":"Áo Choàng Cánh Kền Kền","requiredDepth":5,"model":"mantle","colors":["#9a8664","#4a4034","#e5d5a9"],"theme":"dodge","stats":{"def":2,"dodge":8,"crit":3},"visualEffect":"wolf","materialQty":4,"id":"crafted-vulture-armor","rarity":"legend"},{"monsterId":"skeleton","materialId":"sunBone","name":"Giáp Xương Cướp Cát","requiredDepth":6,"model":"mail","colors":["#c9bd9b","#625b4a","#fff0c8"],"theme":"tank","stats":{"def":4,"maxHp":10,"damageReduction":0.04},"visualEffect":"spore","materialQty":4,"id":"crafted-skeleton-armor","rarity":"legend"},{"monsterId":"mummy","materialId":"mummyLinen","name":"Giáp Vải Liệm Sa Mạc","requiredDepth":6,"model":"robe","colors":["#c5a56f","#665034","#f4dba4"],"theme":"regen","stats":{"def":3,"regen":1,"fireResistance":0.12},"visualEffect":"ember","materialQty":4,"id":"crafted-mummy-armor","rarity":"legend"},{"monsterId":"cactus","materialId":"cactusThorn","name":"Giáp Gai Xương Rồng","requiredDepth":7,"model":"plate","colors":["#6e9b58","#304c32","#c2df83"],"theme":"tank","stats":{"def":4,"thorns":2,"maxHp":8},"visualEffect":"spore","materialQty":4,"id":"crafted-cactus-armor","rarity":"legend"},{"monsterId":"sandworm","materialId":"sandScale","name":"Giáp Vảy Sâu Cát","requiredDepth":7,"model":"scale","colors":["#bd8b4f","#64452e","#f1c47a"],"theme":"dodge","stats":{"def":4,"dodge":3,"fireResistance":0.12},"visualEffect":"ember","materialQty":4,"id":"crafted-sandworm-armor","rarity":"legend"},{"monsterId":"pharaoh","materialId":"pharaohSigil","name":"Giáp Hoàng Kim Bất Tử","requiredDepth":8,"model":"plate","colors":["#d0a64a","#60451f","#fff0a3"],"theme":"ward","stats":{"def":6,"maxHp":18,"fireResistance":0.2,"damageReduction":0.05},"visualEffect":"ember","materialQty":1,"id":"crafted-pharaoh-armor","rarity":"legend"},{"monsterId":"book","materialId":"razorPage","name":"Áo Giáp Trang Sách Sắc","requiredDepth":9,"model":"robe","colors":["#8a6ab4","#392b58","#d8c4ff"],"theme":"crit","stats":{"def":3,"crit":6,"skillDamage":0.05},"visualEffect":"spore","materialQty":4,"id":"crafted-book-armor","rarity":"legend"},{"monsterId":"inkblob","materialId":"livingInk","name":"Áo Choàng Mực Sống","requiredDepth":9,"model":"mantle","colors":["#514b82","#211e3e","#aaa5ff"],"theme":"ward","stats":{"def":3,"maxMana":12,"manaRegen":1,"shadowDamage":0.06},"visualEffect":"spore","materialQty":4,"id":"crafted-inkblob-armor","rarity":"legend"},{"monsterId":"wisp","materialId":"candleWick","name":"Giáp Tàn Lửa Nến","requiredDepth":10,"model":"robe","colors":["#d2a45a","#68452a","#fff0a0"],"theme":"burn","stats":{"def":3,"fireDamage":0.08,"fireResistance":0.12},"visualEffect":"ember","materialQty":4,"id":"crafted-wisp-armor","rarity":"legend"},{"monsterId":"ghost","materialId":"wraithDust","name":"Giáp U Linh Thủ Thư","requiredDepth":10,"model":"mantle","colors":["#8c8fb4","#3e405f","#d5dcff"],"theme":"dodge","stats":{"def":2,"dodge":7,"shadowDamage":0.06},"visualEffect":"wolf","materialQty":4,"id":"crafted-ghost-armor","rarity":"legend"},{"monsterId":"gargoyle","materialId":"gargoyleShard","name":"Giáp Đá Cánh Gác","requiredDepth":11,"model":"plate","colors":["#858b92","#3b4149","#d0d6dc"],"theme":"tank","stats":{"def":5,"maxHp":12,"damageReduction":0.04},"visualEffect":"ember","materialQty":4,"id":"crafted-gargoyle-armor","rarity":"legend"},{"monsterId":"armor","materialId":"hauntedPlate","name":"Giáp Rỗng Ám Ảnh","requiredDepth":11,"model":"plate","colors":["#626b78","#292f3a","#c1cbd8"],"theme":"tank","stats":{"def":6,"maxHp":10,"critDamage":0.08},"visualEffect":"wolf","materialQty":4,"id":"crafted-armor-armor","rarity":"legend"},{"monsterId":"archivist","materialId":"archivistSeal","name":"Giáp Ấn Thủ Thư Vô Diện","requiredDepth":12,"model":"robe","colors":["#8066b9","#33254e","#e1caff"],"theme":"ward","stats":{"def":5,"maxMana":18,"manaRegen":1.5,"skillDamage":0.1},"visualEffect":"spore","materialQty":1,"id":"crafted-archivist-armor","rarity":"mythic"},{"monsterId":"imp","materialId":"impEmber","name":"Giáp Vảy Tiểu Quỷ","requiredDepth":13,"model":"leather","colors":["#a34e42","#512321","#ffb078"],"theme":"burn","stats":{"def":3,"fireResistance":0.15,"atk":1},"visualEffect":"ember","materialQty":4,"id":"crafted-imp-armor","rarity":"mythic"},{"monsterId":"hellhound","materialId":"hellhoundFang","name":"Giáp Nan Chó Địa Ngục","requiredDepth":13,"model":"scale","colors":["#a94735","#4d201d","#ff9b5a"],"theme":"burn","stats":{"def":4,"atk":1,"dodge":3,"fireResistance":0.12},"visualEffect":"ember","materialQty":4,"id":"crafted-hellhound-armor","rarity":"mythic"},{"monsterId":"fireElemental","materialId":"emberCore","name":"Giáp Lõi Tinh Linh Lửa","requiredDepth":14,"model":"plate","colors":["#e16a35","#702c1e","#ffd27a"],"theme":"burn","stats":{"def":4,"fireDamage":0.1,"fireResistance":0.2,"maxHp":8},"visualEffect":"ember","materialQty":4,"id":"crafted-fireElemental-armor","rarity":"mythic"},{"monsterId":"boneKnight","materialId":"knightBone","name":"Giáp Cốt Kỵ Sĩ","requiredDepth":14,"model":"plate","colors":["#b9b09b","#504b42","#f3e5c3"],"theme":"leech","stats":{"def":5,"lifeSteal":0.05,"maxHp":10},"visualEffect":"wolf","materialQty":4,"id":"crafted-boneKnight-armor","rarity":"mythic"},{"monsterId":"demon","materialId":"demonHorn","name":"Giáp Sừng Ác Quỷ","requiredDepth":15,"model":"plate","colors":["#9c3e45","#421b28","#ff9b83"],"theme":"crit","stats":{"def":4,"atk":2,"fireResistance":0.1},"visualEffect":"ember","materialQty":4,"id":"crafted-demon-armor","rarity":"mythic"},{"monsterId":"lavaGolem","materialId":"lavaCore","name":"Giáp Thạch Nham Dung Nham","requiredDepth":15,"model":"plate","colors":["#8d4a40","#3b2426","#ff9b52"],"theme":"tank","stats":{"def":7,"maxHp":16,"fireResistance":0.25,"dodge":-2},"visualEffect":"ember","materialQty":4,"id":"crafted-lavaGolem-armor","rarity":"mythic"},{"monsterId":"demonLord","materialId":"malgrathHeart","name":"Giáp Tâm Hỏa Malgrath","requiredDepth":16,"model":"plate","colors":["#b84b3b","#3f141b","#ffd18a"],"theme":"burn","stats":{"def":8,"maxHp":24,"fireResistance":0.3,"fireDamage":0.12},"visualEffect":"ember","materialQty":1,"id":"crafted-demonLord-armor","rarity":"mythic"},{"monsterId":"mimic","materialId":"mimicFang","name":"Giáp Hàm Rương Ma","requiredDepth":1,"model":"mail","colors":["#9c7547","#49301f","#e8c27b"],"theme":"crit","stats":{"def":3,"crit":4,"goldPct":0.1},"visualEffect":"ember","materialQty":4,"id":"crafted-mimic-armor","rarity":"rare"}];
GEAR_ITEMS.push(...globalThis.CRAFTED_ARMOR_BLUEPRINTS.map(blueprint => ({
  id: blueprint.id, craftedOnly: true, slot: "armor", rarity: blueprint.rarity,
  name: blueprint.name, theme: blueprint.theme, tag: blueprint.theme,
  model: blueprint.model, colors: blueprint.colors, stats: blueprint.stats,
  visualEffect: blueprint.visualEffect,
  description: blueprint.name + " · Rèn từ nguyên liệu riêng của " + blueprint.monsterId
})));

const GEAR_LOOT_TABLES = Object.freeze({
  monster: { chance: 0.45, rarity: "depth", allowTotem: false },
  boss: { chance: 1, rarity: "boss-depth", allowTotem: true },
  chest: { chance: 0.55, rarity: "depth", allowTotem: false },
  silverChest: { chance: 1, rarity: "rare-depth", allowTotem: true },
  goldChest: { chance: 1, rarity: "boss-depth", allowTotem: true }
});

const TOTEM_DEFINITIONS = [
  { name: "Tim Sói Trăng", tag: "leech", pros: ["Hút máu +8%"], con: "Nhận thêm 8% sát thương.", stats: { leech: 0.08, taken: 0.08 } },
  { name: "Hạt Mầm Bất Diệt", tag: "regen", pros: ["Hồi 1 HP mỗi lượt"], con: "Giảm 1 ATK.", stats: { regen: 1, atk: -1 } },
  { name: "Mai Rùa Cổ", tag: "tank", pros: ["+3 giáp"], con: "−10% né tránh.", stats: { def: 3, dodge: -10 } },
  { name: "Mắt Bão", tag: "crit", pros: ["+12% chí mạng"], con: "−2 giáp.", stats: { crit: 12, def: -2 } },
  { name: "Nanh Độc", tag: "poison", pros: ["Đòn đánh có 20% gây độc"], con: "−10% máu tối đa.", stats: { poisonChance: 0.2, maxHpPct: -0.1 } },
  { name: "Than Tim Quỷ", tag: "burn", pros: ["+3 ATK"], con: "Mất 1 HP sau mỗi 5 lượt.", stats: { atk: 3, selfBurn: 5 } },
  { name: "Gương Băng", tag: "frost", pros: ["Kỹ năng đóng băng lâu hơn 1 lượt"], con: "−15% vàng nhặt được.", stats: { freeze: 1, goldPct: -0.15 } },
  { name: "Đồng Xu Tham Lam", tag: "gold", pros: ["+35% vàng từ mọi nguồn"], con: "Quái vật có thêm 1 ATK.", stats: { goldPct: 0.35, enemyAtk: 1 } },
  { name: "Lông Quạ Đêm", tag: "dodge", pros: ["+15% né tránh"], con: "−3 HP tối đa.", stats: { dodge: 15, maxHp: -3 } },
  { name: "Bánh Răng Thời Gian", tag: "echo", pros: ["Hồi chiêu kỹ năng nhanh hơn 1"], con: "−15% sát thương kỹ năng.", stats: { cd: 1, skillDamage: -0.15 } },
  { name: "Chuông Choáng", tag: "stagger", pros: ["+20% làm choáng"], con: "−1 ATK.", stats: { stagger: 0.2, atk: -1 } },
  { name: "Giọt Sương Tiên", tag: "ward", pros: ["Suối tiên hồi thêm 25% HP"], con: "Giá cửa hàng tăng 20%.", stats: { spring: 0.25, shop: 0.2 } },
  { name: "Mặt Nạ Thợ Săn", tag: "crit", pros: ["+2 ATK khi ở trên 75% HP"], con: "−5% né tránh.", stats: { highHpAtk: 2, dodge: -5 } },
  { name: "Xương Cá Voi", tag: "tank", pros: ["Khiên đầu tầng +8"], con: "−2 ATK.", stats: { floorShield: 8, atk: -2 } },
  { name: "Con Mắt Slime", tag: "leech", pros: ["Hút 3 HP khi tiêu diệt quái"], con: "Nhặt ít hơn 20% vàng.", stats: { killHeal: 3, goldPct: -0.2 } },
  { name: "Hạt Hư Không", tag: "echo", pros: ["Dùng kỹ năng hồi 1 HP"], con: "Quái vật di chuyển nhanh hơn.", stats: { skillHeal: 1, enemyFast: true } },
  { name: "Bùa Đôi", tag: "regen", pros: ["+2 ATK, +2 giáp"], con: "Mỗi đòn đánh mất 1 HP.", stats: { atk: 2, def: 2, attackCostHp: 1 } },
  { name: "Tàn Tích Thần Mặt Trời", tag: "ward", pros: ["+20% sát thương lên boss"], con: "Mọi giá phải trả ở tượng thần tăng gấp đôi.", stats: { bossDamage: 0.2, godCost: 2 } }
];

const TOTEMS = TOTEM_DEFINITIONS.map((definition, index) => ({
  ...definition,
  id: `totem-${String(index + 1).padStart(2, "0")}`,
  sprite: "totem",
  colors: GEAR_THEMES[index % GEAR_THEMES.length].colors,
  rarity: index < 6 ? "rare" : index < 14 ? "legend" : "mythic"
}));

function gearNamedVisualProfile(item) {
  const name = String(item?.name || "").toLowerCase();
  const rules = [
    ["compass", ["dẫn đường", "la bàn"]],
    ["dune", ["cát lưu"]],
    ["wind", ["gió lạc", "gió xoáy", "tầng mây"]],
    ["solar", ["mặt trời", "tàn quang"]],
    ["moss", ["rêu biếc"]],
    ["water", ["thủy mạch", "suối ngầm"]],
    ["crystal", ["sinh trưởng", "thiên khải"]],
    ["orbit", ["thiên văn", "quỹ đạo"]],
    ["meteor", ["lưu tinh", "sao băng"]],
    ["ember", ["tro đỏ", "câm lặng"]],
    ["ash", ["lưu đày"]],
    ["flame", ["tàn hỏa"]],
    ["wave", ["hải triều", "biển sâu"]],
    ["coral", ["san hô"]],
    ["pearl", ["thủy triều"]],
    ["storm", ["mắt bão"]],
    ["vortex", ["tâm lốc", "tâm phong"]],
    ["eclipse", ["nhật thực", "hoàng hôn"]],
    ["seal", ["ấn tín"]],
    ["celestial", ["thiên không", "thiên mệnh"]],
    ["halo", ["thánh tích"]],
    ["star", ["vạn giới"]],
    ["dragon", ["long cốt", "cự long", "long tích"]],
    ["creation", ["khai nguyên", "sáng thế"]]
  ];
  for (const [profile, terms] of rules) if (terms.some(term => name.includes(term))) return profile;
  return "arcane";
}

function drawGearNamedSigil(pixel, profile, main, shadow, highlight, accent) {
  const p = (x, y, color, w = 1, h = 1) => pixel(x, y, color, w, h);
  switch (profile) {
    case "compass":
      p(9,5,highlight,2,10); p(5,9,highlight,10,2); p(8,7,accent,4,6);
      p(9,3,highlight,2,2); p(9,15,main,2,2); p(3,9,main,2,2); p(15,9,main,2,2); break;
    case "dune":
      p(3,10,main,5,2); p(7,8,highlight,8,2); p(12,10,main,5,2);
      p(4,13,shadow,12,2); p(6,15,highlight,8,1); break;
    case "wind":
      p(4,6,highlight,10,1); p(8,8,main,8,1); p(3,10,highlight,11,1);
      p(6,12,main,8,1); p(10,14,highlight,5,1); break;
    case "solar":
      p(8,7,highlight,4,6); p(6,9,accent,8,2); p(9,3,highlight,2,3);
      p(9,14,highlight,2,3); p(4,9,highlight,3,2); p(13,9,highlight,3,2); break;
    case "moss":
      p(9,5,highlight,2,9); p(6,7,main,3,2); p(11,9,main,3,2);
      p(5,6,highlight,2,2); p(13,8,highlight,2,2); p(7,14,accent,6,1); break;
    case "water":
      p(3,8,highlight,5,1); p(8,7,main,5,1); p(13,8,highlight,4,1);
      p(3,11,main,5,1); p(8,10,highlight,5,1); p(13,11,main,4,1); break;
    case "crystal":
      p(9,4,highlight,2,2); p(7,6,main,6,2); p(6,8,highlight,8,4);
      p(8,12,main,4,2); p(9,14,highlight,2,2); p(9,7,"#ffffff",2,3); break;
    case "orbit":
      p(4,8,highlight,12,1); p(5,7,main,2,5); p(13,7,main,2,5);
      p(8,5,highlight,4,1); p(8,13,highlight,4,1); p(9,8,accent,2,3); p(15,6,highlight,2,2); break;
    case "meteor":
      p(4,13,shadow,3,2); p(7,10,main,3,2); p(10,7,highlight,3,2);
      p(13,4,"#ffffff",2,2); p(3,15,accent,2,1); p(6,13,accent,2,1); break;
    case "ember":
    case "ash":
      p(8,5,highlight,4,3); p(7,8,main,6,4); p(9,12,accent,2,3);
      p(4,7,highlight,2,2); p(14,5,main,2,2); p(5,14,accent,2,2); break;
    case "flame":
      p(9,3,highlight,2,3); p(7,6,main,6,4); p(6,10,accent,8,4);
      p(9,8,"#fff2b0",2,4); p(8,14,shadow,4,2); break;
    case "wave":
      p(3,7,highlight,5,2); p(8,9,main,5,2); p(13,7,highlight,4,2);
      p(3,12,main,5,2); p(8,10,highlight,5,2); p(13,12,main,4,2); break;
    case "coral":
      p(9,8,main,2,8); p(7,6,highlight,2,4); p(5,4,main,2,3);
      p(11,6,highlight,2,4); p(13,4,main,2,3); p(6,14,accent,8,1); break;
    case "pearl":
      p(7,6,shadow,6,8); p(8,5,highlight,4,1); p(6,8,main,8,4);
      p(8,7,"#ffffff",2,2); p(9,14,accent,2,1); break;
    case "storm":
      p(10,3,highlight,3,3); p(8,6,main,4,3); p(10,9,highlight,3,2);
      p(7,11,main,4,2); p(6,13,highlight,3,2); break;
    case "vortex":
      p(5,6,highlight,9,1); p(13,7,main,2,5); p(6,12,highlight,8,1);
      p(5,8,main,2,4); p(8,8,accent,5,3); p(9,9,"#ffffff",2,1); break;
    case "eclipse":
      p(6,5,highlight,8,2); p(4,7,main,12,6); p(6,13,highlight,8,2);
      p(9,7,shadow,5,6); p(10,8,accent,2,4); break;
    case "seal":
      p(6,5,highlight,8,2); p(5,7,main,10,6); p(6,13,highlight,8,2);
      p(8,8,accent,4,4); p(9,9,"#ffffff",2,2); break;
    case "celestial":
    case "halo":
      p(7,5,highlight,6,1); p(5,7,highlight,10,1); p(7,9,main,6,3);
      p(9,12,highlight,2,3); p(9,3,"#ffffff",2,2); p(3,8,accent,2,2); p(15,8,accent,2,2); break;
    case "star":
      p(9,3,highlight,2,4); p(7,7,main,6,2); p(9,9,highlight,2,5);
      p(5,8,accent,4,2); p(11,8,accent,4,2); break;
    case "dragon":
      p(5,5,highlight,3,3); p(12,5,highlight,3,3); p(7,8,main,6,5);
      p(5,13,accent,3,2); p(12,13,accent,3,2); p(9,7,"#ffffff",2,2); break;
    case "creation":
      p(9,4,highlight,2,3); p(9,13,highlight,2,3); p(4,9,highlight,3,2);
      p(13,9,highlight,3,2); p(7,7,main,6,6); p(9,9,"#ffffff",2,2); break;
    default:
      p(8,6,highlight,4,2); p(6,8,main,8,4); p(8,12,accent,4,2);
      p(9,9,"#ffffff",2,2);
  }
}

function createItemModel(item, scale = 2) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 20 * scale;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  const visualProfile = ["rare", "legend", "mythic"].includes(item.rarity) ? gearNamedVisualProfile(item) : null;
  if (visualProfile) canvas.className = `gear-art gear-art--${item.rarity} gear-art--${visualProfile}`;
  canvas.setAttribute("aria-label", item.name || "Trang bị");
  const [main, shadow, highlight] = item.colors || ["#d9b866", "#654328", "#fff0a8"];
  const accent = item.colors?.[2] || highlight;
  const hash = gearHash(item.id || item.name || "item");
  const rand = gearRandom(hash);
  const pixel = (x, y, color, w = 1, h = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x * scale, y * scale, w * scale, h * scale);
  };
  const rect = (x, y, w, h, color) => pixel(x, y, color, w, h);
  const slot = item.slot || "totem";
  const model = item.model || "relic";
  const silhouettes = {
    helm: [[6,4,8,2],[4,6,12,5],[5,11,10,3],[7,14,6,2]],
    crown: [[4,7,12,7],[4,5,2,4],[7,3,2,5],[11,4,2,4],[14,5,2,4],[6,13,8,2]],
    mask: [[5,4,10,2],[4,6,12,7],[6,13,8,2]],
    hood: [[7,3,6,2],[5,5,10,3],[4,8,12,6],[7,14,6,2]],
    horns: [[6,5,8,9],[4,3,2,6],[3,2,2,3],[14,3,2,6],[15,2,2,3]],
    circlet: [[4,8,12,2],[5,6,2,3],[8,4,4,4],[13,6,2,3]],
    cap: [[6,4,8,2],[4,6,12,4],[5,10,10,2],[12,10,4,2]],
    visor: [[5,4,10,3],[4,7,12,5],[6,12,8,2],
    ],
    chest: [[6,3,8,2],[4,5,12,3],[3,8,14,6],[5,14,10,3]],
    robe: [[7,3,6,2],[5,5,10,3],[4,8,12,7],[2,15,16,2]],
    plate: [[6,3,8,3],[4,6,12,7],[3,13,14,3],[8,7,4,5]],
    coat: [[6,3,8,3],[4,6,12,8],[5,14,4,2],[11,14,4,2]],
    scale: [[6,3,8,3],[4,6,12,8],[5,14,10,2]],
    mantle: [[7,3,6,2],[5,5,10,3],[3,8,14,7],[6,15,8,2]],
    leather: [[6,3,8,2],[4,5,12,8],[5,13,10,3]],
    mail: [[6,3,8,2],[4,5,12,9],[5,14,10,2]],
    bastion: [[5,2,10,3],[3,5,14,9],[2,9,4,5],[14,9,4,5],[4,14,12,3],[8,7,4,6]],
    dragonhide: [[7,2,6,3],[4,5,12,8],[3,9,3,4],[14,9,3,4],[5,13,10,3],[6,6,8,2]],
    duelist: [[7,3,6,2],[5,5,10,8],[4,8,3,5],[13,8,3,5],[6,13,8,3],[8,6,4,6]],
    runic: [[6,2,8,3],[4,5,12,8],[5,13,10,3],[8,6,4,7],[3,8,2,4],[15,8,2,4]],
    spiked: [[6,3,8,3],[4,6,12,7],[2,8,3,4],[15,8,3,4],[5,13,10,3],[7,2,2,3],[11,2,2,3]],
    vanguard: [[5,2,10,3],[3,5,14,10],[5,15,10,2],[7,6,6,7],[2,7,3,5],[15,7,3,5]],
    platedrobe: [[7,2,6,3],[5,5,10,4],[4,9,12,6],[2,15,16,2],[7,6,6,7],[8,12,4,4]],
    corsair: [[6,2,8,3],[4,5,12,8],[3,8,4,5],[13,8,4,5],[5,13,10,3],[7,5,6,2]],
    boots: [[5,3,4,9],[11,3,4,9],[4,11,6,3],[10,11,6,3],[3,14,7,2],[10,14,7,2]],
    greaves: [[5,3,4,10],[11,3,4,10],[4,12,6,4],[10,12,6,4]],
    sandals: [[5,5,3,7],[12,5,3,7],[4,12,6,2],[10,12,6,2],[3,15,7,2],[10,15,7,2]],
    shoes: [[5,4,4,8],[11,4,4,8],[4,12,7,3],[10,12,7,3]],
    sabaton: [[5,3,4,11],[11,3,4,11],[4,13,6,3],[10,13,6,3]],
    treads: [[5,4,4,9],[11,4,4,9],[3,12,8,4],[9,12,8,4]],
    wraps: [[5,4,4,10],[11,4,4,10],[4,13,6,2],[10,13,6,2]],
    steps: [[5,4,4,8],[11,4,4,8],[3,12,8,3],[9,12,8,3]],
    ring: [[7,4,6,2],[5,6,2,7],[13,6,2,7],[7,13,6,2]],
    amulet: [[8,3,4,3],[6,6,8,2],[5,8,10,5],[8,13,4,3]],
    orb: [[7,3,6,2],[5,5,10,2],[4,7,12,6],[5,13,10,2],[7,15,6,2]],
    charm: [[8,3,4,3],[6,6,8,2],[7,8,6,6],[5,14,10,2]],
    relic: [[6,3,8,3],[5,6,10,8],[7,14,6,2]],
    brooch: [[8,3,4,3],[6,6,8,2],[5,8,10,5],[8,13,4,2]],
    crystal: [[8,2,4,3],[6,5,8,3],[5,8,10,5],[7,13,6,3]],
    seal: [[6,4,8,2],[4,6,12,8],[6,14,8,2]],
    sword: [[9,1,2,12],[7,4,6,7],[8,13,4,2],[6,15,8,2]],
    shortsword: [[9,4,2,9],[7,6,6,5],[8,13,4,2],[7,15,6,2]],
    greatsword: [[8,1,4,12],[5,4,10,7],[8,13,4,2],[5,15,10,2]],
    dualblade: [[5,3,2,12],[4,2,4,3],[13,3,2,12],[12,2,4,3],[4,15,4,2],[12,15,4,2]],
    ancientsword: [[9,1,2,12],[7,4,6,7],[8,13,4,2],[6,15,8,2]],
    broadblade: [[8,2,4,11],[5,4,10,7],[8,13,4,2],[6,15,8,2]],
    softsword: [[9,2,2,12],[8,5,4,2],[7,8,6,2],[8,13,4,2],[6,15,8,2]],
    flyingblade: [[9,1,2,13],[7,3,6,5],[8,14,4,2],[6,16,8,2]],
    saber: [[10,2,2,11],[8,4,5,6],[8,13,4,2],[6,15,8,2]],
    greatsaber: [[8,1,4,12],[5,4,10,7],[8,13,4,2],[6,15,8,2]],
    dualsaber: [[4,4,3,10],[3,3,5,3],[13,4,3,10],[12,3,5,3]],
    horsecleaver: [[8,1,4,12],[4,3,12,8],[8,13,4,2],[6,15,8,2]],
    spear: [[9,1,2,15],[6,1,8,4],[7,15,6,2]],
    firelance: [[9,1,2,15],[6,1,8,4],[7,15,6,2]],
    halberd: [[9,3,2,13],[5,1,10,5],[7,15,6,2]],
    shortspear: [[9,4,2,11],[6,3,8,4],[7,15,6,2]],
    ironstaff: [[9,2,2,16],[7,1,6,3]],
    longstaff: [[9,1,2,18],[7,0,6,3]],
    qimeistaff: [[9,2,2,16],[7,1,6,3]],
    monkstaff: [[9,1,2,17],[6,1,8,3]],
    ironfan: [[4,7,12,2],[5,5,10,5],[8,10,4,7]],
    jadefan: [[4,7,12,2],[5,5,10,5],[8,10,4,7]],
    needle: [[9,2,2,14],[8,1,4,2],[8,16,4,2]],
    dart: [[9,4,2,10],[6,7,8,3],[8,2,4,3]],
    sleevearrow: [[9,1,2,16],[7,3,6,3],[8,16,4,2]],
    repeatingcrossbow: [[4,6,12,7],[2,8,4,3],[14,8,4,3],[8,3,4,3]],
    poisondart: [[9,4,2,10],[6,7,8,3],[8,2,4,3]],
    coinblade: [[6,5,8,8],[4,7,12,4],[9,2,2,3]],
    throwingknife: [[9,3,2,12],[7,6,6,4],[8,15,4,2]],
    twinrings: [[4,6,5,7],[11,6,5,7],[6,4,2,2],[12,4,2,2]],
    whip: [[3,3,2,2],[5,5,2,2],[7,7,2,2],[9,9,2,2],[11,11,2,2],[13,13,3,2]],
    chain: [[4,3,3,3],[7,6,3,3],[10,9,3,3],[13,12,3,3]],
    hookblade: [[8,2,3,9],[6,2,6,3],[5,11,6,3],[4,14,4,2]],
    claw: [[4,4,3,10],[8,3,3,11],[12,4,3,10],[3,13,12,3]],
    gauntlet: [[5,5,10,8],[3,7,3,5],[14,7,3,5],[6,13,8,3]],
    hammer: [[8,2,4,4],[5,4,10,5],[9,9,2,8],[7,16,6,2]],
    meteorhammer: [[8,1,4,5],[5,3,10,5],[9,8,2,6],[7,14,6,2]],
    ninewhip: [[3,2,2,2],[5,4,2,2],[7,6,2,2],[9,8,2,2],[11,10,2,2],[13,12,2,2],[15,14,2,2]],
    swordtalisman: [[9,2,2,11],[7,4,6,6],[8,13,4,2],[6,15,8,2],[3,4,3,2],[14,5,3,2]],
    lifesword: [[9,1,2,13],[6,3,8,7],[8,14,4,2],[5,16,10,2]],
    totem: [[7,3,6,3],[5,6,10,2],[7,8,6,7],[5,15,10,2]]
  };
  if(item.slot !== "weapon" && (item.visualEffect||["armor","helmet","boots"].includes(item.slot)||item.rarity==="mythic"||item.rarity==="legend")){const ac=item.visualEffect==="ember"?"#ff8148":item.visualEffect==="venom"?"#9ed65d":item.visualEffect==="wolf"?"#c2cbd4":item.visualEffect==="spore"?"#b5c77a":accent;const gr=ctx.createRadialGradient(10*scale,10*scale,2*scale,10*scale,10*scale,10*scale);gr.addColorStop(0,ac+"55");gr.addColorStop(1,ac+"00");ctx.fillStyle=gr;ctx.fillRect(0,0,20*scale,20*scale);}
  const armorShell = [[6,2,8,2],[4,4,12,3],[2,7,16,7],[3,13,14,3],[5,16,10,2]];
  const modelShapes = slot === "armor" ? armorShell : (silhouettes[model] || silhouettes[slot] || silhouettes.totem);
  for (const [x,y,w,h] of modelShapes) {
    rect(x,y,w,h,shadow);
    if (w > 2 && h > 2) rect(x+1,y+1,w-2,h-2,main);
  }
  // Slot-specific construction details make silhouettes readable at 20px.
  if (slot === "helmet") {
    rect(7,8,6,2,shadow); rect(8,8,4,1,highlight);
    if (model === "crown" || model === "circlet") rect(9,5,2,2,accent);
    if (model === "horns") { rect(4,3,2,2,highlight); rect(14,3,2,2,highlight); }
  } else if (slot === "armor") {
    // A readable breastplate silhouette: collar, pauldrons, chest plates, waist and faulds.
    rect(6,3,8,2,highlight);
    rect(4,5,3,3,shadow); rect(13,5,3,3,shadow);
    rect(5,6,10,6,main);
    rect(7,7,6,4,highlight);
    rect(8,8,4,2,main);
    rect(4,9,3,4,shadow); rect(13,9,3,4,shadow);
    rect(5,13,10,2,highlight);
    rect(7,15,6,2,shadow);
    rect(9,6,2,8,shadow);
    rect(8,13,4,1,accent);
    pixel(5,7,highlight); pixel(14,7,highlight);
    pixel(5,11,highlight); pixel(14,11,highlight);
    pixel(9,9,accent); pixel(10,9,accent);
    pixel(8,14,shadow); pixel(11,14,shadow);
    if (model === "scale" || model === "mail" || model === "dragonhide" || model === "corsair") {
      for (let row=0; row<3; row++) for (let col=0; col<4; col++) pixel(6+col*2,8+row*2,(row+col)%2 ? highlight : shadow);
    }
    if (model === "robe" || model === "mantle" || model === "platedrobe") {
      rect(5,14,4,4,main); rect(11,14,4,4,main);
      rect(9,15,2,3,shadow); pixel(7,16,accent); pixel(12,16,accent);
    }
    if (model === "bastion" || model === "vanguard") {
      rect(2,6,4,5,highlight); rect(14,6,4,5,highlight);
      rect(3,7,2,3,main); rect(15,7,2,3,main); rect(8,5,4,2,accent);
    }
    if (model === "duelist" || model === "corsair") {
      rect(3,8,3,4,highlight); rect(14,8,3,4,highlight); rect(7,5,6,2,accent);
    }
    if (model === "runic") {
      rect(8,5,4,1,accent); rect(9,7,2,5,highlight); rect(8,13,4,1,accent);
    }
    if (model === "spiked") {
      rect(2,6,2,3,highlight); rect(16,6,2,3,highlight); pixel(6,2,highlight); pixel(13,2,highlight);
    }
  } else if (slot === "boots") {
    rect(6,8,2,4,highlight); rect(12,8,2,4,highlight);
    rect(4,15,5,1,accent); rect(11,15,5,1,accent);
    if (model === "treads") { rect(4,13,5,1,shadow); rect(11,13,5,1,shadow); }
  } else if (slot === "weapon") {
    if (["sword","shortsword","greatsword","ancientsword","broadblade","softsword","flyingblade","saber","greatsaber","horsecleaver","halberd","hookblade","swordtalisman","lifesword"].includes(model)) {
      rect(9,3,2,9,highlight); rect(8,12,4,2,accent); rect(6,15,8,2,shadow);
      if (model === "lifesword" || model === "swordtalisman") { pixel(9,5,"#ffffff"); pixel(10,8,"#ffffff"); }
      if (model === "softsword") { pixel(8,6,highlight); pixel(11,9,highlight); }
    } else if (["spear","firelance","shortspear","ironstaff","longstaff","qimeistaff","monkstaff"].includes(model)) {
      rect(9,2,2,15,highlight); rect(7,2,6,3,accent); rect(8,15,4,2,shadow);
      if (model === "firelance") { pixel(9,0,"#ffb34e"); pixel(10,1,"#ffdf7b"); }
    } else if (["ironfan","jadefan"].includes(model)) {
      rect(4,6,12,2,highlight); rect(5,8,10,4,main); rect(9,11,2,6,shadow);
      for (let i=0;i<5;i++) pixel(5+i*2,7,accent);
    } else if (["whip","ninewhip","chain"].includes(model)) {
      for (let i=0;i<5;i++) pixel(4+i*2,5+i*2,i%2?highlight:main);
      rect(3,3,3,3,shadow);
    } else if (["twinrings","dualblade","dualsaber","claw","gauntlet"].includes(model)) {
      rect(4,6,4,8,main); rect(12,6,4,8,main); rect(3,5,6,2,highlight); rect(11,5,6,2,highlight);
      if (model === "claw") { pixel(4,3,highlight); pixel(9,2,highlight); pixel(14,3,highlight); }
    } else {
      rect(8,4,4,10,main); rect(5,6,10,4,highlight); rect(9,14,2,3,shadow);
      if (model === "meteorhammer" || model === "hammer") { rect(5,2,10,5,highlight); rect(8,7,4,2,accent); }
      if (model === "repeatingcrossbow") { rect(3,6,14,3,highlight); rect(8,3,4,10,shadow); }
    }
  } else {
    if (model === "ring") { rect(8,7,4,1,highlight); rect(8,12,4,1,highlight); rect(7,8,1,4,highlight); rect(12,8,1,4,highlight); }
    else { rect(9,7,2,5,highlight); rect(7,9,6,2,accent); }
    if (model === "crystal" || model === "orb") rect(9,8,2,3,"#ffffff");
  }
  // A small, deterministic maker's mark distinguishes variants without visual noise.
  const markX = 5 + (hash % 10);
  const markY = 5 + ((hash >>> 8) % 9);
  pixel(markX, markY, accent);
  if(item.visualEffect==="ember"){pixel(3,5,"#ff9b4d");pixel(16,4,"#ffd27a");pixel(4,14,"#c84b31");pixel(15,15,"#ff9b4d");}
  else if(item.visualEffect==="venom"){pixel(3,7,"#a7df59");pixel(16,10,"#8acb4d");pixel(9,4,"#d9ff9a");}
  else if(item.visualEffect==="wolf"){pixel(3,4,"#e1e6ec");pixel(16,4,"#e1e6ec");pixel(2,5,"#9aa9b8");}
  else if(item.visualEffect==="spore"){pixel(3,5,"#d9e89b");pixel(16,7,"#c6d88a");pixel(4,14,"#a8c26d");}
  if (item.rarity === "uncommon") pixel(9,2,highlight);
  if (item.rarity === "rare") { pixel(9,2,highlight); pixel(10,2,highlight); }
  if (item.rarity === "legend" || item.rarity === "mythic") {
    pixel(9,1,highlight); pixel(10,1,highlight); pixel(9,2,accent); pixel(10,2,accent);
    if (item.rarity === "mythic") { pixel(8,0,highlight); pixel(11,0,highlight); }
  }
  if (visualProfile) drawGearNamedSigil(pixel, visualProfile, main, shadow, highlight, accent);
  return canvas;
}
