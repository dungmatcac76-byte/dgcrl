const ITEM_RARITIES = [
  { id: "common", name: "THƯỜNG", color: "#b9b6aa", power: 1 },
  { id: "uncommon", name: "BẤT THƯỜNG", color: "#76d39a", power: 1.35 },
  { id: "rare", name: "HIẾM", color: "#73b5ff", power: 1.8 },
  { id: "legend", name: "HUYỀN THOẠI", color: "#d792ff", power: 2.45 },
  { id: "mythic", name: "THẦN THOẠI", color: "#ffb951", power: 3.3 }
];

const GEAR_SLOTS = [
  { id: "helmet", name: "Mũ", models: ["helm", "crown", "mask", "hood", "horns", "circlet", "cap", "visor"] },
  { id: "armor", name: "Giáp", models: ["chest", "robe", "plate", "coat", "scale", "mantle", "leather", "mail"] },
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

const GEAR_BASE_NAMES = {
  helmet: ["Mũ", "Vương Miện", "Mặt Nạ", "Trùm Đầu", "Sừng", "Vòng Trán", "Nón", "Giáp Trán"],
  armor: ["Áo Giáp", "Áo Choàng", "Giáp Tấm", "Chiến Bào", "Vảy Giáp", "Mantle", "Giáp Da", "Xích Giáp"],
  boots: ["Ủng", "Hộ Chân", "Dép", "Giày", "Giáp Ống", "Bước Chân", "Băng Quấn", "Chiến Ngoa"],
  accessory: ["Nhẫn", "Bùa Cổ", "Pháp Cầu", "Bùa Hộ Mệnh", "Di Vật", "Trâm Cài", "Tinh Thạch", "Ấn Chú"]
};

const GEAR_MODIFIERS = [
  "Vô Danh", "Cổ Đại", "Lưu Đày", "Can Trường", "Rực Cháy", "Mộng Du", "Bất Khuất", "Lạc Lối",
  "Thiên Thạch", "Hoàng Hôn", "Hắc Ám", "Bình Minh", "Linh Thiêng", "Hoang Dã", "Tĩnh Lặng", "Cuồng Phong"
];

const GEAR_COUNTS = { common: 220, uncommon: 150, rare: 90, legend: 40, mythic: 12 };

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

const GEAR_RARITY_BY_ID = (() => {
  const rarityPool = ITEM_RARITIES.flatMap(rarity => Array(GEAR_COUNTS[rarity.id]).fill(rarity.id));
  const random = gearRandom(gearHash("adfb-gear-rarity-v1"));
  for (let index = rarityPool.length - 1; index > 0; index--) {
    const target = Math.floor(random() * (index + 1));
    [rarityPool[index], rarityPool[target]] = [rarityPool[target], rarityPool[index]];
  }
  const rarityById = {};
  let globalIndex = 0;
  for (const slot of GEAR_SLOTS) {
    for (let index = 0; index < 128; index++) {
      rarityById[`gear-${slot.id}-${String(index + 1).padStart(3, "0")}`] = rarityPool[globalIndex++];
    }
  }
  return Object.freeze(rarityById);
})();

function makeGearItem(id, slot, index) {
  const rarityId = GEAR_RARITY_BY_ID[id];
  const rarity = ITEM_RARITIES.find(item => item.id === rarityId);
  if (!rarity || !GEAR_SLOTS.some(item => item.id === slot)) {
    throw new Error(`Unknown gear definition: ${id}`);
  }
  const theme = GEAR_THEMES[(index * 7 + slot.length * 3) % GEAR_THEMES.length];
  const base = GEAR_BASE_NAMES[slot][index % GEAR_BASE_NAMES[slot].length];
  const modifier = GEAR_MODIFIERS[Math.floor(index / GEAR_BASE_NAMES[slot].length) % GEAR_MODIFIERS.length];
  const scale = rarity.power;
  const roll = gearRandom(gearHash(id));
  const stats = {};
  const candidates = [
    ["atk", 1.2], ["def", 1], ["maxHp", 3.2], ["crit", 1.8], ["dodge", 1.4],
    ["leech", 0.025], ["regen", 0.25], ["ward", 1.3], ["goldPct", 0.05]
  ];
  const statCount = rarityId === "common" ? 1 : rarityId === "uncommon" ? 2 : 2 + Math.floor(roll() * 2);
  const available = candidates.slice();
  for (let candidateIndex = available.length - 1; candidateIndex > 0; candidateIndex--) {
    const target = Math.floor(roll() * (candidateIndex + 1));
    [available[candidateIndex], available[target]] = [available[target], available[candidateIndex]];
  }
  for (const [stat, amount] of available.slice(0, statCount)) {
    const raw = amount * scale * (0.8 + roll() * 0.45);
    stats[stat] = stat === "leech" || stat === "regen" || stat === "goldPct"
      ? Number(raw.toFixed(2))
      : Math.max(1, Math.round(raw));
  }
  const slotIcon = GEAR_SLOTS.find(item => item.id === slot).models[index % 8];
  return {
    id, slot, rarity: rarityId, name: `${modifier} ${theme.name} ${base}`,
    theme: theme.tag, colors: theme.colors, model: slotIcon, stats,
    description: Object.entries(stats).map(([key, value]) => `${key === "atk" ? "+" + value + " ATK" : key === "def" ? "+" + value + " GIÁP" : key === "maxHp" ? "+" + value + " HP" : key === "crit" ? "+" + value + "% CHÍ MẠNG" : key === "dodge" ? "+" + value + "% NÉ" : key === "leech" ? "+" + Math.round(value * 100) + "% HÚT MÁU" : key === "regen" ? "+" + value + " HỒI MÁU/LƯỢT" : key === "ward" ? "+" + value + " KHIÊN" : "+" + Math.round(value * 100) + "% VÀNG"}`).join(" · ")
  };
}

const GEAR_ITEMS = (() => {
  const inventory = [];
  for (const slot of GEAR_SLOTS) {
    for (let index = 0; index < 128; index++) {
      const id = `gear-${slot.id}-${String(index + 1).padStart(3, "0")}`;
      inventory.push(makeGearItem(id, slot.id, index));
    }
  }
  return inventory;
})();

GEAR_ITEMS.push(
{id:"crafted-wolf-warden",craftedOnly:true,slot:"armor",rarity:"legend",name:"Giáp Hộ Vệ Bầy Sói",theme:"dodge",tag:"dodge",model:"scale",colors:["#6c6254","#24252a","#d7bd8a"],stats:{def:4,maxHp:12,dodge:5},visualEffect:"wolf",description:"+4 giáp · +12 HP · +5% né tránh"},
{id:"crafted-venom-stalker",craftedOnly:true,slot:"armor",rarity:"legend",name:"Giáp Kẻ Săn Nọc",theme:"poison",tag:"poison",model:"leather",colors:["#7d9651","#26331f","#c8df79"],stats:{def:3,poisonResistance:0.25,dodge:3,atk:-1},visualEffect:"venom",description:"+3 giáp · +25% kháng độc · +3% né tránh · −1 ATK"},
{id:"crafted-ashen-plate",craftedOnly:true,slot:"armor",rarity:"mythic",name:"Giáp Tro Tàn",theme:"burn",tag:"burn",model:"plate",colors:["#9b5140","#38201f","#ffb45e"],stats:{def:6,maxHp:18,fireResistance:0.3,dodge:-5},visualEffect:"ember",description:"+6 giáp · +18 HP · +30% kháng lửa · −5% né tránh"},
{id:"crafted-spore-mantle",craftedOnly:true,slot:"armor",rarity:"legend",name:"Áo Choàng Bào Tử",theme:"ward",tag:"ward",model:"mantle",colors:["#82925a","#293322","#d7e7a0"],stats:{def:2,maxMana:10,manaRegen:1,poisonResistance:0.15,atk:-1},visualEffect:"spore",description:"+2 giáp · +10 MP · +1 hồi MP/lượt · +15% kháng độc · −1 ATK"}
);
const GEAR_LOOT_TABLES = Object.freeze({
  monster: { chance: 0.14, rarity: "depth", allowTotem: false },
  boss: { chance: 1, rarity: "boss-depth", allowTotem: true },
  chest: { chance: 0.55, rarity: "depth", allowTotem: false },
  rareChest: { chance: 1, rarity: "rare-depth", allowTotem: true },
  lockedChest: { chance: 1, rarity: "depth", allowTotem: false },
  specialChest: { chance: 1, rarity: "boss-depth", allowTotem: true },
  hiddenChest: { chance: 0.75, rarity: "rare-depth", allowTotem: false }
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

function createItemModel(item, scale = 2) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 20 * scale;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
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
    totem: [[7,3,6,3],[5,6,10,2],[7,8,6,7],[5,15,10,2]]
  };
  if(item.visualEffect||["armor","helmet","boots"].includes(item.slot)||item.rarity==="mythic"||item.rarity==="legend"){const ac=item.visualEffect==="ember"?"#ff8148":item.visualEffect==="venom"?"#9ed65d":item.visualEffect==="wolf"?"#c2cbd4":item.visualEffect==="spore"?"#b5c77a":accent;const gr=ctx.createRadialGradient(10*scale,10*scale,2*scale,10*scale,10*scale,10*scale);gr.addColorStop(0,ac+"55");gr.addColorStop(1,ac+"00");ctx.fillStyle=gr;ctx.fillRect(0,0,20*scale,20*scale);}
  const modelShapes = silhouettes[model] || silhouettes[slot] || silhouettes.totem;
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
    rect(9,7,2,6,shadow); rect(7,8,2,2,highlight); rect(11,8,2,2,highlight);
    if (model === "scale" || model === "mail") {
      for (let row=0; row<3; row++) for (let col=0; col<4; col++) pixel(6+col*2,9+row*2,(row+col)%2?highlight:shadow);
    } else if (model === "robe" || model === "mantle") rect(9,13,2,3,accent);
  } else if (slot === "boots") {
    rect(6,8,2,4,highlight); rect(12,8,2,4,highlight);
    rect(4,15,5,1,accent); rect(11,15,5,1,accent);
    if (model === "treads") { rect(4,13,5,1,shadow); rect(11,13,5,1,shadow); }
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
  return canvas;
}
