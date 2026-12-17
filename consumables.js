const CONSUMABLE_TYPES = [
  { id: "heal", name: "Thuốc Hồi Sinh Lực", short: "Bình Máu", category: "recovery", color: ["#e84f58", "#722639", "#ffc0a0"], base: 0.22, description: "Hồi một phần máu tối đa." },
  { id: "poison", name: "Thuốc Độc", short: "Độc Dược", category: "combat", color: ["#91d252", "#385829", "#e0ff8b"], base: 2, description: "Ném để tạo đám khí độc lan dần trên mặt đất." },
  { id: "stun", name: "Thuốc Choáng", short: "Choáng", category: "combat", color: ["#f0cb52", "#85532b", "#fff3a0"], base: 2, description: "Ném để nổ làm choáng quái; uống vào thì bạn choáng 2 lượt." },
  { id: "revive", name: "Thánh Lực Hồi Sinh", short: "Thánh Lực", category: "rare-utility", color: ["#fff0a0", "#aa6e33", "#ffffff"], base: 1, description: "Ngăn một lần gục ngã trong chuyến đi." },
  { id: "fire", name: "Thuốc Lửa", short: "Lửa", category: "combat", color: ["#ff813b", "#922e22", "#ffe185"], base: 3, description: "Ném để tạo lửa trên sàn; đám cháy có thể lan sang các ô xung quanh." },
  { id: "smoke", name: "Thuốc Khói", short: "Khói", category: "rare-utility", color: ["#b395d8", "#49375f", "#e8d8ff"], base: 3, description: "Ném để ẩn thân trong khói; uống vào thì bạn mờ mắt, dễ đánh trượt." },
  { id: "cleanse", name: "Thuốc Thanh Tẩy", short: "Thanh Tẩy", category: "recovery", color: ["#7be0d0", "#246767", "#dffff3"], base: 1, description: "Xóa độc, bỏng, mù và hồi máu." },
  { id: "ward", name: "Thuốc Hộ Mệnh", short: "Hộ Mệnh", category: "buff", color: ["#75b9ed", "#315280", "#e8fbff"], base: 4, description: "Tạo khiên hấp thụ sát thương." },
  { id: "antidote", name: "Thuốc Giải Độc", short: "Giải Độc", category: "recovery", color: ["#a3c95c", "#405b2a", "#efffa8"], base: 1, description: "Loại bỏ độc tố khỏi cơ thể và tạo miễn nhiễm độc trong thời gian ngắn." },
  { id: "freeze", name: "Thuốc Đóng Băng", short: "Đóng Băng", category: "elemental", color: ["#8ce8ff", "#28658b", "#efffff"], base: 3, description: "Uống vào khiến bản thân bị đóng băng ngắn hạn. Ném ra tạo vụ nổ băng làm lạnh khu vực và dập tắt tường lửa." },
  { id: "flight", name: "Thuốc Bay", short: "Bay", category: "rare-utility", color: ["#d9d5ff", "#6254a0", "#ffffff"], base: 8, description: "Uống vào cho phép bay qua vực sâu trong một khoảng thời gian. Ném gần bản thân cũng kích hoạt hiệu ứng bay." },
  { id: "scout", name: "Bình Sương Trinh Sát", short: "Trinh Sát", category: "rare-utility", color: ["#93b7c7", "#354a5b", "#d7f4ff"], base: 5, description: "Ném bình để mở rộng tầm nhìn trong khu vực." },
  { id: "reveal", name: "Thuốc Reveal", short: "Reveal", category: "rare-utility", color: ["#65d9ff", "#214b72", "#e0fbff"], base: 4, description: "Làm lộ diện các bẫy vô hình trong phạm vi quanh bạn." },
  { id: "purge", name: "Dược Tẩy Uế", short: "Tẩy Uế", category: "recovery", color: ["#c6b8d9", "#57476c", "#f1e7ff"], base: 1, description: "Xóa độc, bỏng, mù và làm chậm." },
  { id: "ration", name: "Khẩu Phần Lương Khô", short: "Lương Khô", category: "food", color: ["#d8a85f", "#68452a", "#ffe0a0"], base: 28, description: "Ăn để phục hồi no bụng." },
  { id: "rawMeat", name: "Thịt Sống", short: "Thịt Sống", category: "food-ingredient", color: ["#d66d73", "#713b45", "#f6b0a3"], base: 0, description: "Thịt sống rơi từ một số loài quái. Ném vào ô đang cháy để nướng thành Thịt Nướng." },
  { id: "grilledMeat", name: "Thịt Nướng", short: "Thịt Nướng", category: "food", color: ["#bd7540", "#63351f", "#f5c27a"], base: 32, description: "Thịt đã nướng chín, giúp phục hồi no bụng và một ít HP." },
  { id: "soup", name: "Súp", short: "Súp", category: "food", color: ["#d99b45", "#704225", "#ffe0a0"], base: 38, description: "Một bát súp nóng, phục hồi no bụng và HP." },
  { id: "silverKey", name: "Chìa Khóa Bạc", short: "Chìa Bạc", category: "key", color: ["#c5d0d8", "#59636d", "#f4fbff"], base: 1, description: "Chỉ mở được Rương Bạc." },
  { id: "goldKey", name: "Chìa Khóa Vàng", short: "Chìa Vàng", category: "key", color: ["#f0cf63", "#795522", "#fff2a8"], base: 1, description: "Chỉ mở được Rương Vàng." },
  { id: "blackKey", name: "Chìa Khóa Đen", short: "Chìa Đen", category: "key", color: ["#77717f", "#292630", "#c8bfd5"], base: 1, usesPerKey: 3, description: "Mở được mọi loại rương. Dùng đủ 3 lần sẽ gãy và biến mất." },
  { id: "identify", name: "Cuộn Giấy Định Danh", short: "Định Danh", category: "scroll", color: ["#e4d5a5", "#765b35", "#fff2c7"], base: 1, description: "Định danh một món trang bị bí ẩn hoặc một loại thuốc chưa được nhận biết trong túi đồ." }
];

const CONSUMABLE_LOOT_TABLES = Object.freeze({
  monster: {
    // Low baseline chance keeps potion drops meaningful across many combat rooms.
    chance: 0.10, quantity: [1, 1],
    rarityWeights: { common: 82, uncommon: 16, rare: 2, legend: 0, mythic: 0 },
    typeWeights: { heal: 4, poison: 2, stun: 2, fire: 1, cleanse: 1, ward: 1, antidote: 2, freeze: 1, flight: 1, scout: 1, reveal: 1, ration: 2 }
  },
  boss: {
    chance: 1, quantity: [1, 2],
    rarityWeights: { common: 25, uncommon: 35, rare: 25, legend: 12, mythic: 3 },
    typeWeights: { heal: 3, poison: 2, stun: 2, revive: 1, fire: 2, smoke: 1, cleanse: 2, ward: 2, antidote: 2, scout: 2, reveal: 2, purge: 1, identify: 1, freeze: 1, flight: 1 }
  },
  chest: {
    chance: 1, quantity: [1, 1],
    rarityWeights: { common: 65, uncommon: 27, rare: 7, legend: 1, mythic: 0 },
    typeWeights: { heal: 4, poison: 2, stun: 2, fire: 1, smoke: 1, cleanse: 2, ward: 2, antidote: 2, scout: 2, reveal: 2, purge: 1, ration: 3, grilledMeat: 2, soup: 2, identify: 1, freeze: 1, flight: 1 }
  },
  silverChest: {
    chance: 1, quantity: [1, 1],
    rarityWeights: { common: 45, uncommon: 35, rare: 16, legend: 4, mythic: 0 },
    typeWeights: { heal: 3, poison: 1, stun: 1, revive: 0.5, fire: 1, smoke: 1, cleanse: 2, ward: 2, antidote: 2, scout: 2, reveal: 2, purge: 1, ration: 3, grilledMeat: 2, soup: 2, identify: 1, freeze: 1, flight: 1 }
  },
  goldChest: {
    chance: 1, quantity: [1, 2],
    rarityWeights: { common: 18, uncommon: 32, rare: 30, legend: 16, mythic: 4 },
    typeWeights: { heal: 2, poison: 2, stun: 2, revive: 1, fire: 2, smoke: 2, cleanse: 2, ward: 3, antidote: 2, scout: 3, reveal: 3, purge: 2, ration: 4, grilledMeat: 3, soup: 3, identify: 1, freeze: 1, flight: 1 }
  },
  exploration: {
    chance: 0.18, quantity: [1, 1],
    rarityWeights: { common: 55, uncommon: 32, rare: 11, legend: 2, mythic: 0 },
    typeWeights: { heal: 3, cleanse: 2, ward: 2, antidote: 2, scout: 4, reveal: 3, purge: 1, ration: 3, grilledMeat: 2, soup: 2, identify: 1, freeze: 1, flight: 1 }
  },
  milestone: {
    chance: 1, quantity: [1, 1],
    rarityWeights: { common: 10, uncommon: 50, rare: 30, legend: 9, mythic: 1 },
    typeWeights: { heal: 2, cleanse: 2, ward: 2, antidote: 2, scout: 3, purge: 2, grilledMeat: 2, soup: 2, identify: 1, freeze: 1, flight: 1 }
  }
});

const POTION_TYPE_IDS = new Set(["heal", "poison", "stun", "revive", "fire", "smoke", "cleanse", "ward", "antidote", "freeze", "flight", "scout", "reveal", "purge"]);
const POTION_SIZES = [
  { id: "mini", name: "Mini", potency: 1, rarity: "common", description: "Dung tích nhỏ, hiệu lực cơ bản." },
  { id: "grand", name: "Grand", potency: 1.9, rarity: "rare", description: "Dung tích lớn, hiệu lực mạnh hơn rõ rệt." }
];

const USABLE_ITEMS = CONSUMABLE_TYPES.flatMap((type, typeIndex) => {
  if (POTION_TYPE_IDS.has(type.id)) {
    return POTION_SIZES.map((size, sizeIndex) => ({
      id: `use-${type.id}-${size.id}`,
      type: type.id,
      size: size.id,
      name: `${size.name} ${type.name}`,
      short: `${size.name} ${type.short}`,
      rarity: size.rarity,
      category: type.category,
      color: type.color,
      potency: size.potency,
      magnitude: type.base * size.potency,
      description: `${type.description} ${size.description}`,
      modelSeed: typeIndex * 101 + sizeIndex * 17
    }));
  }
  return [{
    id: `use-${type.id}`,
    type: type.id,
    name: type.name,
    short: type.short,
    category: type.category,
    color: type.color,
    potency: 1,
    magnitude: type.base,
    usesPerKey: type.usesPerKey || undefined,
    description: type.description,
    modelSeed: typeIndex * 101
  }];
});

function rollConsumableLoot(source, random = Math.random) {
  const table = CONSUMABLE_LOOT_TABLES[source];
  if (!table || random() >= table.chance) return null;
  const weightedChoice = weights => {
    const entries = Object.entries(weights).filter(([, weight]) => weight > 0);
    const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
    let roll = random() * total;
    for (const [value, weight] of entries) {
      roll -= weight;
      if (roll < 0) return value;
    }
    return entries[0]?.[0] || null;
  };
  const rarity = weightedChoice(table.rarityWeights);
  const type = weightedChoice(table.typeWeights);
  const potionType = POTION_TYPE_IDS.has(type);
  const size = rarity === "common" || rarity === "uncommon" ? "mini" : "grand";
  const candidates = USABLE_ITEMS.filter(item => item.type === type &&
    (potionType ? item.size === size : true));
  if (!candidates.length) return null;
  const item = candidates[Math.floor(random() * candidates.length)];
  const [min, max] = table.quantity;
  return { item, quantity: min + Math.floor(random() * (max - min + 1)) };
}

function consumableHash(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) hash = Math.imul(hash ^ text.charCodeAt(index), 16777619);
  return hash >>> 0;
}

function consumableRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let result = value;
    result = Math.imul(result ^ result >>> 15, result | 1);
    result ^= result + Math.imul(result ^ result >>> 7, result | 61);
    return ((result ^ result >>> 14) >>> 0) / 4294967296;
  };
}

function createConsumableModel(item, scale = 2) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 20 * scale;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  const [main, shadow, glow] = item.color || ["#d9b866", "#654328", "#fff0a8"];
  const hash = consumableHash(item.id || item.name || "consumable");
  const random = consumableRandom(hash);
  const px = (x,y,color,w=1,h=1) => { ctx.fillStyle=color; ctx.fillRect(x*scale,y*scale,w*scale,h*scale); };
  const profiles = [
    {neck:4, shoulder:8, body:10, foot:8},
    {neck:6, shoulder:10, body:12, foot:10},
    {neck:3, shoulder:7, body:9, foot:7},
    {neck:5, shoulder:9, body:13, foot:11},
    {neck:4, shoulder:11, body:11, foot:9},
    {neck:7, shoulder:9, body:11, foot:9},
    {neck:3, shoulder:9, body:12, foot:10},
    {neck:5, shoulder:7, body:10, foot:8}
  ];
  const profile = profiles[hash % profiles.length];
  const bottle = (variant=0) => {
    const n = profile.neck + (variant%2);
    const left = 10 - Math.floor(n/2);
    const shoulderLeft = 10 - Math.floor(profile.shoulder/2);
    const bodyLeft = 10 - Math.floor(profile.body/2);
    const footLeft = 10 - Math.floor(profile.foot/2);
    for (let y=2; y<5; y++) px(left,y,shadow,n,1);
    px(shoulderLeft,5,shadow,profile.shoulder,1);
    px(shoulderLeft-1,6,shadow,profile.shoulder+2,1);
    for (let y=7; y<14; y++) px(bodyLeft,y,shadow,profile.body,1);
    px(footLeft,14,shadow,profile.foot,1); px(footLeft+1,15,shadow,profile.foot-2,1);
    for (let y=3; y<5; y++) px(left+1,y,main,Math.max(1,n-2),1);
    px(shoulderLeft+1,6,main,profile.shoulder,1);
    for (let y=7; y<14; y++) px(bodyLeft+1,y,main,Math.max(1,profile.body-2),1);
    px(footLeft+1,14,main,Math.max(1,profile.foot-2),1);
    px(bodyLeft+2,8,glow,2,3);
    px(9,10,glow,2,2);
    px(8,2,glow,4,1);
  };
  const drawBomb = (fire=false) => {
    px(7,4,shadow,6,2); px(5,6,shadow,10,8); px(7,14,shadow,6,2);
    px(7,6,main,6,7); px(8,13,main,4,1); px(8,8,glow,4,3);
    if (fire) { px(9,1,glow,2,3); px(7,3,main,2,3); px(12,3,main,2,3); }
    else { px(6,3,glow,2,2); px(13,3,glow,2,2); }
  };
  switch (item.type) {
    case "heal": case "poison": case "cleanse": case "ward": case "smoke":
      bottle();
      if (item.type === "heal") { px(9,8,"#ffffff",2,5); px(7,10,"#ffffff",6,2); }
      if (item.type === "poison") { px(8,8,"#d8ff8c",4,3); px(12,7,shadow,2,2); }
      if (item.type === "cleanse") { px(9,7,"#ffffff",2,5); px(7,9,"#ffffff",6,2); }
      if (item.type === "ward") { px(8,8,glow,4,4); px(9,7,"#ffffff",2,6); }
      if (item.type === "smoke") { px(4,5,glow,3,2); px(13,5,glow,3,2); px(3,9,shadow,2,3); px(15,9,shadow,2,3); }
      break;
    case "ration":
      px(3,8,shadow,14,7); px(5,6,shadow,10,3); px(4,9,main,12,5); px(6,7,main,8,3); px(8,8,glow,3,2); break;
    case "rawMeat":
      px(4,8,shadow,12,7); px(6,6,shadow,8,3); px(5,8,main,10,5); px(8,6,main,5,3); px(7,9,glow,3,2); px(13,11,glow,2,1); break;
    case "grilledMeat":
      px(4,8,shadow,12,7); px(6,6,shadow,8,3); px(5,8,main,10,5); px(8,6,main,5,3); px(7,9,glow,3,2); px(11,11,shadow,3,1); break;
    case "soup":
      px(4,10,shadow,12,5); px(5,7,shadow,10,4); px(5,8,main,10,4); px(7,6,main,6,3); px(8,8,glow,4,2); px(6,4,glow,1,2); px(13,3,glow,1,3); break;
    case "stun": drawBomb(false); px(9,7,"#ffffff",2,4); break;
    case "fire": drawBomb(true); break;
    case "revive":
      px(9,2,glow,2,5); px(6,5,shadow,8,2); px(4,7,shadow,12,6); px(6,13,shadow,8,2);
      px(9,6,"#ffffff",2,8); px(6,9,"#ffffff",8,2); px(8,15,glow,4,2); break;
    case "silverKey":
    case "goldKey":
    case "blackKey":
      px(4,4,shadow,8,2); px(4,6,shadow,2,6); px(6,6,main,6,2); px(6,8,shadow,2,4);
      px(8,10,main,8,2); px(13,12,shadow,2,4); px(15,12,main,2,2); px(8,2,glow,2,2); break;
    case "scout": bottle(); px(8,7,"#d7f4ff",4,5); px(5,9,glow,2,2); px(13,9,glow,2,2); break;
    case "identify":
      px(4,3,shadow,12,14); px(6,2,glow,8,2); px(6,5,main,8,10);
      px(8,7,"#fff4d2",4,1); px(8,10,"#fff4d2",4,1); px(9,8,"#fff4d2",2,2); break;
    case "antidote": bottle(); px(8,8,"#e5ff9b",4,4); px(9,7,"#ffffff",2,6); break;
    case "purge": bottle(); px(8,8,"#f1e7ff",4,4); px(7,9,"#ffffff",6,2); break;
    default:
      bottle();
  }
  // Potion rarity is shown through a tiny crest; fixed utility items have no rarity.
  if (item.rarity === "uncommon") px(9,1,glow,2,1);
  if (item.rarity === "rare") { px(8,1,glow,4,1); px(9,0,glow,2,1); }
  if (item.rarity === "legend" || item.rarity === "mythic") {
    px(8,1,glow,4,1); px(9,0,"#ffffff",2,1); px(7,2,glow,1,1); px(12,2,glow,1,1);
    if (item.rarity === "mythic") { px(5,1,glow,2,1); px(13,1,glow,2,1); }
  }
  // A deterministic glyph keeps each item model visually consistent.
  const glyph = hash % 4;
  if (["heal","poison","cleanse","ward","smoke"].includes(item.type)) {
    if (glyph===0) px(9,11,glow,2,1);
    if (glyph===1) { px(8,10,glow,1,2); px(10,10,glow,1,2); }
    if (glyph===2) px(8,12,glow,4,1);
    if (glyph===3) { px(9,9,glow,2,1); px(9,12,glow,2,1); }
  }
  // deterministic tiny glint, placed away from the silhouette's key identifying features
  if (random() > 0.5) px(4 + Math.floor(random()*12), 5 + Math.floor(random()*8), glow);
  return canvas;
}
const ACTION_ICON_THEMES = Object.freeze({
  attack: ["#d9d4c6", "#51483c", "#fff0a8", "blade"],
  block: ["#83cde3", "#244b5b", "#e5fbff", "shield"],
  stunStrike: ["#d8bd82", "#66502d", "#fff0a8", "mace"],
  quake: ["#c59156", "#593b2e", "#ffe08a", "quake"],
  whirl: ["#cfd7e5", "#44516b", "#ffffff", "crossedBlades"],
  lunge: ["#d9d4c6", "#51483c", "#fff0a8", "thrust"],
  pierceShot: ["#d7c89c", "#56442b", "#fff0a8", "arrow"],
  arrowRain: ["#a9d8f6", "#38557e", "#ffffff", "arrows"],
  fireball: ["#ff7136", "#8e3026", "#fff2a1", "flame"],
  frost: ["#83d8f2", "#2f6398", "#f4ffff", "ice"],
  curse: ["#8dd854", "#365326", "#eaff9b", "poison"],
  drain: ["#9a77d0", "#37274f", "#e4caff", "siphon"],
  holyShield: ["#f5d875", "#8e662f", "#fffbe0", "shield"],
  judgement: ["#ffe18a", "#9d542c", "#ffffff", "holyBlade"],
  rage: ["#f36a38", "#6f2928", "#ffe07a", "rage"],
  leap: ["#d99b60", "#5a392d", "#ffe8a6", "impact"],
  vanish: ["#a487d2", "#30283f", "#e8ddff", "shadow"],
  execute: ["#d8d1e8", "#45345d", "#ff8b8b", "dagger"],
  healing: ["#70d6ae", "#245d53", "#e1fff1", "heal"],
  potion: ["#78bced", "#31598d", "#e6f7ff", "heal"],
  fire: ["#ff813b", "#922e22", "#ffe185", "flame"],
  ice: ["#83d8f2", "#2f6398", "#f4ffff", "ice"],
  poison: ["#91d252", "#385829", "#e0ff8b", "poison"],
  shadow: ["#a487d2", "#30283f", "#e8ddff", "shadow"],
  shield: ["#75b9ed", "#315280", "#e8fbff", "shield"]
});

function createActionModel(actionId, scale = 2) {
  const theme = ACTION_ICON_THEMES[actionId] || ACTION_ICON_THEMES.attack;
  const [main, shadow, highlight, motif] = theme;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 20 * scale;
  const context = canvas.getContext("2d");
  context.imageSmoothingEnabled = false;
  const pixel = (x, y, color, width = 1, height = width) => {
    context.fillStyle = color;
    context.fillRect(x * scale, y * scale, width * scale, height * scale);
  };
  const frameGradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  frameGradient.addColorStop(0, shadow);
  frameGradient.addColorStop(1, "#111718");
  context.fillStyle = frameGradient;
  context.fillRect(1 * scale, 1 * scale, 18 * scale, 18 * scale);
  context.strokeStyle = main;
  context.lineWidth = Math.max(1, scale * 0.65);
  context.strokeRect(1.5 * scale, 1.5 * scale, 17 * scale, 17 * scale);
  context.fillStyle = highlight;
  pixel(2, 2, highlight, 2, 1); pixel(16, 17, main, 2, 1);
  const motifs = {
    blade: [[4, 14, main, 2, 3], [6, 11, main, 2, 3], [8, 8, highlight, 2, 3], [10, 5, highlight, 2, 3], [12, 3, "#ffffff", 2, 2], [5, 15, shadow, 8, 2]],
    mace: [[4, 4, main, 8, 5], [6, 2, highlight, 5, 2], [6, 9, shadow, 5, 2], [9, 8, shadow, 2, 9], [6, 15, main, 7, 2]],
    quake: [[3, 11, main, 4, 3], [7, 8, highlight, 4, 3], [11, 11, main, 5, 3], [5, 15, shadow, 10, 2], [7, 5, highlight, 2, 2], [12, 5, highlight, 2, 2]],
    crossedBlades: [[3, 5, main, 2, 11], [5, 7, highlight, 2, 8], [7, 9, main, 2, 6], [9, 5, main, 2, 11], [7, 7, highlight, 2, 8], [5, 9, main, 2, 6]],
    thrust: [[3, 9, shadow, 5, 2], [8, 8, main, 7, 2], [14, 7, highlight, 3, 4], [4, 7, shadow, 2, 6]],
    arrow: [[3, 9, shadow, 13, 2], [13, 7, highlight, 2, 6], [11, 6, main, 2, 3], [11, 11, main, 2, 3], [4, 11, shadow, 2, 4]],
    arrows: [[4, 4, main, 2, 10], [3, 4, highlight, 4, 2], [9, 7, main, 2, 10], [8, 7, highlight, 4, 2], [14, 3, main, 2, 10], [13, 3, highlight, 4, 2]],
    flame: [[8, 3, highlight, 4, 4], [6, 7, main, 8, 7], [4, 12, main, 12, 4], [8, 8, "#ffe8a0", 4, 6], [6, 16, shadow, 8, 2]],
    ice: [[8, 2, highlight, 4, 4], [6, 6, main, 8, 8], [8, 14, main, 4, 4], [3, 9, highlight, 4, 2], [13, 9, highlight, 4, 2], [9, 7, "#ffffff", 2, 6]],
    poison: [[7, 3, highlight, 6, 2], [5, 5, main, 10, 9], [7, 14, shadow, 6, 2], [8, 8, "#d5ff82", 2, 3], [12, 7, shadow, 2, 2]],
    siphon: [[8, 3, highlight, 4, 3], [6, 6, main, 8, 7], [4, 10, shadow, 3, 4], [13, 10, shadow, 3, 4], [8, 13, main, 4, 4], [9, 7, "#ffffff", 2, 3]],
    shield: [[8, 2, highlight, 4, 2], [5, 4, main, 10, 3], [4, 7, main, 12, 4], [6, 11, main, 8, 3], [8, 14, shadow, 4, 3], [9, 6, "#ffffff", 2, 6]],
    holyBlade: [[8, 2, highlight, 4, 3], [9, 5, main, 2, 8], [5, 7, highlight, 10, 2], [8, 13, shadow, 4, 4], [7, 16, main, 6, 2]],
    rage: [[8, 2, highlight, 4, 3], [6, 5, main, 8, 5], [5, 10, shadow, 10, 6], [8, 7, "#fff0a0", 4, 5], [6, 16, main, 8, 2]],
    impact: [[8, 3, highlight, 4, 3], [5, 6, main, 10, 6], [3, 10, shadow, 4, 4], [13, 10, shadow, 4, 4], [6, 14, main, 8, 3], [4, 17, highlight, 3, 1], [13, 17, highlight, 3, 1]],
    shadow: [[6, 3, shadow, 9, 3], [4, 6, main, 11, 4], [6, 10, shadow, 9, 5], [9, 7, highlight, 2, 3], [4, 15, main, 4, 2], [13, 14, main, 4, 2]],
    dagger: [[4, 14, shadow, 3, 3], [7, 11, main, 2, 3], [9, 8, highlight, 2, 3], [11, 5, main, 2, 3], [13, 2, "#ffffff", 2, 3], [5, 15, shadow, 9, 2]],
    heal: [[8, 3, highlight, 4, 3], [5, 6, main, 10, 8], [7, 14, shadow, 6, 2], [9, 7, "#ffffff", 2, 6], [7, 9, "#ffffff", 6, 2]]
  };
  for (const [x, y, color, width, height] of motifs[motif]) pixel(x, y, color, width, height);
  return canvas;
}

const CONSUMABLE_RECIPES = Object.freeze([
  { id: "field-healing-draught", resultId: "use-heal-mini", amount: 2, gold: 12, materials: { scrap: 1 } },
  { id: "antitoxin-vial", resultId: "use-cleanse-mini", amount: 1, gold: 18, materials: { essence: 1 } },
  { id: "stun-charge", resultId: "use-stun-mini", amount: 1, gold: 22, materials: { scrap: 2 } },
  { id: "silver-key-craft", resultId: "use-silverKey", amount: 1, gold: 40, materials: { rareOre: 1, essence: 1 } },
  { id: "antidote-craft", resultId: "use-antidote-mini", amount: 2, gold: 14, materials: { venomSac: 1, slimeGel: 1 } },
  { id: "scout-flask-craft", resultId: "use-scout-mini", amount: 1, gold: 26, materials: { sporeSac: 1, essence: 1 } },
  { id: "purge-draught-craft", resultId: "use-purge-grand", amount: 1, gold: 34, materials: { cursedAsh: 1, essence: 2 } }
]);
