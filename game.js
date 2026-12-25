const TILE = 24;
const MAP_WIDTH = 31;
const MAP_HEIGHT = 23;
const EXIT = { x: 29, y: 21 };
const START = { x: 1, y: 1 };
const DIRECTIONS = [
  { x: 0, y: -1, key: "ArrowUp" },
  { x: 1, y: 0, key: "ArrowRight" },
  { x: 0, y: 1, key: "ArrowDown" },
  { x: -1, y: 0, key: "ArrowLeft" }
];
const CAMERA_SCALE = 1.8;
const BRANCH_IDS = ["str", "agi", "int", "def", "luck"];
const BRANCH_LABELS = { str: "SỨC MẠNH", agi: "NHANH NHẸN", int: "TRÍ TUỆ", def: "PHÒNG NGỰ", luck: "VẬN MAY" };
const BRANCH_COLORS = { str: "#e58b48", agi: "#83d38a", int: "#82aaff", def: "#b9c9d2", luck: "#f1d36c" };
const CLASS_TREE_DESIGNS = {
  mace: [["Búa Chấn Sơn", "Nắm Đấm Đồng", "Kình Lực Cổ", "Thép Rèn Lửa", "Xúc Xắc Chiến Trường"], ["Nện Xuyên Giáp", "Xoay Chùy", "Chấn Địa Tâm", "Thế Thủ Chùy", "Vận May Khai Khoáng"]],
  swordsman: [["Kiếm Phá Trận", "Bước Chân Lướt", "Kiếm Ý Tĩnh Tâm", "Thế Kiếm Hộ Thân", "Lưỡi Kiếm May Mắn"], ["Đường Kiếm Xuyên Tâm", "Liên Hoàn Trảm", "Kiếm Khí Hồi Phong", "Phản Đòn Thép", "Kiếm Sĩ Đỏ Đen"]],
  archer: [["Cung Kéo Cường Lực", "Bước Chân Rừng", "Mắt Ưng Tĩnh Lặng", "Áo Da Thợ Săn", "Mũi Tên Tầm Bảo"], ["Tên Xuyên Tâm", "Bắn Bồi Nhanh", "Mưa Tên Chính Xác", "Tư Thế Bắn Thủ", "Hồng Tâm May Mắn"]],
  mage: [["Gậy Pháp Lực", "Dịch Chuyển Hồ Quang", "Cổ Ngữ Thâm Uyên", "Kết Giới Nguyên Tố", "Tinh Tú Chỉ Lối"], ["Cầu Lửa Nén", "Niệm Chú Tức Thì", "Băng Phong Vĩnh Cửu", "Hộ Thuẫn Pháp Sư", "Chí Mạng Ma Thuật"]],
  witch: [["Giao Ước Máu", "Bước Chân Mù Sương", "Độc Kinh Cổ", "Da Thú Hắc Ám", "Lời Nguyền May Rủi"], ["Độc Huyết Lan Tràn", "Lướt Qua Bóng Tối", "Linh Hồn Cường Hóa", "Màn Đêm Che Chở", "Vận Độc Khó Lường"]],
  crusader: [["Búa Thánh Phán Quyết", "Bước Chân Thập Giá", "Kinh Văn Sáng Thế", "Thành Lũy Đức Tin", "Phúc Lành Thiên Đàng"], ["Phán Xét Thiêu Đốt", "Xung Phong Chính Nghĩa", "Thánh Quang Kéo Dài", "Khiên Vĩnh Cửu", "Bàn Tay Quan Phòng"]],
  berserker: [["Cơn Thịnh Nộ Bắc Cực", "Bước Chân Cuồng Phong", "Bản Năng Sát Thủ", "Da Thép Chiến Binh", "Cuộc Đời Đỏ Đen"], ["Cuồng Nộ Bùng Nổ", "Nhảy Bổ Tàn Khốc", "Máu Nóng Bất Tận", "Chịu Đòn Điên Cuồng", "Cú Chém Định Mệnh"]],
  assassin: [["Dao Găm Tàn Nhẫn", "Bước Chân Vô Ảnh", "Ám Ảnh Tính Toán", "Giáp Da Bóng Đêm", "Kẻ Săn Vận May"], ["Ám Sát Tuyệt Mệnh", "Liên Kích Vô Hình", "Ảnh Đao Tĩnh Mịch", "Bóng Ma Phản Đòn", "Nhát Dao Định Mệnh"]]
};
const BRANCH_DESCRIPTIONS = {
  str: "Mỗi điểm: +1 ATK; từ mốc 2, kỹ năng gây thêm sát thương.",
  agi: "Mỗi điểm: +3% né; mỗi 2 điểm giảm hồi chiêu 1 lượt.",
  int: "Mỗi điểm: +8% sát thương kỹ năng; mốc 2 kéo dài hiệu ứng khống chế.",
  def: "Mỗi điểm: +1 giáp và +2 HP tối đa; lá phòng thủ mạnh hơn.",
  luck: "Mỗi điểm: +4% chí mạng và +8% vàng; tăng cơ hội tìm vật phẩm."
};
const CLASS_BUILD_TITLES = {
  mace: ["Bão Chùy", "Địa Chấn Pháp", "Thành Đồng", "Đập Trúng Mạch Vàng", "Bước Chân Kình Lực", "Pháo Đài May Mắn"],
  swordsman: ["Kiếm Vũ", "Kiếm Tâm", "Thế Kiếm Bất Hoại", "Kiếm Sắc Hoàng Kim", "Bước Chém Thần Tốc", "Lưỡi Kiếm Kiên Định"],
  archer: ["Tên Gió Xuyên Mây", "Mắt Ưng Xạ Thuật", "Thợ Săn Bất Khuất", "Tên Vàng Chí Mạng", "Bắn Nhanh Tinh Thông", "Kẻ Săn Đêm"],
  mage: ["Bão Tố Ma Pháp", "Hỏa Tâm Huyền Bí", "Pháp Sư Hộ Thể", "Tinh Tú Tài Lộc", "Niệm Chú Bão Táp", "Kết Giới Thiên Thạch"],
  witch: ["Độc Ảnh", "Huyết Chú", "Màn Sương Bất Diệt", "Độc Vàng", "Bóng Đêm Hút Máu", "Phù Thủy Định Mệnh"],
  crusader: ["Thánh Kỵ Xung Phong", "Thánh Quang Phán Xét", "Thành Lũy Thần Thánh", "Phúc Lành Tài Lộc", "Thánh Binh Nhanh Nhẹn", "Khiên Thiên Mệnh"],
  berserker: ["Cuồng Phong Đẫm Máu", "Nộ Hỏa Sát Thương", "Chiến Binh Bất Tử", "Cuồng Nộ Tài Lộc", "Máu Nóng Tốc Chiến", "Cơn Thịnh Nộ Cuối Cùng"],
  assassin: ["Ám Sát Tốc Hành", "Độc Ảnh Chí Tử", "Bóng Ma Trường Tồn", "Dao Găm Tài Lộc", "Kẻ Săn Trong Đêm", "Ám Ảnh Không Thể Chết"]
};
const EVENT_KEYS = ["chest", "chest", "silverChest", "goldChest", "mailman", "peddler", "blacksmith", "enchanter", "spring", "statue", "sacrifice", "mercenary", "relicTrader"];
const USABLE_INVENTORY_KEY = "adfb-consumables-v1";
const QUICK_SLOT_COUNT = 3;
const MERCENARIES = [
  { id: "captain", name: "Rook Thiết Vệ", sprite: "mercCaptain", classId: "crusader", hp: 34, atk: 6, def: 3, gold: 70, gear: "Thành Đồng" },
  { id: "arcanist", name: "Nyx Phù Văn", sprite: "mercArcanist", classId: "mage", hp: 20, atk: 9, def: 0, gold: 85, gear: "Bão Tố" },
  { id: "ranger", name: "Fern Mắt Ưng", sprite: "mercRanger", classId: "archer", hp: 25, atk: 7, def: 1, gold: 75, gear: "Băng Kính" },
  { id: "templar", name: "Aurelia Thánh Kỵ", sprite: "mercTemplar", classId: "crusader", hp: 36, atk: 6, def: 4, gold: 100, gear: "Linh Hồn" },
  { id: "cutpurse", name: "Vex Bóng Lẻn", sprite: "mercCutpurse", classId: "assassin", hp: 22, atk: 10, def: 0, gold: 90, gear: "Bóng Đêm" }
];
const SYNERGIES = {
  leech: { name: "Huyết Nguyệt", two: { leech: 0.06 }, three: { atk: 2, leech: 0.08 }, four: { atk: 3, leech: 0.12, maxHp: 6 } },
  regen: { name: "Rễ Sống", two: { regen: 1 }, three: { maxHp: 8, regen: 2 }, four: { maxHp: 14, regen: 3 } },
  tank: { name: "Thành Đồng", two: { def: 2 }, three: { def: 3, ward: 6 }, four: { def: 4, ward: 10, damageReduction: 0.04 } },
  crit: { name: "Bão Tố", two: { crit: 8 }, three: { crit: 12, atk: 2 }, four: { crit: 18, atk: 3 } },
  poison: { name: "Độc Xà", two: { poisonChance: 0.15 }, three: { poisonChance: 0.25, leech: 0.04 }, four: { poisonChance: 0.32, leech: 0.06 } },
  burn: { name: "Tro Tàn", two: { atk: 2 }, three: { atk: 4, burnDamage: 2 }, four: { atk: 5, burnDamage: 4 } },
  frost: { name: "Băng Kính", two: { def: 1 }, three: { freeze: 1, dodge: 8 }, four: { freeze: 1, dodge: 12, ward: 5 } },
  gold: { name: "Tầm Bảo", two: { goldPct: 0.2 }, three: { goldPct: 0.35, crit: 5 }, four: { goldPct: 0.5, crit: 8 } },
  dodge: { name: "Bóng Đêm", two: { dodge: 8 }, three: { dodge: 14, crit: 8 }, four: { dodge: 20, crit: 12 } },
  echo: { name: "Hư Không", two: { cd: 1 }, three: { cd: 1, skillDamage: 0.15 }, four: { cd: 1, skillDamage: 0.22, maxMana: 8 } },
  stagger: { name: "Khai Sơn", two: { stagger: 0.12 }, three: { atk: 2, stagger: 0.2 }, four: { atk: 4, stagger: 0.28 } },
  ward: { name: "Linh Hồn", two: { ward: 4 }, three: { ward: 8, regen: 1 }, four: { ward: 12, damageReduction: 0.06 } },
  ancient: { name: "Cổ Đại", two: { maxHp: 5 }, three: { def: 2, ward: 4 }, four: { skillDamage: 0.08, maxMana: 8 } }
};

const ui = {
  classScreen: document.querySelector("#class-screen"),
  menuScreen: document.querySelector("#menu-screen"),
  settingsScreen: document.querySelector("#settings-screen"),
  creditsScreen: document.querySelector("#credits-screen"),
  classGrid: document.querySelector("#class-grid"),
  classHint: document.querySelector("#class-hint"),
  start: document.querySelector("#start-game"),
  gameScreen: document.querySelector("#game-screen"),
  canvas: document.querySelector("#dungeon"),
  ctx: document.querySelector("#dungeon").getContext("2d"),
  minimap: document.querySelector("#minimap"),
  minimapCtx: document.querySelector("#minimap").getContext("2d"),
  minimapShell: document.querySelector("#minimap-shell"),
  overlay: document.querySelector("#game-overlay"),
  overlayContent: document.querySelector("#overlay-content"),
  biomeName: document.querySelector("#biome-name"),
  enemyCount: document.querySelector("#enemy-count"),
  hungerValue: document.querySelector("#hunger-value"),
  hungerFill: document.querySelector("#hunger-fill"),
  depth: document.querySelector("#depth-value"),
  turn: document.querySelector("#turn-value"),
  portrait: document.querySelector("#hero-portrait"),
  heroName: document.querySelector("#hero-name"),
  level: document.querySelector("#hero-level"),
  xp: document.querySelector("#hero-xp"),
  health: document.querySelector("#health-value"),
  healthFill: document.querySelector("#health-fill"),
  attack: document.querySelector("#attack-value"),
  defense: document.querySelector("#defense-value"),
  crit: document.querySelector("#crit-value"),
  potionCount: document.querySelector("#potion-count"),
  gold: document.querySelector("#gold-count"),
  mana: document.querySelector("#mana-value"),
  manaFill: document.querySelector("#mana-fill"),
  kills: document.querySelector("#kill-count"),
  potionIcon: document.querySelector("#potion-icon"),
  goldIcon: document.querySelector("#gold-icon"),
  skillButtons: [document.querySelector("#skill-1"), document.querySelector("#skill-2")],
  usableCards: document.querySelector("#usable-cards"),
  skillHint: document.querySelector("#skill-hint"),
  treeButton: document.querySelector("#skill-tree-button"),
  skillPoints: document.querySelector("#skill-points"),
  stealth: document.querySelector("#stealth-indicator"),
  lightLevel: document.querySelector("#light-level"),
  message: document.querySelector("#game-message"),
  abandon: document.querySelector("#abandon-button"),
  touchPotion: document.querySelector("#touch-potion")
  , attackCard: document.querySelector("#attack-card")
  , blockCard: document.querySelector("#block-card")
  , inventoryButton: document.querySelector("#inventory-button")
  , equipmentSlots: [...document.querySelectorAll(".equip-slot")]
  , synergyText: document.querySelector("#synergy-text")
};

let chosenClassId = null;
let hero = null;
let run = null;
let currentFloor = null;
let overlayAction = null;
let gameEnded = false;
let godMode = false;
let revealMap = false;
let settings = loadSettings();
let activePanel = "home";
let itemInventory = [];
let equipped = { helmet: null, armor: null, boots: null, accessory: null, weapon: null, totem: null };
let merchantStock = [];
let damageFloats = [];
let usableInventory = [];
let quickSlots = Array(QUICK_SLOT_COUNT).fill(null);
let lootNotifications = [];
let animationTime = 0;
let animationHandle = 0;
let combatPreview = { type: "attack", index: -1 };
let skillAim = null;
let searchMode = false;
let searchPerformed = false;
let knownPotionTypes = new Set();
const MYSTERY_POTION_TYPES = new Set(["heal", "poison", "stun", "revive", "fire", "smoke", "cleanse", "ward", "antidote", "freeze", "flight", "scout", "reveal", "purge"]);

function classById(id) {
  return CLASSES.find(heroClass => heroClass.id === id);
}

function floorDepth() {
  return run.biomeIndex * 10 + run.floorIndex + 1;
}

function currentBiome() {
  return BIOMES[run.biomeIndex];
}

function currentFloorName() {
  return currentBiome().floors[run.floorIndex];
}

function loadSettings() {
  const defaults = {
    difficulty: "normal", zoom: 8, minimap: true, damage: true,
    enemyHealth: true, reducedFlash: false, uiScale: 100, sound: true, volume: 70
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem("adfb-settings") || "{}") };
  } catch {
    return defaults;
  }
}
function saveSettings() {
  try {
    localStorage.setItem("adfb-settings", JSON.stringify(settings));
  } catch {
    setMessage("Cài đặt chỉ được lưu trong phiên chơi này.");
  }
  document.documentElement.style.setProperty("--ui-scale", `${settings.uiScale / 100}`);
  document.body.classList.toggle("reduced-flash", settings.reducedFlash);
  ui.minimapShell.hidden = !settings.minimap;
  if (typeof RPGSound !== "undefined") {
    RPGSound.setMuted(settings.sound === false);
    RPGSound.setVolume((settings.volume ?? 70) / 100);
  }
}

function updateGodModeUI() {
  const toggle = document.querySelector("#god-mode-toggle");
  const description = document.querySelector("#god-mode-description");
  const indicator = document.querySelector("#god-mode-indicator");
  if (toggle) toggle.textContent = godMode ? "TẮT GOD MODE" : "KÍCH HOẠT GOD MODE";
  if (description) description.textContent = godMode
    ? "Đang bật: bất tử, vô hạn vàng/MP, không hồi chiêu, 99 vật phẩm hồi phục, 99 vật liệu mỗi loại và mở toàn bộ bản đồ."
    : "Bất tử, vô hạn tài nguyên, mở bản đồ và dùng kỹ năng không giới hạn để kiểm tra dungeon.";
  if (indicator) indicator.hidden = !godMode || activePanel !== "game";
  document.body.classList.toggle("god-mode-active", godMode && activePanel === "game");
}

function setGodMode(enabled) {
  godMode = Boolean(enabled);
  updateGodModeUI();
  if (hero && run && godMode) {
    hero.hp = effectiveMaxHp();
    hero.mana = effectiveMaxMana();
    hero.gold = 999999;
    hero.potions = Math.max(hero.potions || 0, 99);
    hero.materials = Object.fromEntries(RPGSystems.MATERIALS.map(material => [material.id, 99]));
    hero.skillPoints = Math.max(hero.skillPoints || 0, 75);
    revealMap = true;
    if (currentFloor) {
      for (let y = 0; y < MAP_HEIGHT; y++) for (let x = 0; x < MAP_WIDTH; x++) currentFloor.explored.add(`${x},${y}`);
      for (const trap of currentFloor.traps || []) trap.revealed = true;
    }
    render();
    setMessage("GOD MODE đã bật. Chế độ kiểm thử đang hoạt động.");
  } else if (hero && run) {
    setMessage("GOD MODE đã tắt. Các chỉ số trở về quy tắc chơi bình thường.");
    updateGodModeUI();
    render();
  }
}

function showPanel(panel) {
  activePanel = panel;
  document.body.classList.toggle("on-main-menu", panel === "home");
  document.body.classList.toggle("on-menu-subscreen", ["settings", "credits", "classes"].includes(panel));
  document.body.classList.toggle("in-run", panel === "game");
  updateGodModeUI();
  for (const [name, element] of Object.entries({
    home: ui.menuScreen, settings: ui.settingsScreen, credits: ui.creditsScreen,
    classes: ui.classScreen, game: ui.gameScreen
  })) element.hidden = name !== panel;
}

function bindSettings() {
  const controls = {
    difficulty: document.querySelector("#setting-difficulty"),
    zoom: document.querySelector("#setting-zoom"),
    minimap: document.querySelector("#setting-minimap"),
    damage: document.querySelector("#setting-damage"),
    enemyHealth: document.querySelector("#setting-enemy-health"),
    reducedFlash: document.querySelector("#setting-reduced-flash"),
    uiScale: document.querySelector("#setting-ui-scale"),
    sound: document.querySelector("#setting-sound"),
    volume: document.querySelector("#setting-volume")
  };
  controls.difficulty.value = settings.difficulty;
  controls.zoom.value = settings.zoom;
  controls.minimap.checked = settings.minimap;
  controls.damage.checked = settings.damage;
  controls.enemyHealth.checked = settings.enemyHealth;
  controls.reducedFlash.checked = settings.reducedFlash;
  controls.uiScale.value = settings.uiScale;
  controls.sound.checked = settings.sound !== false;
  controls.volume.value = settings.volume ?? 70;
  const updateLabels = () => {
    document.querySelector("#setting-zoom-value").value = controls.zoom.value;
    document.querySelector("#setting-ui-scale-value").value = `${controls.uiScale.value}%`;
    document.querySelector("#setting-volume-value").value = `${controls.volume.value}%`;
  };
  const persist = () => {
    settings = {
      difficulty: controls.difficulty.value, zoom: Number(controls.zoom.value),
      minimap: controls.minimap.checked, damage: controls.damage.checked,
      enemyHealth: controls.enemyHealth.checked, reducedFlash: controls.reducedFlash.checked,
      uiScale: Number(controls.uiScale.value), sound: controls.sound.checked,
      volume: Number(controls.volume.value)
    };
    updateLabels();
    saveSettings();
    if (hero) render();
  };
  Object.values(controls).forEach(control => control.addEventListener("change", persist));
  controls.zoom.addEventListener("input", persist);
  controls.uiScale.addEventListener("input", persist);
  controls.volume.addEventListener("input", persist);
  controls.sound.addEventListener("change", persist);
  updateLabels();
  saveSettings();
}

function randomItem(rarity = null, slot = null) {
  const owned = new Set([
    ...itemInventory.map(item => item.id),
    ...equippedItems().map(item => item.id),
    ...(currentFloor?.loot || []).filter(drop => drop.kind === "gear").map(drop => drop.item.id),
    ...(currentFloor?.enemies || []).map(enemy => enemy.gearItem?.id).filter(Boolean)
  ]);
  let candidates = GEAR_ITEMS.filter(item => !item.craftedOnly && !owned.has(item.id) && (!rarity || item.rarity === rarity) && (!slot || item.slot === slot));
  if (!candidates.length && rarity) candidates = GEAR_ITEMS.filter(item => !item.craftedOnly && !owned.has(item.id) && (!slot || item.slot === slot));
  return candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;
}

function isMysteryGear(item) {
  return Boolean(item && item.identified === false);
}
function gearDisplayName(item, mystery = false) {
  return mystery || isMysteryGear(item) ? "Trang bị bí ẩn" : item?.name || "Trang bị";
}
function mysteryGearModel(scale = 2) {
  return createItemModel({
    id: "mystery-gear", slot: "armor", model: "chest",
    colors: ["#747b83", "#343a42", "#c2c9cf"], rarity: "common"
  }, scale);
}
function gearDisplayModel(item, scale = 2) {
  return isMysteryGear(item) ? mysteryGearModel(scale) : createItemModel(item, scale);
}
function gearIdentifyActions(item) {
  if (!isMysteryGear(item)) return [];
  const scroll = usableInventory.find(entry => entry.type === "identify" && entry.count > 0);
  if (!scroll) return [];
  return [{
    label: "DÙNG CUỘN ĐỊNH DANH",
    run: () => useConsumable(usableInventory.findIndex(entry => entry.id === scroll.id), true, "use", null, null, item.id)
  }];
}
function addItem(item, options = {}) {
  if (!item || itemInventory.some(owned => owned.id === item.id)) return false;
  const instance = {
    ...item,
    stats: { ...(item.stats || {}) },
    affixes: (item.affixes || []).map(affix => ({ ...affix })),
    enchantments: (item.enchantments || []).map(enchantment => ({ ...enchantment })),
    curses: (item.curses || []).map(curse => ({ ...curse })),
    identified: options.identified !== undefined ? Boolean(options.identified) : item.identified !== false
  };
  if (options.curseChance && Math.random() < options.curseChance) {
    const curse = RPGSystems.CURSES[Math.floor(Math.random() * RPGSystems.CURSES.length)];
    instance.curses.push({ id: curse.id, acquiredAt: Date.now() });
  }
  itemInventory.push(instance);
  if (typeof RPGCodex !== "undefined") {
    if (instance.identified) RPGCodex.markItem(item.id);
    RPGCodex.record("item-collected", { id: item.id, title: gearDisplayName(instance), rarity: instance.identified ? item.rarity : "unknown" });
    if (instance.identified) {
      for (const curse of instance.curses) RPGCodex.setDiscovery(`curse:${curse.id}`, "discovered", "Nhận vật phẩm bị nguyền");
    }
  }
  return true;
}

function addMaterials(reward) {
  if (!hero) return;
  for (const [materialId, amount] of Object.entries(reward || {})) {
    if (!Number.isFinite(amount) || amount <= 0 || !RPGSystems.MATERIALS.some(material => material.id === materialId)) continue;
    hero.materials[materialId] = Math.max(0, Math.floor(hero.materials[materialId] || 0)) + Math.floor(amount);
    if (typeof RPGCodex !== "undefined") {
      RPGCodex.setDiscovery(`material:${materialId}`, "discovered", "Nhận nguyên liệu");
      RPGCodex.record("material-acquired", { id: materialId, amount: Math.floor(amount) });
    }
  }
}

function hasMaterials(costs = {}) {
  return Object.entries(costs).every(([materialId, amount]) =>
    RPGSystems.MATERIALS.some(material => material.id === materialId) &&
    (hero.materials?.[materialId] || 0) >= amount);
}

function consumeMaterials(costs = {}) {
  if (!hasMaterials(costs)) return false;
  for (const [materialId, amount] of Object.entries(costs)) hero.materials[materialId] -= amount;
  return true;
}

function commitService(goldCost, materialCost, apply) {
  if (!hasMaterials(materialCost) || !canSpendGold(goldCost)) return false;
  const purchased = purchaseWithGold(goldCost, apply);
  if (!purchased) return false;
  return consumeMaterials(materialCost);
}

function ownedEquipment() {
  return [...itemInventory, ...equippedItems()].filter((item, index, list) =>
    list.findIndex(candidate => candidate.id === item.id) === index);
}

function applyRandomCurse(item, random = Math.random) {
  if (!item || item.curses?.length) return false;
  const curse = RPGSystems.CURSES[Math.floor(random() * RPGSystems.CURSES.length)];
  item.curses = [...(item.curses || []), { id: curse.id, acquiredAt: Date.now() }];
  return true;
}

function awardMonsterMaterials(enemy) {
  const blueprint = (globalThis.CRAFTED_ARMOR_BLUEPRINTS || []).find(entry => entry.monsterId === enemy.id);
  // Every monster drops its own crafting material; no more 72% chance gate.
  if (blueprint) addMaterials({ [blueprint.materialId]: 1 });
  if (enemy.boss) {
    addMaterials({ essence: 2, rareOre: 1, cursedAsh: 1, bossCore: 1 });
    return;
  }
  if (Math.random() < 0.22) addMaterials({ scrap: 1 });
  if (Math.random() < 0.06) addMaterials({ essence: 1 });
}

function normalizeGold() {
  if (!hero) return 0;
  if (godMode) { hero.gold = 999999; return hero.gold; }
  const balance = Number(hero.gold);
  hero.gold = Number.isFinite(balance) ? Math.max(0, Math.floor(balance)) : 0;
  return hero.gold;
}

function grantGold(amount) {
  if (!hero) return 0;
  const reward = Math.floor(Number(amount));
  if (!Number.isSafeInteger(reward) || reward <= 0) return 0;
  hero.gold = Math.min(Number.MAX_SAFE_INTEGER, normalizeGold() + reward);
  if (typeof RPGCodex !== "undefined") RPGCodex.record("gold-earned", { amount: reward, balance: hero.gold });
  return reward;
}

function canSpendGold(amount) {
  const cost = Math.ceil(Number(amount));
  return Number.isSafeInteger(cost) && cost >= 0 && (godMode || normalizeGold() >= cost);
}

function spendGold(amount) {
  const cost = Number(amount);
  if (!Number.isSafeInteger(cost) || cost < 0 || !canSpendGold(cost)) return false;
  if (godMode) { hero.gold = 999999; return true; }
  hero.gold = Math.max(0, hero.gold - cost);
  if (typeof RPGCodex !== "undefined" && cost > 0) RPGCodex.record("gold-spent", { amount: cost, balance: hero.gold });
  return true;
}

function purchaseWithGold(amount, completePurchase) {
  const cost = Number(amount);
  if (!Number.isSafeInteger(cost) || cost < 0 || !canSpendGold(cost)) return false;
  if (completePurchase() === false) return false;
  return spendGold(cost);
}

function randomRarity() {
  const roll = Math.random() * 100;
  const depth = floorDepth();
  const mythic = Math.min(1.2, depth * 0.045);
  const legend = Math.min(6, depth * 0.28);
  const rare = Math.min(24, 5 + depth * 0.6);
  const uncommon = Math.min(38, 20 + depth * 0.5);
  if (roll < mythic) return "mythic";
  if (roll < mythic + legend) return "legend";
  if (roll < mythic + legend + rare) return "rare";
  if (roll < mythic + legend + rare + uncommon) return "uncommon";
  return "common";
}

function ownedGear() {
  return [...Object.values(equipped).filter(Boolean), ...itemInventory];
}

function equippedItems() {
  return Object.values(equipped).filter(Boolean);
}

function synergyCounts() {
  const counts = {};
  for (const item of equippedItems()) {
    // Only Common/Uncommon set pieces count. Totems, crafted rewards and
    // standalone Rare+ items do not contribute to set completion.
    if (item.setId) counts[item.setId] = (counts[item.setId] || 0) + 1;
  }
  return counts;
}

function synergyBonuses() {
  const bonus = {};
  for (const [tag, count] of Object.entries(synergyCounts())) {
    const synergy = SYNERGIES[tag];
    if (!synergy || count < 2) continue;
    const tier = count >= 4 ? synergy.four || synergy.three : count >= 3 ? synergy.three : synergy.two;
    if (!tier) continue;
    for (const [stat, value] of Object.entries(tier)) bonus[stat] = (bonus[stat] || 0) + value;
  }
  return bonus;
}

function gearStat(stat) {
  const items = equippedItems();
  const direct = items.reduce((total, item) => total + (item.stats?.[stat] || 0), 0);
  const enchantments = items.reduce((total, item) =>
    total + (item.enchantments || []).filter(enchantment => enchantment.stat === stat).reduce((sum, enchantment) => sum + enchantment.value, 0), 0);
  const curses = items.reduce((total, item) => total + (item.curses || []).reduce((sum, curse) => {
    const definition = RPGSystems.CURSES.find(entry => entry.id === curse.id);
    return sum + (definition?.negativeEffects?.[stat] || 0) + (definition?.positiveEffects?.[stat] || 0);
  }, 0), 0);
  return direct + enchantments + curses + (synergyBonuses()[stat] || 0);
}

function equippedStatModifiers() {
  const items = equippedItems();
  const modifiers = items.flatMap(item => RPGSystems.modifiersFromItem(item));
  for (const [stat, value] of Object.entries(synergyBonuses())) {
    const percentage = ["damageReduction", "physicalDamage", "shadowDamage", "fireDamage", "iceDamage", "lightningDamage", "skillDamage"].includes(stat);
    modifiers.push({ id: `set:${stat}`, stat, value, type: percentage ? "percentage" : "flat", source: "set" });
  }
  modifiers.push(...RPGSystems.crossSynergies(items));
  return modifiers;
}

function calculateCharacterStat(stat, baseValue, extraModifiers = []) {
  const treeValue = treeStat(stat);
  const treeModifier = treeValue ? {
    id: `tree:${stat}`, stat, value: treeValue,
    type: ["skillDamage", "damageReduction", "physicalDamage", "shadowDamage", "fireDamage", "iceDamage", "lightningDamage"].includes(stat) ? "percentage" : "flat",
    source: "skill_tree"
  } : null;
  return RPGSystems.calculateFinalStat(baseValue, [...equippedStatModifiers().filter(modifier => modifier.stat === stat), treeModifier, ...extraModifiers].filter(Boolean), stat);
}

function effectiveModifierValue(stat) {
  return RPGSystems.calculateModifierValue(equippedStatModifiers().filter(modifier => modifier.stat === stat), stat);
}

function treeRank(branch) {
  return hero?.skillTree?.[branch] || 0;
}

function treeBuilds() {
  if (!hero) return [];
  const pairs = [
    ["str", "agi"], ["str", "int"], ["str", "def"], ["str", "luck"], ["agi", "int"],
    ["agi", "def"], ["agi", "luck"], ["int", "def"], ["int", "luck"], ["def", "luck"]
  ];
  return pairs.map((pair, index) => ({ pair, index }))
    .filter(({ pair }) => pair.every(branch => treeRank(branch) > 0));
}

function treeStat(stat) {
  const ranks = hero?.skillTree || {};
  const values = {
    atk: ranks.str || 0,
    dodge: (ranks.agi || 0) * 3,
    skillDamage: (ranks.int || 0) * 0.08 + ((ranks.str || 0) >= 2 ? 0.1 : 0),
    def: ranks.def || 0,
    maxHp: (ranks.def || 0) * 2,
    crit: (ranks.luck || 0) * 4 + ((ranks.luck || 0) >= 2 ? 3 : 0),
    goldPct: (ranks.luck || 0) * 0.08,
    cd: Math.floor((ranks.agi || 0) / 2)
  };
  const pairStats = [
    { pair: ["str", "agi"], atk: 1, crit: 2 },
    { pair: ["str", "int"], skillDamage: 0.08 },
    { pair: ["str", "def"], def: 1 },
    { pair: ["str", "luck"], crit: 3 },
    { pair: ["agi", "int"], cd: 1, skillDamage: 0.04 },
    { pair: ["agi", "def"], dodge: 4 },
    { pair: ["agi", "luck"], crit: 2, goldPct: 0.05 },
    { pair: ["int", "def"], maxHp: 4, def: 1 },
    { pair: ["int", "luck"], skillDamage: 0.05, goldPct: 0.05 },
    { pair: ["def", "luck"], def: 1, dodge: 2 }
  ];
  for (const build of treeBuilds()) {
    const pair = pairStats.find(candidate => candidate.pair.join(",") === build.pair.join(","));
    if (pair?.[stat]) values[stat] += pair[stat];
  }
  return values[stat] || 0;
}

function randomUsableItem(rarity = null) {
  const excluded = new Set(["rawMeat", "silverKey", "goldKey", "blackKey"]);
  let candidates = USABLE_ITEMS.filter(item => !excluded.has(item.type) && (!rarity || !isPotion(item) || item.rarity === rarity));
  if (!candidates.length) candidates = USABLE_ITEMS.filter(item => !excluded.has(item.type));
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function isMysteryPotion(item) {
  return Boolean(item && MYSTERY_POTION_TYPES.has(item.type) && !knownPotionTypes.has(item.type));
}
function consumableDisplayName(item) {
  const size = item?.size === "grand" ? "Grand" : "Mini";
  return isMysteryPotion(item) ? `${size} Bình thuốc ${potionLook(item).name}` : item.name;
}
function consumableDisplayDescription(item) {
  if (isMysteryPotion(item)) {
    const size = item?.size === "grand" ? "Grand" : "Mini";
    const sizeDescription = item?.size === "grand" ? "Bình dung tích lớn, hiệu lực mạnh hơn." : "Bình dung tích nhỏ, hiệu lực cơ bản.";
    return `${size} · ${sizeDescription} Dung dịch màu ${potionLook(item).name}; công dụng chưa được nhận diện. Hãy dùng Cuộn Giấy Định Danh.`;
  }
  const base = item?.description || "Chưa có mô tả cho vật phẩm này.";
  return isPotion(item) ? `${base} Dung dịch màu ${potionLook(item).name}; có thể uống hoặc ném.` : base;
}
function addUsableItem(item, amount = 1) {
  if (!item || !Number.isSafeInteger(amount) || amount <= 0) return false;
  const owned = usableInventory.find(entry => entry.id === item.id);
  if (owned) owned.count += amount;
  else usableInventory.push({ ...item, count: amount, ...(item.type === "blackKey" ? { usesRemaining: 3 } : {}) });
  saveConsumableInventory();
  if (typeof RPGCodex !== "undefined") {
    if (!isMysteryPotion(item)) RPGCodex.markItem(item.id);
    RPGCodex.record("item-collected", { id: item.id, title: consumableDisplayName(item), quantity: amount, rarity: item.rarity });
  }
  return true;
}

function loadConsumableInventory() {
  try {
    const saved = JSON.parse(localStorage.getItem(USABLE_INVENTORY_KEY) || "null");
    if (!saved || saved.version !== 1 || !Array.isArray(saved.items)) return null;
    const normalizeItemId = itemId => /^use-key-/.test(itemId) ? "use-silverKey"
      : /^use-identify-/.test(itemId) ? "use-identify"
        : /^use-ration-/.test(itemId) ? "use-ration" : itemId;
    const inventory = saved.items.flatMap(entry => {
      const itemId = normalizeItemId(entry.id);
      const definition = USABLE_ITEMS.find(item => item.id === itemId);
      return definition && Number.isSafeInteger(entry.count) && entry.count > 0
        ? [{ ...definition, count: Math.min(entry.count, 99), ...(definition.type === "blackKey" ? { usesRemaining: Math.max(1, Math.min(3, entry.usesRemaining || 3)) } : {}) }]
        : [];
    });
    const potions = Number.isSafeInteger(saved.potions) && saved.potions >= 0 ? Math.min(saved.potions, 99) : 0;
    const quickSlots = Array.from({ length: QUICK_SLOT_COUNT }, (_, index) => {
      const savedId = Array.isArray(saved.quickSlots) ? saved.quickSlots[index] : null;
      const itemId = savedId ? normalizeItemId(savedId) : null;
      return inventory.some(item => item.id === itemId) ? itemId : null;
    });
    return { inventory, potions, quickSlots, knownPotionTypes: Array.isArray(saved.knownPotionTypes) ? saved.knownPotionTypes.filter(type => MYSTERY_POTION_TYPES.has(type)) : [] };
  } catch {
    return null;
  }
}

function saveConsumableInventory() {
  if (!hero) return;
  try {
    localStorage.setItem(USABLE_INVENTORY_KEY, JSON.stringify({
      version: 1,
      items: usableInventory.map(item => ({ id: item.id, count: item.count, ...(item.type === "blackKey" ? { usesRemaining: item.usesRemaining || 3 } : {}) })),
      potions: hero.potions,
      quickSlots,
      knownPotionTypes: [...knownPotionTypes]
    }));
  } catch {
    setMessage("Không thể lưu số lượng vật phẩm trên thiết bị này.");
  }
}

function addLootNotification(text, rarity = "common") {
  lootNotifications.push({ text, rarity, age: 0 });
  if (lootNotifications.length > 4) lootNotifications.shift();
}

function lootDropSpot(origin) {
  const occupied = new Set((currentFloor.loot || []).map(drop => `${drop.x},${drop.y}`));
  const candidates = [];
  for (let y = 1; y < MAP_HEIGHT - 1; y++) {
    for (let x = 1; x < MAP_WIDTH - 1; x++) {
      if (currentFloor.grid[y][x] === "#" || occupied.has(`${x},${y}`)) continue;
      if ((x === hero.x && y === hero.y) || (x === EXIT.x && y === EXIT.y)) continue;
      if (currentFloor.enemies.some(enemy => enemy.x === x && enemy.y === y)) continue;
      if (currentFloor.events.some(event => event.x === x && event.y === y)) continue;
      candidates.push({ x, y, distance: distance(origin, { x, y }) });
    }
  }
  candidates.sort((a, b) => a.distance - b.distance);
  return candidates[0] || { x: origin.x, y: origin.y };
}

function spawnLootDrop(kind, item, amount = 1, origin = hero, metadata = {}) {
  if (!currentFloor || !item || !origin || !Number.isSafeInteger(amount) || amount <= 0) return null;
  const point = lootDropSpot(origin);
  const drop = {
    id: `drop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    kind, item, amount, x: point.x, y: point.y,
    spawnedAt: performance.now(), seed: Math.random() * Math.PI * 2,
    ...metadata
  };
  drop.model = kind === "gear" ? (drop.mystery ? mysteryGearModel(1) : createItemModel(item, 1)) : itemModel(item, 1);
  currentFloor.loot.push(drop);
  RPGCombatAnimation.emit("drop", drop.x, drop.y, drop.mystery ? "#aeb5bd" : rarityColor(item.rarity), !drop.mystery && item.rarity === "mythic" ? 4 : !drop.mystery && item.rarity === "legend" ? 3 : 1);
  return drop;
}

function dropConsumableLoot(source, origin, options = {}) {
  const loot = rollConsumableLoot(source, options.random || Math.random);
  if (!loot) return null;
  const drop = spawnLootDrop("consumable", loot.item, loot.quantity, origin);
  if (drop) drop.source = source;
  return drop;
}

function lootGearRarity(source) {
  if (source === "silverChest") {
    if (floorDepth() >= 40) return "mythic";
    if (floorDepth() >= 33) return "legend";
    return "rare";
  }
  if (source === "boss" || source === "goldChest") {
    if (floorDepth() >= 40) return "mythic";
    if (floorDepth() >= 33) return "legend";
    return floorDepth() >= 5 ? "rare" : "uncommon";
  }
  return randomRarity();
}

function dropGearLoot(source, origin, options = {}) {
  const table = GEAR_LOOT_TABLES[source];
  if (!table || Math.random() >= table.chance) return null;
  const rarity = table.rarity === "depth" ? randomRarity() : lootGearRarity(source);
  const item = options.item || randomItem(rarity);
  if (!item) return null;
  const defaultCurseChance = source === "boss" ? 0.25 : 0.30;
  return spawnLootDrop("gear", item, 1, origin, {
    curseChance: options.curseChance ?? defaultCurseChance,
    mystery: true,
    source
  });
}

function dropTotemLoot(source, origin) {
  const chance = source === "boss" ? 0.3 : source === "goldChest" ? 0.2 : source === "silverChest" ? 0.12 : 0;
  if (Math.random() >= chance) return null;
  const owned = new Set([...ownedGear().map(item => item.id), ...(currentFloor.loot || []).filter(drop => drop.kind === "gear").map(drop => drop.item.id)]);
  const pool = TOTEMS.filter(item => !owned.has(item.id));
  if (!pool.length) return null;
  const item = pool[Math.floor(Math.random() * pool.length)];
  return spawnLootDrop("gear", item, 1, origin, {
    source, mystery: true, curseChance: source === "boss" ? 0.25 : 0.30
  });
}

function collectLootDrop(drop) {
  if (!drop || !currentFloor.loot.includes(drop)) return false;
  if (drop.kind === "gear" && !addItem(drop.item, { curseChance: drop.curseChance, identified: !drop.mystery })) return false;
  if (drop.kind === "consumable" && !addUsableItem(drop.item, drop.amount)) return false;
  currentFloor.loot = currentFloor.loot.filter(item => item !== drop);
  const itemName = drop.kind === "consumable" ? consumableDisplayName(drop.item) : gearDisplayName(drop.item, drop.mystery);
  const quantity = drop.kind === "consumable" ? ` ×${drop.amount}` : "";
  const rarity = drop.mystery ? "common" : drop.item.rarity || "common";
  setMessage(`Nhặt được ${itemName}${quantity}.`);
  addLootNotification(`${itemName}${quantity}`, rarity);
  RPGCombatAnimation.play(hero, "special", {
    effect: "pickup", x: drop.x, y: drop.y, color: rarityColor(rarity)
  });
  saveConsumableInventory();
  render();
  return true;
}

function collectLootAt(x, y) {
  const drop = currentFloor.loot.find(item => item.x === x && item.y === y);
  return drop ? collectLootDrop(drop) : false;
}

function collectNearbyLoot() {
  const drop = currentFloor.loot.find(item => distance(item, hero) <= 1);
  if (!drop) return false;
  return collectLootDrop(drop);
}

function effectiveDefense() {
  return Math.max(0, calculateCharacterStat("def", hero.def) + Math.round(gearStat("ward")));
}

function effectiveCrit() {
  return calculateCharacterStat("crit", hero.crit);
}

function effectiveDodge() {
  // Dodge is a shared defensive baseline for every class, but never becomes a
  // substitute for positioning or defensive skills.
  return Math.max(0, Math.min(60,
    calculateCharacterStat("dodge", hero.dodge) +
    (hero.invisible > 0 ? skillComboValue("vanish", "dodgeBonus") : 0)
  ));
}

function effectiveMaxHp() {
  return calculateCharacterStat("maxHp", hero.maxHp);
}

function effectiveMaxMana() {
  return calculateCharacterStat("maxMana", hero.maxMana || 0);
}

function effectiveManaRegen() {
  return calculateCharacterStat("manaRegen", 1);
}

function effectiveSkillDamage() {
  const skillIndex = hero.activeSkillIndex >= 0 ? hero.activeSkillIndex : 0;
  const upgradeBonus = RPGSkills.skillModifiers(hero.classId, skillIndex, hero.skillTree)
    .filter(modifier => modifier.stat === "skillDamage")
    .reduce((sum, modifier) => sum + modifier.value, 0);
  return effectiveModifierValue("skillDamage") + treeStat("skillDamage") + upgradeBonus;
}

function effectiveDamageReduction() {
  return effectiveModifierValue("damageReduction");
}

function effectiveCooldownReduction() {
  return effectiveModifierValue("cooldownReduction");
}

function effectiveStatusDuration() {
  return Math.max(0, RPGSystems.calculateFinalStat(0, equippedStatModifiers().filter(modifier => modifier.stat === "statusDuration"), "statusDuration"));
}

function effectiveStatusChance() {
  return Math.max(0, effectiveModifierValue("statusChance"));
}

function effectiveElementDamage(type) {
  return effectiveModifierValue(`${type}Damage`);
}

function effectiveResistance(type) {
  return effectiveModifierValue(`${type}Resistance`);
}

function effectiveManaCost(index) {
  const skill = classById(hero.classId).skills[index];
  const baseCost = skill.mana ?? (3 + index * 2);
  return Math.max(1, Math.ceil(baseCost * (1 + effectiveModifierValue("manaCost"))));
}

function skillDamageType(skillId, classId = hero?.classId) {
  if (["fireball", "rage"].includes(skillId)) return "fire";
  if (skillId === "frost") return "ice";
  if (skillId === "curse") return "poison";
  if (["drain", "vanish", "execute"].includes(skillId)) return "shadow";
  if (skillId === "holyShield" || skillId === "judgement") return "holy";
  if (classId === "witch") return "poison";
  return "physical";
}

function combatEffectForDamage(type, skillId = "") {
  if (skillId === "leap" || skillId === "quake" || skillId === "stunStrike") return "impact";
  if (skillId === "rage") return "buff";
  if (skillId === "pierceShot" || skillId === "arrowRain") return "impact";
  if (skillId === "execute") return "slash";
  if (skillId === "drain" || skillId === "vanish") return "shadow";
  if (type === "fire") return "fire";
  if (type === "ice") return "ice";
  if (type === "poison") return "poison";
  if (type === "shadow") return "shadow";
  if (type === "holy") return "holy";
  return "slash";
}

function skillCastEffect(skillId) {
  const effects = {
    stunStrike: "impact", quake: "quake", whirl: "whirl", lunge: "wind",
    pierceShot: "arrow", arrowRain: "rain", fireball: "fire", frost: "ice",
    curse: "poison", drain: "drain", holyShield: "shield", judgement: "holy",
    rage: "buff", leap: "impact", vanish: "shadow", execute: "slash"
  };
  return effects[skillId] || combatEffectForDamage(skillDamageType(skillId), skillId);
}

function skillTreeModifiers() {
  return RPGSkills.skillModifiers(hero?.classId, 0, hero?.skillTree);
}

function skillTreeUpgrade(branch) {
  return RPGSkills.nodeFor(hero?.classId, branch, treeRank(branch));
}

function skillComboValue(skillId, key) {
  return RPGSkills.comboValue(hero?.classId, skillId, hero?.skillTree, key);
}

function skillComboDamage(skillId) {
  return RPGSkills.comboDamageMultiplier(hero?.classId, skillId, hero?.skillTree);
}

function equipItem(item, spendTurn = true) {
  if (!item) return;
  const slot = item.slot;
  if (slot !== "totem" && !GEAR_SLOTS.some(definition => definition.id === slot)) return;
  const currentlyEquipped = equipped[slot];
  if (currentlyEquipped) itemInventory.push(currentlyEquipped);
  itemInventory = itemInventory.filter(owned => owned.id !== item.id);
  equipped[slot] = item;
  hero.mana = Math.min(effectiveMaxMana(), hero.mana || 0);
  if (item.stats?.maxHp) hero.hp = Math.min(effectiveMaxHp(), hero.hp + item.stats.maxHp);
  hero.hp = Math.min(hero.hp, effectiveMaxHp());
  if (spendTurn && currentFloor && !gameEnded) completeTurn([...hero.cd]);
  else render();
}

function createMercenaryGear(profile) {
  const classStats = classById(profile.classId).stats;
  const gearItem = GEAR_ITEMS.find(item => item.theme === profile.gear.toLowerCase() && item.rarity === "rare") ||
    GEAR_ITEMS.find(item => item.rarity === "rare" && item.slot === "accessory");
  return {
    name: profile.gear,
    atk: Math.max(1, classStats.atk - 3),
    def: classStats.def,
    item: gearItem ? { ...gearItem } : null
  };
}

function assignQuickSlot(slotIndex, itemId) {
  if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex >= QUICK_SLOT_COUNT) return false;
  if (itemId && !usableInventory.some(item => item.id === itemId)) return false;
  quickSlots = quickSlots.map((assigned, index) => assigned === itemId && index !== slotIndex ? null : assigned);
  quickSlots[slotIndex] = itemId || null;
  saveConsumableInventory();
  renderUsableCards();
  return true;
}

function openInventory(filterSlot = null, tab = "equipment") {
  if (!hero || gameEnded) return;
  if (GEAR_SLOTS.some(slot => slot.id === filterSlot) || filterSlot === "totem") tab = "equipment";
  else filterSlot = null;
  const validFilters = ["all", "helmet", "armor", "boots", "accessory", "weapon", "totem"];
  if (!validFilters.includes(filterSlot)) filterSlot = null;
  overlayAction = { id: "inventory" };
  ui.overlay.hidden = false;
  const items = itemInventory.filter(item => !filterSlot || item.slot === filterSlot);
  const slotNames = { helmet: "Mũ", armor: "Giáp", boots: "Chân", accessory: "Phụ kiện", weapon: "Vũ khí", totem: "Totem" };
  ui.overlayContent.className = "overlay-card inventory-overlay";
  ui.overlayContent.innerHTML = `
    <header class="inventory-header"><div><p class="eyebrow">KHO ĐỒ HÀNH TRÌNH</p><h2>Túi đồ <small>${itemInventory.length} trang bị · ${usableInventory.reduce((total, item) => total + item.count, 0)} vật phẩm</small></h2></div><button class="overlay-close" aria-label="Đóng túi đồ">×</button></header>
    <div class="inventory-layout">
      <section class="inventory-bag">
        <nav class="inventory-tabs" aria-label="Loại vật phẩm">
          <button data-tab="equipment">TRANG BỊ</button><button data-tab="consumables">VẬT PHẨM</button><button data-tab="materials">NGUYÊN LIỆU</button>
        </nav>
        <div class="inventory-filters"></div>
        <div class="build-overview"></div>
        <div class="inventory-items"></div>
        <small class="inventory-instructions"></small>
      </section>
      <aside class="inventory-character">
        <div class="inventory-hero"><canvas width="52" height="52"></canvas><span><b></b><small></small></span></div>
        <div class="inventory-right-content"></div>
      </aside>
    </div>`;
  ui.overlayContent.querySelector(".inventory-header h2 small").textContent =
    `${itemInventory.length} trang bị · ${usableInventory.reduce((total, item) => total + item.count, 0)} vật phẩm`;
  SpriteCache.portrait(ui.overlayContent.querySelector(".inventory-hero canvas"), classById(hero.classId).sprite, 4);
  ui.overlayContent.querySelector(".inventory-hero b").textContent = classById(hero.classId).name;
  ui.overlayContent.querySelector(".inventory-hero small").textContent = `CẤP ${hero.level} · HP ${hero.hp}/${effectiveMaxHp()}`;
  for (const button of ui.overlayContent.querySelectorAll(".inventory-tabs button")) {
    button.classList.toggle("active", button.dataset.tab === tab);
    button.addEventListener("click", () => openInventory(null, button.dataset.tab));
  }
  const filters = ui.overlayContent.querySelector(".inventory-filters");
  if (tab === "equipment") {
    for (const [id, label] of [["all", "Tất cả"], ...Object.entries(slotNames)]) {
      const button = document.createElement("button");
      button.textContent = label;
      button.classList.toggle("active", (filterSlot || "all") === id);
      button.addEventListener("click", () => openInventory(id === "all" ? null : id, "equipment"));
      filters.append(button);
    }
  }
  const build = RPGSystems.evaluateBuild(equippedItems())[0];
  const activeModifiers = RPGSystems.crossSynergies(equippedItems());
  if (typeof RPGCodex !== "undefined") {
    if (build?.score > 0) RPGCodex.setDiscovery(`build:${build.id}`, "discovered", "Khám phá hướng build hiện tại");
    for (const modifier of activeModifiers) {
      if (modifier.source === "build-synergy") {
        RPGCodex.setDiscovery(`build-synergy:${modifier.id}`, "discovered", "Kích hoạt cộng hưởng build");
      }
    }
  }
  const activeSynergies = RPGSystems.CROSS_SYNERGIES
    .filter(synergy => activeModifiers.some(modifier => modifier.id === synergy.id))
    .map(synergy => synergy.name);
  const buildOverview = ui.overlayContent.querySelector(".build-overview");
  buildOverview.hidden = tab !== "equipment";
  buildOverview.innerHTML = `<b>BUILD HIỆN TẠI · ${build?.score ? build.name : "Chưa định hình"}</b><small>${activeSynergies.length ? `Cộng hưởng: ${activeSynergies.join(" · ")}` : "Trang bị thêm món cùng hướng để kích hoạt cộng hưởng."}</small>`;
  const list = ui.overlayContent.querySelector(".inventory-items");
  const instructions = ui.overlayContent.querySelector(".inventory-instructions");
  const rightContent = ui.overlayContent.querySelector(".inventory-right-content");
  if (tab === "equipment") {
    instructions.textContent = "Chạm vào ô để xem mô tả và trang bị, hoặc kéo vào ô tương ứng.";
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "inventory-empty";
      empty.textContent = filterSlot ? "Chưa có vật phẩm phù hợp trong túi." : "Túi trang bị đang trống.";
      list.append(empty);
    }
    for (const item of items) {
      const card = document.createElement("button");
      const mystery = isMysteryGear(item);
      card.className = mystery ? "inventory-item inventory-item--mystery" : `inventory-item rarity-${item.rarity}`;
      card.draggable = true;
      card.innerHTML = `<canvas width="36" height="36"></canvas><span><b></b><small></small><small></small></span><i>TRANG BỊ</i>`;
      card.querySelector("canvas").replaceWith(gearDisplayModel(item, 2));
      card.querySelector("b").textContent = gearDisplayName(item);
      card.title = mystery ? "Một món trang bị chưa được định danh." : item.description || item.pros?.join(" · ") || "Trang bị dungeon.";
      card.querySelector("span small").textContent = mystery ? "Chưa định danh · chỉ số bị che giấu" : `${slotNames[item.slot] || item.slot} · ${item.rarity.toUpperCase()} · ${item.description || item.pros?.join(" · ") || ""}`;
      card.querySelectorAll("small")[1].textContent = mystery ? "" : [item.affix ? `(${item.affix})` : "", item.con ? `Điểm yếu: ${item.con}` : ""].filter(Boolean).join(" · ");
      card.addEventListener("click", () => openItemWindow({
        model: gearDisplayModel(item, 3), title: gearDisplayName(item), subtitle: mystery ? "Chưa định danh" : `${slotNames[item.slot] || item.slot} · ${item.rarity.toUpperCase()}`, description: gearDescription(item),
        actions: [...gearIdentifyActions(item), { label: mystery ? "TRANG BỊ THỬ" : "TRANG BỊ", run: () => { equipItem(item); if (!gameEnded) openInventory(filterSlot, "equipment"); } }]
      }));
      card.addEventListener("dragstart", event => event.dataTransfer.setData("text/plain", `gear:${item.id}`));
      list.append(card);
    }
    rightContent.innerHTML = `<h3 class="inventory-section-title">TRANG BỊ NHÂN VẬT</h3><div class="inventory-equipment-grid"></div><h3 class="inventory-section-title">PHÍM NHANH</h3><div class="inventory-quick-slots"></div>`;
    const equipmentGrid = rightContent.querySelector(".inventory-equipment-grid");
    for (const [slot, item] of Object.entries(equipped)) {
      const button = document.createElement("button");
      button.className = `inventory-equip-slot${item ? " has-item" : ""}`;
      button.dataset.slot = slot;
      button.innerHTML = `<canvas width="34" height="34"></canvas><span></span><b></b>`;
      button.querySelector("span").textContent = slotNames[slot];
      button.querySelector("b").textContent = item ? gearDisplayName(item) : "Trống";
      button.title = item ? (isMysteryGear(item) ? "Trang bị bí ẩn chưa được định danh." : `${item.name}: ${item.description || item.pros?.join(" · ") || "Trang bị dungeon."}`) : "Ô trang bị";
      button.querySelector("canvas").replaceWith(item
        ? gearDisplayModel(item, 2)
        : cardModel(`inventory-empty-${slot}`, ["#3b403d", "#202422", "#a9b0a7"]));
      button.addEventListener("dragover", event => event.preventDefault());
      button.addEventListener("drop", event => {
        event.preventDefault();
        const [kind, id] = event.dataTransfer.getData("text/plain").split(":");
        const dragged = kind === "gear" ? itemInventory.find(entry => entry.id === id) : null;
        if (dragged?.slot === slot) {
          equipItem(dragged);
          if (!gameEnded) openInventory(filterSlot, "equipment");
        }
      });
      if (item) button.addEventListener("click", () => openItemWindow({
        model: gearDisplayModel(item, 3), title: gearDisplayName(item), subtitle: isMysteryGear(item) ? `${slotNames[slot]} · chưa định danh` : `${slotNames[slot]} · đang mặc`, description: gearDescription(item),
        actions: [...gearIdentifyActions(item), { label: "THÁO", run: () => { equipped[slot] = null; itemInventory.push(item); completeTurn([...hero.cd]); if (!gameEnded) openInventory(filterSlot, "equipment"); } }]
      }));
      equipmentGrid.append(button);
    }
  } else if (tab === "consumables") {
    instructions.textContent = "Chạm vào ô để xem mô tả, ăn, uống hoặc ném vật phẩm. Kéo vào ô số để gán phím 3–5.";
    filters.classList.add("inventory-filters-hidden");
    if (!usableInventory.length) {
      const empty = document.createElement("p");
      empty.className = "inventory-empty";
      empty.textContent = "Chưa có vật phẩm tiêu hao. Tìm rương hoặc giao dịch với NPC.";
      list.append(empty);
    }
    for (const item of usableInventory) {
      const card = document.createElement("button");
      card.className = `inventory-item${isPotion(item) ? ` rarity-${item.rarity}` : ""}`;
      card.draggable = true;
      card.innerHTML = `<canvas width="36" height="36"></canvas><span><b></b><small></small></span><i></i>`;
      card.querySelector("canvas").replaceWith(itemModel(item, 2));
      card.querySelector("b").textContent = `${consumableDisplayName(item)} × ${item.count}`;
      card.querySelector("span small").textContent = `${consumableDisplayDescription(item)}${isPotion(item) ? ` · ${item.size.toUpperCase()}` : item.type === "blackKey" ? ` · Còn ${item.usesRemaining || 3}/3 lượt` : ""}`;
      card.title = consumableDisplayDescription(item);
      card.querySelector("i").textContent = `×${item.count}`;
      card.addEventListener("click", () => openConsumableWindow(item.id, true));
      card.addEventListener("dragstart", event => event.dataTransfer.setData("text/plain", `consumable:${item.id}`));
      list.append(card);
    }
    const quickPotion = usableInventory.find(item => item.id === quickSlots[0]);
    rightContent.innerHTML = `<h3 class="inventory-section-title">VẬT PHẨM ĐÃ GÁN</h3><div class="inventory-quick-slots"></div><p class="inventory-potion-note">Q · ${quickPotion ? `${consumableDisplayName(quickPotion)} × ${quickPotion.count}` : "Chưa gán thuốc"} </p>`;
  } else {
    instructions.textContent = "Nguyên liệu rơi từ từng loài quái, dùng để chế tạo trang bị đặc biệt và vật phẩm.";
    filters.classList.add("inventory-filters-hidden"); buildOverview.hidden = true;
    rightContent.innerHTML = `<h3 class="inventory-section-title">NGUYÊN LIỆU RUN NÀY</h3><p class="inventory-material-note">Nguyên liệu chỉ tồn tại trong chuyến đi hiện tại.</p><div class="inventory-quick-slots"></div>`;
    const materialList=document.createElement("div");materialList.className="material-inventory-list";
    for(const material of RPGSystems.MATERIALS){const row=document.createElement("article");row.className="material-inventory-row";const copy=document.createElement("span"),name=document.createElement("b"),detail=document.createElement("small"),count=document.createElement("strong");name.textContent=material.name;detail.textContent=material.description;row.title=material.description;copy.append(name,detail);count.textContent="×"+(hero.materials?.[material.id]||0);row.append(copy,count);materialList.append(row);}
    list.append(materialList);
  }
  const quickSlotPanel = rightContent.querySelector(".inventory-quick-slots");
  for (let index = 0; index < QUICK_SLOT_COUNT; index++) {
    const item = usableInventory.find(entry => entry.id === quickSlots[index]);
    const button = document.createElement("button");
    button.className = `inventory-quick-slot${item ? " has-item" : ""}`;
    button.innerHTML = `<canvas width="32" height="32"></canvas><span><kbd>${index + 3}</kbd><b></b><small></small></span><i></i>`;
    if (item) {
      button.querySelector("canvas").replaceWith(itemModel(item, 2));
      button.querySelector("b").textContent = consumableDisplayName(item);
      button.querySelector("small").textContent = `Còn ${item.count}`;
      button.title = consumableDisplayDescription(item);
      button.querySelector("i").textContent = "×";
    } else {
      button.querySelector("canvas").replaceWith(cardModel(`quick-slot-${index}`, ["#3b403d", "#202422", "#a9b0a7"]));
      button.querySelector("b").textContent = "Thả vật phẩm";
      button.querySelector("small").textContent = "";
    }
    button.addEventListener("dragover", event => event.preventDefault());
    button.addEventListener("drop", event => {
      event.preventDefault();
      const [kind, id] = event.dataTransfer.getData("text/plain").split(":");
      if (kind === "consumable" && assignQuickSlot(index, id)) openInventory(null, "consumables");
    });
    button.addEventListener("click", () => {
      if (quickSlots[index]) assignQuickSlot(index, null);
      openInventory(tab === "consumables" ? null : filterSlot, tab);
    });
    quickSlotPanel.append(button);
  }
  ui.overlayContent.querySelector(".overlay-close").addEventListener("click", closeOverlay);
}

function rarityColor(rarity) {
  return ITEM_RARITIES.find(item => item.id === rarity)?.color || "#b9b6aa";
}

function cardModel(id, palette = ["#d9b866", "#654328", "#fff0a8"]) {
  return createItemModel({ id, slot: "accessory", colors: palette, rarity: "rare" }, 2);
}

function renderClassCards() {
  ui.classGrid.replaceChildren();
  for (const heroClass of CLASSES) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "class-card";
    card.dataset.classId = heroClass.id;
    card.setAttribute("aria-pressed", "false");
    card.innerHTML = `
      <div class="class-card-head">
        <canvas width="52" height="52" aria-hidden="true"></canvas>
        <div><h2>${heroClass.name}</h2><small>${heroClass.role}</small></div>
      </div>
      <p>${heroClass.lore}</p>
      <div class="class-card-stats"><span>HP <b>${heroClass.stats.hp}</b></span><span>ATK <b>${heroClass.stats.atk}</b></span><span>GIÁP <b>${heroClass.stats.def}</b></span><span>NÉ <b>${heroClass.stats.dodge}%</b></span></div>`;
    SpriteCache.portrait(card.querySelector("canvas"), heroClass.sprite, 3);
    card.addEventListener("click", () => selectClass(heroClass.id));
    ui.classGrid.append(card);
  }
}

function selectClass(classId) {
  chosenClassId = classId;
  const heroClass = classById(classId);
  if (typeof RPGCodex !== "undefined") RPGCodex.setDiscovery(`lore:class:${classId}`, "discovered", "Chọn class");
  ui.classGrid.querySelectorAll(".class-card").forEach(card => {
    const selected = card.dataset.classId === classId;
    card.classList.toggle("selected", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
  ui.classHint.textContent = `${heroClass.name} · ${heroClass.skills[0].name}: ${heroClass.skills[0].desc} ${heroClass.skills[1].name}: ${heroClass.skills[1].desc}`;
  ui.start.disabled = false;
}

function makeHero(classId) {
  const heroClass = classById(classId);
  return {
    classId,
    maxHp: heroClass.stats.hp,
    hp: heroClass.stats.hp,
    maxMana: 24,
    mana: 24,
    skillWard: 0,
    skillWardTurns: 0,
    atk: heroClass.stats.atk,
    def: heroClass.stats.def,
    crit: heroClass.stats.crit,
    dodge: heroClass.stats.dodge,
    critMult: heroClass.stats.critMult,
    skillTree: { str: 0, agi: 0, int: 0, def: 0, luck: 0 },
    skillPoints: 0,
    reviveCharge: false,
    hidden: false,
    hiddenTurns: 0,
    moveFrom: { x: START.x, y: START.y },
    moveAt: 0,
    level: 1,
    xp: 0,
    xpNext: 20,
    gold: 25,
    potions: 2,
    kills: 0,
    rewardedMilestones: [],
    inventory: [],
    materials: Object.fromEntries(RPGSystems.MATERIALS.map(material => [material.id, 0])),
    mercenary: null,
    cd: [0, 0],
    cdBonus: [0, 0],
    shield: 0,
    shieldTurns: 0,
    poison: 0,
    burn: 0,
    blind: 0,
    stun: 0,
    freeze: 0,
    rage: 0,
    invisible: 0,
    guaranteedCrit: false,
    holyRetaliation: 0,
    holyRetaliationTurns: 0,
    berserkerRevive: true,
    regenRemainder: 0,
    floorTurns: 0,
    hunger: 100,
    hungerTicks: 0,
    starvationTicks: 0,
    facing: { x: 1, y: 0 },
    x: START.x,
    y: START.y
  };
}

function startRun() {
  if (!chosenClassId) return;
  itemInventory = [];
  usableInventory = [];
  quickSlots = Array(QUICK_SLOT_COUNT).fill(null);
  knownPotionTypes = new Set();
  shufflePotionLooks();
  throwAim = null;
  equipped = { helmet: null, armor: null, boots: null, accessory: null, weapon: null, totem: null };
  hero = makeHero(chosenClassId);
  // Murim characters begin with a sect-appropriate weapon in its own equipment slot.
  const starterWeaponId = classById(chosenClassId).starterWeapon;
  equipped.weapon = GEAR_ITEMS.find(item => item.id === starterWeaponId) || null;
  hero.potions = 0;
  const starterMysteryPotion = USABLE_ITEMS.find(item => item.type === "heal" && item.rarity === "common");
  if (starterMysteryPotion) {
    addUsableItem(starterMysteryPotion, godMode ? 99 : 2);
    quickSlots[0] = starterMysteryPotion.id;
  }
  if (godMode) {
    hero.gold = 999999;
    hero.materials = Object.fromEntries(RPGSystems.MATERIALS.map(material => [material.id, 99]));
    hero.skillPoints = 75;
  }
  run = { biomeIndex: 0, floorIndex: 0, depth: 1, turns: 0, floorHistory: {}, teleportPairGenerated: false };
  if (godMode) { hero.hp = effectiveMaxHp(); hero.mana = effectiveMaxMana(); }
  lootNotifications = [];
  saveConsumableInventory();
  gameEnded = false;
  revealMap = godMode;
  ui.classScreen.hidden = true;
  ui.menuScreen.hidden = true;
  ui.settingsScreen.hidden = true;
  ui.creditsScreen.hidden = true;
  ui.gameScreen.hidden = false;
  activePanel = "game";
  document.body.classList.add("in-run");
  ui.overlay.hidden = true;
  setMessage("Bạn bước vào dungeon đầu tiên. Hãy chuẩn bị.");
  buildFloor();
  if (godMode && currentFloor) {
    for (let y = 0; y < MAP_HEIGHT; y++) for (let x = 0; x < MAP_WIDTH; x++) currentFloor.explored.add(`${x},${y}`);
    for (const trap of currentFloor.traps || []) trap.revealed = true;
  }
  updateGodModeUI();
  render();
  startAnimationLoop();
}

function makeBossArenaGrid() {
  const seed = Math.floor(Math.random() * 0x7fffffff);
  let state = seed || 1;
  const random = () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
  const grid = Array.from({ length: MAP_HEIGHT }, () => Array(MAP_WIDTH).fill("#"));
  const cx = 14 + Math.floor(random() * 4), cy = 9 + Math.floor(random() * 5);
  const rx = 4 + Math.floor(random() * 3), ry = 3 + Math.floor(random() * 3);
  const arena = { x: cx - rx, y: cy - ry, width: rx * 2 + 1, height: ry * 2 + 1, cx, cy, role: "bossArena" };
  const rooms = [
    { x: 1, y: 1, width: 4, height: 3, cx: 2, cy: 2, role: "entrance" },
    arena,
    { x: 26, y: 19, width: 4, height: 3, cx: 28, cy: 20, role: "exit" }
  ];
  // Irregular, compact boss chamber: enough room to read telegraphs, but not
  // a giant empty rectangle that removes positional pressure from the fight.
  for (let y = arena.y; y < arena.y + arena.height; y++) {
    for (let x = arena.x; x < arena.x + arena.width; x++) {
      const nx = (x - cx) / (rx + 0.35), ny = (y - cy) / (ry + 0.35);
      const edgeNoise = (random() - 0.5) * 0.22;
      if (Math.pow(Math.abs(nx), 3.2) + Math.pow(Math.abs(ny), 3.2) + edgeNoise < 1.12) grid[y][x] = ".";
    }
  }
  grid[cy][cx] = ".";
  const carve = (from, to) => {
    let x = from.x, y = from.y;
    grid[y][x] = ".";
    let horizontalFirst = random() < 0.5;
    while (x !== to.x || y !== to.y) {
      if (x !== to.x && y !== to.y && random() < 0.25) horizontalFirst = !horizontalFirst;
      if (x !== to.x && (! (y !== to.y) || horizontalFirst)) x += Math.sign(to.x - x);
      else y += Math.sign(to.y - y);
      grid[y][x] = ".";
      if (random() < 0.16) {
        const sx = x + (random() < 0.5 ? 1 : -1), sy = y;
        if (sx > 0 && sx < MAP_WIDTH - 1) grid[sy][sx] = ".";
      }
    }
  };
  carve(START, { x: Math.max(1, arena.x - 1), y: cy });
  carve({ x: Math.min(MAP_WIDTH - 2, arena.x + arena.width), y: cy }, EXIT);
  grid[START.y][START.x] = ".";
  grid[EXIT.y][EXIT.x] = ".";
  grid.rooms = rooms;
  grid.seed = seed;
  grid.random = random;
  return grid;
}

function makeGrid(bossArena = false) {
  if (bossArena) return makeBossArenaGrid();
  // Mỗi lần tạo tầng dùng một seed mới: cùng biome vẫn giữ bản sắc,
  // nhưng bố cục phòng và đường đi thay đổi ở từng lượt.
  const seed = Math.floor(Math.random() * 0x7fffffff);
  let noiseState = seed || 1;
  const random = () => {
    noiseState = (noiseState * 1664525 + 1013904223) >>> 0;
    return noiseState / 4294967296;
  };
  const grid = Array.from({ length: MAP_HEIGHT }, () => Array(MAP_WIDTH).fill("#"));
  const rooms = [];
  const biomeId = currentBiome().id;
  const xSites = [4, 15, 26], ySites = [3, 11, 19];
  const sites = [];
  for (let row = 0; row < 3; row++) for (let column = 0; column < 3; column++) {
    sites.push({ column, row, cx: xSites[column], cy: ySites[row] });
  }
  const roomCount = 6 + Math.floor(random() * 3);
  const requiredSites = [sites[0], sites[8]];
  const optionalSites = sites.filter(site => site !== sites[0] && site !== sites[8]);
  for (let i = optionalSites.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [optionalSites[i], optionalSites[j]] = [optionalSites[j], optionalSites[i]];
  }
  const selectedSites = [...requiredSites, ...optionalSites.slice(0, roomCount - 2)];
  for (const site of selectedSites) {
    const cx = Math.max(3, Math.min(MAP_WIDTH - 4, site.cx + Math.round((random() - 0.5) * 3)));
    const cy = Math.max(3, Math.min(MAP_HEIGHT - 4, site.cy + Math.round((random() - 0.5) * 2)));
    // Room footprints deliberately vary: cramped chambers, long halls and broad
    // junction rooms coexist instead of every room sharing one generous template.
    const rx = 2 + Math.floor(random() * 3);
    const ry = 1 + Math.floor(random() * 3);
    const left = Math.max(1, cx - rx - 1), top = Math.max(1, cy - ry - 1);
    const right = Math.min(MAP_WIDTH - 2, cx + rx + 1), bottom = Math.min(MAP_HEIGHT - 2, cy + ry + 1);
    const room = { id: `room-${rooms.length}`, x: left, y: top, width: right - left + 1, height: bottom - top + 1, cx, cy, role: "unassigned" };
    rooms.push(room);
    const irregularity = biomeId === "library" ? 0.10 : biomeId === "desert" ? 0.24 : 0.34;
    for (let y = top; y <= bottom; y++) {
      for (let x = left; x <= right; x++) {
        const nx = (x - cx) / (rx + 0.45), ny = (y - cy) / (ry + 0.45);
        const edgeNoise = (random() - 0.5) * irregularity;
        if (Math.pow(Math.abs(nx), 4) + Math.pow(Math.abs(ny), 4) + edgeNoise < 1.24) grid[y][x] = ".";
      }
    }
    grid[cy][cx] = ".";
    grid[cy][cx - 1] = ".";
    grid[cy][cx + 1] = ".";
    grid[cy - 1][cx] = ".";
    grid[cy + 1][cx] = ".";
  }
  const carveWinding = (from, to) => {
    let x = from.x, y = from.y;
    grid[y][x] = ".";
    let horizontalFirst = random() < 0.5;
    while (x !== to.x || y !== to.y) {
      const canX = x !== to.x, canY = y !== to.y;
      if (canX && canY && random() < 0.22) horizontalFirst = !horizontalFirst;
      const moveX = canX && (!canY || horizontalFirst);
      if (moveX) x += Math.sign(to.x - x);
      else y += Math.sign(to.y - y);
      grid[y][x] = ".";
      // Corridors are usually one tile wide; occasional shoulders create
      // wider pockets without turning every route into a broad hallway.
      if (random() < 0.24) {
        const sideX = moveX ? 0 : (random() < 0.5 ? -1 : 1);
        const sideY = moveX ? (random() < 0.5 ? -1 : 1) : 0;
        if (x + sideX > 0 && y + sideY > 0 && x + sideX < MAP_WIDTH - 1 && y + sideY < MAP_HEIGHT - 1) grid[y + sideY][x + sideX] = ".";
        if (random() < 0.22) {
          const otherX = moveX ? 0 : -sideX, otherY = moveX ? -sideY : 0;
          if (x + otherX > 0 && y + otherY > 0 && x + otherX < MAP_WIDTH - 1 && y + otherY < MAP_HEIGHT - 1) grid[y + otherY][x + otherX] = ".";
        }
      }
      // Small side nooks make corridors feel less like ruler-drawn lines.
      if (random() < 0.10) {
        const side = random() < 0.5 ? -1 : 1;
        const nx = moveX ? x : x + side;
        const ny = moveX ? y + side : y;
        if (nx > 0 && ny > 0 && nx < MAP_WIDTH - 1 && ny < MAP_HEIGHT - 1) grid[ny][nx] = ".";
      }
    }
  };

  // Prim-style spanning tree guarantees every chamber is reachable.
  const connected = [0], remaining = new Set(rooms.map((_, index) => index).slice(1));
  while (remaining.size) {
    let best = null;
    for (const fromIndex of connected) {
      for (const toIndex of remaining) {
        const a = rooms[fromIndex], b = rooms[toIndex];
        const score = Math.abs(a.cx - b.cx) + Math.abs(a.cy - b.cy) + random() * 2.5;
        if (!best || score < best.score) best = { fromIndex, toIndex, score };
      }
    }
    carveWinding({ x: rooms[best.fromIndex].cx, y: rooms[best.fromIndex].cy },
      { x: rooms[best.toIndex].cx, y: rooms[best.toIndex].cy });
    connected.push(best.toIndex);
    remaining.delete(best.toIndex);
  }

  // A few extra links create loops and alternate routes instead of one corridor tree.
  for (let loop = 0; loop < 2 + Math.floor(random() * 4); loop++) {
    const a = rooms[Math.floor(random() * rooms.length)];
    let b = rooms[Math.floor(random() * rooms.length)];
    if (a === b) b = rooms[(rooms.indexOf(a) + 4) % rooms.length];
    carveWinding({ x: a.cx, y: a.cy }, { x: b.cx, y: b.cy });
  }

  // Stable entrance/exit coordinates preserve the existing game controls and floor flow.
  const nearestTo = point => rooms.reduce((best, room) =>
    Math.abs(room.cx - point.x) + Math.abs(room.cy - point.y) <
    Math.abs(best.cx - point.x) + Math.abs(best.cy - point.y) ? room : best, rooms[0]);
  const startRoom = nearestTo(START), exitRoom = nearestTo(EXIT);
  startRoom.role = "entrance";
  exitRoom.role = "exit";
  carveWinding(START, { x: startRoom.cx, y: startRoom.cy });
  carveWinding({ x: exitRoom.cx, y: exitRoom.cy }, EXIT);
  grid[START.y][START.x] = ".";
  grid[EXIT.y][EXIT.x] = ".";

  // Biome-specific floor materials stay walkable and never alter collision.
  for (const room of rooms) {
    const patches = 2 + Math.floor(random() * 4);
    for (let i = 0; i < patches; i++) {
      const x = room.x + Math.floor(random() * room.width);
      const y = room.y + Math.floor(random() * room.height);
      if (grid[y]?.[x] !== "." || distance({ x, y }, START) < 5 || distance({ x, y }, EXIT) < 4) continue;
      if (biomeId === "hell") grid[y][x] = "^";
      else if (biomeId === "library") grid[y][x] = "b";
      else if (biomeId === "desert") grid[y][x] = "s";
      else if (random() < 0.6) grid[y][x] = "g";
    }
  }
  grid.rooms = rooms;
  grid.seed = seed;
  grid.random = random;
  return grid;
}

function buildFloor() {
  run.depth = floorDepth();
  const biome = currentBiome();
  if (typeof RPGCodex !== "undefined") {
    RPGCodex.setDiscovery(`dungeon:${biome.id}-${run.floorIndex + 1}`, "discovered", "Bước vào dungeon");
  }
  const bossFloor = run.floorIndex === 9;
  const miniBossFloor = run.floorIndex === 4;
  hero.x = START.x;
  hero.y = START.y;
  hero.moveFrom = { x: START.x, y: START.y };
  hero.moveAt = 0;
  hero.facing = { x: 1, y: 0 };
  hero.floorTurns = 0;
  hero.berserkerRevive = true;
  const grid = makeGrid(bossFloor);
  if (run.depth > 1 && grid[START.y]?.[START.x + 1] === "#") grid[START.y][START.x + 1] = ".";
  currentFloor = { grid, rooms: grid.rooms, enemies: [], deaths: [], events: [], traps: [], loot: [], lights: [], fireTiles: {}, fireTerrain: {}, fireWallTiles: {}, chasmTiles: new Set(), poisonRoomTiles: new Set(), poisonRoomDoorTiles: new Set(), portals: [], specialRooms: [], upStair: run.depth > 1 ? { x: START.x + 1, y: START.y } : null, secretDoors: [], secretRooms: [], exit: { ...EXIT }, bossFloor, miniBossFloor, explored: new Set(), explorationMilestone: 0 };
  // Rare optional chambers sit behind a concealed wall tile and never block the main route.
  const secretRandom = grid.random || Math.random;
  if (!bossFloor && secretRandom() < 0.34) {
    const candidates = [];
    for (let y = 3; y < MAP_HEIGHT - 3; y++) for (let x = 3; x < MAP_WIDTH - 3; x++) {
      if (grid[y][x] === "#" || distance({x,y}, START) < 6 || distance({x,y}, EXIT) < 5) continue;
      for (const direction of DIRECTIONS) {
        const door = { x: x + direction.x, y: y + direction.y };
        const px = door.x + direction.x, py = door.y + direction.y;
        const side = { x: -direction.y, y: direction.x };
        const pocket = [{x:px,y:py},{x:px+side.x,y:py+side.y},{x:px+direction.x,y:py+direction.y},{x:px+direction.x+side.x,y:py+direction.y+side.y}];
        if (grid[door.y]?.[door.x] !== "#" || pocket.some(tile => tile.x < 2 || tile.y < 2 || tile.x >= MAP_WIDTH-2 || tile.y >= MAP_HEIGHT-2 || grid[tile.y][tile.x] !== "#")) continue;
        candidates.push({ door, pocket });
      }
    }
    if (candidates.length) {
      const secret = candidates[Math.floor(secretRandom() * candidates.length)];
      const roomId = `secret-${run.depth}-${Math.floor(secretRandom()*9999)}`;
      for (const tile of secret.pocket) grid[tile.y][tile.x] = ".";
      currentFloor.secretDoors.push({ ...secret.door, revealed: false, roomId });
      currentFloor.secretRooms.push({ id: roomId, tiles: secret.pocket, center: secret.pocket[0], discovered: false });
    }
  }
  const openTiles = [];
  for (let y = 1; y < MAP_HEIGHT - 1; y++) {
    for (let x = 1; x < MAP_WIDTH - 1; x++) {
      if (currentFloor.grid[y][x] !== "#" && (Math.abs(x - START.x) + Math.abs(y - START.y) > 5) &&
          (Math.abs(x - EXIT.x) + Math.abs(y - EXIT.y) > 2)) openTiles.push({ x, y });
    }
  }
  openTiles.sort(() => Math.random() - 0.5);
  const occupied = new Set([`${START.x},${START.y}`, `${EXIT.x},${EXIT.y}`]);
  if (currentFloor.upStair) occupied.add(`${currentFloor.upStair.x},${currentFloor.upStair.y}`);
  const fireTypes = ["torch", "torch", "torch", "campfire", "crystal"];
  const bossArenaRoom = bossFloor ? currentFloor.rooms.find(room => room.role === "bossArena") : null;
  const miniBossRoom = miniBossFloor
    ? currentFloor.rooms.filter(room => room.role === "unassigned").sort((a, b) => distance({ x: b.cx, y: b.cy }, START) - distance({ x: a.cx, y: a.cy }, START))[0] || null
    : null;
  if (miniBossRoom) miniBossRoom.role = "miniBoss";
  for (const tile of openTiles) {
    if (currentFloor.lights.length >= 6) break;
    if (bossArenaRoom && tile.x === bossArenaRoom.cx && tile.y === bossArenaRoom.cy) continue;
    if (miniBossRoom && tile.x > miniBossRoom.x && tile.x < miniBossRoom.x + miniBossRoom.width - 1 && tile.y > miniBossRoom.y && tile.y < miniBossRoom.y + miniBossRoom.height - 1) continue;
    const key = `${tile.x},${tile.y}`;
    if (occupied.has(key) || distance(tile, START) < 4 || distance(tile, EXIT) < 4) continue;
    const kind = fireTypes[Math.floor(Math.random() * fireTypes.length)];
    const wallDirection = kind === "torch" ? DIRECTIONS.find(direction => currentFloor.grid[tile.y + direction.y]?.[tile.x + direction.x] === "#") : null;
    if (kind === "torch" && !wallDirection) continue;
    currentFloor.lights.push({
      x: tile.x, y: tile.y, kind,
      mountX: wallDirection ? tile.x + wallDirection.x : null,
      mountY: wallDirection ? tile.y + wallDirection.y : null,
      mountSide: wallDirection ? { x: -wallDirection.x, y: -wallDirection.y } : null,
      lit: true, radius: 5 + Math.floor(Math.random() * 2), permanent: true
    });
    occupied.add(key);
  }
  const floorRandom = grid.random || Math.random;
  // Events must never consume every available room. Reserve at least two rooms for combat.
  const eventRoomBudget = Math.max(0, currentFloor.rooms.filter(room => room.role === "unassigned").length - 2);
  const eventCount = bossFloor ? 0 : Math.min(eventRoomBudget, 1 + Math.floor(floorRandom() * 2));
  const availableEvents = [...EVENT_KEYS];
  const eventRooms = currentFloor.rooms.filter(room => room.role === "unassigned");
  for (let i = eventRooms.length - 1; i > 0; i--) {
    const j = Math.floor(floorRandom() * (i + 1));
    [eventRooms[i], eventRooms[j]] = [eventRooms[j], eventRooms[i]];
  }
  const reservedEventRooms = eventRooms.slice(0, Math.min(eventCount, eventRooms.length));
  for (let index = 0; index < reservedEventRooms.length; index++) {
    const eventPool = availableEvents.filter(eventId =>
      ["chest", "silverChest", "goldChest"].includes(eventId) ||
      !currentFloor.events.some(event => event.id === eventId));
    let eventId = eventPool[Math.floor(floorRandom() * eventPool.length)];
    const room = reservedEventRooms[index];
    const candidates = openTiles.filter(tile => tile.x > room.x && tile.x < room.x + room.width - 1 && tile.y > room.y && tile.y < room.y + room.height - 1 && !occupied.has(`${tile.x},${tile.y}`));
    const spot = candidates.find(tile => tile.x === room.cx && tile.y === room.cy) || candidates[Math.floor(floorRandom() * candidates.length)];
    if (!spot) continue;
    room.role = "event";
    const eventData = { id: eventId, x: spot.x, y: spot.y, exhausted: false, uses: 0, roomIndex: currentFloor.rooms.indexOf(room) };
    if (eventId === "statue") {
      const deity = GODS[Math.floor(floorRandom() * GODS.length)];
      eventData.godId = deity.id;
      eventData.sprite = `statue-${deity.id}`;
    }
    currentFloor.events.push(eventData);
    occupied.add(`${spot.x},${spot.y}`);
  }
  const monsterIds = bossFloor ? biome.monsters.slice(0, 3) : biome.monsters;
  // A secret room always hides a cache; a small chance of a guardian protects it.
  for (const room of currentFloor.secretRooms) {
    const point = room.center;
    currentFloor.events.push({ id: "goldChest", lootSource: "goldChest", x: point.x, y: point.y, exhausted: false, uses: 0, secretRoomId: room.id });
    const switchTile = room.tiles.find(tile => tile.x !== point.x &&
      !currentFloor.events.some(event => event.x === tile.x && event.y === tile.y));
    if (switchTile) currentFloor.events.push({
      id: "hiddenSwitch", x: switchTile.x, y: switchTile.y, hidden: true,
      revealed: false, exhausted: false, uses: 0, secretRoomId: room.id
    });
    occupied.add(`${point.x},${point.y}`);
    if (floorRandom() < 0.28) {
      const guardTile = room.tiles.find(tile => (tile.x !== point.x || tile.y !== point.y) &&
        (!switchTile || tile.x !== switchTile.x || tile.y !== switchTile.y));
      if (guardTile) {
        currentFloor.enemies.push(createMonster(monsterIds[Math.floor(floorRandom() * monsterIds.length)], guardTile.x, guardTile.y));
        occupied.add(`${guardTile.x},${guardTile.y}`);
      }
    }
  }
  const combatRooms = currentFloor.rooms.filter(room => room.role === "unassigned");
  const monstersPerRoom = bossFloor || miniBossFloor ? 2 : Math.min(4, 2 + Math.floor((floorDepth() - 1) / 10));
  for (const room of combatRooms) {
    room.role = "combat";
    const roomTiles = openTiles.filter(pos => pos.x > room.x && pos.x < room.x + room.width - 1 && pos.y > room.y && pos.y < room.y + room.height - 1 && !occupied.has(`${pos.x},${pos.y}`));
    const spawnCount = Math.min(roomTiles.length, monstersPerRoom + (floorRandom() < 0.35 ? 1 : 0));
    for (let index = 0; index < spawnCount; index++) {
      const spawnIndex = Math.floor(floorRandom() * roomTiles.length);
      const [spawn] = roomTiles.splice(spawnIndex, 1);
      if (!spawn) break;
      occupied.add(`${spawn.x},${spawn.y}`);
      const monsterId = monsterIds[Math.floor(floorRandom() * monsterIds.length)];
      currentFloor.enemies.push(createMonster(monsterId, spawn.x, spawn.y));
    }
  }
  if (miniBossFloor && miniBossRoom) {
    const miniBossSpot = { x: miniBossRoom.cx, y: miniBossRoom.cy };
    occupied.add(`${miniBossSpot.x},${miniBossSpot.y}`);
    currentFloor.enemies.push(createMonster(biome.miniBoss, miniBossSpot.x, miniBossSpot.y, { miniBoss: true }));
  }
  // Safety net: a floor must not roll into an empty dungeon because room allocation
  // or a small procedural layout left too few eligible combat-room tiles.
  const minimumRegularEnemies = bossFloor ? 4 : miniBossFloor ? 4 : 6;
  const regularEnemyCount = () => currentFloor.enemies.filter(enemy => !enemy.boss && !enemy.miniBoss).length;
  if (regularEnemyCount() < minimumRegularEnemies) {
    const fallbackTiles = openTiles
      .filter(tile => !occupied.has(`${tile.x},${tile.y}`) && distance(tile, START) > 4 && distance(tile, EXIT) > 2 &&
        (!bossFloor || !bossArenaRoom || tile.x < bossArenaRoom.x || tile.x >= bossArenaRoom.x + bossArenaRoom.width || tile.y < bossArenaRoom.y || tile.y >= bossArenaRoom.y + bossArenaRoom.height))
      .sort(() => floorRandom() - 0.5);
    while (regularEnemyCount() < minimumRegularEnemies && fallbackTiles.length) {
      const spawn = fallbackTiles.pop();
      occupied.add(`${spawn.x},${spawn.y}`);
      const monsterId = monsterIds[Math.floor(floorRandom() * monsterIds.length)];
      currentFloor.enemies.push(createMonster(monsterId, spawn.x, spawn.y));
    }
  }
  if (bossFloor) {
    const bossRoom = currentFloor.rooms.find(room => room.role === "bossArena");
    const bossSpot = bossRoom ? { x: bossRoom.cx, y: bossRoom.cy } : null;
    if (bossSpot && !occupied.has(`${bossSpot.x},${bossSpot.y}`)) {
      occupied.add(`${bossSpot.x},${bossSpot.y}`);
      currentFloor.enemies.push(createMonster(biome.boss, bossSpot.x, bossSpot.y));
    }
  }
  // Special challenge chambers replace the old generic bed-and-trap encounter.
  // A run may contain one linked pair of teleport chambers; other room types are single chambers.
  if (!bossFloor && !miniBossFloor && currentFloor.rooms.length) {
    const roomCandidates = currentFloor.rooms
      .filter(room => room.role === "combat" && room.width >= 6 && room.height >= 5)
      .map(room => ({ room, tiles: openTiles.filter(tile =>
        tile.x > room.x && tile.x < room.x + room.width - 1 &&
        tile.y > room.y && tile.y < room.y + room.height - 1) }))
      .filter(entry => entry.tiles.length >= 12);
    if (roomCandidates.length && floorRandom() < 0.58) {
      const wantsTeleport = !run.teleportPairGenerated && roomCandidates.length >= 2 && floorRandom() < 0.12;
      const specialType = wantsTeleport ? "teleport" : ["firewall", "abyss", "tripleSeals", "poison"][Math.floor(floorRandom() * 4)];
      const potion = type => USABLE_ITEMS.find(item => item.type === type && item.size === "mini") || USABLE_ITEMS.find(item => item.type === type);
      const cacheContents = counterType => {
        const decoys = ["fire", "poison", "stun", "smoke", "heal", "ward"].filter(type => type !== counterType);
        const count = 2 + Math.floor(floorRandom() * 2);
        const chosen = [counterType];
        while (chosen.length < count) {
          const pick = decoys.splice(Math.floor(floorRandom() * decoys.length), 1)[0];
          if (!pick) break;
          chosen.push(pick);
        }
        return chosen.map(type => ({ item: potion(type), amount: 1 })).filter(entry => entry.item);
      };
      const chooseChallengeTiles = (entry, count) => {
        const room = entry.room;
        const center = { x: room.cx, y: room.cy };
        if (count === 3) {
          const alignedRows = [room.cy, room.cy - 1, room.cy + 1].map(y =>
            [-1,0,1].map(offset => ({ x: room.cx + offset, y })));
          const validRows = alignedRows.filter(line => line.every(tile =>
            entry.tiles.some(open => open.x === tile.x && open.y === tile.y) &&
            !occupied.has(`${tile.x},${tile.y}`) &&
            !currentFloor.enemies.some(enemy => enemy.x === tile.x && enemy.y === tile.y)));
          if (validRows.length) return validRows[0];
        }
        const ideal = room.width >= room.height
          ? Array.from({ length: count }, (_, i) => ({ x: room.cx + (i - (count - 1) / 2), y: room.cy }))
          : Array.from({ length: count }, (_, i) => ({ x: room.cx, y: room.cy + (i - (count - 1) / 2) }));
        const valid = ideal.filter(tile => entry.tiles.some(open => open.x === tile.x && open.y === tile.y) &&
          !occupied.has(`${tile.x},${tile.y}`) && !currentFloor.enemies.some(enemy => enemy.x === tile.x && enemy.y === tile.y));
        if (valid.length === count) return valid;
        return entry.tiles.filter(tile => !occupied.has(`${tile.x},${tile.y}`) &&
          !currentFloor.enemies.some(enemy => enemy.x === tile.x && enemy.y === tile.y))
          .sort((a,b) => distance(a, center)-distance(b, center)).slice(0,count);
      };
      const addSupplyCache = (counterType, minimumDrops = 2) => {
        const outside = openTiles.filter(tile => !occupied.has(`${tile.x},${tile.y}`) &&
          !currentFloor.rooms.some(room => ["challenge","teleport"].includes(room.role) &&
            tile.x > room.x && tile.x < room.x + room.width - 1 &&
            tile.y > room.y && tile.y < room.y + room.height - 1) &&
          !currentFloor.enemies.some(enemy => enemy.x === tile.x && enemy.y === tile.y))
          .sort(() => floorRandom() - 0.5);
        const origin = outside.shift();
        if (!origin) return;
        const drops = cacheContents(counterType);
        for (const entry of drops) spawnLootDrop("consumable", entry.item, entry.amount || 1, origin, { source: "challenge-supply" });
      };
      if (specialType === "teleport") {
        const pair = [...roomCandidates].sort(() => floorRandom() - 0.5).slice(0, 2);
        const pairId = `portal-pair-${run.depth}`;
        const portalPoints = pair.map(entry => entry.tiles
          .filter(tile => !occupied.has(`${tile.x},${tile.y}`) && !currentFloor.enemies.some(enemy => enemy.x === tile.x && enemy.y === tile.y))
          .sort((a,b) => distance(a, {x:entry.room.cx,y:entry.room.cy})-distance(b,{x:entry.room.cx,y:entry.room.cy}))[0]);
        if (portalPoints.every(Boolean)) {
          run.teleportPairGenerated = true;
          pair.forEach((entry,index) => {
            entry.room.role = "teleport";
            const portal = { ...portalPoints[index], pairId, pairIndex: index, used: false, roomId: entry.room.id };
            currentFloor.portals.push(portal);
            occupied.add(`${portal.x},${portal.y}`);
          });
          currentFloor.specialRooms.push({ id: pairId, type: "teleport", rooms: pair.map(entry => entry.room.id) });
          addSupplyCache("scout", 2);
        }
      } else {
        const chosen = roomCandidates[Math.floor(floorRandom() * roomCandidates.length)];
        const room = chosen.room;
        const roomId = `challenge-${run.depth}-${specialType}`;
        room.role = "challenge";
        currentFloor.specialRooms.push({ id: roomId, type: specialType, roomId, room: { x: room.x, y: room.y, width: room.width, height: room.height, cx: room.cx, cy: room.cy }, tiles: chosen.tiles });
        const entry = chosen.tiles.slice().sort((a,b) => distance(a, START)-distance(b, START))[0];
        if (specialType === "firewall") {
          const horizontal = Math.abs(entry.x - room.cx) > Math.abs(entry.y - room.cy);
          const barrier = horizontal
            ? Array.from({length:room.height-2},(_,i)=>({x:room.cx,y:room.y+1+i}))
            : Array.from({length:room.width-2},(_,i)=>({x:room.x+1+i,y:room.cy}));
          for (const tile of barrier) {
            const key = `${tile.x},${tile.y}`;
            const blocker = currentFloor.enemies.find(enemy => enemy.x === tile.x && enemy.y === tile.y);
            if (blocker) {
              const relocation = chosen.tiles.filter(point => !barrier.some(wall => wall.x===point.x&&wall.y===point.y) &&
                !occupied.has(`${point.x},${point.y}`) &&
                !currentFloor.enemies.some(enemy=>enemy!==blocker&&enemy.x===point.x&&enemy.y===point.y))
                .sort((a,b)=>distance(a,{x:blocker.x,y:blocker.y})-distance(b,{x:blocker.x,y:blocker.y}))[0];
              if (relocation) {
                occupied.delete(`${blocker.x},${blocker.y}`);
                blocker.x=relocation.x; blocker.y=relocation.y;
                occupied.add(`${blocker.x},${blocker.y}`);
              }
            }
            currentFloor.fireWallTiles[key] = { roomId, active: true };
            occupied.add(key);
          }
          const sign = horizontal ? Math.sign(room.cx-entry.x) : Math.sign(room.cy-entry.y);
          const idealMarkers = horizontal
            ? [-1,0,1].map(offset=>({x:room.cx+sign,y:room.cy+offset}))
            : [-1,0,1].map(offset=>({x:room.cx+offset,y:room.cy+sign}));
          const markerPoints = idealMarkers.filter(tile => chosen.tiles.some(open=>open.x===tile.x&&open.y===tile.y) &&
            !occupied.has(`${tile.x},${tile.y}`) && !currentFloor.enemies.some(enemy=>enemy.x===tile.x&&enemy.y===tile.y));
          // The firewall chamber has no bed or loot object beyond the barrier.
          addSupplyCache("freeze", 2);
        } else if (specialType === "abyss") {
          const center = chooseChallengeTiles(chosen,1)[0] || {x:room.cx,y:room.cy};
          const abyssRing = [];
          for (let y=center.y-1;y<=center.y+1;y++) for (let x=center.x-1;x<=center.x+1;x++) {
            if (x===center.x&&y===center.y) continue;
            if (chosen.tiles.some(tile=>tile.x===x&&tile.y===y)) abyssRing.push({x,y});
          }
          for (const tile of abyssRing) {
            const blocker=currentFloor.enemies.find(enemy=>enemy.x===tile.x&&enemy.y===tile.y);
            if(blocker){
              const relocation=chosen.tiles.filter(point=>!(point.x===center.x&&point.y===center.y)&&
                !abyssRing.some(ring=>ring.x===point.x&&ring.y===point.y)&&
                !occupied.has(`${point.x},${point.y}`)&&
                !currentFloor.enemies.some(enemy=>enemy!==blocker&&enemy.x===point.x&&enemy.y===point.y))
                .sort((a,b)=>distance(a,{x:blocker.x,y:blocker.y})-distance(b,{x:blocker.x,y:blocker.y}))[0];
              if(relocation){occupied.delete(`${blocker.x},${blocker.y}`);blocker.x=relocation.x;blocker.y=relocation.y;occupied.add(`${blocker.x},${blocker.y}`);}
            }
            currentFloor.chasmTiles.add(`${tile.x},${tile.y}`);
          }

          addSupplyCache("flight", 2);
        } else if (specialType === "tripleSeals") {
          const points = chooseChallengeTiles(chosen,3);
          currentFloor.specialRooms[currentFloor.specialRooms.length-1].triggerTiles = points;
          currentFloor.specialRooms[currentFloor.specialRooms.length-1].activatedTiles = [];
          
          addSupplyCache("ward", 4);
        } else if (specialType === "poison") {
          for (const tile of chosen.tiles) currentFloor.poisonRoomTiles.add(`${tile.x},${tile.y}`);
          currentFloor.poisonRoomDoorTiles.add(`${entry.x},${entry.y}`);
          const center = chooseChallengeTiles(chosen,1)[0] || {x:room.cx,y:room.cy};

          addSupplyCache("antidote", 2);
        }
      }
    }
  }
  // Every locked chest is paired with an exact key carried by a randomly selected
  // monster on this floor. Carriers are not restricted by humanoid type.
  const requiredKeys = [
    ...currentFloor.events.filter(event => event.id === "silverChest").map(() => "silverKey"),
    ...currentFloor.events.filter(event => event.id === "goldChest").map(() => "goldKey")
  ];
  const keyCandidates = [...currentFloor.enemies];
  for (let index = keyCandidates.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(floorRandom() * (index + 1));
    [keyCandidates[index], keyCandidates[swapIndex]] = [keyCandidates[swapIndex], keyCandidates[index]];
  }
  requiredKeys.forEach((keyType, index) => {
    const carrier = keyCandidates[index % Math.max(1, keyCandidates.length)];
    if (!carrier) return;
    carrier.dungeonKeys ||= [];
    carrier.dungeonKeys.push(keyType);
  });

  if (hero.mercenary) {
    const followerSpots = [];
    for (let y = 1; y < MAP_HEIGHT - 1; y++) for (let x = 1; x < MAP_WIDTH - 1; x++) {
      if (currentFloor.grid[y][x] !== "#" && !(x === START.x && y === START.y) && !monsterOccupies(x, y)) followerSpots.push({ x, y });
    }
    followerSpots.sort((a, b) => distance(a, START) - distance(b, START));
    hero.mercenary.x = followerSpots[0]?.x ?? START.x + 1;
    hero.mercenary.y = followerSpots[0]?.y ?? START.y;
  }

  revealMap = false;
  hero.hidden = false;
  hero.hiddenTurns = 0;
  if (gearStat("floorShield") > 0) {
    hero.shield += gearStat("floorShield");
    hero.shieldTurns = 999;
  }
  ui.biomeName.textContent = biome.name.toLocaleUpperCase("vi");
  ui.depth.textContent = `${floorDepth()} / 40`;
  setMessage(bossFloor ? `TRÙM TẦNG 10 · ${MONSTERS[biome.boss].name} đang chờ phía trước.` : miniBossFloor ? `MINI-BOSS TẦNG 5 · ${MONSTERS[biome.miniBoss].name} đang canh giữ một căn phòng.` : `${biome.name}: ${currentFloorName()}. ${currentFloor.events.length} sự kiện đang chờ khám phá.`);
  revealVisible();
}

function createMonster(id, x, y, options = {}) {
  const template = MONSTERS[id];
  const depth = floorDepth();
  const miniBoss = Boolean(options.miniBoss);
  const boss = Boolean(template.boss) && !miniBoss;
  const humanoid = Boolean(template.humanoid);
  const gearCandidate = humanoid && !boss && !miniBoss && Math.random() < 0.18;
  const gearItem = gearCandidate ? randomItem() : null;
  const gearCarrier = Boolean(gearItem);
  const difficulty = settings.difficulty === "story" ? 0.78 : settings.difficulty === "hard" ? 1.28 : 1;
  const hpScale = boss ? 0.26 : miniBoss ? 0.18 : 1;
  const maxHp = Math.ceil((template.hp * hpScale + (boss ? depth * 1.3 : miniBoss ? depth * 0.8 : Math.floor((depth - 1) / 10) * 2)) * difficulty * (gearCarrier ? 1.2 : 1));
  return {
    id, x, y, sprite: template.sprite, name: miniBoss ? `Thủ lĩnh ${template.name}` : template.name, title: template.bossTitle || (miniBoss ? "MINI-BOSS" : boss ? "TRÙM TẦNG 10" : ""), type: template.type,
    humanoid, gearCarrier, gearItem,
    gearColor: gearCarrier ? (gearItem.colors?.[0] || "#c8b58a") : null,
    damageType: template.damageType || ({ demon: "fire", spirit: "shadow", undead: "shadow" }[template.type] || "physical"),
    moveFrom: { x, y }, moveAt: 0, animationSeed: Math.random() * Math.PI * 2, attackAt: 0,
    hp: maxHp, maxHp, atk: Math.min(depth === 1 && !boss && !miniBoss ? 3 : Infinity, Math.ceil((template.atk * (boss ? 0.65 : miniBoss ? 0.5 : 1) + Math.floor((depth - 1) / 10) + gearStat("enemyAtk")) * difficulty) + (gearCarrier ? 1 : 0)),
    def: Math.max(0, Math.ceil(template.def * (boss ? 0.65 : miniBoss ? 0.45 : 1)) + (gearCarrier ? 1 : 0)),
    xp: template.xp, gold: template.gold, boss, miniBoss,
    turns: 0, poison: 0, burn: 0, stun: 0, freeze: 0, blind: 0, alerted: false, howlCooldown: 0,
    rangedCooldown: 0, bossPhase: 1, bossSkillCursor: 0, bossCooldowns: {}, bossPending: null,
    ...Object.fromEntries(["fast", "erratic", "flying", "stationary", "ranged", "poisonDamage", "charge",
      "slow", "regen", "thorns", "burrow", "ghost", "dodge", "lifesteal", "steal", "explode",
      "summon", "summonEvery", "slamEvery", "rangedEvery", "teleportEvery", "blindDamage", "burnDamage", "enrage", "howl", "deathBurst", "deathPoison", "sticky", "meatDropChance"]
      .filter(key => template[key] !== undefined)
      .map(key => [key, template[key]])),
    // Bosses and mini-bosses are deliberately exempt from the dodge layer.
    dodge: boss || miniBoss ? 0 : Math.max(0, Math.min(50, template.dodge || 0)),
    fast: Boolean(template.fast || gearStat("enemyFast")),
    ...(boss || miniBoss ? { ranged: 0, rangedEvery: undefined, summonEvery: template.summonEvery ? template.summonEvery + (miniBoss ? 3 : 2) : undefined } : {}),
    effects: { poison: template.poison || 0, burn: template.burn || 0, blind: template.blind || 0 }
  };
}

function enemyThreat(enemy) {
  if (enemy.boss) return { score: 100, label: "TRÙM", reason: "Đòn đánh nặng" };
  if (enemy.miniBoss) return { score: 88, label: "MINI-BOSS", reason: "Kỹ năng có cảnh báo vùng đánh" };
  if (enemy.effects?.poison) return { score: 80, label: "ĐỘC", reason: "Gây độc theo lượt" };
  if (enemy.effects?.burn) return { score: 72, label: "BỎNG", reason: "Thiêu đốt theo lượt" };
  if (enemy.effects?.blind) return { score: 68, label: "LÀM MÙ", reason: "Làm giảm tầm nhìn" };
  if (enemy.ranged) return { score: 62, label: "TẦM XA", reason: `Tấn công trong ${enemy.ranged} ô` };
  if (enemy.charge || enemy.fast) return { score: 48, label: "LAO NHANH", reason: "Tiếp cận nhanh" };
  if (enemy.lifesteal) return { score: 44, label: "HÚT MÁU", reason: "Hồi máu khi gây sát thương" };
  return { score: 30, label: "CẬN CHIẾN", reason: "Tấn công khi đứng sát" };
}

function enemyIntent(enemy) {
  const dist = distance(enemy, hero);
  if (dist === 1 || (enemy.ranged && dist <= enemy.ranged && (dist > 1 || enemy.stationary))) return "attack";
  if (enemy.charge && dist <= 4) return "charge";
  return dist <= 7 ? "approach" : "dormant";
}

function renderThreatPriorities() {
  const visibleEnemies = currentFloor.enemies
    .filter(enemy => distance(enemy, hero) <= 8 && isVisible(enemy.x, enemy.y));
  if (typeof RPGCodex !== "undefined") {
    for (const enemy of visibleEnemies) RPGCodex.encounterMonster(enemy.id, enemy.animationSeed);
  }
  if (!ui.threats) return;
  const threats = visibleEnemies
    .map(enemy => ({ enemy, threat: enemyThreat(enemy), dist: distance(enemy, hero) }))
    .sort((a, b) => b.threat.score - a.threat.score || a.dist - b.dist)
    .slice(0, 3);
  ui.threats.replaceChildren();
  const heading = document.createElement("b");
  heading.className = "threat-heading";
  heading.textContent = "ƯU TIÊN · ! ĐÒN KẾ TIẾP";
  ui.threats.append(heading);
  if (!threats.length) {
    const empty = document.createElement("small");
    empty.textContent = "Chưa có địch trong tầm giao chiến.";
    ui.threats.append(empty);
    return;
  }
  for (const { enemy, threat, dist } of threats) {
    const row = document.createElement("div");
    row.className = `threat-row${enemyIntent(enemy) === "attack" ? " threat-imminent" : ""}`;
    row.innerHTML = `<span class="threat-rank">${threat.label}</span><span><b></b><small></small></span><i></i>`;
    row.querySelector("b").textContent = enemy.name;
    row.querySelector("small").textContent = `${threat.reason} · ${dist} ô`;
    row.querySelector("i").textContent = enemyIntent(enemy) === "attack" ? "!" : enemyIntent(enemy) === "charge" ? "!" : "";
    ui.threats.append(row);
  }
}

function setMessage(message) {
  ui.message.textContent = message;
}

function drawSprite(name, x, y, size, flip = false) {
  const sprite = SpriteCache.get(name, { flip });
  const ctx = ui.ctx;
  const bob = Math.sin(animationTime * 5 + (x + y) * 0.05) * 1.15;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = "#08090888";
  ctx.beginPath();
  ctx.ellipse(x + size / 2, y + size - 1, size * 0.34, Math.max(2, size * 0.07), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.drawImage(sprite, x, y + bob, size, size);
}

function drawEnemy(enemy, x, y, size) {
  const ctx = ui.ctx;
  const sprite = SpriteCache.get(enemy.sprite);
  const state = RPGCombatAnimation.stateOf(enemy);
  const progress = RPGCombatAnimation.progressOf(enemy);
  const phase = animationTime * (enemy.boss || enemy.miniBoss ? 3.8 : 5.5) + enemy.animationSeed;
  const bob = state === "idle" ? Math.sin(phase) * (enemy.boss || enemy.miniBoss ? 2 : 2.8) : 0;
  const breath = 1 + Math.sin(phase * 0.65) * (enemy.boss || enemy.miniBoss ? 0.035 : 0.06);
  const attackProfiles = {
    slime: "bounce", goblin: "slash", snake: "coil", bee: "sting", wolf: "lunge",
    mushroom: "spit", boar: "charge", treantKing: "slam", scorpion: "tail",
    vulture: "dive", skeleton: "slash", mummy: "reach", cactus: "spike",
    sandworm: "burrow", pharaoh: "staff", book: "flap", inkblob: "splash",
    wisp: "pulse", ghost: "phase", gargoyle: "pounce", armor: "heavy",
    archivist: "spell", imp: "dart", hellhound: "bite", fireElemental: "flare",
    boneKnight: "cleave", demon: "claw", lavaGolem: "slam", demonLord: "inferno",
    mimic: "snap", briarMatriarch: "slam", scarabRegent: "charge", inkboundCurator: "spell", cinderJuggernaut: "inferno",
    demonHound: "lunge", jiangshi: "heavy", resentfulDancer: "phase", demonicDisciple: "cleave", guWorm: "spit",
    cultDeputy: "cleave", demonGod: "inferno", mountainBandit: "slash", corruptedSwordsman: "cleave",
    evilCultivator: "spell", mountainWolf: "lunge", venomSerpent: "coil", mountainBoar: "charge",
    huashanExile: "cleave", whiteTigerGuardian: "pounce", mountainDragon: "inferno",
    fireHound: "bite", earthElephant: "slam", thunderPhoenix: "dive", poisonCentipede: "coil",
    spiritBear: "heavy", poisonBloom: "spell", sealedBeastLord: "inferno"
  };
  const attackProfile = attackProfiles[enemy.id] || (enemy.ranged ? "spell" : "slash");
  const attackMotion = state === "attack" ? Math.sin(progress * Math.PI) : 0;
  const moveMotion = state === "move" ? Math.sin(progress * Math.PI) * 4.5 : 0;
  const hitMotion = state === "hit" ? (1 - progress) * 3.5 : 0;
  const facing = Math.sign(hero.x - enemy.x);
  const facingY = Math.sign(hero.y - enemy.y);
  const profileMotion = {
    bounce: [0,-7,0,1.15,0.72], slash: [5,0,0.42,1.08,0.94],
    coil: [2,1,0.65,0.8,1.18], sting: [7,-2,0.28,0.72,1.12],
    lunge: [9,0,0.12,1.16,0.86], spit: [1,-3,-0.18,1.12,0.82],
    charge: [10,1,0.05,1.2,0.8], slam: [0,5,0,1.25,0.72],
    tail: [-2,-1,-0.58,0.92,1.08], dive: [2,7,0.28,1.08,0.82],
    reach: [5,0,0.16,1.04,0.96], spike: [0,0,0,1.25,1.25],
    burrow: [0,8,0,1.3,0.65], staff: [2,-4,-0.24,0.92,1.14],
    flap: [0,-5,0.3,1.15,0.85], splash: [4,0,0.2,1.2,0.8],
    pulse: [0,0,0,1.35,1.35], phase: [-3,0,-0.3,0.82,1.12],
    pounce: [7,3,0.3,1.18,0.84], heavy: [2,4,0.08,1.2,0.86],
    spell: [1,-3,0,1.1,0.9], dart: [7,-2,0.25,0.9,1.1],
    bite: [8,1,0.22,1.18,0.82], flare: [0,-2,0,1.3,1.15],
    cleave: [6,1,0.5,1.12,0.9], claw: [7,0,0.38,1.1,0.9],
    inferno: [0,-5,0,1.4,1.25], snap: [8,0,0.4,1.25,0.8]
  }[attackProfile];
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = "#08090899";
  ctx.beginPath();
  ctx.ellipse(x + size / 2, y + size - 1, size * 0.36, Math.max(2, size * 0.07), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  const attackX = state === "attack" ? profileMotion[0] * attackMotion : 0;
  const attackY = state === "attack" ? profileMotion[1] * attackMotion : 0;
  ctx.translate(x + size / 2 + facing * (attackX + moveMotion + hitMotion), y + size / 2 + bob + attackY + (state === "attack" ? facingY * Math.abs(profileMotion[1]) * attackMotion * 0.12 : 0));
  ctx.scale(
    state === "hit" ? 1 + (1 - progress) * 0.12 : breath * (state === "attack" ? 1 + (profileMotion[3] - 1) * attackMotion : 1),
    state === "hit" ? 1 - (1 - progress) * 0.1 : (1 / breath) * (state === "attack" ? 1 + (profileMotion[4] - 1) * attackMotion : 1)
  );
  if (state === "attack") ctx.rotate(facing * profileMotion[2] * attackMotion);
  ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
  if (enemy.gearCarrier) {
    ctx.fillStyle = enemy.gearColor || "#c8b58a";
    ctx.fillRect(-size * 0.2, -size * 0.39, size * 0.4, size * 0.13);
    ctx.fillRect(-size * 0.27, -size * 0.27, size * 0.54, size * 0.18);
    ctx.fillStyle = "#252a31";
    ctx.fillRect(-size * 0.07, -size * 0.35, size * 0.14, size * 0.05);
    ctx.fillStyle = "#f1dca7";
    ctx.fillRect(-size * 0.17, -size * 0.24, size * 0.34, size * 0.035);
  }
  if (state === "hit" && progress < 0.7) {
    ctx.globalAlpha = 0.55 * (1 - progress);
    ctx.fillStyle = "#fff4d6";
    ctx.fillRect(-size / 2, -size / 2, size, size);
  }
  ctx.restore();
  if (state === "attack" && progress > 0.12 && progress < 0.94) {
    const strike = Math.sin(Math.min(1, (progress - 0.12) / 0.82) * Math.PI);
    const trailColors = {
      slime:"#b7e88b", goblin:"#e4c58a", snake:"#a9df79", bee:"#f8e78c", wolf:"#d8c6ad",
      mushroom:"#a9db72", boar:"#d6a77a", treantKing:"#9bd477", scorpion:"#e9c17a",
      vulture:"#d4c3aa", skeleton:"#e1e8e9", mummy:"#d5bb91", cactus:"#b5df78",
      sandworm:"#e5c48b", pharaoh:"#f1d88b", book:"#c7e4f2", inkblob:"#c49be8",
      wisp:"#ffd18a", ghost:"#c7b7ef", gargoyle:"#bdc9d0", armor:"#d9d0bd",
      archivist:"#c4b3ff", imp:"#ff966d", hellhound:"#ff9b75", fireElemental:"#ffb15c",
      boneKnight:"#eee0c9", demon:"#ff8b75", lavaGolem:"#ffad67", demonLord:"#ff795c", mimic:"#e6bd83", briarMatriarch:"#9bd477", scarabRegent:"#e8c46b", inkboundCurator:"#bda5ff", cinderJuggernaut:"#ff7542",
      demonHound:"#e66a45", jiangshi:"#9dbb76", resentfulDancer:"#d5b6ec", demonicDisciple:"#b64c57", guWorm:"#b7d45c",
      cultDeputy:"#e1a052", demonGod:"#d94b62", mountainBandit:"#c6a16c", corruptedSwordsman:"#a65b70",
      evilCultivator:"#b18bd4", mountainWolf:"#c7d0d0", venomSerpent:"#a7cf55", mountainBoar:"#b58a64",
      huashanExile:"#b86b85", whiteTigerGuardian:"#e9e6d9", mountainDragon:"#7bc4a9",
      fireHound:"#ff8a43", earthElephant:"#b7a27a", thunderPhoenix:"#a8b9ff", poisonCentipede:"#a4c45d",
      spiritBear:"#c5a078", poisonBloom:"#b4d66c", sealedBeastLord:"#d7b86e"
    };
    ctx.save();
    ctx.translate(x + size / 2, y + size / 2);
    ctx.scale(facing || 1, 1);
    ctx.globalAlpha = 0.82 * strike;
    ctx.strokeStyle = trailColors[enemy.id] || "#f0c99a";
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = enemy.boss || enemy.miniBoss ? 2.8 : 1.8;
    if (["slam","heavy","bounce","burrow","inferno"].includes(attackProfile)) {
      ctx.beginPath();
      ctx.ellipse(0, size * 0.28, size * (0.25 + strike * 0.55), size * 0.12, 0, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const angle = i * Math.PI / 2 + progress * 1.8;
        ctx.fillRect(Math.cos(angle) * size * 0.42 - 1.5, Math.sin(angle) * size * 0.32 - 1.5, 3, 3);
      }
    } else if (["spell","staff","flare","pulse","phase","spit","splash","flap","dart"].includes(attackProfile)) {
      for (let i = 0; i < 3; i++) {
        const angle = progress * 5 + i * Math.PI * 2 / 3;
        const px = Math.cos(angle) * size * 0.34;
        const py = Math.sin(angle) * size * 0.28;
        ctx.beginPath(); ctx.arc(px, py, 1.5 + strike * 2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(0, 0, size * (0.25 + strike * 0.18), 0, Math.PI * 2); ctx.stroke();
    } else {
      for (let i = 0; i < 2; i++) {
        ctx.save(); ctx.rotate((i ? 1 : -1) * (0.32 + progress * 0.75));
        ctx.beginPath(); ctx.moveTo(-size * 0.08, size * 0.08);
        ctx.quadraticCurveTo(size * 0.08, -size * 0.36, size * (0.38 + strike * 0.12), -size * 0.22);
        ctx.stroke(); ctx.restore();
      }
    }
    ctx.restore();
  }
  if (state === "windup") {
    const pulse = 0.5 + Math.sin(animationTime * 12 + enemy.animationSeed) * 0.5;
    ctx.save(); ctx.globalAlpha = 0.45 + pulse * 0.45;
    ctx.strokeStyle = (enemy.boss || enemy.miniBoss) ? "#ffd45e" : "#ff7659"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size * (0.48 + pulse * 0.12), 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = ctx.strokeStyle; ctx.fillRect(x + size / 2 - 2, y - 8 - pulse * 2, 4, 4);
    ctx.restore();
  }
  if (enemyIntent(enemy) === "attack" || enemyIntent(enemy) === "charge") {
    const poisonThreat = Boolean(enemy.effects?.poison);
    ctx.fillStyle = poisonThreat ? "#b9ed69" : "#ff7659";
    ctx.fillRect(x + size / 2 - 4, y - 5, 8, 8);
    ctx.fillStyle = "#23140e";
    ctx.fillRect(x + size / 2 - 1, y - 3, 2, 4);
    ctx.fillRect(x + size / 2 - 1, y + 2, 2, 1);
  }
}

function drawHero(x, y, size) {
  const ctx = ui.ctx;
  const now = performance.now();
  const attackProgress = hero.attackAt ? Math.min(1, (now - hero.attackAt) / 250) : 1;
  const leapProgress = hero.leapAt ? Math.min(1, (now - hero.leapAt) / 420) : 1;
  const moveProgress = Math.min(1, Math.max(0, (now - (hero.moveAt || 0)) / 180));
  const skillCast = hero.skillAnimation && now - hero.skillAnimation.startedAt < hero.skillAnimation.duration
    ? hero.skillAnimation : null;
  if (!skillCast && hero.skillAnimation) hero.skillAnimation = null;
  const skillProgress = skillCast ? Math.min(1, (now - skillCast.startedAt) / skillCast.duration) : 1;
  const casting = Boolean(skillCast);
  const castPulse = casting ? Math.sin(skillProgress * Math.PI) : 0;
  const moving = moveProgress < 1, attacking = attackProgress < 1, leaping = leapProgress < 1;
  const blocking = Boolean(hero.blockAt && now - hero.blockAt < 520);
  const dx = hero.attackTarget ? Math.sign(hero.attackTarget.x - hero.x) : hero.facing.x;
  const dy = hero.attackTarget ? Math.sign(hero.attackTarget.y - hero.y) : hero.facing.y;
  const walkPhase = animationTime * 17 + hero.classId.length * 0.7;
  const stride = moving ? Math.sin(walkPhase) : Math.sin(animationTime * 2.8 + hero.classId.length) * 0.12;
  const swing = attacking ? Math.sin(attackProgress * Math.PI) : 0;
  const jump = leaping ? Math.sin(leapProgress * Math.PI) * 9 : moving ? Math.abs(stride) * 1.7 : 0;
  const sprite = SpriteCache.get(classById(hero.classId).sprite, { flip: dx < 0 });
  const bob = moving ? -Math.abs(stride) * 1.8 : Math.sin(animationTime * 3.1 + hero.classId.length) * 0.75;
  const squash = moving ? 1 + Math.abs(stride) * 0.035 : 1 + Math.sin(animationTime * 3.1) * 0.012;

  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = "#08090888";
  ctx.beginPath();
  ctx.ellipse(x + size / 2, y + size - 1, size * (0.34 - jump * 0.004), Math.max(2, size * 0.07), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  const castId = skillCast?.id || "";
  const castLift = ({ fireball:4, frost:5, curse:3, drain:2, holyShield:7, judgement:4, rage:2, vanish:3, arrowRain:5, pierceShot:2, quake:1, whirl:1, stunStrike:1, lunge:1, leap:8, execute:2 })[castId] || 0;
  const castLean = ({ lunge:0.2, leap:-0.18, execute:0.16, stunStrike:0.13, judgement:0.12, arrowRain:-0.08 })[castId] || 0;
  ctx.translate(x + size / 2 + dx * (swing * 3 + (moving ? stride * 1.1 : 0) + (casting ? dx * castPulse * 2 : 0)),
    y + size / 2 + bob - jump - castLift * castPulse);
  ctx.rotate((moving ? (dx || 0) * 0.055 : 0) +
    (attacking && !hero.attackRanged ? (dx || dy * 0.35) * swing * 0.15 : 0) + castLean * castPulse);
  ctx.scale(squash * (attacking ? 1 + swing * 0.07 : 1) * (casting ? 1 + castPulse * 0.08 : 1),
    (2 - squash) * (attacking ? 1 - swing * 0.035 : 1) * (casting ? 1 - castPulse * 0.06 : 1));
  if (blocking) ctx.rotate(-dx * 0.055 - dy * 0.035);
  ctx.drawImage(sprite, -size / 2, -size / 2, size, size);

  const accent = ({ mace:"#d8b66e", swordsman:"#d98b91", archer:"#9dcf78", mage:"#a8c5ff", witch:"#d65c70", crusader:"#a7d2e5", berserker:"#8fb8e8", assassin:"#9ac9ae" })[hero.classId] || "#e8d7ad";
  if (casting) {
    const castColor = currentBiome().id.startsWith("murim_") ? accent : ({ stunStrike:"#f2bd71", quake:"#e7b66f", whirl:"#e2edf5", lunge:"#d8e6ee",
      pierceShot:"#c7e99d", arrowRain:"#d6edab", fireball:"#ff8b43", frost:"#9be7ff",
      curse:"#9cdd70", drain:"#bb94e9", holyShield:"#ffe5a0", judgement:"#fff0ad",
      rage:"#ff7654", leap:"#ffc078", vanish:"#b59be9", execute:"#c9b4f2" })[castId] || accent;
    ctx.save();
    ctx.globalAlpha = (0.38 + castPulse * 0.5) * (castId === "vanish" ? 0.72 : 1);
    ctx.strokeStyle = castColor; ctx.fillStyle = castColor;
    ctx.lineWidth = 1.5;
    if (currentBiome().id.startsWith("murim_")) {
      for (let i = 0; i < 8; i++) {
        const angle = animationTime * 3 + i * Math.PI / 4;
        const orbit = size * (0.28 + castPulse * 0.28);
        const px = Math.round(Math.cos(angle) * orbit);
        const py = Math.round(Math.sin(angle) * orbit * 0.72);
        ctx.fillRect(px - (i % 3 === 0 ? 2 : 1), py - 1, i % 3 === 0 ? 4 : 3, i % 2 ? 3 : 2);
      }
      if (["quake","leap","stunStrike","judgement"].includes(castId)) {
        for (let i = 0; i < 5; i++) {
          const side = i - 2;
          ctx.fillRect(side * 5 - 1, size * 0.28 + Math.abs(side) * 2, 3, 3);
        }
      } else if (["pierceShot","arrowRain","lunge","execute"].includes(castId)) {
        for (let i = 0; i < 5; i++) ctx.fillRect(dx * (i * 4 + 5) - 1, dy * (i * 4 + 5) - 1, 3, 3);
      } else {
        ctx.fillRect(-2, -size * 0.42, 4, 4);
        ctx.fillRect(size * 0.3, size * 0.22, 3, 3);
      }
    } else if (["whirl","quake","holyShield","frost"].includes(castId)) {
      ctx.beginPath(); ctx.arc(0, 0, size * (0.3 + castPulse * 0.38), animationTime * 2, animationTime * 2 + Math.PI * (castId === "whirl" ? 1.7 : 1.45)); ctx.stroke();
    } else if (["fireball","curse","drain","vanish","rage"].includes(castId)) {
      for (let i = 0; i < 4; i++) {
        const angle = animationTime * 5 + i * Math.PI / 2;
        const orbit = size * (0.27 + castPulse * 0.2);
        ctx.fillRect(Math.cos(angle) * orbit - 1.5, Math.sin(angle) * orbit - 1.5, 3, 3);
      }
    } else {
      ctx.beginPath(); ctx.moveTo(dx * 5, dy * 5); ctx.lineTo(dx * (size * 0.45), dy * (size * 0.45)); ctx.stroke();
      ctx.fillRect(dx * size * 0.28 - 2, dy * size * 0.28 - 2, 4, 4);
    }
    ctx.restore();
  }
  if (hero.classId === "witch" || hero.classId === "mage" || hero.classId === "assassin") {
    ctx.fillStyle = accent; ctx.globalAlpha = 0.55 + Math.sin(animationTime * 7) * 0.2;
    const drift = Math.sin(animationTime * 4.5) * 1.4;
    ctx.fillRect(-size * 0.3, size * 0.1 + drift, 2, 2);
    ctx.fillRect(size * 0.3, -size * 0.18 - drift, 2, 2); ctx.globalAlpha = 1;
  }
  if (moving && hero.classId === "archer") {
    ctx.strokeStyle = "#b9e99a"; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.7;
    ctx.beginPath(); ctx.moveTo(-size * 0.25, size * 0.15); ctx.lineTo(-size * 0.42, size * 0.28 + stride); ctx.stroke(); ctx.globalAlpha = 1;
  }
  if (attacking && !hero.attackRanged) {
    ctx.globalAlpha = 1 - attackProgress;
    ctx.strokeStyle = hero.classId === "mace" || hero.classId === "berserker" ? "#ffd078" : "#eef0db";
    ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(dx * 7 - dy * 4, dy * 7 + dx * 4);
    ctx.lineTo(dx * 13 + dy * 3, dy * 13 - dx * 3); ctx.stroke();
  }
  if (blocking) {
    const shieldPulse = 0.82 + Math.sin(animationTime * 15) * 0.12;
    ctx.save(); ctx.translate(dx * size * 0.25, dy * size * 0.22);
    ctx.globalAlpha = shieldPulse;
    ctx.fillStyle = "#2c7188"; ctx.strokeStyle = "#b8efff"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, -size * 0.25); ctx.lineTo(size * 0.18, -size * 0.16); ctx.lineTo(size * 0.15, size * 0.1); ctx.lineTo(0, size * 0.25); ctx.lineTo(-size * 0.15, size * 0.1); ctx.lineTo(-size * 0.18, -size * 0.16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e9fbff"; ctx.fillRect(-1.5, -size * 0.12, 3, size * 0.24); ctx.fillRect(-size * 0.08, -1.5, size * 0.16, 3);
    ctx.restore();
  }
  ctx.restore();
  if (attacking && hero.attackRanged) {
    ctx.globalAlpha = 0.8 * (1 - attackProgress); ctx.fillStyle = hero.classId === "archer" ? "#d6f0a2" : "#f4df9b";
    ctx.beginPath(); ctx.arc(x + size / 2 + dx * 8, y + size / 2 + dy * 8, hero.classId === "archer" ? 2 : 3, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  }
  if (hero.rage > 0) {
    ctx.globalAlpha = 0.65 + Math.sin(animationTime * 8) * 0.2; ctx.strokeStyle = "#ff7447"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2 - jump, size * (0.35 + Math.sin(animationTime * 6) * 0.025), 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function drawDyingMonster(death) {
  const elapsed = performance.now() - death.diedAt;
  const duration = RPGCombatAnimation.ANIMATION_CONFIGS.death.frameCount *
    RPGCombatAnimation.ANIMATION_CONFIGS.death.frameDuration;
  const progress = Math.min(1, elapsed / duration);
  const size = death.enemy.boss ? TILE + 10 : death.enemy.miniBoss ? TILE + 4 : TILE - 3;
  const currentSize = size * (1 - progress * 0.55);
  const x = death.x * TILE + (TILE - currentSize) / 2;
  const y = death.y * TILE + (TILE - currentSize) / 2 + progress * 7;
  const ctx = ui.ctx;
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(SpriteCache.get(death.enemy.sprite), x, y, currentSize, currentSize);
  ctx.globalAlpha *= 0.65;
  ctx.fillStyle = death.enemy.boss ? "#ffb951" : "#c8b7a3";
  for (let index = 0; index < 4; index++) {
    const phase = progress * 12 + index * 1.7 + death.seed;
    ctx.fillRect(
      death.x * TILE + TILE / 2 + Math.cos(phase) * (5 + progress * 9),
      death.y * TILE + TILE / 2 + Math.sin(phase) * (5 + progress * 7),
      2, 2
    );
  }
  ctx.restore();
}

function monsterPosition(enemy) {
  const progress = Math.min(1, Math.max(0, (performance.now() - enemy.moveAt) / 210));
  return {
    x: enemy.moveFrom.x + (enemy.x - enemy.moveFrom.x) * progress,
    y: enemy.moveFrom.y + (enemy.y - enemy.moveFrom.y) * progress
  };
}

function moveMonster(enemy, x, y) {
  enemy.moveFrom = { x: enemy.x, y: enemy.y };
  enemy.x = x;
  enemy.y = y;
  enemy.moveAt = performance.now();
  RPGCombatAnimation.play(enemy, "move");
}

function drawGlow(x, y, radius, color, strength = 1) {
  const ctx = ui.ctx;
  const centerX = x * TILE + TILE / 2, centerY = y * TILE + TILE / 2;
  const spread = radius * TILE;
  const gradient = ctx.createRadialGradient(centerX, centerY, TILE * 0.2, centerX, centerY, spread);
  gradient.addColorStop(0, color.replace("ALPHA", String(0.35 * strength)));
  gradient.addColorStop(0.45, color.replace("ALPHA", String(0.15 * strength)));
  gradient.addColorStop(1, color.replace("ALPHA", "0"));
  ctx.fillStyle = gradient;
  ctx.fillRect(centerX - spread, centerY - spread, spread * 2, spread * 2);
}

function drawLightFixture(light) {
  const ctx = ui.ctx;
  const fixtureX = light.mountX ?? light.x, fixtureY = light.mountY ?? light.y;
  const x = fixtureX * TILE, y = fixtureY * TILE;
  const flicker = 0.85 + Math.sin(animationTime * 14 + light.x * 2 + light.y) * 0.12;
  if (light.kind === "campfire") {
    ctx.fillStyle = "#34231b";
    ctx.fillRect(x + 4, y + 16, 16, 4);
    ctx.fillStyle = "#9c6037";
    ctx.fillRect(x + 6, y + 17, 12, 2);
    ctx.fillStyle = "#ff6d2f";
    ctx.fillRect(x + 9, y + 9 + Math.round(flicker * 2), 6, 9);
    ctx.fillStyle = "#ffd26e";
    ctx.fillRect(x + 11, y + 7 + Math.round(flicker), 3, 9);
    ctx.fillStyle = "#fff4b1";
    ctx.fillRect(x + 12, y + 10, 2, 4);
  } else if (light.kind === "crystal") {
    ctx.fillStyle = "#8ae5ef";
    ctx.fillRect(x + 10, y + 5, 5, 11);
    ctx.fillRect(x + 7, y + 9, 3, 5);
    ctx.fillStyle = "#e9ffff";
    ctx.fillRect(x + 11, y + 7, 2, 5);
  } else {
    const side = light.mountSide || { x: 0, y: 0 };
    ctx.fillStyle = "#4d3327";
    ctx.fillRect(x + 9, y + 9, 5, 10);
    ctx.fillRect(x + 6, y + 16, 11, 3);
    if (light.lit !== false) {
      ctx.fillStyle = "#e36d36";
      ctx.fillRect(x + 8 + side.x * 4, y + 5 + side.y * 4 + Math.round(flicker * 2), 7, 7);
      ctx.fillStyle = "#ffe08a";
      ctx.fillRect(x + 10 + side.x * 4, y + 5 + side.y * 4 + Math.round(flicker), 3, 6);
    }
  }
  if (light.lit !== false && Math.sin(animationTime * 9 + light.y) > 0.8) {
    ctx.fillStyle = light.kind === "crystal" ? "#bafaff" : "#ffd47a";
    ctx.fillRect(x + 18, y + 4, 2, 2);
  }
}

function tileHash(x, y, seed) {
  const value = Math.sin((x + 1) * 127.1 + (y + 3) * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
}

function enemyTelegraphTiles(enemy) {
  if (enemy.bossPending?.tiles?.length) return enemy.bossPending.tiles;
  if (enemy.rangedPending?.path?.length) return enemy.rangedPending.path.slice(enemy.rangedPending.index);
  if (enemy.rangedPending) return [{ x: enemy.rangedPending.x, y: enemy.rangedPending.y }];
  const dist = distance(enemy, hero);
  if (dist === 1) return [{ x: hero.x, y: hero.y }];
  if (enemy.ranged && dist <= enemy.ranged && hasLineOfSight(enemy, hero)) return [{ x: hero.x, y: hero.y }];
  if ((enemy.charge && dist <= 4) || (enemy.fast && dist <= 2)) return [{ x: hero.x, y: hero.y }];
  return [];
}

function drawTrap(trap) {
  const ctx = ui.ctx, x = trap.x * TILE, y = trap.y * TILE;
  const phase = animationTime * 6 + trap.x * 1.37 + trap.y * 0.91;
  const pulse = 0.5 + Math.sin(phase) * 0.5;
  const age = trap.triggeredAt ? Math.max(0, performance.now() - trap.triggeredAt) : 9999;
  const burst = Math.max(0, 1 - age / 900);
  const active = trap.armed && !trap.sprung;
  const bob = Math.sin(phase * 1.4) * 0.7;
  ctx.save();
  ctx.translate(x, y);

  // Every trap has its own silhouette and material language. No text labels:
  // the player identifies the mechanism from its shape and animation.
  ctx.fillStyle = "#05070899";
  ctx.beginPath(); ctx.ellipse(12, 21, 9, 2.2, 0, 0, Math.PI * 2); ctx.fill();

  if (trap.kind === "spikes") {
    // A cracked stone pressure plate with four retractable iron teeth.
    ctx.fillStyle = "#20282a"; ctx.fillRect(2, 5, 20, 15);
    ctx.fillStyle = "#687174"; ctx.fillRect(3, 6, 18, 2);
    ctx.fillStyle = "#101719"; ctx.fillRect(5, 9, 14, 8);
    ctx.strokeStyle = "#8a9694"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(4, 8); ctx.lineTo(8, 12); ctx.lineTo(6, 17); ctx.moveTo(18, 8); ctx.lineTo(15, 12); ctx.lineTo(18, 18); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const sx = 5 + i * 4.5;
      const rise = trap.sprung ? 8 * burst : active ? 1.5 + pulse * 2 : 0;
      ctx.fillStyle = "#313b40"; ctx.fillRect(sx, 15 - rise, 3, 3 + rise);
      ctx.fillStyle = "#c3d0d2";
      ctx.beginPath(); ctx.moveTo(sx, 15 - rise); ctx.lineTo(sx + 1.5, 5 - rise + (trap.sprung ? 0 : bob)); ctx.lineTo(sx + 3, 15 - rise); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f0f4e8"; ctx.fillRect(sx + 1, 6 - rise + (trap.sprung ? 0 : bob), 1, 2);
    }
    if (active) { ctx.globalAlpha = 0.22 + pulse * 0.2; ctx.fillStyle = "#d4e1e0"; ctx.fillRect(4, 3, 16, 2); }
  } else if (trap.kind === "flame") {
    // Brass floor vents and a recessed furnace throat.
    ctx.fillStyle = "#4b3022"; ctx.fillRect(3, 12, 18, 7);
    ctx.fillStyle = "#b47a3d"; ctx.fillRect(4, 10, 16, 3); ctx.fillRect(5, 18, 14, 2);
    ctx.fillStyle = "#e1b56a"; ctx.fillRect(5, 11, 3, 1); ctx.fillRect(16, 11, 3, 1);
    ctx.fillStyle = "#171a19"; ctx.fillRect(7, 13, 10, 5);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? "#6d5034" : "#d39a51"; ctx.fillRect(7 + i * 3, 13, 1, 5); }
    if (active || burst > 0) {
      const strength = active ? 0.55 + pulse * 0.45 : burst;
      ctx.globalAlpha = strength;
      ctx.fillStyle = "#ed4d20";
      ctx.beginPath(); ctx.moveTo(8, 13); ctx.lineTo(7 + pulse * 2, 7 - pulse * 2); ctx.lineTo(11, 10); ctx.lineTo(13, 3 - pulse * 2); ctx.lineTo(16, 10); ctx.lineTo(18 - pulse, 7); ctx.lineTo(17, 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffb33f";
      ctx.beginPath(); ctx.moveTo(10, 13); ctx.lineTo(11, 8); ctx.lineTo(13, 11); ctx.lineTo(15, 7); ctx.lineTo(16, 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff0a5"; ctx.fillRect(12, 10, 2, 3);
      ctx.globalAlpha = 1;
      for (let i = 0; i < 3; i++) { const rise = (animationTime * 12 + i * 2.7) % 8; ctx.globalAlpha = strength * 0.8; ctx.fillStyle = "#ffce70"; ctx.fillRect(6 + i * 6, 8 - rise, 1, 2); }
      ctx.globalAlpha = 1;
    }
  } else if (trap.kind === "poison") {
    // Broken green glass ampoule leaking a bubbling toxic puddle.
    ctx.fillStyle = "#243b2b"; ctx.beginPath(); ctx.ellipse(12, 17, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#648b3f"; ctx.fillRect(5, 15, 13, 3); ctx.fillRect(7, 13, 10, 2);
    ctx.fillStyle = "#9cce58"; ctx.fillRect(6, 16, 4, 1); ctx.fillRect(13, 15, 4, 1);
    ctx.fillStyle = "#8bc6a0"; ctx.fillRect(8, 6, 7, 8); ctx.fillRect(10, 4, 3, 3);
    ctx.fillStyle = "#c3e5b1"; ctx.fillRect(9, 7, 2, 3);
    ctx.fillStyle = "#3c6b46"; ctx.fillRect(7, 10, 9, 4);
    ctx.fillStyle = "#b2e66b"; ctx.fillRect(8, 12, 3, 2); ctx.fillRect(13, 11, 3, 2);
    for (let i = 0; i < 4; i++) {
      const rise = (animationTime * (active ? 5 : 2.5) + i * 2.1) % 10;
      const bx = 6 + ((i * 5 + Math.floor(phase)) % 13);
      ctx.globalAlpha = (active ? 0.5 : 0.18) + (1 - rise / 10) * (active ? 0.45 : 0.22);
      ctx.strokeStyle = "#b9ed70"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(bx, 13 - rise, 1 + (i % 2), 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (trap.kind === "snare") {
    // A taut rope loop, anchor pegs and a sprung catch mechanism.
    ctx.fillStyle = "#4a3829"; ctx.fillRect(3, 17, 4, 3); ctx.fillRect(17, 17, 4, 3);
    ctx.fillStyle = "#a17a4b"; ctx.fillRect(4, 15, 2, 4); ctx.fillRect(18, 15, 2, 4);
    ctx.strokeStyle = "#513b28"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(12, 13, 7, trap.sprung ? 3 + burst * 4 : 6 + pulse * 0.8, -0.15, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#d0ad78"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(12, 12, 6, trap.sprung ? 2 + burst * 4 : 5 + pulse * 0.8, -0.15, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#8e6942"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(5, 17); ctx.lineTo(10, 11); ctx.lineTo(18, 17); ctx.stroke();
    ctx.fillStyle = "#d6bd8c"; ctx.fillRect(11, 10, 3, 3);
    if (active) { ctx.globalAlpha = 0.2 + pulse * 0.25; ctx.strokeStyle = "#e2c28e"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(12, 12, 9 + pulse * 2, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1; }
  } else {
    // A low tripwire and hanging bronze alarm bell; the wire is the tell.
    ctx.strokeStyle = "#51402c"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(2, 17); ctx.lineTo(22, 8 + bob); ctx.stroke();
    ctx.strokeStyle = "#d4b16a"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(2, 16); ctx.lineTo(22, 7 + bob); ctx.stroke();
    ctx.fillStyle = "#654526"; ctx.fillRect(10, 5, 4, 4);
    ctx.fillStyle = "#c18d42"; ctx.beginPath(); ctx.moveTo(8, 8); ctx.lineTo(16, 8); ctx.lineTo(18, 15); ctx.lineTo(6, 15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f1d28a"; ctx.fillRect(8, 9, 8, 1); ctx.fillRect(11, 15, 2, 2);
    ctx.fillStyle = "#6e4a27"; ctx.fillRect(5, 17, 3, 3); ctx.fillRect(17, 17, 3, 3);
    if (trap.sprung && burst > 0) {
      ctx.globalAlpha = burst; ctx.strokeStyle = "#f6d88b"; ctx.lineWidth = 1;
      for (let i = 0; i < 2; i++) { const r = 5 + (1 - burst) * (9 + i * 4); ctx.beginPath(); ctx.arc(12, 11, r, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke(); }
      ctx.globalAlpha = 1;
    } else if (active) {
      ctx.globalAlpha = 0.25 + pulse * 0.45; ctx.strokeStyle = "#f4d88e"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(12, 11, 7 + pulse * 2, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke(); ctx.globalAlpha = 1;
    }
  }

  // A short, type-independent trigger flash ties the mechanism animation to its effect.
  if (burst > 0) {
    ctx.globalAlpha = burst * 0.75;
    ctx.strokeStyle = trap.kind === "poison" ? "#a9e76a" : trap.kind === "flame" ? "#ff9b49" : trap.kind === "alarm" ? "#f1d58b" : "#d9e4df";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(12, 12, 4 + (1 - burst) * 15, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawMurimWallTile(ctx, px, py, x, y, colors, depth) {
  const biome = currentBiome().id;
  const seed = tileHash(x, y, depth + 71);
  ctx.fillStyle = colors.wallTop;
  ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = colors.wallFace;
  ctx.fillRect(px + 2, py + 3, TILE - 4, TILE - 6);
  ctx.fillStyle = colors.wallLine;
  ctx.fillRect(px + 1, py + 8, TILE - 2, 2);
  ctx.fillRect(px + 1, py + 19, TILE - 2, 2);
  ctx.fillRect(px + 9, py + 4, 2, 5);
  ctx.fillRect(px + 20, py + 11, 2, 8);
  if (biome === "murim_quydong") {
    ctx.fillStyle = "#6e4351";
    ctx.fillRect(px + 4 + Math.floor(seed * 7), py + 5, 4, 2);
    ctx.fillRect(px + 16, py + 15 + Math.floor(seed * 3), 5, 2);
    ctx.fillStyle = "#b75b6d";
    ctx.fillRect(px + 6, py + 13, 2, 2);
    ctx.fillRect(px + 22, py + 5, 2, 2);
  } else if (biome === "murim_tuyet_tinh_coc") {
    ctx.fillStyle = "#8da08a";
    ctx.fillRect(px + 3 + Math.floor(seed * 5), py + 5, 5, 2);
    ctx.fillRect(px + 15, py + 17, 7, 2);
    ctx.fillStyle = "#b7c4a4";
    ctx.fillRect(px + 7, py + 11, 2, 2);
    ctx.fillRect(px + 23, py + 9, 2, 3);
  } else {
    ctx.fillStyle = "#385b3e";
    ctx.fillRect(px + 3, py + 5 + Math.floor(seed * 4), 6, 3);
    ctx.fillRect(px + 17, py + 16, 7, 3);
    ctx.fillStyle = "#9bbd62";
    ctx.fillRect(px + 5, py + 4, 2, 2);
    ctx.fillRect(px + 20, py + 14, 2, 2);
  }
  if (seed > 0.76) {
    ctx.fillStyle = colors.accent;
    ctx.fillRect(px + 12, py + 5, 2, 2);
  }
}

function drawMurimFloorTile(ctx, px, py, x, y, colors, terrain, depth) {
  const biome = currentBiome().id;
  const seed = tileHash(x, y, depth + 19);
  ctx.fillStyle = seed > 0.56 ? colors.floor2 : colors.floor;
  ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = colors.speck;
  const sx = 3 + Math.floor(seed * 17);
  const sy = 3 + Math.floor(tileHash(x, y, depth + 29) * 19);
  ctx.fillRect(px + sx, py + sy, 2, 2);
  ctx.fillRect(px + ((sx + 13) % 23), py + ((sy + 7) % 22), 1, 2);
  if (biome === "murim_quydong") {
    ctx.fillStyle = "#241c29";
    ctx.fillRect(px + 3, py + 4, 8, 2);
    ctx.fillRect(px + 15, py + 17, 9, 2);
    ctx.fillStyle = "#85505b";
    ctx.fillRect(px + 6, py + 7, 2, 2);
    ctx.fillRect(px + 18, py + 11, 3, 2);
    if (seed > 0.72) {
      ctx.fillStyle = "#d17a86";
      ctx.fillRect(px + 12, py + 4, 2, 2);
    }
  } else if (biome === "murim_tuyet_tinh_coc") {
    ctx.fillStyle = "#3f604c";
    ctx.fillRect(px + 4, py + 16, 3, 5);
    ctx.fillRect(px + 8, py + 12, 2, 7);
    ctx.fillStyle = "#a8bd8c";
    ctx.fillRect(px + 5, py + 14, 2, 2);
    ctx.fillRect(px + 10, py + 11, 2, 2);
    ctx.fillStyle = "#d0c9a0";
    ctx.fillRect(px + 17, py + 5, 3, 2);
  } else {
    ctx.fillStyle = "#294b35";
    ctx.fillRect(px + 2, py + 17, 11, 3);
    ctx.fillRect(px + 15, py + 5, 9, 2);
    ctx.fillStyle = "#77a64f";
    ctx.fillRect(px + 5, py + 14, 2, 3);
    ctx.fillRect(px + 17, py + 8, 2, 3);
    if (seed > 0.8) {
      ctx.fillStyle = "#d5d46f";
      ctx.fillRect(px + 21, py + 18, 2, 2);
    }
  }
  if (terrain === "~") {
    ctx.fillStyle = "#75b8b0";
    ctx.fillRect(px + 4, py + 8, 7, 2);
    ctx.fillRect(px + 14, py + 16, 8, 2);
  }
  if (terrain === "^") {
    ctx.fillStyle = "#d75c3d";
    ctx.fillRect(px + 5, py + 13, 4, 5);
    ctx.fillRect(px + 13, py + 8, 4, 10);
    ctx.fillStyle = "#ffd078";
    ctx.fillRect(px + 6, py + 10, 2, 3);
    ctx.fillRect(px + 14, py + 5, 2, 4);
  }
}

function drawMap() {
  if (!currentFloor) return;
  const ctx = ui.ctx;
  const colors = currentBiome().colors;
  const depth = floorDepth();
  ctx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
  const cameraZoom = CAMERA_SCALE + Math.max(0, Number(settings.zoom) - 6) * 0.075;
  const cameraProgress = Math.min(1, Math.max(0, (performance.now() - hero.moveAt) / 180));
  const cameraX = hero.moveFrom.x + (hero.x - hero.moveFrom.x) * cameraProgress;
  const cameraY = hero.moveFrom.y + (hero.y - hero.moveFrom.y) * cameraProgress;
  ctx.save();
  ctx.translate(
    ui.canvas.width / 2 - (cameraX * TILE + TILE / 2) * cameraZoom,
    ui.canvas.height / 2 - (cameraY * TILE + TILE / 2) * cameraZoom
  );
  ctx.scale(cameraZoom, cameraZoom);
  for (let y = 0; y < MAP_HEIGHT; y++) {
    for (let x = 0; x < MAP_WIDTH; x++) {
      const px = x * TILE, py = y * TILE;
      const key = `${x},${y}`;
      const visible = isVisible(x, y);
      // The render pass must never paint a currently visible tile as unexplored.
      if (visible) currentFloor.explored.add(key);
      const explored = currentFloor.explored.has(key) || revealMap;
      if (!explored) {
        ctx.fillStyle = "#08090b";
        ctx.fillRect(px, py, TILE, TILE);
        continue;
      }
      const wall = currentFloor.grid[y][x] === "#";
      if (wall && currentBiome().id.startsWith("murim_")) {
        drawMurimWallTile(ctx, px, py, x, y, colors, depth);
      } else if (wall) {
        ctx.fillStyle = colors.wallTop;
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = colors.wallFace;
        ctx.fillRect(px + 1, py + 4, TILE - 2, TILE - 6);
        ctx.fillStyle = colors.wallLine;
        ctx.fillRect(px + 2, py + 13, TILE - 4, 2);
        ctx.fillRect(px + 11, py + 5, 2, 8);
        ctx.fillRect(px + 22, py + 15, 2, 11);
        if (tileHash(x, y, depth) > 0.79) {
          ctx.fillStyle = colors.wallMoss;
          ctx.fillRect(px + 4, py + 5, 5, 2);
        }
        if (currentBiome().id === "desert") {
          // Sandstone courses give tomb walls a carved-block silhouette.
          ctx.fillStyle = "#d5a66a";
          ctx.fillRect(px + 3, py + 8, 18, 1);
          ctx.fillRect(px + 7, py + 16, 14, 1);
          ctx.fillStyle = "#8d633b";
          ctx.fillRect(px + 4, py + 18, 2, 2);
        } else if (currentBiome().id === "library") {
          // Book spines embedded in the dark archive walls.
          const shelfY = py + 7;
          ctx.fillStyle = "#24140f";
          ctx.fillRect(px + 3, shelfY + 9, 19, 3);
          ctx.fillStyle = "#9b3945";
          ctx.fillRect(px + 5, shelfY, 3, 9);
          ctx.fillStyle = "#d0ad58";
          ctx.fillRect(px + 9, shelfY + 1, 3, 8);
          ctx.fillStyle = "#526d78";
          ctx.fillRect(px + 13, shelfY, 3, 9);
          ctx.fillStyle = "#6d8b55";
          ctx.fillRect(px + 17, shelfY + 2, 3, 7);
        } else if (currentBiome().id === "hell") {
          // Fine glowing fissures in the basalt.
          ctx.strokeStyle = "#d94a2f";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px + 6, py + 6);
          ctx.lineTo(px + 10, py + 11);
          ctx.lineTo(px + 8, py + 16);
          ctx.moveTo(px + 10, py + 11);
          ctx.lineTo(px + 16, py + 13);
          ctx.stroke();
        }
      } else {
        const terrain = currentFloor.grid[y][x];
        if (currentBiome().id.startsWith("murim_")) {
          drawMurimFloorTile(ctx, px, py, x, y, colors, terrain, depth);
        } else {
          ctx.fillStyle = terrain === "^" ? "#d95737" : terrain === "~" ? "#3d8793" : tileHash(x, y, depth) > 0.53 ? colors.floor2 : colors.floor;
          ctx.fillRect(px, py, TILE, TILE);
        }
        if (terrain === "d") {
          ctx.fillStyle = "#463126"; ctx.fillRect(px + 5, py + 3, 14, 19);
          ctx.fillStyle = "#9b7046"; ctx.fillRect(px + 7, py + 5, 10, 16);
          ctx.fillStyle = "#e4c17b"; ctx.fillRect(px + 14, py + 12, 2, 2);
          ctx.fillStyle = "#30251d"; ctx.fillRect(px + 4, py + 2, 16, 2);
        }
        if (terrain === "~") {
          ctx.fillStyle = "#9ce3d6";
          const ripple = Math.sin(animationTime * 4 + x + y) * 2;
          ctx.fillRect(px + 5 + ripple, py + 7, 5, 2);
          ctx.fillRect(px + 13 - ripple, py + 16, 7, 2);
        }
        if (terrain === "s") {
          // Wind-carved dune striations; decorative and fully walkable.
          ctx.strokeStyle = "#a77a43";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(px + 2, py + 8 + (x % 3));
          ctx.quadraticCurveTo(px + 11, py + 3, px + 22, py + 9 + (y % 3));
          ctx.moveTo(px + 1, py + 17 - (y % 3));
          ctx.quadraticCurveTo(px + 12, py + 12, px + 23, py + 18 - (x % 3));
          ctx.stroke();
          ctx.fillStyle = "#e7c58b";
          ctx.fillRect(px + 5 + (x % 7), py + 5 + (y % 5), 2, 1);
        }
        if (terrain === "b") {
          // Library inlay: worn parquet with illuminated book-spine colors.
          ctx.fillStyle = "#38251f";
          ctx.fillRect(px + 3, py + 3, 18, 18);
          ctx.strokeStyle = "#9a7047";
          ctx.lineWidth = 1;
          ctx.strokeRect(px + 5.5, py + 5.5, 13, 13);
          ctx.fillStyle = "#8e3545";
          ctx.fillRect(px + 7, py + 7, 3, 10);
          ctx.fillStyle = "#d0ad58";
          ctx.fillRect(px + 11, py + 7, 3, 10);
          ctx.fillStyle = "#526d78";
          ctx.fillRect(px + 15, py + 7, 2, 10);
          ctx.fillStyle = "#d6b77b";
          ctx.fillRect(px + 7, py + 6, 10, 1);
        }
        if (terrain === "g") {
          ctx.fillStyle = "#21482a";
          ctx.fillRect(px + 3, py + 13, 18, 8);
          ctx.fillStyle = "#75bd45";
          const sway = Math.sin(animationTime * 5 + x * 2 + y) * 2;
          ctx.fillRect(px + 5 + sway, py + 5, 3, 12);
          ctx.fillRect(px + 11 - sway, py + 3, 3, 14);
          ctx.fillRect(px + 16 + sway, py + 6, 3, 11);
          ctx.fillStyle = "#b4e56a";
          ctx.fillRect(px + 6 + sway, py + 6, 2, 3);
          ctx.fillRect(px + 12 - sway, py + 4, 2, 3);
        }
        if (terrain === "^") {
          const flame = Math.sin(animationTime * 15 + x * 1.7 + y) * 2;
          ctx.fillStyle = "#8f321f"; ctx.fillRect(px + 2, py + 17, 20, 4);
          ctx.fillStyle = "#ed5b25";
          ctx.fillRect(px + 3, py + 12 - flame, 5, 7 + flame);
          ctx.fillRect(px + 11, py + 8 + flame, 5, 10 - flame);
          ctx.fillRect(px + 17, py + 13 - flame, 3, 6 + flame);
          ctx.fillStyle = "#ffb447";
          ctx.fillRect(px + 5, py + 9 - flame, 3, 5);
          ctx.fillRect(px + 12, py + 5 + flame, 3, 6);
          ctx.fillStyle = "#fff0a0";
          ctx.fillRect(px + 7, py + 12, 2, 3);
          ctx.fillRect(px + 13, py + 10, 2, 3);
          ctx.fillStyle = "#ffd26a";
          const spark = Math.floor((animationTime * 9 + x * 3 + y * 5) % 7);
          ctx.fillRect(px + 4 + spark * 2, py + 5 - spark % 3, 1, 2);
        }
        ctx.fillStyle = colors.speck;
        const variation = tileHash(x, y, depth + 11);
        if (variation > 0.7) ctx.fillRect(px + 4 + Math.floor(variation * 12), py + 6 + Math.floor(variation * 15), 2, 2);
        if (tileHash(x, y, depth + 31) > 0.94) {
          ctx.fillStyle = colors.flower;
          ctx.fillRect(px + 22, py + 8, 2, 2);
        }
        if (currentBiome().colors.shelves && tileHash(x, y, depth + 7) > 0.91) {
          ctx.fillStyle = colors.wallFace;
          ctx.fillRect(px + 5, py + 4, 21, 4);
          ctx.fillStyle = colors.flower2;
          ctx.fillRect(px + 7, py + 5, 3, 2);
          ctx.fillRect(px + 16, py + 5, 4, 2);
        }
      }
      ctx.strokeStyle = "#00000016";
      ctx.strokeRect(px + .5, py + .5, TILE, TILE);
      if (!visible) {
        ctx.fillStyle = "#050608a8";
        ctx.fillRect(px, py, TILE, TILE);
      } else {
        ctx.fillStyle = "#08090d35";
        ctx.fillRect(px, py, TILE, TILE);
      }
    }
  }

  for (const [key, turns] of Object.entries(currentFloor.poisonTiles || {})) {
    const [x, y] = key.split(",").map(Number);
    if (!isVisible(x, y) || turns <= 0) continue;
    const px = x * TILE, py = y * TILE;
    const pulse = 0.55 + Math.sin(animationTime * 7 + x * 1.7 + y) * 0.18;
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.fillStyle = "#5d9b3b";
    ctx.fillRect(px + 3, py + 13, 7, 4);
    ctx.fillRect(px + 11, py + 9, 8, 5);
    ctx.fillStyle = "#a8e85b";
    ctx.fillRect(px + 5 + Math.sin(animationTime * 3 + x) * 2, py + 8, 3, 3);
    ctx.fillRect(px + 14 + Math.cos(animationTime * 4 + y) * 2, py + 5, 2, 3);
    ctx.fillStyle = "#d9ff91";
    ctx.fillRect(px + 9, py + 12, 2, 2);
    ctx.restore();
  }

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const light of currentFloor.lights) {
    if (light.lit === false || !isVisible(light.x, light.y)) continue;
    const flicker = 0.9 + Math.sin(animationTime * 13 + light.x + light.y * 2) * 0.1;
    const color = light.kind === "crystal" ? "rgba(80,205,255,ALPHA)" : "rgba(255,144,61,ALPHA)";
    drawGlow(light.x, light.y, light.radius * flicker, color, flicker);
  }
  drawGlow(hero.x, hero.y, hero.hidden ? 1.6 : 2.7, hero.hidden ? "rgba(113,200,97,ALPHA)" : "rgba(255,185,109,ALPHA)", 0.85);
  ctx.restore();
  for (const light of currentFloor.lights) {
    if (isVisible(light.mountX ?? light.x, light.mountY ?? light.y) || isVisible(light.x, light.y)) drawLightFixture(light);
  }

  for (const trap of currentFloor.traps || []) {
    if (!trap.revealed && !revealMap) continue;
    drawTrap(trap);
  }
  const events = currentFloor.events;
  if (currentFloor.upStair && (revealMap || isVisible(currentFloor.upStair.x, currentFloor.upStair.y))) {
    ctx.save();
    ctx.fillStyle = "#9fd5ff";
    ctx.font = "bold 18px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("↑", currentFloor.upStair.x * TILE + TILE / 2, currentFloor.upStair.y * TILE + TILE / 2);
    ctx.restore();
  }
  for (const event of events) {
    if (!event.hidden && (revealMap || isVisible(event.x, event.y))) {
      const sprite = isChestEvent(event) ? chestSpriteFor(event, event.opened) : (event.sprite || EVENT_INFO[event.id].sprite);
      ctx.save();
      if (event.exhausted) ctx.globalAlpha = 0.5;
      if (event.id === "spring" || event.id === "statue" || event.id === "sacrifice") {
        drawSprite(sprite, event.x * TILE - TILE / 2 + 2, event.y * TILE - TILE / 2 + 1, TILE * 2 - 4);
      } else drawSprite(sprite, event.x * TILE + 2, event.y * TILE + 1, TILE - 4);
      ctx.restore();
      if (event.exhausted) {
        ctx.fillStyle = "#d4d4d4";
        ctx.fillRect(event.x * TILE + TILE - 7, event.y * TILE + 2, 5, 5);
        ctx.fillStyle = "#35443c";
        ctx.fillRect(event.x * TILE + TILE - 6, event.y * TILE + 4, 2, 2);
      }
    }
  }
  for (const key of currentFloor.chasmTiles || []) {
    const [x,y]=key.split(",").map(Number);
    if (revealMap || isVisible(x,y)) {
      const px=x*TILE,py=y*TILE;
      ctx.fillStyle="#101a2b";ctx.fillRect(px,py,TILE,TILE);
      ctx.fillStyle="#283b57";ctx.fillRect(px+3,py+4,5,2);ctx.fillRect(px+14,py+13,6,2);
      ctx.strokeStyle="#587da5";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px+2,py+18);ctx.lineTo(px+9,py+13);ctx.lineTo(px+15,py+19);ctx.stroke();
    }
  }
  for (const key of currentFloor.poisonRoomTiles || []) {
    const [x,y]=key.split(",").map(Number);
    if (revealMap || isVisible(x,y)) {
      const pulse=(Math.sin(animationTime*3+x*0.7+y)*0.5+0.5);
      ctx.fillStyle=`rgba(112,190,66,${0.12+pulse*0.12})`;ctx.fillRect(x*TILE+1,y*TILE+1,TILE-2,TILE-2);
      ctx.fillStyle="rgba(170,230,95,.55)";ctx.fillRect(x*TILE+5,y*TILE+7,3,3);ctx.fillRect(x*TILE+15,y*TILE+14,4,4);
    }
  }
  for (const [key,wall] of Object.entries(currentFloor.fireWallTiles || {})) {
    if (!wall.active) continue;
    const [x,y]=key.split(",").map(Number);
    if (!revealMap && !isVisible(x,y)) continue;
    const px=x*TILE,py=y*TILE,pulse=Math.sin(animationTime*13+x+y)*2;
    ctx.fillStyle="#a52e20";ctx.fillRect(px+3,py+2,18,20);
    ctx.fillStyle="#ff6b2f";ctx.fillRect(px+5,py+4+pulse,5,15);
    ctx.fillStyle="#ffd36b";ctx.fillRect(px+12,py+2-pulse,5,17);
    ctx.fillStyle="#fff0a6";ctx.fillRect(px+9,py+7,3,7);
  }
  for (const room of currentFloor.specialRooms || []) {
    if (room.type !== "tripleSeals") continue;
    for (const tile of room.triggerTiles || []) {
      if (!revealMap && !isVisible(tile.x, tile.y)) continue;
      const active = (room.activatedTiles || []).some(point => point.x === tile.x && point.y === tile.y);
      const sx = tile.x * TILE + TILE / 2, sy = tile.y * TILE + TILE / 2;
      ctx.fillStyle = active ? "#d9c7ff" : "#735da8";
      ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#e7dcff"; ctx.lineWidth = 1; ctx.strokeRect(sx - 7, sy - 7, 14, 14);
    }
  }
  for (const portal of currentFloor.portals || []) {
    if (portal.used || (!revealMap && !isVisible(portal.x,portal.y))) continue;
    const px=portal.x*TILE+TILE/2,py=portal.y*TILE+TILE/2,pulse=Math.sin(animationTime*5)*2;
    ctx.save();ctx.translate(px,py);ctx.strokeStyle="#b59aff";ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(0,0,7+pulse,10+pulse,0,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle="#e6d8ff";ctx.beginPath();ctx.ellipse(0,0,3,7,0,0,Math.PI*2);ctx.stroke();ctx.restore();
  }
  for (const drop of currentFloor.loot) {
    if (revealMap || isVisible(drop.x, drop.y)) drawLootDrop(drop);
  }
  if (currentFloor.explored.has(`${EXIT.x},${EXIT.y}`) || revealMap) {
    drawSprite("gold", EXIT.x * TILE + 1, EXIT.y * TILE + 1, TILE - 2);
  }
  const deathDuration = RPGCombatAnimation.ANIMATION_CONFIGS.death.frameCount *
    RPGCombatAnimation.ANIMATION_CONFIGS.death.frameDuration;
  currentFloor.deaths = currentFloor.deaths.filter(death => performance.now() - death.diedAt < deathDuration);
  for (const death of currentFloor.deaths) {
    if (revealMap || isVisible(death.x, death.y)) drawDyingMonster(death);
  }
  for (const enemy of currentFloor.enemies) {
    if (enemy.hp <= 0 || (!revealMap && !isVisible(enemy.x, enemy.y))) continue;
    const tiles = enemy.bossPending?.tiles || enemyTelegraphTiles(enemy);
    if (!tiles.length) continue;
    const pulse = 0.16 + (Math.sin(animationTime * 12 + enemy.animationSeed) + 1) * 0.11;
    ctx.fillStyle = (enemy.boss || enemy.miniBoss) ? `rgba(255, 190, 62, ${pulse})` : `rgba(255, 48, 48, ${pulse})`;
    ctx.strokeStyle = (enemy.boss || enemy.miniBoss) ? "#ffe08a" : "#ff8585";
    ctx.lineWidth = (enemy.boss || enemy.miniBoss) ? 2.4 : 1.6;
    for (const tile of tiles) {
      ctx.fillRect(tile.x * TILE + 2, tile.y * TILE + 2, TILE - 4, TILE - 4);
      ctx.strokeRect(tile.x * TILE + 2, tile.y * TILE + 2, TILE - 4, TILE - 4);
    }
    if (!enemy.boss && !enemy.miniBoss && enemy.ranged && distance(enemy, hero) > 1) {
      ctx.save(); ctx.setLineDash([3, 4]);
      ctx.strokeStyle = `rgba(255, 90, 90, ${pulse + 0.12})`; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(enemy.x * TILE + TILE / 2, enemy.y * TILE + TILE / 2);
      ctx.lineTo(hero.x * TILE + TILE / 2, hero.y * TILE + TILE / 2);
      ctx.stroke(); ctx.restore();
    }
  }
  drawCombatTargetPreview();
  for (const enemy of currentFloor.enemies) {
    if (enemy.hp <= 0 || (!revealMap && !isVisible(enemy.x, enemy.y))) continue;
    const size = enemy.boss ? TILE + 10 : enemy.miniBoss ? TILE + 4 : TILE - 3;
    const offset = (TILE - size) / 2;
    const position = monsterPosition(enemy);
    drawEnemy(enemy, position.x * TILE + offset, position.y * TILE + offset, size);
    if (settings.enemyHealth && enemy.hp < enemy.maxHp) {
      ctx.fillStyle = "#281b20";
      ctx.fillRect(position.x * TILE + 5, position.y * TILE + 2, 22, 3);
      ctx.fillStyle = "#eb776b";
      ctx.fillRect(position.x * TILE + 5, position.y * TILE + 2, 22 * Math.max(0, enemy.hp / enemy.maxHp), 3);
    }

  }
  if (hero.mercenary && isVisible(hero.mercenary.x, hero.mercenary.y)) {
    drawSprite(hero.mercenary.sprite, hero.mercenary.x * TILE + 2, hero.mercenary.y * TILE + 1, TILE - 4, hero.mercenary.x < hero.x);
  }
  ctx.save();
  if (hero.hidden) ctx.globalAlpha = 0.38 + Math.sin(animationTime * 5) * 0.08;
  drawHero(cameraX * TILE + 1, cameraY * TILE, TILE - 2);

  if (hero.hidden) {
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = "#baf18b";
    ctx.font = "bold 12px monospace";
    ctx.fillText("✦", hero.x * TILE + TILE / 2, hero.y * TILE - 4);
  }
  if(searchMode){ctx.save();ctx.globalAlpha=searchPerformed?.34:.22+Math.sin(animationTime*8)*.07;ctx.fillStyle=searchPerformed?"#42d6ff":"#35cfff";ctx.strokeStyle="#8cecff";ctx.lineWidth=2;for(const cell of searchCells()){const tx=hero.x+cell.x,ty=hero.y+cell.y;ctx.fillRect(tx*TILE+1,ty*TILE+1,TILE-2,TILE-2);ctx.strokeRect(tx*TILE+1.5,ty*TILE+1.5,TILE-3,TILE-3);}ctx.restore();}
  ctx.restore();
  for (const floating of damageFloats) {
    if (floating.age > 650) continue;
    ui.ctx.fillStyle = floating.heal ? "#89e7a0" : floating.critical ? "#ffe28a" : "#f4d8c8";
    ui.ctx.font = `${floating.critical ? "bold " : ""}12px monospace`;
    ui.ctx.textAlign = "center";
    ui.ctx.fillText(floating.critical ? `${floating.text}!` : floating.text,
      floating.x * TILE + TILE / 2, floating.y * TILE - floating.age * 0.018);
  }
  damageFloats = damageFloats.filter(floating => floating.age <= 650);
  for (const effect of RPGCombatAnimation.snapshot()) drawCombatEffect(effect);
  ctx.restore();
  drawMiniMap();
  drawLootNotifications();
  if (typeof window !== "undefined" && typeof window.updateMurimBossHud === "function") window.updateMurimBossHud();
}

function drawLootDrop(drop) {
  const ctx = ui.ctx;
  const color = drop.mystery ? "#aeb5bd" : rarityColor(drop.item.rarity);
  const x = drop.x * TILE, y = drop.y * TILE;
  const bob = Math.sin(animationTime * 4 + drop.seed) * 1.5;
  const centerX = x + TILE / 2, centerY = y + TILE / 2 + bob;
  ctx.save();
  ctx.globalAlpha = 0.35 + Math.sin(animationTime * 5 + drop.seed) * 0.08;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(centerX, y + TILE - 4, 8, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#08090899";
  ctx.fillRect(x + 7, y + 22, 18, 5);
  ctx.drawImage(drop.model, x + 6, y + 4 + bob, 20, 20);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = !drop.mystery && drop.item.rarity === "mythic" ? 2 : 1;
  ctx.strokeRect(x + 5.5, y + 3.5 + bob, 21, 21);
  if (!drop.mystery && (drop.item.rarity === "legend" || drop.item.rarity === "mythic")) {
    ctx.fillStyle = drop.item.rarity === "mythic" ? "#fff0a8" : "#ffd58a";
    const spark = Math.sin(animationTime * 9 + drop.seed) > 0;
    if (spark) {
      ctx.fillRect(x + 3, y + 6 + bob, 2, 2);
      ctx.fillRect(x + 27, y + 19 + bob, 2, 2);
    }
  }
  ctx.restore();
}

function drawLootNotifications() {
  const ctx = ui.ctx;
  lootNotifications = lootNotifications.filter(notification => notification.age < 1700);
  for (let index = 0; index < lootNotifications.length; index++) {
    const notification = lootNotifications[index];
    const elapsed = notification.age;
    const alpha = Math.min(1, (1700 - elapsed) / 300);
    const y = 12 + index * 23;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#111713e8";
    ctx.fillRect(10, y, Math.min(ui.canvas.width - 20, 240), 19);
    ctx.strokeStyle = rarityColor(notification.rarity);
    ctx.strokeRect(10.5, y + .5, Math.min(ui.canvas.width - 21, 239), 18);
    ctx.fillStyle = rarityColor(notification.rarity);
    ctx.font = "8px monospace";
    ctx.textAlign = "left";
    ctx.fillText(notification.text.slice(0, 42), 16, y + 13, 226);
    ctx.restore();
  }
}

function drawMurimPixelEffect(effect) {
  const ctx = ui.ctx;
  const progress = Math.max(0, Math.min(1, effect.progress || 0));
  const cx = effect.x * TILE + TILE / 2;
  const cy = effect.y * TILE + TILE / 2;
  if (effect.artId && window.RPGMurimArt?.draw(ctx, effect, cx, cy, TILE)) return;
  const style = String(effect.bossStyle || effect.type || "").toLowerCase();
  const base = effect.color || "#e7d7ad";
  const radius = 5 + progress * (style.includes("boss") ? 27 : 19);
  const alpha = 1 - progress;
  const pixel = (x, y, size, color = base) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), size, size);
  };
  ctx.save();
  ctx.globalAlpha = alpha;
  if (style.includes("fire") || style.includes("ember") || style.includes("inferno") || style.includes("meteor")) {
    for (let i = 0; i < 11; i++) {
      const x = cx + Math.sin(i * 2.4 + progress * 4) * radius * (0.35 + (i % 3) * 0.18);
      const y = cy + Math.cos(i * 1.7 + progress * 3) * radius * (0.3 + (i % 4) * 0.12);
      pixel(x, y, i % 3 === 0 ? 4 : 3, i % 2 ? "#ffb24e" : "#e85b39");
      if (i % 3 === 0) pixel(x + 3, y - 4, 2, "#ffe08a");
    }
  } else if (style.includes("ice") || style.includes("frost") || style.includes("dragon")) {
    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI * 2 / 9 + progress * 0.35;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius * 0.7;
      pixel(x, y, i % 2 ? 3 : 4, i % 2 ? "#8bd9ee" : "#d8f6ff");
    }
  } else if (style.includes("poison") || style.includes("root") || style.includes("thorn") || style.includes("bloom")) {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI * 2 / 12;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius * 0.68;
      pixel(x, y, i % 3 === 0 ? 4 : 2, i % 2 ? "#8fca4e" : "#c6e76b");
    }
    pixel(cx - 2, cy - 2, 5, "#d9f08a");
  } else if (style.includes("shadow") || style.includes("soul") || style.includes("demon") || style.includes("void") || style.includes("rune")) {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI * 2 / 10 - progress * 0.5;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius * 0.72;
      pixel(x, y, i % 2 ? 3 : 5, i % 2 ? "#9b6dbd" : "#d45b78");
    }
    pixel(cx - 3, cy - 3, 6, "#f1a0a9");
  } else if (style.includes("slash") || style.includes("wind") || style.includes("arrow") || style.includes("lance") || style.includes("line")) {
    for (let i = 0; i < 9; i++) {
      const step = i * 3;
      pixel(cx - radius * 0.55 + step, cy + radius * 0.35 - step * 0.65, i % 3 === 0 ? 4 : 2, base);
    }
    pixel(cx + radius * 0.35, cy - radius * 0.28, 4, "#fff0c2");
  } else {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI * 2 / 12 + progress * 0.25;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius * 0.7;
      pixel(x, y, i % 3 === 0 ? 4 : 2, base);
    }
    pixel(cx - 3, cy - 3, 6, "#fff0c2");
  }
  ctx.restore();
}

function drawCombatEffect(effect) {
  if (currentBiome().id.startsWith("murim_")) {
    drawMurimPixelEffect(effect);
    return;
  }
  const ctx = ui.ctx;
  const progress = effect.progress;
  const centerX = effect.x * TILE + TILE / 2;
  const centerY = effect.y * TILE + TILE / 2;
  const radius = 4 + progress * (effect.type === "impact" ? 22 : 15);
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  ctx.strokeStyle = effect.color;
  ctx.fillStyle = effect.color;
  ctx.lineWidth = Math.max(1, 3 * (1 - progress));
  if (effect.type === "boss-skill") {
    const style = effect.bossStyle || "";
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(progress * (style.includes("cyclone") || style.includes("spiral") || style.includes("vortex") ? Math.PI * 1.5 : 0.18));
    const r = radius * (0.55 + progress * 0.45);
    const shard = (angle, length = r) => {
      ctx.save(); ctx.rotate(angle); ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(0, -length); ctx.lineTo(2, 0); ctx.closePath(); ctx.fill(); ctx.restore();
    };
    if (style.includes("root")) {
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-4, -r * 0.35); ctx.lineTo(2, -r * 0.7); ctx.lineTo(-3, -r); ctx.stroke(); ctx.restore(); }
      ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2); ctx.stroke();
    } else if ((style.includes("thorn") || style.includes("blade") || style.includes("crescent")) && !style.includes("dune") && !style.includes("ember")) {
      for (let i = 0; i < 7; i++) shard(-1.1 + i * 0.36, r * (0.72 + (i % 2) * 0.16));
      ctx.beginPath(); ctx.arc(0, 0, r * 0.6, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    } else if (style.includes("seed") || style.includes("scarab") || style.includes("swarm")) {
      for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9; const x = Math.cos(a) * r * 0.72, y = Math.sin(a) * r * 0.72; ctx.beginPath(); ctx.ellipse(x, y, 2.5, 4, a, 0, Math.PI * 2); ctx.fill(); }
      ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2); ctx.stroke();
    } else if (style.includes("vine") || style.includes("chain")) {
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(0, 0, r * (0.35 + i * 0.22), r * (0.22 + i * 0.18), i * 0.8, 0, Math.PI * 1.65); ctx.stroke(); }
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.fillRect(Math.cos(a) * r * 0.72 - 2, Math.sin(a) * r * 0.72 - 2, 4, 4); }
    } else if (style.includes("ancient") || style.includes("infernal")) {
      for (let i = 1; i <= 3; i++) { ctx.beginPath(); ctx.arc(0, 0, r * i / 3, 0, Math.PI * 2); ctx.stroke(); }
      for (let i = 0; i < 8; i++) shard(i * Math.PI / 4, r * 0.9);
    } else if ((style.includes("dune") || style.includes("sand")) && !style.includes("dune-blade")) {
      ctx.beginPath(); ctx.arc(0, 0, r * 0.8, -1.2 + progress, 1.5 + progress); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.48, 1.7 + progress, 4.3 + progress); ctx.stroke();
      for (let i = 0; i < 5; i++) ctx.fillRect(-r * 0.75 + i * r * 0.35, Math.sin(i * 2 + progress * 5) * r * 0.35, 3, 3);
    } else if (style.includes("sun") || style.includes("lance")) {
      for (let i = 0; i < 12; i++) shard(i * Math.PI / 6, r * (i % 2 ? 0.75 : 1));
      ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.stroke();
    } else if (style.includes("tomb") || style.includes("wave")) {
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(0, 0, r * (0.4 + i * 0.22), r * (0.2 + i * 0.17), 0, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillRect(-r * 0.16, -r * 0.48, r * 0.32, r * 0.96);
    } else if ((style.includes("royal") || style.includes("rune") || style.includes("binding") || style.includes("void")) && !style.includes("rune-prism")) {
      ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r * 0.72, 0); ctx.lineTo(0, r); ctx.lineTo(-r * 0.72, 0); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 4; i++) { ctx.fillRect(-2 + (i % 2) * 4, -r * 0.65 + i * r * 0.42, 4, 4); }
    } else if ((style.includes("ink") || style.includes("flood")) && !style.includes("ink-flood")) {
      for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, 3 + (i % 2) * 2, 0, Math.PI * 2); ctx.fill(); }
      ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill();
    } else if (style.includes("page") || style.includes("cyclone") || style.includes("quill")) {
      for (let i = 0; i < 5; i++) { ctx.save(); ctx.rotate(i * Math.PI * 0.4); ctx.fillRect(-3, -r * 0.85, 6, r * 0.42); ctx.strokeRect(-3, -r * 0.85, 6, r * 0.42); ctx.restore(); }
      ctx.beginPath(); ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2); ctx.stroke();
    } else if ((style.includes("ember") || style.includes("meteor")) && !style.includes("hell-meteor")) {
      for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate(-0.8 + i * 0.22); ctx.fillRect(-2, -r * (0.35 + (i % 3) * 0.15), 4, r * 0.42); ctx.restore(); }
      ctx.beginPath(); ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2); ctx.fill();
    } else if (style.includes("rune-prism")) {
      for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*Math.PI/4+progress*0.4);ctx.strokeRect(-r*0.42,-r*0.42,r*0.84,r*0.84);ctx.restore();}
      ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r*0.55,0);ctx.lineTo(0,r);ctx.lineTo(-r*0.55,0);ctx.closePath();ctx.stroke();
    } else if (style.includes("ink-flood")) {
      for(let i=0;i<8;i++){const a=i*Math.PI/4+progress*2;const x=Math.cos(a)*r*0.62,y=Math.sin(a)*r*0.62;ctx.beginPath();ctx.arc(x,y,2.5+(i%3),0,Math.PI*2);ctx.fill();}
      ctx.beginPath();ctx.arc(0,0,r*(0.25+progress*0.35),0,Math.PI*2);ctx.fill();
      ctx.strokeStyle="#d7faff";ctx.beginPath();ctx.arc(0,0,r*0.72,progress*3,progress*3+Math.PI*1.5);ctx.stroke();
    } else if (style.includes("lava-surge")) {
      ctx.beginPath();ctx.moveTo(-r,-r*0.55);ctx.lineTo(-r*0.5,r*0.25);ctx.lineTo(0,-r*0.12);ctx.lineTo(r*0.45,r*0.5);ctx.lineTo(r,-r*0.2);ctx.stroke();
      for(let i=0;i<7;i++){const x=-r*0.8+i*r*0.26;ctx.fillRect(x,Math.sin(i+progress*8)*r*0.45,3,5);}
      ctx.strokeStyle="#fff1b2";ctx.lineWidth=2;ctx.stroke();
    } else if (style.includes("hell-meteor")) {
      ctx.save();ctx.rotate(-0.8+progress*0.3);ctx.fillRect(-r*0.16,-r*0.95,r*0.32,r*0.75);ctx.fillRect(-r*0.34,-r*0.45,r*0.68,r*0.35);ctx.restore();
      for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(Math.cos(i)*r*0.5,Math.sin(i*1.7)*r*0.55,2,0,Math.PI*2);ctx.fill();}
    } else if (style.includes("dune-blade")) {
      ctx.beginPath();ctx.moveTo(-r,-r*0.25);ctx.quadraticCurveTo(0,-r*1.1,r,r*0.2);ctx.quadraticCurveTo(0,r*0.65,-r,-r*0.25);ctx.stroke();
      ctx.beginPath();ctx.moveTo(-r*0.7,r*0.5);ctx.lineTo(r*0.7,-r*0.5);ctx.stroke();
    } else if (style.includes("lava") || style.includes("fissure")) {
      ctx.beginPath(); ctx.moveTo(-r, -r * 0.35); ctx.lineTo(-r * 0.45, r * 0.1); ctx.lineTo(-r * 0.15, -r * 0.12); ctx.lineTo(r * 0.25, r * 0.42); ctx.lineTo(r * 0.5, -r * 0.08); ctx.lineTo(r, r * 0.3); ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = "#fff0b0"; ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  } else if (effect.type === "projectile") {
    const fromX = Number.isFinite(effect.fromX) ? effect.fromX * TILE + TILE / 2 : centerX;
    const fromY = Number.isFinite(effect.fromY) ? effect.fromY * TILE + TILE / 2 : centerY;
    const toX = Number.isFinite(effect.toX) ? effect.toX * TILE + TILE / 2 : centerX;
    const toY = Number.isFinite(effect.toY) ? effect.toY * TILE + TILE / 2 : centerY;
    const projectileX = fromX + (toX - fromX) * progress;
    const projectileY = fromY + (toY - fromY) * progress;
    const angle = Math.atan2(toY - fromY, toX - fromX);
    ctx.save();
    ctx.translate(projectileX, projectileY);
    ctx.rotate(angle);
    if (effect.projectileStyle === "arrow") {
      ctx.fillRect(-7, -1, 11, 2);
      ctx.fillRect(3, -3, 3, 2);
      ctx.fillRect(3, 1, 3, 2);
      ctx.fillStyle = "#fff2bc";
      ctx.fillRect(5, -2, 3, 4);
    } else if (effect.projectileStyle === "spore") {
      ctx.beginPath(); ctx.arc(-1, 0, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(4, -3, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e6ffad"; ctx.fillRect(-2, -2, 2, 2);
    } else if (effect.projectileStyle === "fire") {
      ctx.fillRect(-3, -3, 7, 7); ctx.fillRect(-1, -6, 4, 4);
      ctx.fillStyle = "#fff2bc"; ctx.fillRect(-1, -1, 3, 3);
      ctx.fillStyle = "#f65a2d"; ctx.fillRect(-6, -1, 3, 2);
    } else if (effect.projectileStyle === "bolt") {
      ctx.beginPath(); ctx.moveTo(-6, -1); ctx.lineTo(-1, -5); ctx.lineTo(1, -1); ctx.lineTo(6, -4); ctx.lineTo(2, 2); ctx.lineTo(0, 6); ctx.lineTo(-1, 1); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f6efff"; ctx.fillRect(-1, -2, 2, 4);
    } else {
      ctx.fillRect(-3, -3, 7, 7); ctx.fillRect(-1, -5, 4, 3);
      ctx.fillStyle = "#fff2bc"; ctx.fillRect(-1, -1, 3, 3);
      if (effect.projectileStyle === "drain") { ctx.fillStyle = "#352045"; ctx.fillRect(-6, -1, 3, 2); }
    }
    ctx.restore();
  } else if (effect.type === "drain") {
    if (Number.isFinite(effect.fromX) && Number.isFinite(effect.fromY)) {
      const startX = effect.fromX * TILE + TILE / 2;
      const startY = effect.fromY * TILE + TILE / 2;
      const endX = centerX, endY = centerY;
      const currentX = startX + (endX - startX) * progress;
      const currentY = startY + (endY - startY) * progress;
      ctx.strokeStyle = "#b695e8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(currentX, currentY);
      ctx.stroke();
      ctx.fillStyle = "#3e2855";
      ctx.fillRect(currentX - 3, currentY - 3, 6, 6);
      ctx.fillStyle = effect.color;
      ctx.fillRect(currentX - 1, currentY - 1, 3, 3);
    } else {
      ctx.strokeStyle = "#b695e8";
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, Math.PI * .15, Math.PI * 1.8);
      ctx.stroke();
    }
  } else if (effect.type === "buff") {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * .55, Math.PI * .2, Math.PI * 1.8);
    ctx.stroke();
    ctx.fillRect(centerX - radius * .6, centerY - radius - 3, 3, 4);
    ctx.fillRect(centerX + radius * .35, centerY - radius * .55, 3, 4);
  } else if (effect.type === "slash") {
    ctx.translate(centerX, centerY);
    ctx.rotate(-0.75 + progress * 0.65);
    ctx.fillRect(-radius, -2, radius * 2, 4);
    ctx.fillStyle = "#fff1bd";
    ctx.fillRect(-radius * 0.65, -1, radius * 1.3, 2);
  } else if (effect.type === "fire") {
    ctx.fillRect(centerX - 2, centerY - radius, 4, radius);
    ctx.fillRect(centerX - radius * 0.55, centerY - radius * 0.45, 4, radius * 0.7);
    ctx.fillRect(centerX + radius * 0.35, centerY - radius * 0.3, 4, radius * 0.6);
  } else if (effect.type === "ice") {
    ctx.fillRect(centerX - 2, centerY - radius, 4, radius * 2);
    ctx.fillRect(centerX - radius, centerY - 2, radius * 2, 4);
    ctx.fillRect(centerX - radius * 0.6, centerY - radius * 0.6, 3, 3);
    ctx.fillRect(centerX + radius * 0.45, centerY + radius * 0.45, 3, 3);
  } else if (effect.type === "poison") {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillRect(centerX - 2, centerY - 2, 4, 4);
    ctx.fillRect(centerX - radius * 0.6, centerY + radius * 0.3, 3, 3);
  } else if (effect.type === "shield" || effect.type === "heal") {
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - radius);
    ctx.lineTo(centerX + radius, centerY - radius * .4);
    ctx.lineTo(centerX + radius * .7, centerY + radius * .55);
    ctx.lineTo(centerX, centerY + radius);
    ctx.lineTo(centerX - radius * .7, centerY + radius * .55);
    ctx.lineTo(centerX - radius, centerY - radius * .4);
    ctx.closePath();
    ctx.stroke();
    if (effect.type === "heal") {
      ctx.fillRect(centerX - 2, centerY - radius * .45, 4, radius * .9);
      ctx.fillRect(centerX - radius * .45, centerY - 2, radius * .9, 4);
    }
  } else if (effect.type === "pickup" || effect.type === "chest-open") {
    ctx.strokeRect(centerX - radius, centerY - radius * .6, radius * 2, radius * 1.2);
    ctx.fillRect(centerX - 2, centerY - radius * .25, 4, radius * .5);
  } else if (effect.type === "drop") {
    ctx.fillRect(centerX - 2 + effect.offset * 3, centerY - radius, 4, 4);
    ctx.fillRect(centerX - radius * .5, centerY + radius * .25, 3, 3);
    ctx.fillRect(centerX + radius * .4, centerY + radius * .4, 3, 3);
  } else if (effect.type === "shadow") {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI * .15, Math.PI * 1.8);
    ctx.stroke();
    ctx.fillRect(centerX - 3, centerY - 2, 6, 4);
  } else if (effect.type === "frost-burst") {
    ctx.translate(centerX,centerY);ctx.rotate(progress*0.5);
    for(let i=0;i<8;i++){
      ctx.save();ctx.rotate(i*Math.PI/4);
      ctx.beginPath();ctx.moveTo(0,-radius*0.25);ctx.lineTo(-3,-radius);ctx.lineTo(0,-radius*0.78);ctx.lineTo(3,-radius);ctx.closePath();ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle="#f1ffff";ctx.beginPath();ctx.arc(0,0,radius*0.58,0,Math.PI*2);ctx.stroke();
  } else if (effect.type === "flight") {
    ctx.translate(centerX,centerY);ctx.rotate(progress*0.8);
    for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*Math.PI/2);ctx.beginPath();ctx.ellipse(0,-radius*0.55,radius*0.22,radius*0.48,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
    ctx.beginPath();ctx.arc(0,0,radius*0.25,0,Math.PI*2);ctx.stroke();
  } else if (effect.type === "portal") {
    ctx.translate(centerX,centerY);ctx.rotate(progress*Math.PI*2);
    ctx.strokeStyle="#d9c7ff";
    for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,radius*(0.35+i*0.22),radius*(0.7-i*0.1),0,0,Math.PI*2);ctx.stroke();}
    for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.fillRect(Math.cos(a)*radius*0.75-2,Math.sin(a)*radius*0.75-2,4,4);}
  } else if (effect.type === "ambush") {
    ctx.translate(centerX,centerY);
    for(let i=0;i<8;i++){const a=i*Math.PI/4+progress*0.4;ctx.save();ctx.rotate(a);ctx.fillRect(-2,-radius*0.9,4,radius*0.42);ctx.restore();}
    ctx.beginPath();ctx.arc(0,0,radius*0.42,0,Math.PI*2);ctx.stroke();
  } else if (effect.type === "impact") {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillRect(centerX - radius * .7, centerY - 2, 4, 4);
    ctx.fillRect(centerX + radius * .5, centerY - 2, 4, 4);
    ctx.fillRect(centerX - 2, centerY - radius * .7, 4, 4);
    ctx.fillRect(centerX - 2, centerY + radius * .5, 4, 4);
  } else if (effect.type === "cast") {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
  } else if (effect.type === "quake" || effect.type === "slam") {
    ctx.lineWidth = 2.5 * (1 - progress);
    ctx.beginPath(); ctx.ellipse(centerX, centerY + 5, radius * 1.35, radius * 0.48, 0, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 4; i++) { const angle = i * Math.PI / 2 + progress * 0.3; ctx.fillRect(centerX + Math.cos(angle) * radius - 2, centerY + Math.sin(angle) * radius - 2, 4, 4); }
  } else if (effect.type === "whirl" || effect.type === "wind") {
    ctx.translate(centerX, centerY); ctx.rotate(progress * Math.PI * 1.8);
    ctx.beginPath(); ctx.arc(0, 0, radius, -1.2, 1.2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, radius * 0.62, 1.8, 4.1); ctx.stroke();
  } else if (effect.type === "rain") {
    for (let i = 0; i < 5; i++) { const px = centerX - radius + i * radius * 0.5; ctx.save(); ctx.translate(px, centerY - radius * 0.7 + (i % 2) * 4); ctx.rotate(0.35); ctx.fillRect(-1, -5, 2, 11); ctx.restore(); }
  } else if (effect.type === "arrow") {
    ctx.translate(centerX, centerY); ctx.rotate(-0.65 + progress * 0.35); ctx.fillRect(-radius, -1, radius * 2, 2); ctx.fillRect(radius * 0.55, -4, 4, 8);
  } else if (effect.type === "holy" || effect.type === "rune") {
    ctx.beginPath(); ctx.moveTo(centerX, centerY - radius); ctx.lineTo(centerX + radius * 0.8, centerY); ctx.lineTo(centerX, centerY + radius); ctx.lineTo(centerX - radius * 0.8, centerY); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(centerX, centerY, radius * 0.48, 0, Math.PI * 2); ctx.stroke();
  } else if (effect.type === "bite" || effect.type === "claw" || effect.type === "sting" || effect.type === "slash") {
    ctx.translate(centerX, centerY); ctx.rotate(progress * 0.8 - 0.4);
    const strokes = effect.type === "claw" ? 3 : effect.type === "sting" ? 1 : 2;
    for (let i = 0; i < strokes; i++) { ctx.beginPath(); ctx.moveTo(-radius * 0.6, -radius * 0.5 + i * 5); ctx.lineTo(radius * 0.7, radius * 0.45 + i * 3); ctx.stroke(); }
  } else if (effect.type === "spore" || effect.type === "flare" || effect.type === "spike") {
    for (let i = 0; i < 6; i++) { const angle = i * Math.PI / 3 + progress * 0.4; const distanceOut = radius * (0.45 + (i % 2) * 0.25); ctx.beginPath(); ctx.arc(centerX + Math.cos(angle) * distanceOut, centerY + Math.sin(angle) * distanceOut, 2 + (1 - progress) * 2, 0, Math.PI * 2); ctx.fill(); }
    ctx.beginPath(); ctx.arc(centerX, centerY, radius * 0.35, 0, Math.PI * 2); ctx.stroke();
  } else if (effect.type === "shadow") {
    ctx.beginPath(); ctx.arc(centerX, centerY, radius, Math.PI * 0.15, Math.PI * 1.8); ctx.stroke();
    ctx.fillRect(centerX - 3, centerY - 2, 6, 4);
  } else {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillRect(centerX - radius, centerY - 1, 3, 3);
    ctx.fillRect(centerX + radius - 3, centerY - 1, 3, 3);
  }
  ctx.restore();
}

function isVisible(x, y) {
  if (godMode) return true;
  if (currentFloor?.scoutReveal?.turns > 0 && distance({ x, y }, currentFloor.scoutReveal) <= currentFloor.scoutReveal.radius) return true;
  const vision = Math.max(4, 12 - Number(settings.zoom) + (hero.classId === "archer" ? 2 : 0));
  if (distance({ x, y }, hero) <= vision && hasLineOfSight(hero, { x, y })) return true;
  return currentFloor.lights.some(light => light.lit !== false && distance({ x, y }, light) <= light.radius &&
    currentFloor.explored.has(`${light.x},${light.y}`) && hasLineOfSight(light, { x, y }));
}

function revealVisible() {
  if (!currentFloor || !hero) return;
  for (let y = 0; y < MAP_HEIGHT; y++) {
    for (let x = 0; x < MAP_WIDTH; x++) {
      if (isVisible(x, y)) currentFloor.explored.add(`${x},${y}`);
    }
  }
  // Hidden traps are not exposed by ordinary line of sight; the player must search.
  const milestone = Math.floor(currentFloor.explored.size / 120);
  while (currentFloor.explorationMilestone < milestone) {
    currentFloor.explorationMilestone++;
    grantGold(5 + floorDepth());
    setMessage("Khám phá thêm một khu vực mới, nhận thêm vàng.");
  }
}

function updateStealth() {
  const canHide = currentFloor.grid[hero.y]?.[hero.x] === "g" &&
    !currentFloor.enemies.some(enemy => distance(enemy, hero) <= 1);
  if (canHide && !hero.hidden) hero.hiddenTurns = 0;
  if (!canHide) hero.hiddenTurns = 0;
  hero.hidden = canHide;
}

function igniteFloorTile(x, y, duration) {
  if (!inBounds(x, y) || x <= 0 || y <= 0 || x >= MAP_WIDTH - 1 || y >= MAP_HEIGHT - 1) return false;
  const terrain = currentFloor.grid[y][x], key = `${x},${y}`;
  if (terrain === "#" || terrain === "^" || (x === EXIT.x && y === EXIT.y)) return false;
  currentFloor.fireTerrain[key] = terrain;
  currentFloor.grid[y][x] = "^";
  currentFloor.fireTiles[key] = Math.max(currentFloor.fireTiles[key] || 0, duration);
  const enemy = currentFloor.enemies.find(item => item.x === x && item.y === y);
  if (enemy) enemy.burn = Math.max(enemy.burn || 0, 2);
  if (hero.x === x && hero.y === y) {
    hero.hidden = false;
    hero.burn = Math.max(hero.burn || 0, 2);
  }
  return true;
}

function igniteGrass(center) {
  const duration = 5 + treeRank("int");
  let ignited = 0;
  for (let y = Math.max(1, center.y - 2); y <= Math.min(MAP_HEIGHT - 2, center.y + 2); y++) {
    for (let x = Math.max(1, center.x - 2); x <= Math.min(MAP_WIDTH - 2, center.x + 2); x++) {
      if (distance(center, { x, y }) > 2) continue;
      if (currentFloor.grid[y][x] !== "g" && distance(center, { x, y }) > 0) continue;
      if (igniteFloorTile(x, y, duration)) ignited++;
    }
  }
  if (!ignited && igniteFloorTile(center.x, center.y, duration)) ignited++;
  if (!ignited) return 0;
  currentFloor.lights.push({ x: center.x, y: center.y, kind: "fire", radius: 5, turns: duration, permanent: false });
  setMessage(`Lửa bùng lên trên ${ignited} ô sàn và có thể lan rộng. Tránh xa vùng cháy!`);
  return ignited;
}

function createPoisonCloud(center, radius = 1, duration = 5) {
  if (!currentFloor?.poisonTiles || !center) return 0;
  let created = 0;
  for (let y = Math.max(1, center.y - radius); y <= Math.min(MAP_HEIGHT - 2, center.y + radius); y++) {
    for (let x = Math.max(1, center.x - radius); x <= Math.min(MAP_WIDTH - 2, center.x + radius); x++) {
      if (distance(center, { x, y }) > radius || currentFloor.grid[y][x] === "#") continue;
      const key = `${x},${y}`;
      currentFloor.poisonTiles[key] = Math.max(currentFloor.poisonTiles[key] || 0, duration);
      const enemy = currentFloor.enemies.find(item => item.x === x && item.y === y);
      if (enemy) enemy.poison = Math.max(enemy.poison || 0, 2);
      if (hero.x === x && hero.y === y && hero.poisonImmuneTurns <= 0) hero.poison = Math.max(hero.poison || 0, 2);
      created++;
    }
  }
  return created;
}

function tickEnvironment() {
  if (currentFloor.scoutReveal?.turns > 0) currentFloor.scoutReveal.turns--;

  const burning = Object.keys(currentFloor.fireTiles);
  for (const key of burning) {
    const remaining = currentFloor.fireTiles[key] - 1;
    if (remaining <= 0) {
      const [x, y] = key.split(",").map(Number);
      currentFloor.grid[y][x] = currentFloor.fireTerrain[key] || ".";
      delete currentFloor.fireTiles[key];
      delete currentFloor.fireTerrain[key];
    } else currentFloor.fireTiles[key] = remaining;
  }
  for (const key of burning) {
    if (!currentFloor.fireTiles[key] || Object.keys(currentFloor.fireTiles).length >= 18) continue;
    if (Math.random() > 0.34) continue;
    const [x, y] = key.split(",").map(Number);
    const directions = [...DIRECTIONS].sort(() => Math.random() - 0.5);
    for (const direction of directions) {
      if (igniteFloorTile(x + direction.x, y + direction.y, 3 + treeRank("int"))) break;
    }
  }

  if (hero.poisonImmuneTurns <= 0 && currentFloor.poisonRoomTiles?.has(`${hero.x},${hero.y}`)) hero.poison = Math.max(hero.poison || 0, 2);
  const poisoned = Object.keys(currentFloor.poisonTiles);
  for (const key of poisoned) {
    const remaining = currentFloor.poisonTiles[key] - 1;
    if (remaining <= 0) delete currentFloor.poisonTiles[key];
    else currentFloor.poisonTiles[key] = remaining;
  }
  for (const key of poisoned) {
    if (!currentFloor.poisonTiles[key] || Object.keys(currentFloor.poisonTiles).length >= 18 || Math.random() > 0.3) continue;
    const [x, y] = key.split(",").map(Number);
    const directions = [...DIRECTIONS].sort(() => Math.random() - 0.5);
    for (const direction of directions) {
      const nx = x + direction.x, ny = y + direction.y, nextKey = `${nx},${ny}`;
      if (!inBounds(nx, ny) || currentFloor.grid[ny][nx] === "#" || currentFloor.poisonTiles[nextKey]) continue;
      currentFloor.poisonTiles[nextKey] = 3;
      break;
    }
  }

  for (const key of Object.keys(currentFloor.fireTiles)) {
    const [x, y] = key.split(",").map(Number);
    if (hero.x === x && hero.y === y) { hero.hidden = false; hero.burn = Math.max(hero.burn || 0, 2); }
    const enemy = currentFloor.enemies.find(item => item.x === x && item.y === y);
    if (enemy) enemy.burn = Math.max(enemy.burn || 0, 2);
  }
  for (const key of Object.keys(currentFloor.poisonTiles)) {
    const [x, y] = key.split(",").map(Number);
    if (hero.x === x && hero.y === y) hero.poison = Math.max(hero.poison || 0, 2);
    const enemy = currentFloor.enemies.find(item => item.x === x && item.y === y);
    if (enemy) enemy.poison = Math.max(enemy.poison || 0, 2);
  }

  for (const light of currentFloor.lights) {
    if (light.permanent || light.turns === undefined) continue;
    light.turns--;
  }
  currentFloor.lights = currentFloor.lights.filter(light => light.permanent || light.turns > 0);
}

function drawMiniMap() {
  const ctx = ui.minimapCtx;
  const width = ui.minimap.width, height = ui.minimap.height;
  const cellW = width / MAP_WIDTH, cellH = height / MAP_HEIGHT;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#080a0c";
  ctx.fillRect(0, 0, width, height);
  for (const key of currentFloor.explored) {
    const [x, y] = key.split(",").map(Number);
    const wall = currentFloor.grid[y][x] === "#";
    ctx.fillStyle = wall ? "#59605a" : "#b5b6a5";
    ctx.fillRect(x * cellW, y * cellH, Math.ceil(cellW), Math.ceil(cellH));
  }
  for (const event of currentFloor.events) {
    if (currentFloor.explored.has(`${event.x},${event.y}`)) {
      ctx.fillStyle = "#83c7f7";
      ctx.fillRect(event.x * cellW, event.y * cellH, Math.max(2, cellW), Math.max(2, cellH));
    }
  }
  for (const enemy of currentFloor.enemies) {
    if (isVisible(enemy.x, enemy.y)) {
      ctx.fillStyle = (enemy.boss || enemy.miniBoss) ? "#ffb94e" : "#ef7168";
      ctx.fillRect(enemy.x * cellW, enemy.y * cellH, Math.max(2, cellW), Math.max(2, cellH));
    }
  }
  for (const drop of currentFloor.loot) {
    if (currentFloor.explored.has(`${drop.x},${drop.y}`)) {
      ctx.fillStyle = rarityColor(drop.item.rarity);
      ctx.fillRect(drop.x * cellW, drop.y * cellH, Math.max(2, cellW), Math.max(2, cellH));
    }
  }
  if (currentFloor.explored.has(`${EXIT.x},${EXIT.y}`)) {
    ctx.fillStyle = "#f4db70";
    ctx.fillRect(EXIT.x * cellW, EXIT.y * cellH, Math.max(2, cellW), Math.max(2, cellH));
  }
  ctx.fillStyle = "#c8ec8d";
  ctx.fillRect(hero.x * cellW, hero.y * cellH, Math.max(3, cellW), Math.max(3, cellH));
}


function openCharacterStats() {
  if (!hero) return;
  const modal = document.querySelector("#character-stats-modal");
  const content = document.querySelector("#character-stats-content");
  const rows = [
    ["HP tối đa", effectiveMaxHp(), "Máu có thể chịu trước khi gục ngã."],
    ["MP tối đa", effectiveMaxMana(), "Năng lượng dùng kỹ năng."],
    ["Tấn công", effectiveAttack(), "Sát thương cơ bản trước hệ số kỹ năng."],
    ["Giáp", effectiveDefense(), "Giảm sát thương nhận vào sau kháng."],
    ["Chí mạng", effectiveCrit() + "%", "Tỉ lệ đòn đánh gây sát thương chí mạng."],
    ["Né tránh", Math.min(75, effectiveDodge()) + "%", "Cơ hội né hoàn toàn một đòn."],
    ["Sát thương kỹ năng", Math.round(effectiveSkillDamage() * 100) + "%", "Phần trăm cộng thêm cho kỹ năng."],
    ["Giảm sát thương", Math.round(effectiveDamageReduction() * 100) + "%", "Giảm sát thương trước khi trừ giáp."],
    ["Hồi MP mỗi lượt", effectiveManaRegen(), "Năng lượng hồi sau mỗi lượt."],
    ["Giảm hồi chiêu", effectiveCooldownReduction() + treeStat("cd"), "Mức giảm hồi chiêu hiện tại."],
    ["Kháng vật lý", Math.round(effectiveResistance("physical") * 100) + "%", "Kháng sát thương vật lý."],
    ["Kháng lửa", Math.round(effectiveResistance("fire") * 100) + "%", "Kháng sát thương lửa."],
    ["Kháng băng", Math.round(effectiveResistance("ice") * 100) + "%", "Kháng sát thương băng."],
    ["Kháng độc", Math.round(effectiveResistance("poison") * 100) + "%", "Kháng sát thương độc."],
    ["Kháng bóng tối", Math.round(effectiveResistance("shadow") * 100) + "%", "Kháng sát thương bóng tối."],
    ["Hút máu", Math.round(gearStat("leech") * 100) + "%", "Hồi máu theo sát thương gây ra."],
    ["Tốc độ di chuyển", RPGSystems.calculateFinalStat(1, equippedStatModifiers().filter(modifier => modifier.stat === "moveSpeed"), "moveSpeed").toFixed(2) + "x", "Số ô di chuyển trung bình mỗi hành động."]
  ];
  content.replaceChildren();
  const heroClass = classById(hero.classId);
  const passiveSection = document.createElement("section");
  passiveSection.className = "stats-group stats-passive-group";
  const passiveTitle = document.createElement("h3");
  passiveTitle.textContent = `NỘI TẠI · ${heroClass.passive.name}`;
  passiveSection.append(passiveTitle);
  const passiveLines = [
    ...heroClass.passive.pros,
    ...BRANCH_IDS.filter(branch => treeRank(branch) > 0)
      .map(branch => `${BRANCH_LABELS[branch]} ${treeRank(branch)}/15 · ${CLASS_TREE_DESIGNS[hero.classId][0][BRANCH_IDS.indexOf(branch)]}`),
    ...skillTreeSummary().builds.map(build => `Cộng hưởng: ${build.name}`)
  ];
  for (const description of passiveLines) {
    const line = document.createElement("div");
    line.className = "stats-passive-line";
    line.textContent = description;
    passiveSection.append(line);
  }
  const drawback = document.createElement("p");
  drawback.className = "stats-passive-drawback";
  const drawbackLabel = document.createElement("b");
  drawbackLabel.textContent = "ĐIỂM YẾU";
  const drawbackText = document.createElement("span");
  drawbackText.textContent = heroClass.passive.con;
  drawback.append(drawbackLabel, drawbackText);
  passiveSection.append(drawback);
  content.append(passiveSection);
  for (const [heading, entries] of [["CHIẾN ĐẤU", rows.slice(0, 10)], ["KHÁNG & HIỆU ỨNG", rows.slice(10)]]) {
    const section = document.createElement("section");
    section.className = "stats-group";
    const title = document.createElement("h3");
    title.textContent = heading;
    section.append(title);
    for (const [name, value, description] of entries) {
      const row = document.createElement("div");
      row.className = "stats-entry";
      const copy = document.createElement("span");
      const label = document.createElement("b");
      const detail = document.createElement("small");
      label.textContent = name; detail.textContent = description;
      copy.append(label, detail);
      const amount = document.createElement("strong");
      amount.textContent = value;
      row.append(copy, amount);
      section.append(row);
    }
    content.append(section);
  }
  const note = document.createElement("p");
  note.className = "stats-footnote";
  note.textContent = "Đây là chỉ số hiệu lực sau khi cộng class, cấp độ, cây kỹ năng và trang bị. Hiệu ứng có điều kiện chỉ kích hoạt khi điều kiện được đáp ứng.";
  content.append(note);
  modal.hidden = false;
}

function render() {
  if (!hero || !run || !currentFloor) return;
  drawMap();
  const heroClass = classById(hero.classId);
  SpriteCache.portrait(ui.portrait, heroClass.sprite, 4);
  SpriteCache.portrait(ui.potionIcon, "potion", 1);
  SpriteCache.portrait(ui.goldIcon, "gold", 1);
  ui.heroName.textContent = heroClass.name;
  ui.level.textContent = hero.level;
  ui.xp.textContent = hero.level >= 15 ? "MAX CẤP" : `${hero.xp} / ${hero.xpNext}`;
  ui.health.textContent = `${hero.hp} / ${effectiveMaxHp()}`;
  ui.healthFill.style.width = `${Math.max(0, hero.hp / effectiveMaxHp() * 100)}%`;
  ui.healthFill.style.background = hero.hp / effectiveMaxHp() <= 0.25 ? "var(--danger)" : "#a7d879";
  ui.mana.textContent = `${hero.mana || 0} / ${effectiveMaxMana()}`;
  ui.manaFill.style.width = `${Math.max(0, (hero.mana || 0) / effectiveMaxMana() * 100)}%`;
  ui.attack.textContent = effectiveAttack();
  ui.defense.textContent = effectiveDefense();
  ui.crit.textContent = `${effectiveCrit()}%`;
  const qPotion = usableInventory.find(item => item.id === quickSlots[0]);
  const qPotionCount = qPotion?.count || 0;
  ui.potionCount.textContent = qPotionCount;
  ui.gold.textContent = normalizeGold();
  ui.kills.textContent = hero.kills;
  ui.turn.textContent = run.turns || 0;
  ui.enemyCount.textContent = `${currentFloor.enemies.length} QUÁI CÒN LẠI`;
  if (ui.hungerValue) ui.hungerValue.textContent = `${Math.max(0, Math.ceil(hero.hunger ?? 100))}%`;
  if (ui.hungerFill) { ui.hungerFill.style.width = `${Math.max(0, hero.hunger ?? 100)}%`; ui.hungerFill.classList.toggle("starving", (hero.hunger ?? 100) <= 15); }
  renderThreatPriorities();
  ui.stealth.hidden = !hero.hidden;
  ui.skillPoints.textContent = hero.skillPoints || 0;
  ui.treeButton.setAttribute("aria-label", `Mở cây kỹ năng, ${hero.skillPoints || 0} điểm chưa dùng`);
  ui.treeButton.classList.toggle("tree-ready", hero.skillPoints > 0);
  const nearestLight = currentFloor.lights
    .map(light => ({ light, distance: distance(light, hero) }))
    .filter(entry => entry.distance <= entry.light.radius)
    .sort((a, b) => a.distance - b.distance)[0];
  ui.lightLevel.textContent = nearestLight ? (nearestLight.light.kind === "crystal" ? "PHA LÊ PHÁT SÁNG" : nearestLight.light.kind === "campfire" ? "ÁNH LỬA TRẠI" : "ÁNH ĐUỐC") : "BÓNG TỐI";
  ui.attackCard.querySelector("canvas").replaceWith(createActionModel("attack", 2));
  ui.attackCard.onclick = attackBasic;
  ui.blockCard.querySelector("canvas").replaceWith(createActionModel("block", 2));
  ui.blockCard.onclick = blockAction;
  ui.blockCard.disabled = gameEnded || Boolean(overlayAction) || Boolean(hero.blockTurns);
  ui.blockCard.classList.toggle("block-ready", !ui.blockCard.disabled);
  ui.skillButtons.forEach((button, index) => {
    const skill = heroClass.skills[index];
    const cooldown = hero.cd[index];
    button.querySelector(".card-art canvas").replaceWith(createActionModel(skill.id, 2));
    button.querySelector("b").textContent = skill.name;
    button.querySelector("small").textContent = skill.desc;
    button.classList.add("skill-card");
    const skillAccents = { stunStrike:"#d6a45e", quake:"#d58b4f", whirl:"#c5d4e8", lunge:"#d7d6bd", pierceShot:"#d8c58e", arrowRain:"#8ec8ed", fireball:"#ff813b", frost:"#83d8f2", curse:"#9bd45b", drain:"#b49ae5", holyShield:"#f1d47b", judgement:"#ffe18a", rage:"#ef7448", leap:"#d99b60", vanish:"#a487d2", execute:"#d8b8e8" };
    button.style.setProperty("--skill-accent", skillAccents[skill.id] || "#d9b77a");
    button.title = skill.desc;
    button.querySelector("em").textContent = cooldown ? `HỒI ${cooldown}` : "SẴN SÀNG";
    // Keep the selected targeting skill clickable so a second click can auto-lock a target.
    button.disabled = (Boolean(cooldown) && skillAim?.index !== index) || gameEnded || Boolean(overlayAction);
    button.classList.toggle("ready", !cooldown);
  });
  if (ui.touchPotion) {
    ui.touchPotion.disabled = !qPotion || gameEnded || Boolean(overlayAction);
    ui.touchPotion.textContent = qPotion ? `✦ ${consumableDisplayName(qPotion)} × ${qPotionCount}` : "✦ CHƯA GÁN THUỐC";
    ui.touchPotion.title = qPotion ? consumableDisplayDescription(qPotion) : "Gán một bình thuốc vào ô số 3 trong túi đồ.";
  }
  renderUsableCards();
}

function renderUsableCards() {
  ui.usableCards.replaceChildren();
  for (let index = 0; index < QUICK_SLOT_COUNT; index++) {
    const item = usableInventory.find(entry => entry.id === quickSlots[index]);
    if (!item) {
      const empty = document.createElement("button");
      empty.type = "button";
      empty.className = "skill-button action-card quick-slot-empty";
      empty.disabled = true;
      empty.innerHTML = `<span class="card-art"><canvas width="42" height="42"></canvas><kbd>${index + 3}</kbd></span><span><b>Ô trống</b><small>Gán từ túi đồ</small></span>`;
      empty.querySelector("canvas").replaceWith(cardModel(`quick-slot-empty-${index}`, ["#3b403d", "#202422", "#a9b0a7"]));
      ui.usableCards.append(empty);
      continue;
    }
    const button = document.createElement("button");
    button.className = `skill-button action-card consumable-card${isPotion(item) ? ` rarity-${item.rarity}` : ""}`;
    button.disabled = gameEnded || Boolean(overlayAction);
    button.title = `${consumableDisplayName(item)}: ${consumableDisplayDescription(item)}`;
    const mystery = isMysteryPotion(item);
    button.innerHTML = `<span class="card-art"><canvas width="42" height="42"></canvas><kbd>${index + 3}</kbd></span><span><b>${mystery ? "?" : item.short}</b><small>${consumableDisplayName(item)}</small></span><em>× ${item.count}</em>`;
    button.querySelector("canvas").replaceWith(itemModel(item, 2));
    button.addEventListener("click", () => useQuickSlot(index));
    ui.usableCards.append(button);
  }
}

function useQuickSlot(slotIndex) {
  const itemId = quickSlots[slotIndex];
  const itemIndex = usableInventory.findIndex(item => item.id === itemId);
  if (itemIndex >= 0) {
    const item = usableInventory[itemIndex];
    if (isMysteryPotion(item) || item.type === "rawMeat") openConsumableWindow(item.id);
    else if (isPotion(item) && THROW_BY_DEFAULT.has(item.type)) startThrow(itemIndex);
    else useConsumable(itemIndex, false, item.category === "food" ? "eat" : "use");
  }
  else setMessage("Ô phím nhanh này chưa được gán vật phẩm.");
}

function renderEquipment() {
  for (const button of ui.equipmentSlots) {
    const item = equipped[button.dataset.slot];
    const canvas = button.querySelector("canvas");
    const title = button.querySelector("b");
    if (item) {
      canvas.replaceWith(gearDisplayModel(item, 1));
      button.querySelector("canvas").className = `equipped-model${isMysteryGear(item) ? " mystery-gear-model" : ` rarity-${item.rarity}`}`;
      title.textContent = gearDisplayName(item);
      button.title = isMysteryGear(item) ? "Trang bị bí ẩn chưa được định danh." : item.affix ? `Đặc tính: ${item.affix}` : item.name;
      if (isMysteryGear(item)) button.style.removeProperty("--rarity-color");
      else button.style.setProperty("--rarity-color", rarityColor(item.rarity));
    } else {
      canvas.replaceWith(cardModel(`empty-${button.dataset.slot}`, ["#3b403d", "#202422", "#a9b0a7"]));
      title.textContent = "Trống";
      button.style.removeProperty("--rarity-color");
    }
  }
  const active = Object.entries(synergyCounts()).filter(([, count]) => count >= 2)
    .map(([tag, count]) => `${SYNERGIES[tag]?.name || tag} ${count >= 4 ? "IV" : count >= 3 ? "III" : "II"}`);
  ui.synergyText.textContent = active.length ? `CỘNG HƯỞNG: ${active.join(" · ")}` : `${itemInventory.length} vật phẩm trong túi · 92 trang bị trong loot pool`;
}

function drawSkillIcon(branch, classId, size = 40) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  const cell = size / 16;
  const color = BRANCH_COLORS[branch];
  const shadow = "#251b20";
  ctx.fillStyle = shadow;
  ctx.fillRect(cell * 2, cell * 2, cell * 12, cell * 12);
  ctx.fillStyle = color;
  const shapes = {
    str: [[4, 5, 3, 7], [7, 4, 5, 2], [9, 6, 3, 6], [4, 11, 8, 2], [3, 6, 2, 4]],
    agi: [[8, 2, 4, 4], [6, 6, 4, 3], [4, 9, 4, 4], [3, 12, 4, 2], [7, 11, 6, 2]],
    int: [[4, 4, 8, 2], [3, 6, 2, 7], [5, 7, 2, 5], [8, 6, 2, 6], [11, 7, 2, 5], [5, 12, 8, 2]],
    def: [[7, 3, 4, 2], [5, 5, 8, 2], [4, 7, 10, 4], [5, 11, 8, 2], [7, 13, 4, 2]],
    luck: [[7, 3, 2, 4], [5, 6, 6, 2], [3, 8, 4, 4], [9, 8, 4, 4], [6, 12, 4, 2]]
  };
  for (const [x, y, width, height] of shapes[branch]) ctx.fillRect(x * cell, y * cell, width * cell, height * cell);
  ctx.fillStyle = "#fff2c7";
  ctx.fillRect(cell * (5 + (classById(classId).sprite.length % 5)), cell * 6, cell * 2, cell * 2);
  return canvas;
}

function branchData(branch) {
  const classIndex = CLASSES.findIndex(heroClass => heroClass.id === hero.classId);
  const branchIndex = BRANCH_IDS.indexOf(branch);
  const [names, upgrades] = CLASS_TREE_DESIGNS[hero.classId];
  return {
    id: branch,
    name: names[branchIndex],
    upgrade: RPGSkills.CLASS_FLAVOR[hero.classId]?.[branchIndex] || upgrades[branchIndex],
    description: BRANCH_DESCRIPTIONS[branch],
    rank: treeRank(branch),
    color: BRANCH_COLORS[branch],
    icon: drawSkillIcon(branch, hero.classId, 48),
    classIndex
  };
}

function skillTreeSummary() {
  const branches = BRANCH_IDS.filter(branch => treeRank(branch) > 0);
  const builds = treeBuilds().slice(0, 6);
  return {
    branches,
    upgrades: RPGSkills.activeUpgrades(hero.classId, hero.skillTree),
    builds: builds.map(build => ({
      name: `${CLASS_BUILD_TITLES[hero.classId][build.index % 6]}${build.index >= 6 ? " +" : ""}`,
      pair: build.pair
    }))
  };
}

function openSkillTree() {
  if (!hero) return;
  overlayAction = { id: "skill-tree" };
  ui.overlay.hidden = false;
  const data = BRANCH_IDS.map(branchData);
  const builds = skillTreeSummary().builds;
  ui.overlayContent.className = "overlay-card skill-tree-overlay";
  const spentPoints = Object.values(hero.skillTree || {}).reduce((sum, rank) => sum + rank, 0);
  const respecCost = RPGSkills.respecCost(hero.skillTree);
  ui.overlayContent.innerHTML = `<p class="eyebrow">CẤP ${hero.level} · ${hero.skillPoints || 0} ĐIỂM CHƯA DÙNG</p><h2>Cây kỹ năng</h2><p>Chọn một nút để cộng điểm. Cấp 2 mở nâng cấp kỹ năng thực tế; điểm có thể hoàn lại bằng cách đặt lại cây.</p><div class="tree-core"><span>✦</span><b>${classById(hero.classId).name}</b><small>${hero.skillPoints ? "CHỌN NÚT ĐỂ NÂNG" : "CHƯA CÓ ĐIỂM NÂNG CẤP"}</small></div><div class="tree-branches"></div><div class="tree-builds"></div><section class="tree-combos"></section><button class="event-action tree-respec" ${spentPoints ? "" : "disabled"}><span>Đặt lại cây kỹ năng</span><small>${spentPoints} điểm hoàn lại · ${respecCost} vàng</small></button><button class="overlay-close">ĐÓNG CÂY KỸ NĂNG</button>`;
  const branchList = ui.overlayContent.querySelector(".tree-branches");
  for (const branch of data) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = `tree-branch tree-choice ${branch.rank ? "branch-active" : ""}`;
    option.disabled = !hero.skillPoints || branch.rank >= 15;
    const upgrade = skillTreeUpgrade(branch.id);
    const upgradeCopy = upgrade
      ? `<small class="tree-unlocked">MỞ KHÓA · ${upgrade.name}: ${upgrade.text}</small>`
      : `<small>MỐC 2 · ${branch.upgrade}</small>`;
    const nodes = Array.from({ length: 15 }, (_, index) =>
      `<i class="tree-node ${index < branch.rank ? "node-filled" : ""}">${index + 1}</i>`
    ).join("");
    option.innerHTML = `<canvas width="38" height="38"></canvas><span class="tree-branch-copy"><b>${branch.name}</b><small>${branch.description}</small>${upgradeCopy}<span class="tree-rank-track">${nodes}</span></span><i class="tree-rank">${branch.rank}/15</i>`;
    option.querySelector("canvas").replaceWith(branch.icon);
    option.addEventListener("click", () => chooseTreeBranch(branch.id));
    branchList.append(option);
  }
  ui.overlayContent.querySelector(".tree-builds").innerHTML = builds.length
    ? `NỘI TẠI KẾT HỢP: ${builds.map(build => `<span>${build.name}</span>`).join(" · ")}`
    : "NỘI TẠI KẾT HỢP: đầu tư vào hai nhánh để kích hoạt cộng hưởng.";
  const activeCombos = RPGSkills.activeCombos(hero.classId, hero.skillTree);
  const comboData = RPGSkills.CLASS_COMBOS[hero.classId] || [];
  ui.overlayContent.querySelector(".tree-combos").innerHTML = `<h3>THỨC TỈNH KỸ NĂNG · ${activeCombos.length}/${comboData.length}</h3><div class="tree-combo-grid">${comboData.map(combo => {
    const unlocked = activeCombos.some(active => active.id === combo.id);
    const requirement = Object.entries(combo.required).map(([branch, rank]) => `${BRANCH_LABELS[branch]} ${rank}`).join(" + ");
    const skillName = classById(hero.classId).skills.find(skill => skill.id === combo.skillId)?.name || combo.skillId;
    return `<article class="tree-combo ${unlocked ? "combo-unlocked" : ""}"><b>${unlocked ? "✦ " : "◇ "}${combo.name}</b><small>${skillName} · ${requirement}</small><span>${combo.text}</span></article>`;
  }).join("")}</div>`;
  ui.overlayContent.querySelector(".tree-respec").addEventListener("click", () => {
    if (!spentPoints || !purchaseWithGold(respecCost, () => {
      hero.skillTree = { str: 0, agi: 0, int: 0, def: 0, luck: 0 };
      hero.skillPoints += spentPoints;
      return true;
    })) {
      setMessage(`Cần ${respecCost} vàng để đặt lại cây kỹ năng.`);
      return;
    }
    setMessage(`Đã hoàn lại ${spentPoints} điểm kỹ năng.`);
    render();
    openSkillTree();
  });
  ui.overlayContent.querySelector(".overlay-close").addEventListener("click", closeOverlay);
}

function chooseTreeBranch(branch) {
  if (!hero || !hero.skillPoints || treeRank(branch) >= 15) return;
  const previousCombos = new Set(RPGSkills.activeCombos(hero.classId, hero.skillTree).map(combo => combo.id));
  hero.skillTree[branch]++;
  hero.skillPoints--;
  const newlyUnlocked = RPGSkills.activeCombos(hero.classId, hero.skillTree).filter(combo => !previousCombos.has(combo.id));
  if (typeof RPGCodex !== "undefined") {
    RPGCodex.setDiscovery(`tree:${hero.classId}:${branch}`, "discovered", "Nâng nhánh cây kỹ năng");
    RPGCodex.record("skill-tree-upgraded", { id: branch, title: branchData(branch).name, rank: treeRank(branch) });
  }
  hero.hp = Math.min(effectiveMaxHp(), hero.hp + (branch === "def" ? 2 : 0));
  setMessage(newlyUnlocked.length
    ? `${branchData(branch).name} đạt cấp ${treeRank(branch)}. Mở khóa combo: ${newlyUnlocked.map(combo => combo.name).join(", ")}.`
    : `${branchData(branch).name} đạt cấp ${treeRank(branch)}. Nội tại nhánh được tăng cường.`);
  render();
  openSkillTree();
}

function addDamageFloat(x, y, amount, critical = false) {
  if (settings.damage) damageFloats.push({ x, y, text: String(amount), critical, age: 0 });
}

function startAnimationLoop() {
  if (animationHandle) cancelAnimationFrame(animationHandle);
  let lastFrame = 0;
  const frame = timestamp => {
    if (!hero || !currentFloor || ui.gameScreen.hidden) {
      animationHandle = 0;
      return;
    }
    if (timestamp - lastFrame >= 45) {
      const elapsed = lastFrame ? timestamp - lastFrame : 45;
      animationTime = timestamp / 1000;
      for (const floating of damageFloats) floating.age += elapsed;
      for (const notification of lootNotifications) notification.age += elapsed;
      RPGCombatAnimation.update(elapsed);
      drawMap();
      lastFrame = timestamp;
    }
    animationHandle = requestAnimationFrame(frame);
  };
  animationHandle = requestAnimationFrame(frame);
}

function attackBasic() {
  if (!hero || gameEnded || overlayAction) return;
  const target = monsterOnRay(1);
  if (!target) {
    setMessage("Không có kẻ địch ngay phía trước.");
    return;
  }
  const previous = [...hero.cd];
  attackMonster(target.enemy, 1, { skill: false });
  completeTurn(previous);
}

function blockAction() {
  if (!hero || gameEnded || overlayAction) return;
  if (hero.blockTurns > 0) { setMessage("Bạn đang giữ thế thủ."); return; }
  const previous = [...hero.cd];
  hero.blockTurns = 1;
  hero.blockReduction = 0.55;
  hero.blockAt = performance.now();
  RPGCombatAnimation.play(hero, "special", { effect: "shield", color: "#8ed7ef", count: 3 });
  RPGCombatAnimation.emit("shield", hero.x, hero.y, "#8ed7ef", 2, { duration: 420 });
  setMessage("Bạn dựng thế thủ! mọi đòn đánh của quái trong lượt này bị giảm 55% sát thương.");
  completeTurn(previous);
}

function inBounds(x, y) {
  return x >= 0 && y >= 0 && x < MAP_WIDTH && y < MAP_HEIGHT;
}

function isWall(x, y, canFly = false) {
  if (!inBounds(x,y) || currentFloor.grid[y][x] === "#") return true;
  const key = `${x},${y}`;
  if (currentFloor.fireWallTiles?.[key]?.active) return true;
  if (currentFloor.chasmTiles?.has(key) && !canFly) return true;
  return false;
}

function distance(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function findPathStep(start, goal, occupied = new Set()) {
  const queue = [{ x: start.x, y: start.y, first: null }];
  const visited = new Set([`${start.x},${start.y}`]);
  for (let index = 0; index < queue.length; index++) {
    const point = queue[index];
    if (point.x === goal.x && point.y === goal.y) return point.first;
    for (const direction of DIRECTIONS) {
      const next = { x: point.x + direction.x, y: point.y + direction.y };
      const key = `${next.x},${next.y}`;
      if (isWall(next.x, next.y) || visited.has(key) || (occupied.has(key) && !(next.x === goal.x && next.y === goal.y))) continue;
      visited.add(key);
      queue.push({ ...next, first: point.first || next });
    }
  }
  return null;
}

function effectiveAttack() {
  let attack = calculateCharacterStat("atk", hero.atk);
  if (hero.hp / effectiveMaxHp() >= 0.75) attack += Math.round(gearStat("highHpAtk"));
  if (hero.classId === "berserker") attack += Math.floor((1 - hero.hp / effectiveMaxHp()) * 5 + 0.0001);
  if (hero.rage > 0) attack = Math.ceil(attack * (1.75 + (hero.rageBonus || 0)));
  return attack;
}

function rollCrit(extraChance = 0) {
  if (hero.classId === "mace") {
    hero.guaranteedCrit = false;
    return false;
  }
  if (hero.guaranteedCrit) {
    hero.guaranteedCrit = false;
    return true;
  }
  return Math.random() * 100 < Math.min(75, effectiveCrit() + extraChance);
}

function heroDamage(enemy, multiplier = 1, options = {}) {
  let damage = effectiveAttack() * multiplier;
  const targetWasFullHp = enemy.hp >= enemy.maxHp;
  const targetWasAboveHalfHp = enemy.hp / enemy.maxHp > 0.5;
  if (options.skill && hero.classId === "mage") damage *= 1.25;
  if (hero.classId === "swordsman" && hero.hp / effectiveMaxHp() >= 0.8) damage *= 1.2;
  if (hero.classId === "archer" && enemy.hp === enemy.maxHp) damage *= 1.5;
  if (hero.classId === "archer" && !options.skill) damage *= 0.75;
  if (hero.classId === "crusader" && (enemy.type === "undead" || enemy.type === "demon")) damage *= 1.5;
  if (enemy.boss) damage *= 1 + gearStat("bossDamage");
  if (options.skill) damage *= Math.max(0.25, 1 + effectiveSkillDamage());
  const skillId = options.skill && hero.activeSkillIndex >= 0
    ? classById(hero.classId).skills[hero.activeSkillIndex]?.id
    : null;
  if (options.skill && skillId) {
    damage *= skillComboDamage(skillId);
    if (targetWasFullHp) damage *= 1 + skillComboValue(skillId, "fullHpBonus");
    if (targetWasAboveHalfHp) damage *= 1 + skillComboValue(skillId, "highHpBonus");
  }
  const damageType = options.damageType || (options.skill
    ? skillDamageType(skillId, hero.classId)
    : "physical");
  damage *= 1 + effectiveElementDamage(damageType);
  const skillCrit = options.skill
    ? RPGSkills.skillModifiers(hero.classId, options.skillIndex || 0, hero.skillTree)
      .filter(modifier => modifier.stat === "skillCrit")
      .reduce((sum, modifier) => sum + modifier.value, 0) + skillComboValue(skillId, "critBonus")
    : 0;
  const critical = rollCrit(skillCrit);
  if (critical) {
    damage *= RPGSystems.calculateFinalStat(hero.critMult, equippedStatModifiers().filter(modifier => modifier.stat === "critDamage"), "critDamage");
    if (options.skill && skillId) damage *= 1 + skillComboValue(skillId, "critOnlyBonus");
  }
  const penetrationStat = damageType === "physical" ? "armorPenetration" : "elementalPenetration";
  const penetration = RPGSystems.calculateFinalStat(1, equippedStatModifiers().filter(modifier => modifier.stat === penetrationStat), penetrationStat) - 1;
  const comboArmorBreak = options.skill && skillId ? skillComboValue(skillId, "penetration") : 0;
  const defense = Math.max(0, Math.ceil(enemy.def * (1 - penetration)) - comboArmorBreak);
  damage = Math.max(1, Math.floor(damage) - defense);
  enemy.hp -= damage;
  addDamageFloat(enemy.x, enemy.y, damage, critical);
  if (options.skill && skillId) {
    const comboShield = skillComboValue(skillId, "shieldOnHit") + skillComboValue(skillId, "shieldPerTarget");
    if (comboShield > 0) { hero.shield += comboShield; hero.shieldTurns = Math.max(hero.shieldTurns || 0, 2); }
    if (skillComboValue(skillId, "slowOnHit") > 0 && enemy.hp > 0) enemy.stun = Math.max(enemy.stun, skillComboValue(skillId, "slowOnHit"));
  }

  const leech = Math.min(0.35, Math.max(0, gearStat("leech") + gearStat("lifeSteal")));
  healHero(Math.floor(damage * (hero.classId === "berserker" ? 0.1 : 0) + damage * leech + gearStat("lifeOnHit")));
  if (hero.rage > 0) healHero(Math.floor(damage * 0.25));
  const statusDuration = effectiveStatusDuration();
  if (hero.classId === "witch" && !options.skill && Math.random() < Math.min(0.9, 0.35 + gearStat("poisonChance") + effectiveStatusChance())) enemy.poison = Math.max(enemy.poison, 3 + statusDuration);
  if (gearStat("poisonChance") > 0 && Math.random() < Math.min(0.9, gearStat("poisonChance") + effectiveStatusChance())) enemy.poison = Math.max(enemy.poison, 2 + statusDuration);
  if (gearStat("burnDamage") > 0 && Math.random() < Math.min(0.9, 0.25 + effectiveStatusChance())) enemy.burn = Math.max(enemy.burn, 2 + statusDuration);
  if (gearStat("stagger") > 0 && Math.random() < Math.min(0.9, gearStat("stagger") + effectiveStatusChance())) enemy.stun = Math.max(enemy.stun, 1 + statusDuration);
  if (gearStat("attackCostHp") > 0) hero.hp = Math.max(1, hero.hp - gearStat("attackCostHp"));
  if (hero.classId === "mace" && !options.skill && Math.random() < 0.2) {
    enemy.stun = Math.max(enemy.stun, 1);
    healHero(2);
  }
  return { damage, critical };
}

function healHero(amount) {
  if (amount > 0) {
    const healingBonus = effectiveModifierValue("healingBonus");
    hero.hp = Math.min(effectiveMaxHp(), hero.hp + Math.ceil(amount * Math.max(0, 1 + healingBonus)));
  }
}

function damageHero(amount, source = "quái vật", options = {}) {
  hero.hidden = false;
  if (godMode) { hero.hp = effectiveMaxHp(); return true; }
  if (hero.invisible > 0 && !options.ignoreInvisible) return false;
  if (hero.classId === "berserker") amount = Math.ceil(amount * 1.15);
  if (Math.random() * 100 < effectiveDodge()) {
    setMessage(`Bạn né được đòn đánh từ ${source}.`);
    return false;
  }
  if (hero.blockTurns > 0) {
    amount = Math.max(1, Math.ceil(amount * (1 - (hero.blockReduction || 0.55))));
    RPGCombatAnimation.emit("shield", hero.x, hero.y, "#8ed7ef", 2, { duration: 300 });
    setMessage("Thế thủ hấp thụ một phần sát thương từ đợt tấn công.");
  }
  const attacker = currentFloor.enemies.find(enemy => enemy.name === source);
  const damageType = options.damageType || attacker?.damageType || "physical";
  const resistance = Math.max(-0.5, Math.min(0.75, effectiveResistance(damageType)));
  const mitigated = Math.ceil(amount * (1 + gearStat("taken")) * (1 - Math.min(0.85, effectiveDamageReduction() + resistance)));
  const reduced = Math.max(1, mitigated - effectiveDefense() - (hero.skillWardTurns > 0 ? hero.skillWard : 0));
  const blocked = Math.min(hero.shield, reduced);
  hero.shield -= blocked;
  const hit = reduced - blocked;
  hero.hp = Math.max(0, hero.hp - hit);
  if (attacker && hero.holyRetaliation > 0 && currentFloor.enemies.includes(attacker)) {
    const reflected = Math.max(1, Math.floor(amount * hero.holyRetaliation));
    attacker.hp -= reflected;
    addDamageFloat(attacker.x, attacker.y, reflected);
    RPGCombatAnimation.emit("holy", attacker.x, attacker.y, "#ffe18a", 1);
    if (attacker.hp <= 0) killMonster(attacker);
  }
  if (hero.classId === "swordsman" && Math.random() < 0.25) {
    const reflected = Math.max(1, Math.floor(amount * 0.6));
    const attacker = currentFloor.enemies.find(enemy => enemy.name === source);
    if (attacker) {
      attacker.hp -= reflected;
      if (attacker.hp <= 0) killMonster(attacker);
    }
  }
  if (hero.hp <= 0 && hero.classId === "berserker" && hero.berserkerRevive) {
    hero.hp = 1;
    hero.berserkerRevive = false;
    setMessage("Máu Chiến giữ bạn đứng vững với 1 HP!");
    return true;
  }
  if (hero.hp <= 0 && hero.reviveCharge) {
    hero.reviveCharge = false;
    hero.hp = Math.max(1, Math.ceil(effectiveMaxHp() * 0.35));
    setMessage("Thánh lực bùng sáng, kéo bạn trở lại với 35% HP!");
    return true;
  }
  if (hero.hp <= 0) {
    endRun(false);
    return true;
  }
  return true;
}

function monsterDodgeChance(enemy) {
  if (!enemy || enemy.boss || enemy.miniBoss || enemy.stun > 0 || enemy.freeze > 0) return 0;
  let chance = enemy.dodge || 0;
  // Snakes need open ground to coil and slip away; tight passages remove most
  // of their evasion instead of letting them phase through solid walls.
  if (enemy.id === "snake") {
    const blocked = DIRECTIONS.reduce((count, direction) =>
      count + (isWall(enemy.x + direction.x, enemy.y + direction.y) ? 1 : 0), 0);
    if (blocked >= 2) chance *= 0.12;
    else if (blocked === 1) chance *= 0.55;
  }
  // Flying and phase-shifting creatures retain their identity, but control
  // effects and confined terrain remain reliable counters.
  return Math.max(0, Math.min(50, chance));
}

function attackMonster(enemy, multiplier = 1, options = {}) {
  if (!enemy || !currentFloor.enemies.includes(enemy)) return false;
  const skillId = options.skill && hero.activeSkillIndex >= 0
    ? classById(hero.classId).skills[hero.activeSkillIndex]?.id || ""
    : "";
  const rangedVisual = Boolean(options.ranged && skillId !== "execute");
  hero.attackAt = performance.now();
  hero.attackTarget = { x: enemy.x, y: enemy.y };
  hero.attackRanged = rangedVisual;
  hero.facing = { x: Math.sign(enemy.x - hero.x), y: Math.sign(enemy.y - hero.y) };
  RPGCombatAnimation.play(hero, "attack");
  if (skillId === "pierceShot") {
    RPGCombatAnimation.emitProjectile(hero, enemy, "#e6d38e", { style: "arrow", duration: 250 });
  } else if (skillId === "arrowRain") {
    RPGCombatAnimation.emitProjectile(
      { x: enemy.x, y: enemy.y - 5 },
      enemy,
      "#e6d38e",
      { style: "arrow", count: 3, spread: 3, duration: 300 }
    );
    RPGCombatAnimation.emit("impact", enemy.x, enemy.y, "#e8d494", 1, { duration: 300 });
  } else if (skillId === "fireball") {
    RPGCombatAnimation.emitProjectile(hero, enemy, "#ff813b", { style: "orb", duration: 280 });
  } else if (skillId === "drain") {
    RPGCombatAnimation.emit("drain", hero.x, hero.y, "#a487d2", 1, {
      fromX: enemy.x, fromY: enemy.y, duration: 360
    });
  }
  if (hero.blind > 0 && Math.random() < 0.5) {
    setMessage("Bị mù, bạn đánh trượt mục tiêu.");
    return true;
  }
  const dodgeChance = monsterDodgeChance(enemy);
  const accuracyBonus = (options.skill ? 12 : 0) +
    (options.ranged ? 6 : 0) +
    (hero.classId === "archer" ? 5 : 0);
  if (dodgeChance > 0 && Math.random() * 100 < Math.max(0, dodgeChance - accuracyBonus)) {
    setMessage(`${enemy.name} né được đòn đánh! ${enemy.id === "snake" ? "Hãy ép nó vào hành lang hẹp hoặc khống chế trước khi ra đòn." : "Kỹ năng và hiệu ứng khống chế giúp giảm khả năng né."}`);
    return true;
  }
  hero.hidden = false;
  const result = heroDamage(enemy, multiplier, options);
  const damageType = options.damageType || (options.skill ? skillDamageType(skillId, hero.classId) : "physical");
  const skillArt = {
    holyShield:"wudang_guard", judgement:"wudang_sword",
    whirl:"huashan_blade", lunge:"huashan_blade",
    pierceShot:"tang_needles", arrowRain:"tang_rain",
    curse:"demon_blood", drain:"demon_soul",
    stunStrike:"shaolin_impact", quake:"shaolin_quake",
    fireball:"sword_array", frost:"sword_rain",
    rage:"kunlun_lightning", leap:"kunlun_leap",
    vanish:"emei_veil", execute:"emei_execute"
  };
  const skillImpact = {
    stunStrike:["slam","#f2bd71"], quake:["quake","#e7b66f"], whirl:["slash","#e2edf5"],
    lunge:["slash","#d8e6ee"], frost:["ice","#9be7ff"], curse:["poison","#9cdd70"],
    judgement:["holy","#fff0ad"], execute:["shadow","#c9b4f2"],
    pierceShot:["arrow","#d7e4a2"], arrowRain:["impact","#b7d66b"],
    fireball:["holy","#9ed7fa"], rage:["holy","#ffe08c"], leap:["impact","#ffe08c"],
    drain:["shadow","#d5a0df"], vanish:["shadow","#b8e8d8"]
  }[skillId];
  if (skillImpact) RPGCombatAnimation.emit(skillImpact[0], enemy.x, enemy.y, skillImpact[1], skillId === "quake" ? 2 : 1, {
    duration: 440, artId: skillArt[skillId] || null
  });
  RPGCombatAnimation.play(enemy, "hit", {
    effect: combatEffectForDamage(damageType, skillId), x: enemy.x, y: enemy.y,
    color: result.critical ? "#ffe28a" : damageType === "fire" ? "#ff813b" :
      damageType === "ice" ? "#83d8f2" : damageType === "poison" ? "#91d252" :
        damageType === "shadow" ? "#a487d2" : damageType === "holy" ? "#ffe18a" : "#f08c76",
    count: result.critical ? 3 : 1
  });
  let text = `${enemy.name} nhận ${result.damage} sát thương${result.critical ? " chí mạng" : ""}.`;
  if (enemy.thorns && !options.ranged) {
    damageHero(enemy.thorns, `${enemy.name}`);
    text += ` Gai phản lại ${enemy.thorns} sát thương.`;
  }
  if (enemy.hp <= 0) {
    const goldBeforeKill = hero.gold;
    const killed = killMonster(enemy);
    const killShield = skillId ? skillComboValue(skillId, "shieldOnKill") : 0;
    if (killed && killShield > 0) { hero.shield += killShield; hero.shieldTurns = Math.max(hero.shieldTurns || 0, 2); }
    text += ` ${enemy.name} bị hạ!`;
    const goldReward = hero.gold - goldBeforeKill;
    if (killed && goldReward > 0) text += ` Nhận ${goldReward} vàng.`;
  }
  setMessage(text);
  return true;
}

function killMonster(enemy) {
  if (!enemy || !currentFloor.enemies.includes(enemy)) return false;
  RPGCombatAnimation.play(enemy, "death", { effect: "impact", x: enemy.x, y: enemy.y, color: enemy.boss || enemy.miniBoss ? "#ffb951" : "#d9c4a8", count: enemy.boss || enemy.miniBoss ? 5 : 2 });
  currentFloor.deaths.push({ enemy, x: enemy.x, y: enemy.y, diedAt: performance.now(), seed: Math.random() * Math.PI * 2 });
  currentFloor.enemies = currentFloor.enemies.filter(candidate => candidate !== enemy);
  if (enemy.mercenaryId) {
    const profile = enemy.mercenaryProfile || MERCENARIES.find(mercenary => mercenary.id === enemy.mercenaryId);
    if (profile) {
      hero.mercenary = { ...profile, hp: profile.hp, maxHp: profile.hp, remainingDungeons: 2,
        x: enemy.x, y: enemy.y, gear: createMercenaryGear(profile) };
      setMessage(`${profile.name} công nhận sức mạnh của bạn và gia nhập đội.`);
      return true;
    }
  }
  if (typeof RPGCodex !== "undefined") {
    RPGCodex.setDiscovery(`${enemy.boss || enemy.miniBoss ? "boss" : "monster"}:${enemy.id}`, "discovered", "Đánh bại trong dungeon");
    if (enemy.boss || enemy.miniBoss) RPGCodex.setDiscovery(`dungeon-boss:${enemy.id}`, "discovered", "Đánh bại trùm");
    RPGCodex.record(enemy.boss || enemy.miniBoss ? "boss-killed" : "monster-killed", {
      id: enemy.id, title: enemy.name, depth: run.depth
    });
  }
  hero.kills++;
  awardMonsterMaterials(enemy);
  // Dungeon keys are guaranteed drops from their assigned carriers, regardless of
  // monster body type. One key is assigned for each locked chest on this floor.
  for (const keyType of enemy.dungeonKeys || []) {
    const keyItem = USABLE_ITEMS.find(item => item.type === keyType);
    if (keyItem) spawnLootDrop("consumable", keyItem, 1, enemy, { source: "dungeon-key", dungeonDepth: run.depth });
  }
  // Ordinary usable loot remains restricted to humanoid enemies; key carriers above
  // are a separate dungeon mechanic and can be any monster.
  if (enemy.humanoid) {
    if (enemy.boss || enemy.miniBoss) dropGearLoot("boss", enemy, { curseChance: 0.25 });
    else if (enemy.gearCarrier) dropGearLoot("monster", enemy, { curseChance: 0.30, item: enemy.gearItem });
    dropConsumableLoot(enemy.boss || enemy.miniBoss ? "boss" : "monster", enemy);
  }
  if (enemy.meatDropChance && Math.random() < enemy.meatDropChance) {
    const rawMeat = USABLE_ITEMS.find(item => item.type === "rawMeat");
    if (rawMeat) spawnLootDrop("consumable", rawMeat, 1, enemy);
  }
  const goldScale = enemy.boss || enemy.miniBoss ? 0.25 : 0.3;
  grantGold(Math.max(1, Math.floor(randomBetween(enemy.gold[0], enemy.gold[1]) *
    goldScale * (hero.classId === "crusader" ? 0.65 : 1) * (1 + gearStat("goldPct")))));
  gainXp(enemy.xp);
  if (hero.classId === "witch" && enemy.poison > 0) healHero(2);
  healHero(gearStat("killHeal"));
  if (hero.classId === "assassin") hero.cd = hero.cd.map(cooldown => Math.max(0, cooldown - 1));
  if (enemy.poison > 0 && hero.classId === "witch") {
    const nearby = currentFloor.enemies.find(other => distance(other, enemy) <= 1);
    if (nearby) nearby.poison = Math.max(nearby.poison, 2);
  }
  if (enemy.deathBurst) {
    if (distance(hero, enemy) <= 1) {
      damageHero(enemy.deathBurst, `${enemy.name} phát nổ`, { ignoreInvisible: true, damageType: enemy.damageType });
      if (hero.hp > 0 && enemy.deathPoison) hero.poison = Math.max(hero.poison, enemy.deathPoison);
      setMessage(`${enemy.name} phát nổ khi bị hạ! Rời khỏi xác ong để tránh độc.`);
      if (typeof RPGSound !== "undefined") RPGSound.SFX.beeBurst();
    }
  }
  if (enemy.explode) {
    if (distance(hero, enemy) <= 1) damageHero(enemy.explode, `${enemy.name} phát nổ`, { ignoreInvisible: true, damageType: enemy.damageType });
    for (const other of [...currentFloor.enemies]) {
      if (distance(other, enemy) <= 1) {
        other.hp -= enemy.explode;
        if (other.hp <= 0) killMonster(other);
      }
    }
  }
  return true;
}

function gainXp(amount) {
  if (!amount || hero.level >= 15) return;
  hero.xp += amount;
  while (hero.xp >= hero.xpNext && hero.level < 15) {
    hero.xp -= hero.xpNext;
    hero.level++;
    hero.xpNext = Math.ceil(hero.xpNext * 1.35);
    hero.maxHp += 3;
    hero.atk += 1;
    hero.hp = Math.min(hero.maxHp, hero.hp + 5);
    hero.skillPoints++;
    let milestoneReward = false;
    if (hero.level % 3 === 0 && !hero.rewardedMilestones.includes(hero.level)) {
      hero.rewardedMilestones.push(hero.level);
      grantGold(10 + hero.level * 2);
      milestoneReward = true;
    }
    setMessage(`Lên cấp ${hero.level}! +1 ATK, +3 HP tối đa và một điểm nội tại.${milestoneReward ? " Thưởng mốc: thêm vàng." : ""}`);
  }
  if (hero.level >= 15) {
    hero.xp = 0;
    hero.xpNext = 0;
    setMessage("Đã đạt cấp tối đa 15. Kinh nghiệm không còn tăng cấp.");
  }
}

function randomBetween(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function adjacentMonster(x = hero.x, y = hero.y) {
  return currentFloor.enemies.find(enemy => Math.abs(enemy.x - x) + Math.abs(enemy.y - y) === 1);
}

function monsterOnRay(maxRange, includeStart = false) {
  const direction = hero.facing;
  for (let step = includeStart ? 0 : 1; step <= maxRange; step++) {
    const x = hero.x + direction.x * step, y = hero.y + direction.y * step;
    if (isWall(x, y)) return null;
    const enemy = currentFloor.enemies.find(candidate => candidate.x === x && candidate.y === y);
    if (enemy) return { enemy, x, y, step };
  }
  return null;
}

function nearestMonster(range) {
  return currentFloor.enemies
    .map(enemy => ({ enemy, distance: distance(hero, enemy) }))
    .filter(item => item.distance <= range)
    .sort((a, b) => a.distance - b.distance)[0]?.enemy || null;
}

function previewSkillTiles(index) {
  if (!hero || !currentFloor) return [];
  const skill = classById(hero.classId).skills[index];
  if (!skill) return [];
  const id = skill.id, tiles = [], add = (x, y) => { if (inBounds(x, y) && !tiles.some(tile => tile.x === x && tile.y === y)) tiles.push({ x, y }); };
  const ray = (range, stopAtEnemy = true) => {
    let last = null;
    for (let step = 1; step <= range; step++) {
      const x = hero.x + hero.facing.x * step, y = hero.y + hero.facing.y * step;
      if (isWall(x, y)) break;
      last = { x, y }; add(x, y);
      if (stopAtEnemy && currentFloor.enemies.some(enemy => enemy.x === x && enemy.y === y)) break;
    }
    return last;
  };
  const addEnemies = predicate => currentFloor.enemies.filter(predicate).forEach(enemy => add(enemy.x, enemy.y));
  switch (id) {
    case "stunStrike": ray(2); addEnemies(enemy => distance(enemy, hero) === 1); break;
    case "quake": addEnemies(enemy => distance(enemy, hero) <= 2); break;
    case "whirl": addEnemies(enemy => Math.max(Math.abs(enemy.x - hero.x), Math.abs(enemy.y - hero.y)) <= 1 + skillComboValue(id, "radiusBonus")); break;
    case "lunge": ray(4 + skillComboValue(id, "rangeBonus")); break;
    case "pierceShot": ray(7 + skillComboValue(id, "rangeBonus"), false); break;
    case "arrowRain": addEnemies(enemy => distance(enemy, hero) <= 5 + skillComboValue(id, "rangeBonus") && hasLineOfSight(hero, enemy)); break;
    case "fireball": {
      const line = ray(6, true); const center = line || { x: hero.x, y: hero.y };
      add(center.x, center.y);
      const radius = 1 + skillComboValue(id, "radiusBonus");
      for (let y = center.y - radius; y <= center.y + radius; y++) for (let x = center.x - radius; x <= center.x + radius; x++) add(x, y);
      break;
    }
    case "frost": addEnemies(enemy => distance(enemy, hero) <= 3); break;
    case "curse": case "drain": case "execute": { const enemy = nearestMonster(5); if (enemy) add(enemy.x, enemy.y); break; }
    case "judgement": addEnemies(enemy => distance(enemy, hero) === 1); break;
    case "leap": {
      let landing = { x: hero.x, y: hero.y };
      for (let step = 1; step <= 3 + skillComboValue(id, "rangeBonus"); step++) {
        const x = hero.x + hero.facing.x * step, y = hero.y + hero.facing.y * step;
        if (isWall(x, y) || currentFloor.enemies.some(enemy => enemy.x === x && enemy.y === y)) break;
        landing = { x, y };
      }
      add(landing.x, landing.y); addEnemies(enemy => Math.max(Math.abs(enemy.x - landing.x), Math.abs(enemy.y - landing.y)) <= 1); break;
    }
    default: add(hero.x, hero.y); break;
  }
  return tiles;
}

function skillAimHasLineOfSight(from, to) {
  let x0 = from.x, y0 = from.y;
  const x1 = to.x, y1 = to.y;
  const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
  const dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
  let error = dx + dy;
  while (x0 !== x1 || y0 !== y1) {
    const twice = 2 * error;
    if (twice >= dy) { error += dy; x0 += sx; }
    if (twice <= dx) { error += dx; y0 += sy; }
    if (x0 === x1 && y0 === y1) return true;
    if (isWall(x0, y0)) return false;
  }
  return true;
}

function skillAimTiles(index) {
  if (!hero || !currentFloor) return [];
  const id = classById(hero.classId).skills[index]?.id;
  const enemies = currentFloor.enemies.filter(enemy => enemy.hp > 0);
  if (id === "pierceShot") {
    const tiles = [];
    for (const enemy of enemies) {
      const dx = enemy.x - hero.x, dy = enemy.y - hero.y;
      const range = Math.max(Math.abs(dx), Math.abs(dy));
      if (range < 1 || range > 7 + skillComboValue(id, "rangeBonus") || (!revealMap && !isVisible(enemy.x, enemy.y))) continue;
      if (!(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) continue;
      let blocked = false;
      for (let step = 1; step <= range; step++) {
        if (isWall(hero.x + Math.sign(dx) * step, hero.y + Math.sign(dy) * step)) { blocked = true; break; }
      }
      if (!blocked) tiles.push({ x: enemy.x, y: enemy.y });
    }
    return tiles;
  }
  if (id === "arrowRain") {
    return enemies
      .filter(enemy => (revealMap || isVisible(enemy.x, enemy.y)) && distance(hero, enemy) <= 5 + skillComboValue(id, "rangeBonus") && skillAimHasLineOfSight(hero, enemy))
      .map(enemy => ({ x: enemy.x, y: enemy.y }));
  }
  if (id === "curse" || id === "drain" || id === "execute") {
    return enemies
      .filter(enemy => (revealMap || isVisible(enemy.x, enemy.y)) && distance(hero, enemy) <= 5 && skillAimHasLineOfSight(hero, enemy))
      .map(enemy => ({ x: enemy.x, y: enemy.y }));
  }
  if (id === "fireball") {
    const tiles = [];
    for (let y = Math.max(0, hero.y - 6); y <= Math.min(MAP_HEIGHT - 1, hero.y + 6); y++) {
      for (let x = Math.max(0, hero.x - 6); x <= Math.min(MAP_WIDTH - 1, hero.x + 6); x++) {
        if ((x !== hero.x || y !== hero.y) && Math.max(Math.abs(x - hero.x), Math.abs(y - hero.y)) <= 6 &&
            !isWall(x, y) && (revealMap || isVisible(x, y)) && skillAimHasLineOfSight(hero, { x, y })) tiles.push({ x, y });
      }
    }
    return tiles;
  }
  return [];
}

function cancelSkillAim() {
  if (!skillAim) return;
  skillAim = null;
  ui.canvas.style.cursor = "default";
  setMessage("Đã hủy chọn mục tiêu kỹ năng.");
  render();
}

function skillAimFallbackTiles(index) {
  if (!hero || !currentFloor) return [];
  const id = classById(hero.classId).skills[index]?.id;
  const range = id === "pierceShot" ? 7 + skillComboValue(id, "rangeBonus") : 5;
  const tiles = [];
  for (let y = Math.max(0, hero.y - range); y <= Math.min(MAP_HEIGHT - 1, hero.y + range); y++) {
    for (let x = Math.max(0, hero.x - range); x <= Math.min(MAP_WIDTH - 1, hero.x + range); x++) {
      const dx = x - hero.x, dy = y - hero.y;
      const distanceInTiles = Math.max(Math.abs(dx), Math.abs(dy));
      if (!distanceInTiles || distanceInTiles > range || isWall(x, y)) continue;
      // Execute must still display its target area when no enemies are nearby.
      // Do not let fog-of-war erase the selection overlay around the Assassin.
      if (id !== "execute" && !revealMap && !isVisible(x, y)) continue;
      if (id === "pierceShot" && !(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) continue;
      if (!skillAimHasLineOfSight(hero, { x, y })) continue;
      tiles.push({ x, y });
    }
  }
  return tiles;
}

function drawCombatTargetPreview() {
  if (!hero || !currentFloor) return;
  const ctx = ui.ctx;
  const isSkill = combatPreview?.type === "skill";
  const aimSkillId = skillAim ? classById(hero.classId).skills[skillAim.index]?.id : null;
  const showExecuteAimArea = aimSkillId === "execute";
  const aimedTiles = skillAim ? skillAimTiles(skillAim.index) : [];
  const tiles = skillAim
    ? (aimedTiles.length ? aimedTiles : skillAimFallbackTiles(skillAim.index))
    : isSkill ? previewSkillTiles(combatPreview.index) : (() => {
      const target = monsterOnRay(1);
      return target ? [{ x: target.x, y: target.y }] : [{ x: hero.x + hero.facing.x, y: hero.y + hero.facing.y }];
    })();
  if (!tiles.length) return;
  ctx.save();
  for (const tile of tiles) {
    if (isWall(tile.x, tile.y) || (!revealMap && !isVisible(tile.x, tile.y) && !showExecuteAimArea)) continue;
    const enemy = currentFloor.enemies.some(candidate => candidate.x === tile.x && candidate.y === tile.y);
    const px = tile.x * TILE, py = tile.y * TILE;
    ctx.fillStyle = enemy ? "rgba(255, 91, 74, 0.30)" : "rgba(105, 190, 235, 0.20)";
    ctx.strokeStyle = enemy ? "#ff9a78" : "#9bdcff";
    ctx.lineWidth = 1.8;
    ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
    ctx.strokeRect(px + 2, py + 2, TILE - 4, TILE - 4);
    ctx.fillStyle = enemy ? "#ffe0bf" : "#d8f3ff";
    ctx.fillRect(px + 10, py + 10, 4, 4);
  }
  ctx.restore();
}

function skillCooldown(index) {
  const skill = classById(hero.classId).skills[index];
  const mageBonus = hero.classId === "mage" ? 1 : 0;
  const treeCd = RPGSkills.skillModifiers(hero.classId, index, hero.skillTree)
    .filter(modifier => modifier.stat === "cooldownReduction")
    .reduce((sum, modifier) => sum + modifier.value, 0);
  const equipmentCd = Math.round(gearStat("cd")) + Math.floor(skill.cd * Math.min(0.4, Math.max(0, effectiveCooldownReduction())));
  const attackSpeedCd = Math.floor(skill.cd * Math.min(0.2, Math.max(0, effectiveModifierValue("attackSpeed"))));
  const comboCd = skillComboValue(skill.id, "cooldownReduction");
  return Math.max(1, skill.cd - mageBonus - hero.cdBonus[index] - equipmentCd - attackSpeedCd - Math.round(treeStat("cd")) - treeCd - comboCd);
}

function useSkill(index, aimTarget = null) {
  if (!hero || gameEnded || overlayAction) return;
  const skillIdForAim = classById(hero.classId).skills[index]?.id;
  // These are the skills that resolve against a chosen enemy/tile, including every
  // skill whose hit is processed as a ranged attack in performSkill().
  const targetableSkills = ["pierceShot", "arrowRain", "fireball", "curse", "drain", "execute"];

  // Handle a repeated activation (keyboard hotkey or skill button) before cooldown/mana guards.
  // The actual cast still passes through the normal guards below.
  if (!aimTarget && skillAim?.index === index && targetableSkills.includes(skillIdForAim)) {
    const validTiles = skillAimTiles(index);
    const validEnemies = currentFloor.enemies
      .filter(enemy => enemy.hp > 0 && validTiles.some(tile => tile.x === enemy.x && tile.y === enemy.y))
      .sort((a, b) => distance(hero, a) - distance(hero, b));
    const autoTarget = validEnemies[0];
    if (!autoTarget) {
      setMessage("Không có quái hợp lệ trong tầm để tự động khóa mục tiêu.");
      return;
    }
    skillAim = null;
    ui.canvas.style.cursor = "default";
    setMessage(`Đã khóa mục tiêu: ${autoTarget.name}.`);
    useSkill(index, { x: autoTarget.x, y: autoTarget.y });
    return;
  }

  if (!godMode && hero.cd[index] > 0) {
    setMessage(`Kỹ năng đang hồi chiêu: còn ${hero.cd[index]} lượt.`);
    return;
  }
  const manaCost = effectiveManaCost(index);
  if (!godMode && (hero.mana || 0) < manaCost) {
    setMessage(`Không đủ năng lượng. Kỹ năng cần ${manaCost} MP.`);
    return;
  }
  if (!aimTarget && targetableSkills.includes(skillIdForAim)) {
    skillAim = { index };
    searchMode = false;
    ui.canvas.style.cursor = "crosshair";
    const searchHint = document.querySelector("#search-hint");
    if (searchHint) searchHint.hidden = true;
    setMessage("Hãy chọn mục tiêu để bắn. Nhấn lại kỹ năng để tự động khóa quái gần nhất.");
    render();
    return;
  }
  hero.hidden = false;
  const previousCooldowns = [...hero.cd];
  hero.activeSkillIndex = index;
  const success = performSkill(index, aimTarget);
  hero.activeSkillIndex = -1;
  if (!success) return;
  hero.mana = godMode ? effectiveMaxMana() : Math.max(0, hero.mana - manaCost);
  hero.cd[index] = godMode ? 0 : skillCooldown(index);
  const castSkillId = classById(hero.classId).skills[index].id;
  const castShield = skillComboValue(castSkillId, "shieldOnCast");
  if (castShield) { hero.shield += castShield; hero.shieldTurns = Math.max(hero.shieldTurns || 0, 2); }
  if (treeRank("def") >= 2) {
    hero.skillWard = Math.max(hero.skillWard || 0, 2);
    hero.skillWardTurns = Math.max(hero.skillWardTurns || 0, 2);
  }
  const skillId = classById(hero.classId).skills[index].id;
  if (typeof RPGCodex !== "undefined") {
    RPGCodex.setDiscovery(`skill:${hero.classId}:${skillId}`, "discovered", "Sử dụng kỹ năng");
    RPGCodex.record("skill-used", { id: skillId, title: classById(hero.classId).skills[index].name, classId: hero.classId });
  }
  const effect = skillCastEffect(skillId);
  const skillColors = {
    stunStrike:"#f2bd71", quake:"#e7b66f", whirl:"#e2edf5", lunge:"#d8e6ee",
    pierceShot:"#c7e99d", arrowRain:"#d6edab", fireball:"#ff8b43", frost:"#9be7ff",
    curse:"#9cdd70", drain:"#bb94e9", holyShield:"#ffe5a0", judgement:"#fff0ad",
    rage:"#ff7654", leap:"#ffc078", vanish:"#b59be9", execute:"#c9b4f2"
  };
  const effectColor = skillColors[skillId] || (effect === "fire" ? "#ff813b" : effect === "ice" ? "#83d8f2" :
    effect === "poison" ? "#91d252" : effect === "shadow" ? "#a487d2" :
      effect === "shield" || effect === "holy" ? "#ffe18a" : "#f08c76");
  hero.skillAnimation = { id: skillId, startedAt: performance.now(), duration: skillId === "leap" ? 620 : 540 };
  const castArt = ({
    holyShield:"wudang_guard", judgement:"wudang_sword", whirl:"huashan_blade", lunge:"huashan_blade",
    pierceShot:"tang_needles", arrowRain:"tang_rain", curse:"demon_blood", drain:"demon_soul",
    stunStrike:"shaolin_impact", quake:"shaolin_quake", fireball:"sword_array", frost:"sword_rain",
    rage:"kunlun_lightning", leap:"kunlun_leap", vanish:"emei_veil", execute:"emei_execute"
  })[skillId];
  RPGCombatAnimation.play(hero, "cast", { effect, x: hero.x, y: hero.y, color: effectColor, count: ["shield", "rain", "whirl", "holy"].includes(effect) ? 3 : 1 });
  if (castArt) RPGCombatAnimation.emit(effect, hero.x, hero.y, effectColor, 1, { duration: 540, artId: castArt });
  const castEffects = {
    stunStrike:["impact",1], quake:["quake",3], whirl:["whirl",3], lunge:["wind",2],
    pierceShot:["arrow",1], arrowRain:["rain",4], fireball:["fire",3], frost:["ice",4],
    curse:["poison",3], drain:["drain",2], holyShield:["holy",3], judgement:["holy",3],
    rage:["buff",3], leap:["quake",3], vanish:["shadow",3], execute:["slash",2]
  };
  const [castType, castCount] = castEffects[skillId] || ["cast",1];
  RPGCombatAnimation.emit(castType, hero.x, hero.y, effectColor, castCount, { duration: skillId === "quake" || skillId === "leap" ? 560 : 430 });
  if (hero.classId === "mage") healHero(1);
  completeTurn(previousCooldowns);
}

function performSkill(index, aimTarget = null) {
  const id = classById(hero.classId).skills[index].id;
  let enemy, target, center, hit = false;
  switch (id) {
    case "stunStrike":
      target = monsterOnRay(2);
      enemy = target?.enemy || adjacentMonster();
      if (!enemy) return noTarget();
      {
        const heavyHit = enemy.stun > 0;
        attackMonster(enemy, heavyHit ? 2.25 : 1.85, { skill: true });
        if (currentFloor.enemies.includes(enemy)) applyStun(enemy, 2);
        if (heavyHit) setMessage("Nện Phá Giáp nghiền nát mục tiêu đang choáng!");
      }
      return true;
    case "quake":
      target = currentFloor.enemies.filter(item => distance(hero, item) <= 2);
      if (!target.length) return noTarget();
      let stunnedCount = 0;
      target.forEach(item => {
        attackMonster(item, item.stun > 0 ? 1.25 + skillComboValue("quake", "stunnedBonus") : 1.25, { skill: true });
        if (currentFloor.enemies.includes(item)) {
          applyStun(item, 1);
          stunnedCount++;
        }
      });
      if (stunnedCount) {
        const gainedShield = Math.min(10, stunnedCount * (2 + skillComboValue("quake", "shieldPerTarget")));
        hero.shield += gainedShield;
        hero.shieldTurns = Math.max(hero.shieldTurns, 3);
      }
      setMessage(`Chấn Địa làm choáng ${stunnedCount} kẻ địch và tạo tối đa ${Math.min(10, stunnedCount * 2)} khiên.`);
      return true;
    case "whirl":
      target = currentFloor.enemies.filter(item =>
        Math.max(Math.abs(item.x - hero.x), Math.abs(item.y - hero.y)) <= 1 + skillComboValue("whirl", "radiusBonus")
      );
      if (!target.length) return noTarget();
      target.forEach(item => attackMonster(item, 1.5, { skill: true }));
      setMessage(`Kiếm Vũ quét trúng ${target.length} mục tiêu quanh bạn.`);
      return true;
    case "lunge":
      for (let step = 1; step <= 4 + skillComboValue("lunge", "rangeBonus"); step++) {
        const x = hero.x + hero.facing.x * step, y = hero.y + hero.facing.y * step;
        if (isWall(x, y)) break;
        enemy = currentFloor.enemies.find(item => item.x === x && item.y === y);
        if (enemy) {
          hero.moveFrom = { x: hero.x, y: hero.y };
          hero.moveAt = performance.now();
          hero.x = x - hero.facing.x;
          hero.y = y - hero.facing.y;
          hero.leapAt = performance.now();
          attackMonster(enemy, enemy.stun > 0 ? 2.8 : 2.4, { skill: true });
          return true;
        }
      }
      return noTarget();
    case "pierceShot": {
      if (!aimTarget) return noTarget();
      const dx = aimTarget.x - hero.x, dy = aimTarget.y - hero.y;
      const range = Math.max(Math.abs(dx), Math.abs(dy));
      if (range < 1 || range > 7 + skillComboValue("pierceShot", "rangeBonus") ||
          !(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) return noTarget();
      for (let step = 1; step <= range; step++) {
        const x = hero.x + Math.sign(dx) * step, y = hero.y + Math.sign(dy) * step;
        if (isWall(x, y)) break;
        enemy = currentFloor.enemies.find(item => item.x === x && item.y === y);
        if (enemy) {
          attackMonster(enemy, 1.65, { skill: true, ranged: true });
          hit = true;
        }
      }
      if (!hit) return noTarget();
      return true;
    }
    case "arrowRain":
      enemy = currentFloor.enemies.find(item => item.x === aimTarget?.x && item.y === aimTarget?.y);
      if (!enemy || distance(hero, enemy) > 5 + skillComboValue("arrowRain", "rangeBonus") || !skillAimHasLineOfSight(hero, enemy)) return noTarget();
      attackMonster(enemy, 1.05, { skill: true, ranged: true });
      return true;
    case "fireball":
      if (!aimTarget || isWall(aimTarget.x, aimTarget.y) ||
          Math.max(Math.abs(aimTarget.x - hero.x), Math.abs(aimTarget.y - hero.y)) > 6 ||
          !skillAimHasLineOfSight(hero, aimTarget)) return noTarget();
      center = { x: aimTarget.x, y: aimTarget.y };
      for (const item of [...currentFloor.enemies]) {
        if (Math.abs(item.x - center.x) <= 1 + skillComboValue("fireball", "radiusBonus") && Math.abs(item.y - center.y) <= 1 + skillComboValue("fireball", "radiusBonus")) {
          attackMonster(item, 2, { skill: true, ranged: true });
          item.burn = Math.max(item.burn, 3 + skillComboValue("fireball", "durationBonus"));
          hit = true;
        }
      }
      if (!hit && !igniteGrass(center)) return noTarget();
      return true;
    case "frost":
      target = currentFloor.enemies.filter(item => distance(hero, item) <= 3);
      if (!target.length) return noTarget();
      target.forEach(item => {
        attackMonster(item, 1.2, { skill: true });
        item.freeze = Math.max(item.freeze, 2 + Math.floor(gearStat("freeze")) + (treeRank("int") >= 2 ? 1 : 0) + skillComboValue("frost", "statusBonus"));
      });
      return true;
    case "curse":
      enemy = currentFloor.enemies.find(item => item.x === aimTarget?.x && item.y === aimTarget?.y);
      if (!enemy || enemy.hp <= 0 || distance(hero, enemy) > 5 || !skillAimHasLineOfSight(hero, enemy)) return noTarget();
      attackMonster(enemy, 1.1, { skill: true, ranged: true });
      if (currentFloor.enemies.includes(enemy)) {
        enemy.poison = Math.max(enemy.poison, 5 + skillComboValue("curse", "durationBonus"));
        if (!enemy.curseWeakened) {
          enemy.atk = Math.max(1, Math.floor(enemy.atk * 0.7));
          enemy.curseWeakened = true;
        }
        RPGCombatAnimation.emit("poison", enemy.x, enemy.y, "#91d252", 1);
        setMessage(`${enemy.name} trúng Độc Chú Ăn Mòn: nhiễm độc và suy yếu.`);
      }
      return true;
    case "drain":
      enemy = currentFloor.enemies.find(item => item.x === aimTarget?.x && item.y === aimTarget?.y);
      if (!enemy || enemy.hp <= 0 || distance(hero, enemy) > 5 || !skillAimHasLineOfSight(hero, enemy)) return noTarget();
      {
        const before = enemy.hp;
        attackMonster(enemy, 1.85, { skill: true, ranged: true });
        const hpBeforeHeal = hero.hp;
        healHero(Math.floor(Math.max(0, before - Math.max(0, enemy.hp)) * (0.7 + skillComboValue("drain", "healRatioBonus"))));
        const healed = hero.hp - hpBeforeHeal;
        if (healed > 0) {
          RPGCombatAnimation.emit("heal", hero.x, hero.y, "#8de3a1", 1);
          if (settings.damage) damageFloats.push({ x: hero.x, y: hero.y, text: `+${healed}`, critical: false, heal: true, age: 0 });
        }
      }
      return true;
    case "holyShield":
      hero.shield = Math.max(hero.shield, Math.ceil((10 + 2 * hero.def) * (1 + skillComboValue("holyShield", "shieldMultiplier"))));
      hero.shieldTurns = 5 + skillComboValue("holyShield", "durationBonus");
      hero.holyRetaliation = 0.3 + skillComboValue("holyShield", "reflectionBonus");
      hero.holyRetaliationTurns = 3;
      hero.poison = 0;
      hero.burn = 0;
      healHero(3);
      setMessage(`Thánh Thuẫn tạo ${hero.shield} khiên, phản 30% sát thương trong 3 lượt và hồi 3 HP.`);
      return true;
    case "judgement":
      enemy = adjacentMonster();
      if (!enemy) return noTarget();
      attackMonster(enemy, 2.0, { skill: true });
      {
        const hpBefore = hero.hp;
        healHero(5 + hero.level + skillComboValue("judgement", "healBonus"));
        const healed = hero.hp - hpBefore;
        if (healed > 0) {
          RPGCombatAnimation.emit("heal", hero.x, hero.y, "#8de3a1", 1);
          if (settings.damage) damageFloats.push({ x: hero.x, y: hero.y, text: `+${healed}`, critical: false, heal: true, age: 0 });
        }
      }
      return true;
    case "rage":
      hero.rage = 4 + skillComboValue("rage", "durationBonus");
      hero.rageBonus = skillComboValue("rage", "rageBonus");
      setMessage("Huyết Cuồng: tăng sức tấn công và hút máu trong thời gian hiệu lực.");
      return true;
    case "leap":
      target = { x: hero.x, y: hero.y };
      for (let step = 1; step <= 3 + skillComboValue("leap", "rangeBonus"); step++) {
        const x = hero.x + hero.facing.x * step, y = hero.y + hero.facing.y * step;
        if (isWall(x, y) || currentFloor.enemies.some(item => item.x === x && item.y === y)) break;
        target = { x, y };
      }
      if (target.x === hero.x && target.y === hero.y) return noTarget();
      hero.leapAt = performance.now();
      hero.moveFrom = { x: hero.x, y: hero.y };
      hero.moveAt = hero.leapAt;
      hero.x = target.x;
      hero.y = target.y;
      RPGCombatAnimation.emit("impact", target.x, target.y, "#ffd078", 1, { duration: 360 });
      target = currentFloor.enemies.filter(item =>
        Math.max(Math.abs(item.x - hero.x), Math.abs(item.y - hero.y)) <= 1
      );
      if (!target.length) setMessage("Bạn đáp xuống trong tiếng động dữ dội.");
      target.forEach(item => {
        attackMonster(item, 1.8, { skill: true });
        item.stun = Math.max(item.stun, 1 + skillComboValue("leap", "statusBonus"));
      });
      return true;
    case "vanish":
      hero.invisible = 4 + skillComboValue("vanish", "durationBonus");
      hero.guaranteedCrit = true;
      setMessage("Bạn tan vào bóng tối. Đòn kế tiếp chắc chắn chí mạng.");
      return true;
    case "execute":
      enemy = currentFloor.enemies.find(item => item.x === aimTarget?.x && item.y === aimTarget?.y);
      if (!enemy || enemy.hp <= 0 || distance(hero, enemy) > 5 || !skillAimHasLineOfSight(hero, enemy)) return noTarget();
      {
        const step = findPathStep(enemy, hero, new Set(currentFloor.enemies.map(item => `${item.x},${item.y}`)));
        if (step) {
          hero.x = step.x;
          hero.y = step.y;
        }
        const baseLethal = enemy.hp / enemy.maxHp < 0.3;
        const comboLethal = enemy.hp / enemy.maxHp < 0.3 + skillComboValue("execute", "executeThreshold");
        attackMonster(enemy, baseLethal && enemy.boss ? 3.25 : 2.25, { skill: true, ranged: true });
        if (comboLethal && !enemy.boss && currentFloor.enemies.includes(enemy)) {
          enemy.hp = 0;
          killMonster(enemy);
          setMessage(`${enemy.name} bị kết liễu!`);
        }
      }
      return true;
    default:
      return false;
  }
}

function applyStun(enemy, duration) {
  if (!currentFloor.enemies.includes(enemy)) return;
  const newlyStunned = enemy.stun === 0;
  const activeSkillId = hero.activeSkillIndex >= 0 ? classById(hero.classId).skills[hero.activeSkillIndex]?.id : null;
  enemy.stun = Math.max(enemy.stun, duration + (treeRank("int") >= 2 ? 1 : 0) + effectiveStatusDuration() + (activeSkillId ? skillComboValue(activeSkillId, "statusBonus") : 0));
  if (newlyStunned && hero.classId === "mace") healHero(2);
}

function noTarget() {
  setMessage("Không có mục tiêu phù hợp trong tầm kỹ năng.");
  return false;
}

function triggerTrapAt(x, y) {
  const trap = currentFloor?.traps?.find(candidate => candidate.x === x && candidate.y === y && candidate.armed);
  if (!trap) return false;
  trap.armed = false;
  trap.revealed = true;
  trap.sprung = true;
  trap.triggeredAt = performance.now();
  RPGCombatAnimation.emit(trap.kind === "flame" ? "flare" : trap.kind === "poison" ? "spore" : trap.kind === "alarm" ? "rune" : "impact", x, y, trap.kind === "flame" ? "#ff8b43" : trap.kind === "poison" ? "#9bd45b" : "#d6b47b", 6, { duration: 900 });
  const names={spikes:"bẫy chông",flame:"bẫy lửa",poison:"bẫy khí độc",snare:"bẫy dây siết",alarm:"bẫy chuông báo động"};
  damageHero(trap.damage,trap.specialName || names[trap.kind] || "bẫy",{damageType:trap.kind==="flame"?"fire":trap.kind==="poison"?"poison":"physical",ignoreInvisible:true});
  if(trap.kind==="flame"&&!gameEnded)hero.burn=Math.max(hero.burn,2);
  if(trap.kind==="poison"&&!gameEnded)hero.poison=Math.max(hero.poison,3);
  if(trap.kind==="snare"&&!gameEnded)hero.stickyTurns=Math.max(hero.stickyTurns||0,3);
  if(trap.kind==="alarm"&&!gameEnded)for(const enemy of currentFloor.enemies){enemy.alerted=true;enemy.packHunt=true;enemy.packHuntTurns=5;}
  if(!gameEnded)setMessage(trap.specialDescription || ({spikes:`Chông bật khỏi hố! Bạn nhận ${trap.damage} sát thương.`,flame:`Bẫy lửa phụt cháy! Bạn nhận ${trap.damage} sát thương và bị bỏng.`,poison:"Khí độc phun lên từ khe đá! Bạn bị nhiễm độc.",snare:"Dây siết bật khỏi nền đá, làm chậm bước chân.",alarm:"Chuông báo động vang khắp dungeon; quái vật gần đó kéo đến!"})[trap.kind]||"Bẫy đã kích hoạt.");
  return true;
}
function hasLineOfSight(from, to) {
  let x = from.x, y = from.y;
  const dx = Math.abs(to.x - x), sx = x < to.x ? 1 : -1;
  const dy = -Math.abs(to.y - y), sy = y < to.y ? 1 : -1;
  let error = dx + dy;

  while (x !== to.x || y !== to.y) {
    const twiceError = 2 * error;
    if (twiceError >= dy) {
      error += dy;
      x += sx;
    }
    if (twiceError <= dx) {
      error += dx;
      y += sy;
    }
    // The destination tile itself remains visible, even when it is a wall.
    if (x === to.x && y === to.y) return true;
    if (isWall(x, y)) return false;
  }
  return true;
}

function movePlayer(dx, dy) {
  if (!hero || gameEnded || overlayAction) return;
  if (hero.freeze > 0) { setMessage("Cơ thể bạn đang bị đóng băng, chưa thể di chuyển!"); completeTurn([...hero.cd]); return; }
  if (dx !== 0 || dy !== 0) hero.facing = { x: dx, y: dy };
  const x = hero.x + dx, y = hero.y + dy;
  if (currentFloor.poisonRoomDoorTiles?.has(`${x},${y}`) && hero.poisonImmuneTurns <= 0) {
    setMessage("Khí độc dày đặc chặn lối vào. Bạn cần tìm và uống đúng thuốc giải độc trước khi bước qua.");
    return;
  }
  if (isWall(x, y, hero.flyTurns > 0)) {
    setMessage("Bức tường chắn lối đi.");
    return;
  }
  const previousCooldowns = [...hero.cd];
  const enemy = currentFloor.enemies.find(item => item.x === x && item.y === y);
  let lootCollected = false;
  if (enemy) {
    attackMonster(enemy, 1, { skill: false });
  } else {
    const speed = RPGSystems.calculateFinalStat(1, equippedStatModifiers().filter(modifier => modifier.stat === "moveSpeed"), "moveSpeed") * (hero.stickyTurns > 0 ? 0.5 : 1);
    hero.moveRemainder = (hero.moveRemainder || 0) + Math.max(0, speed - 1);
    const extraSteps = hero.moveRemainder >= 1 ? 1 : 0;
    for (let step = 0; step <= extraSteps; step++) {
      const nextX = hero.x + dx, nextY = hero.y + dy;
      if (currentFloor.poisonRoomDoorTiles?.has(`${nextX},${nextY}`) && hero.poisonImmuneTurns <= 0) {
        setMessage("Khí độc dày đặc chặn lối vào. Bạn cần tìm và uống đúng thuốc giải độc trước khi bước qua.");
        break;
      }
      if (isWall(nextX, nextY, hero.flyTurns > 0)) {
        if (step === 0) setMessage("Bức tường chắn lối đi.");
        break;
      }
      if (currentFloor.enemies.some(item => item.x === nextX && item.y === nextY)) break;
      hero.moveFrom = { x: hero.x, y: hero.y };
      hero.moveAt = performance.now();
      hero.x = nextX;
      hero.y = nextY;
      if (step > 0) hero.moveRemainder -= 1;
      // Stairs transition immediately on entering their tile; do not wait for the turn cycle.
      if (currentFloor.upStair && nextX === currentFloor.upStair.x && nextY === currentFloor.upStair.y &&
          run.floorHistory?.[run.depth - 1]) {
        returnToPreviousFloor();
        return;
      }
      if (nextX === EXIT.x && nextY === EXIT.y) {
        const floorBeforeTransition = currentFloor;
        advanceFloor();
        if (currentFloor !== floorBeforeTransition) return;
      }
      updateStealth();
      triggerTrapAt(nextX, nextY);
      if (gameEnded) break;
      if (collectLootAt(nextX, nextY)) {
        lootCollected = true;
        break;
      }
      const event = currentFloor.events.find(item => !item.hidden && item.x === nextX && item.y === nextY);
      if (event) {
        setMessage(`${EVENT_INFO[event.id].name} ở đây. Nhấn E để tương tác.`);
        break;
      }
      if (currentFloor.upStair && nextX === currentFloor.upStair.x && nextY === currentFloor.upStair.y) {
        setMessage("Cầu thang đi lên. Đang trở về tầng trước...");
        break;
      }
      if (nextX === EXIT.x && nextY === EXIT.y) {
        if (currentFloor.enemies.length) setMessage(`Bạn đang rút lui khỏi tầng với ${currentFloor.enemies.length} quái còn sống.`);
        else setMessage("Bạn đã tìm thấy lối sang tầng tiếp theo.");
        break;
      }
    }
    if (hero.x === x && hero.y === y && currentFloor.enemies.some(item => item.x === x + dx && item.y === y + dy) && extraSteps) {
      setMessage("Bạn áp sát kẻ địch, nhưng không thể bước xuyên qua.");
    } else if (!lootCollected && (hero.x !== x || hero.y !== y || !isWall(x, y))) {
      const event = currentFloor.events.find(item => !item.hidden && item.x === hero.x && item.y === hero.y);
      if (!event && !(hero.x === EXIT.x && hero.y === EXIT.y && currentFloor.enemies.length)) setMessage("Bạn thận trọng tiến sâu vào dungeon.");
    }
  }
  completeTurn(previousCooldowns);
  if (currentFloor?.upStair && hero.x === currentFloor.upStair.x && hero.y === currentFloor.upStair.y && run.floorHistory?.[run.depth - 1]) {
    returnToPreviousFloor();
    return;
  }
  const portal = currentFloor.portals?.find(entry => !entry.used && entry.x === hero.x && entry.y === hero.y);
  if (portal) activateDungeonPortal(portal);
  const event = currentFloor.events.find(item => !item.hidden && item.x === hero.x && item.y === hero.y);
  if (event && !gameEnded) openEvent(event);
}

function usePotion() {
  if (!hero || gameEnded || overlayAction) return;
  useQuickSlot(0);
}

const CHEST_KEY_TYPES = new Set(["silverKey", "goldKey", "blackKey"]);
function isChestEvent(event) { return Boolean(event && ["chest", "silverChest", "goldChest"].includes(event.id)); }
function chestSpriteFor(event, opened = false) {
  if (event?.id === "silverChest") return opened ? "silverChestOpen" : "silverChest";
  if (event?.id === "goldChest") return opened ? "goldChestOpen" : "goldChest";
  return opened ? "chestOpen" : "chest";
}
function matchingChestKey(event, preferred = null) {
  if (!event || event.id === "chest") return null;
  const required = event.id === "silverChest" ? "silverKey" : "goldKey";
  if (preferred && preferred.count > 0 && (preferred.type === required || preferred.type === "blackKey")) return preferred;
  return usableInventory.find(item => item.count > 0 && item.type === required) ||
    usableInventory.find(item => item.count > 0 && item.type === "blackKey") || null;
}
function consumeChestKey(key) {
  if (!key || !CHEST_KEY_TYPES.has(key.type)) return;
  if (key.type === "blackKey") {
    key.usesRemaining = Math.max(1, key.usesRemaining || 3) - 1;
    if (key.usesRemaining <= 0) {
      key.count--;
      if (key.count > 0) key.usesRemaining = 3;
    }
  } else key.count--;
  if (key.count <= 0) {
    usableInventory = usableInventory.filter(item => item !== key);
    quickSlots = quickSlots.map(id => id === key.id ? null : id);
  }
  saveConsumableInventory();
}

function useConsumable(index, fromInventory = false, action = "drink", target = null, identifyType = null, identifyGearId = null) {
  if (!hero || gameEnded || (overlayAction && (!fromInventory || overlayAction.id !== "inventory"))) return;
  const item = usableInventory[index];
  if (!item) return;
  const enemies = currentFloor.enemies.filter(enemy => enemy.hp > 0);
  const nearby = enemies
    .filter(enemy => distance(enemy, hero) <= 7 && hasLineOfSight(hero, enemy))
    .sort((a, b) => distance(a, hero) - distance(b, hero));
  const previousCooldowns = [...hero.cd];
  const wasUnknownPotion = isMysteryPotion(item);
  let used = true;
  let message = "";
  let learned = false;
  if (isPotion(item)) {
    if (action === "throw") {
      const result = shatterPotion(item, target);
      message = result.message;
      learned = result.identified;
    } else {
      message = drinkPotion(item, wasUnknownPotion);
      if (message === null) return;
      learned = true;
    }
  } else switch (item.type) {
    case "identify": {
      const mysteryGear = [...itemInventory, ...equippedItems()].filter(entry => isMysteryGear(entry));
      const unknownTypes = [...new Set(usableInventory.filter(entry => isMysteryPotion(entry)).map(entry => entry.type))];
      if (identifyGearId) {
        const targetGear = mysteryGear.find(entry => entry.id === identifyGearId);
        if (!targetGear) return setMessage("Món trang bị này đã được định danh hoặc không còn tồn tại.");
        targetGear.identified = true;
        if (typeof RPGCodex !== "undefined") {
          RPGCodex.markItem(targetGear.id);
          for (const curse of targetGear.curses || []) RPGCodex.setDiscovery(`curse:${curse.id}`, "discovered", "Định danh trang bị bị nguyền");
        }
        message = `Cuộn giấy hé lộ: ${targetGear.name}.`;
      } else if (identifyType && unknownTypes.includes(identifyType)) {
        identifyPotion(identifyType);
        message = `Cuộn giấy hé lộ: đây là ${CONSUMABLE_TYPES.find(entry => entry.id === identifyType)?.name || "một loại thuốc đã biết"}.`;
      } else {
        const candidates = [
          ...mysteryGear.map(entry => ({ kind: "gear", entry })),
          ...unknownTypes.map(type => ({ kind: "potion", type }))
        ];
        if (!candidates.length) return setMessage("Không còn trang bị bí ẩn hoặc thuốc lạ để định danh.");
        const choice = candidates[Math.floor(Math.random() * candidates.length)];
        if (choice.kind === "gear") {
          choice.entry.identified = true;
          if (typeof RPGCodex !== "undefined") {
            RPGCodex.markItem(choice.entry.id);
            for (const curse of choice.entry.curses || []) RPGCodex.setDiscovery(`curse:${curse.id}`, "discovered", "Định danh trang bị bị nguyền");
          }
          message = `Cuộn giấy hé lộ: ${choice.entry.name}.`;
        } else {
          identifyPotion(choice.type);
          message = `Cuộn giấy hé lộ: đây là ${CONSUMABLE_TYPES.find(entry => entry.id === choice.type)?.name || "một loại thuốc đã biết"}.`;
        }
      }
      break;
    }
    case "ration":
    case "grilledMeat":
    case "soup": {
      if ((hero.hunger ?? 100) >= 100 && item.type === "ration") return setMessage("Bạn chưa đói; hãy giữ khẩu phần cho chuyến đi sâu hơn.");
      const hungerGain = Math.ceil(item.magnitude);
      hero.hunger = Math.min(100, (hero.hunger ?? 100) + hungerGain);
      hero.starvationTicks = 0;
      if (item.type === "grilledMeat") healHero(3);
      if (item.type === "soup") healHero(6);
      message = `Bạn ăn ${item.name}, phục hồi ${hungerGain}% no bụng.`;
      break;
    }
    case "rawMeat": {
      if (action !== "throw") return setMessage("Thịt sống chưa thể ăn. Hãy ném nó vào một ô đang cháy để nướng.");
      const fireKey = target ? `${target.x},${target.y}` : "";
      if (!target || !currentFloor.fireTiles[fireKey]) return setMessage("Hãy ném thịt sống vào một ô đang có lửa để nướng.");
      const cooked = USABLE_ITEMS.find(entry => entry.type === "grilledMeat");
      if (!cooked) return setMessage("Không tìm thấy công thức Thịt Nướng.");
      spawnLootDrop("consumable", cooked, 1, target, { x: target.x, y: target.y });
      message = "Thịt sống chạm vào lửa và chuyển thành Thịt Nướng. Nhặt nó lên!";
      break;
    }
    case "silverKey":
    case "goldKey":
    case "blackKey": {
      const chest = currentFloor.events
        .filter(event => isChestEvent(event) && !event.exhausted && distance(event, hero) <= 1)
        .sort((a, b) => distance(a, hero) - distance(b, hero))
        .find(event => event.id !== "chest" && matchingChestKey(event, item));
      if (!chest) return setMessage(item.type === "silverKey" ? "Chìa Khóa Bạc chỉ mở được Rương Bạc ở gần bạn."
        : item.type === "goldKey" ? "Chìa Khóa Vàng chỉ mở được Rương Vàng ở gần bạn."
          : "Không có rương cần chìa khóa nào ở gần bạn.");
      if (!openChest(chest, item)) return;
      message = ui.message.textContent;
      break;
    }
    default:
      used = false;
  }
  if (!used) return;
  if (wasUnknownPotion && learned) {
    identifyPotion(item.type);
    message = `${item.name}! ${message}`;
  }
  if (item.type !== "smoke") hero.hidden = false;
  if (!CHEST_KEY_TYPES.has(item.type)) {
    item.count--;
    if (item.count <= 0) {
      usableInventory.splice(index, 1);
      quickSlots = quickSlots.map(itemId => itemId === item.id ? null : itemId);
    }
  }
  if (typeof RPGCodex !== "undefined") RPGCodex.record("item-used", { id: item.id, title: consumableDisplayName(item), type: item.type });
  saveConsumableInventory();
  const effectType = {
    heal: "heal", poison: "poison", stun: "impact", revive: "heal", fire: "fire",
    smoke: "shadow", cleanse: "heal", antidote: "heal", purge: "holy", scout: "holy", ward: "shield",
    silverKey: "holy", goldKey: "holy", blackKey: "holy", grilledMeat: "heal", soup: "heal", identify: "holy"
  }[item.type];
  if (effectType) RPGCombatAnimation.emit(effectType, (target || hero).x, (target || hero).y, isPotion(item) ? potionLook(item).color[0] : item.color[0], 3);
  if (fromInventory) {
    ui.overlay.hidden = true;
    overlayAction = null;
  }
  setMessage(message);
  completeTurn(previousCooldowns);
  if (action === "drink" && item.type === "stun") {
    for (let turn = 0; turn < 2 && !gameEnded; turn++) completeTurn([...hero.cd]);
  }
  if (fromInventory && !gameEnded && !overlayAction) openInventory();
}

function actMercenary() {
  const merc = hero?.mercenary;
  if (!merc || merc.hp <= 0 || gameEnded) return;
  const targets = currentFloor.enemies.filter(enemy => enemy.hp > 0)
    .sort((a, b) => distance(merc, a) - distance(merc, b));
  const target = targets[0];
  if (target && distance(merc, target) <= 4 && hasLineOfSight(merc, target)) {
    const damage = Math.max(1, merc.atk - target.def);
    target.hp -= damage;
    addDamageFloat(target.x, target.y, damage);
    if (target.hp <= 0) killMonster(target);
    return;
  }
  const destination = target || hero;
  if (!target && distance(merc, hero) <= 2) return;
  const occupied = new Set(currentFloor.enemies
    .filter(enemy => enemy !== target)
    .map(enemy => `${enemy.x},${enemy.y}`));
  const step = findPathStep(merc, destination, occupied);
  if (step && !(step.x === hero.x && step.y === hero.y)) {
    merc.moveFrom = { x: merc.x, y: merc.y };
    merc.x = step.x; merc.y = step.y; merc.moveAt = performance.now();
  }
}

function completeTurn(previousCooldowns = [...hero.cd]) {
  if (gameEnded) return;
  run.turns = (run.turns || 0) + 1;
  hero.floorTurns++;
  hero.mana = godMode ? effectiveMaxMana() : Math.min(effectiveMaxMana(), (hero.mana || 0) + Math.max(0, effectiveManaRegen()));
  if (hero.classId === "crusader" && hero.floorTurns % 3 === 0) healHero(1);
  if (gearStat("regen") > 0) {
    hero.regenRemainder += gearStat("regen");
    const recovery = Math.floor(hero.regenRemainder);
    hero.regenRemainder -= recovery;
    healHero(recovery);
  }
  if (gearStat("skillHeal") && hero.cd.some((cooldown, index) => cooldown !== previousCooldowns[index])) healHero(gearStat("skillHeal"));
  if (!godMode && gearStat("selfBurn") && hero.floorTurns % gearStat("selfBurn") === 0) {
    hero.hp = Math.max(1, hero.hp - 1);
    setMessage("Than Tim Quỷ thiêu đốt bạn để đổi lấy sức mạnh.");
  }
  if (hero.shield === 0 && gearStat("floorShield") > 0 && hero.floorTurns === 1) {
    hero.shield += gearStat("floorShield");
    hero.shieldTurns = 999;
  }
  actEnemies();
  if (gameEnded) return;
  tickHunger();
  if (gameEnded) return;
  if (hero.blockTurns > 0) { hero.blockTurns = 0; hero.blockReduction = 0; }
  if (hero.stickyTurns > 0) hero.stickyTurns--;
  if (hero.freeze > 0) hero.freeze--;
  if (hero.flyTurns > 0 && !(hero.flyTurns === 1 && currentFloor.chasmTiles?.has(`${hero.x},${hero.y}`))) hero.flyTurns--;
  if (hero.poisonImmuneTurns > 0) hero.poisonImmuneTurns--;
  tickHeroStatuses();
  tickEnemyStatuses();
  hero.cd = godMode ? [0, 0] : hero.cd.map((cooldown, index) => previousCooldowns[index] > 0 ? Math.max(0, cooldown - 1) : cooldown);
  if (hero.skillWardTurns > 0 && --hero.skillWardTurns === 0) hero.skillWard = 0;
  if (hero.holyRetaliationTurns > 0 && --hero.holyRetaliationTurns === 0) hero.holyRetaliation = 0;
  for (const key of ["rage", "invisible"]) {
    if (hero[key] > 0) hero[key]--;
    if (key === "rage" && hero.rage === 0) hero.rageBonus = 0;
  }
  if (hero.hidden) hero.hiddenTurns++;
  actMercenary();
  if (hero.shieldTurns > 0 && --hero.shieldTurns === 0) hero.shield = 0;
  tickEnvironment();
  revealVisible();
  render();
  if (hero.x === EXIT.x && hero.y === EXIT.y) advanceFloor();
}

function tickHunger() {
  if (godMode || !hero) return;
  hero.hungerTicks = (hero.hungerTicks || 0) + 1;
  if (hero.hungerTicks >= 5) { hero.hungerTicks = 0; hero.hunger = Math.max(0, (hero.hunger ?? 100) - 1); }
  if (hero.hunger <= 0) {
    hero.starvationTicks = (hero.starvationTicks || 0) + 1;
    if (hero.starvationTicks >= 5) {
      hero.starvationTicks = 0;
      hero.hp = Math.max(0, hero.hp - 1);
      setMessage("Bạn đang kiệt sức vì đói. Hãy tìm và ăn khẩu phần lương khô.");
      if (hero.hp <= 0) endRun(false);
    }
  } else hero.starvationTicks = 0;
}

function tickHeroStatuses() {
  if (godMode) {
    hero.hp = effectiveMaxHp();
    hero.poison = 0; hero.burn = 0; hero.blind = 0; hero.stun = 0; hero.freeze = 0;
    return;
  }
  for (const [status, value] of [["poison", 2], ["burn", 2]]) {
    if (hero[status] > 0) {
      hero[status]--;
      hero.hp = Math.max(0, hero.hp - value);
      if (hero.hp === 0) {
        endRun(false);
        return;
      }
    }
  }
  if (hero.blind > 0) hero.blind--;
}

function tickEnemyStatuses() {
  for (const enemy of [...currentFloor.enemies]) {
    for (const [status, damage] of [["poison", 2], ["burn", 2]]) {
      if (enemy[status] > 0) {
        enemy[status]--;
        enemy.hp -= damage + (status === "burn" ? Math.floor(gearStat("burnDamage")) : 0);
      }
    }
    if (enemy.regen && enemy.hp > 0) enemy.hp = Math.min(enemy.maxHp, enemy.hp + enemy.regen);
    if (enemy.hp <= 0) killMonster(enemy);
  }
}


const MINI_BOSS_SKILLS = {
  briarMatriarch: [
    { id: "briarSnare", name: "Rễ Gai Trói Chân", shape: "burst", radius: 1, range: 5, cooldown: 5, damage: 0.7, status: "stickyTurns", statusTurns: 1, damageType: "physical", effect: "boss-root-cage" },
    { id: "crownOfThorns", name: "Vương Miện Gai", shape: "cone", length: 4, width: 1, range: 6, cooldown: 6, damage: 0.76, status: "poison", statusTurns: 1, damageType: "physical", effect: "boss-thorn-fan" }
  ],
  scarabRegent: [
    { id: "buriedSwarm", name: "Đàn Bọ Trồi Mộ", shape: "burst", radius: 1, range: 6, cooldown: 6, damage: 0.7, status: "blind", statusTurns: 1, damageType: "shadow", effect: "boss-scarab-spiral" },
    { id: "duneCleave", name: "Liềm Cát Xé Đất", shape: "line", length: 4, range: 6, cooldown: 5, damage: 0.76, status: "poison", statusTurns: 1, damageType: "physical", effect: "boss-dune-blade" }
  ],
  inkboundCurator: [
    { id: "livingInkTide", name: "Thủy Triều Mực Sống", shape: "cross", radius: 1, range: 6, cooldown: 6, damage: 0.74, status: "blind", statusTurns: 1, damageType: "shadow", effect: "boss-ink-flood" },
    { id: "forbiddenFootnote", name: "Chú Giải Cấm", shape: "burst", radius: 1, range: 5, cooldown: 5, damage: 0.68, status: "blind", statusTurns: 1, damageType: "shadow", effect: "boss-rune-prism" }
  ],
  cinderJuggernaut: [
    { id: "moltenCharge", name: "Xung Kích Dung Nham", shape: "line", length: 4, range: 6, cooldown: 6, damage: 0.76, status: "burn", statusTurns: 1, damageType: "fire", effect: "boss-lava-surge" },
    { id: "ashfall", name: "Mưa Tro Đỏ", shape: "burst", radius: 1, range: 6, cooldown: 7, damage: 0.8, status: "burn", statusTurns: 1, damageType: "fire", effect: "boss-hell-meteor" }
  ]
};

const BOSS_SKILLS = {
  treantKing: [
    { id: "rootCage", name: "Lồng Rễ Cổ Thụ", shape: "burst", radius: 1, range: 6, cooldown: 5, damage: 0.72, status: "stickyTurns", statusTurns: 1, damageType: "physical", effect: "boss-root-cage" },
    { id: "thornFan", name: "Nanh Gai Hình Quạt", shape: "cone", length: 6, width: 1, range: 7, cooldown: 6, damage: 0.78, status: "poison", statusTurns: 1, damageType: "physical", effect: "boss-thorn-fan" },
    { id: "seedVolley", name: "Mưa Hạt Gai", shape: "burst", radius: 2, range: 7, cooldown: 7, damage: 0.68, status: "poison", statusTurns: 1, damageType: "physical", effect: "boss-seed-volley" },
    { id: "vineCross", name: "Giao Kích Dây Leo", shape: "cross", radius: 2, range: 6, cooldown: 6, damage: 0.72, status: "stickyTurns", statusTurns: 1, damageType: "physical", effect: "boss-vine-cross" },
    { id: "ancientPulse", name: "Nhịp Đập Cổ Mộc", shape: "burst", radius: 2, range: 5, cooldown: 8, damage: 0.88, status: "stun", statusTurns: 1, damageType: "physical", effect: "boss-ancient-pulse" }
  ],
  pharaoh: [
    { id: "duneBlade", name: "Lưỡi Liềm Sa Mạc", shape: "line", length: 6, range: 7, cooldown: 5, damage: 0.78, status: "blind", statusTurns: 1, damageType: "physical", effect: "boss-dune-blade" },
    { id: "scarabSpiral", name: "Vòng Xoáy Bọ Hung", shape: "burst", radius: 2, range: 7, cooldown: 7, damage: 0.72, status: "poison", statusTurns: 1, damageType: "physical", effect: "boss-scarab-spiral" },
    { id: "sunLance", name: "Thương Nhật Thực", shape: "line", length: 7, range: 7, cooldown: 6, damage: 0.88, status: "burn", statusTurns: 1, damageType: "fire", effect: "boss-sun-lance" },
    { id: "tombWave", name: "Sóng Chấn Lăng Mộ", shape: "cross", radius: 2, range: 6, cooldown: 7, damage: 0.76, status: "stun", statusTurns: 1, damageType: "physical", effect: "boss-tomb-wave" },
    { id: "royalBrand", name: "Ấn Vương Triều", shape: "cone", length: 6, width: 1, range: 7, cooldown: 8, damage: 0.9, status: "blind", statusTurns: 1, damageType: "shadow", effect: "boss-royal-brand" }
  ],
  archivist: [
    { id: "runePrism", name: "Lăng Kính Cổ Ngữ", shape: "cross", radius: 2, range: 7, cooldown: 6, damage: 0.78, status: "blind", statusTurns: 1, damageType: "shadow", effect: "boss-rune-prism" },
    { id: "inkFlood", name: "Thủy Triều Mực Đen", shape: "burst", radius: 2, range: 7, cooldown: 7, damage: 0.72, status: "blind", statusTurns: 1, damageType: "shadow", effect: "boss-ink-flood" },
    { id: "pageCyclone", name: "Lốc Xoáy Trang Sách", shape: "cone", length: 6, width: 1, range: 7, cooldown: 6, damage: 0.82, status: "blind", statusTurns: 1, damageType: "shadow", effect: "boss-page-cyclone" },
    { id: "bindingCircle", name: "Vòng Khóa Tri Thức", shape: "burst", radius: 1, range: 6, cooldown: 5, damage: 0.7, status: "stun", statusTurns: 1, damageType: "shadow", effect: "boss-binding-circle" },
    { id: "voidQuill", name: "Bút Lông Hư Không", shape: "line", length: 7, range: 7, cooldown: 8, damage: 0.9, status: "blind", statusTurns: 1, damageType: "shadow", effect: "boss-void-quill" }
  ],
  demonLord: [
    { id: "emberCrescent", name: "Nguyệt Liềm Tro Đỏ", shape: "cone", length: 6, width: 1, range: 7, cooldown: 5, damage: 0.78, status: "burn", statusTurns: 1, damageType: "fire", effect: "boss-ember-crescent" },
    { id: "meteorFall", name: "Mưa Thiên Thạch", shape: "burst", radius: 1, range: 7, cooldown: 7, damage: 0.9, status: "burn", statusTurns: 1, damageType: "fire", effect: "boss-meteor-fall" },
    { id: "lavaFissure", name: "Khe Nứt Dung Nham", shape: "line", length: 7, range: 7, cooldown: 6, damage: 0.84, status: "burn", statusTurns: 1, damageType: "fire", effect: "boss-lava-fissure" },
    { id: "hellChains", name: "Xiềng Xích Địa Ngục", shape: "cross", radius: 2, range: 6, cooldown: 7, damage: 0.74, status: "stickyTurns", statusTurns: 1, damageType: "physical", effect: "boss-hell-chains" },
    { id: "infernalNova", name: "Tâm Chấn Hỏa Ngục", shape: "burst", radius: 2, range: 6, cooldown: 9, damage: 0.92, status: "burn", statusTurns: 1, damageType: "fire", effect: "boss-infernal-nova" }
  ]
};

function bossSkillTiles(enemy, skill, target) {
  const tiles = [];
  const dx = target.x - enemy.x, dy = target.y - enemy.y;
  const targetDistance = Math.max(Math.abs(dx), Math.abs(dy));
  if (skill.shape === "line") {
    const axis = Math.abs(dx) >= Math.abs(dy) ? { x: Math.sign(dx), y: 0 } : { x: 0, y: Math.sign(dy) };
    for (let step = 1; step <= skill.length; step++) {
      const point = { x: enemy.x + axis.x * step, y: enemy.y + axis.y * step };
      if (!inBounds(point.x, point.y) || isWall(point.x, point.y)) break;
      tiles.push(point);
    }
    return tiles;
  }
  if (skill.shape === "cone") {
    const steps = Math.max(1, Math.min(skill.length, targetDistance));
    const unitX = dx / Math.max(1, targetDistance), unitY = dy / Math.max(1, targetDistance);
    const sideX = -unitY, sideY = unitX;
    for (let step = 1; step <= steps; step++) {
      const centerX = enemy.x + unitX * step, centerY = enemy.y + unitY * step;
      const width = step < steps ? Math.min(skill.width || 1, Math.floor(step / 3)) : 0;
      for (let lateral = -width; lateral <= width; lateral++) {
        const point = { x: Math.round(centerX + sideX * lateral), y: Math.round(centerY + sideY * lateral) };
        if (inBounds(point.x, point.y) && !isWall(point.x, point.y) && !tiles.some(tile => tile.x === point.x && tile.y === point.y)) tiles.push(point);
      }
    }
    return tiles;
  }
  const radius = Math.min(skill.radius, Math.max(1, targetDistance - 1));
  const axis = Math.abs(dx) >= Math.abs(dy) ? { x: Math.sign(dx), y: 0 } : { x: 0, y: Math.sign(dy) };
  const center = { x: target.x - axis.x * radius, y: target.y - axis.y * radius };
  for (let y = center.y - radius; y <= center.y + radius; y++) {
    for (let x = center.x - radius; x <= center.x + radius; x++) {
      const offsetX = Math.abs(x - center.x), offsetY = Math.abs(y - center.y);
      const inside = skill.shape === "cross" ? offsetX + offsetY <= radius : Math.max(offsetX, offsetY) <= radius;
      if (inside && inBounds(x, y) && !isWall(x, y)) tiles.push({ x, y });
    }
  }
  return tiles;
}

function resolveBossTelegraph(enemy) {
  const pending = enemy.bossPending;
  if (!pending) return false;
  enemy.bossPending = null;
  enemy.bossActionCooldown = enemy.miniBoss ? 2 : 1;
  const hit = pending.tiles.some(tile => tile.x === hero.x && tile.y === hero.y);
  if (!hit) {
    setMessage(`${enemy.name}: ${pending.name} trượt mục tiêu!`);
    return true;
  }
  const rawDamage = Math.ceil(enemy.atk * pending.damage + (enemy.bossPhase > 1 && enemy.boss ? 1 : 0));
  const damageCap = Math.max(1, Math.ceil(effectiveMaxHp() * (enemy.miniBoss ? 0.16 : 0.24)));
  const damage = Math.max(1, Math.min(damageCap, rawDamage));
  const applied = damageHero(damage, enemy.name, { damageType: pending.damageType });
  if (applied && !gameEnded && pending.status) {
    const statusTurns = Math.min(enemy.miniBoss ? 1 : 2, pending.statusTurns || 1);
    hero[pending.status] = Math.max(hero[pending.status] || 0, statusTurns);
  }
  if (pending.effect && !pending.effect.startsWith("boss-")) {
    const effectColor = pending.color || "#b49aff";
    RPGCombatAnimation.emit(pending.effect, hero.x, hero.y, effectColor, 5);
  }
  if (gameEnded) return true;
  setMessage(applied
    ? `${enemy.name} thi triển ${pending.name}, gây ${damage} sát thương!`
    : `Bạn né được ${pending.name} của ${enemy.name}.`);
  return true;
}

function updateBossPhase(enemy) {
  const ratio = enemy.hp / enemy.maxHp;
  const nextPhase = ratio <= (enemy.id === "demonLord" ? 0.42 : 0.4) ? 2 : 1;
  if (nextPhase <= enemy.bossPhase) return;
  enemy.bossPhase = nextPhase;
  if (enemy.boss && enemy.id === "demonLord" && !enemy.enraged) {
    enemy.atk = Math.ceil(enemy.atk * 1.15);
    enemy.enraged = true;
  }
  setMessage(enemy.id === "demonLord"
    ? "Malgrath bước vào PHA CUỒNG NỘ! Sức mạnh của hắn tăng vọt."
    : `${enemy.name} chuyển sang PHA ${nextPhase}: nhịp kỹ năng trở nên dồn dập hơn!`);
}

function runBossTurn(enemy) {
  updateBossPhase(enemy);
  if (enemy.bossPending) return resolveBossTelegraph(enemy);
  if (enemy.bossActionCooldown > 0) { enemy.bossActionCooldown--; return false; }

  const skills = enemy.miniBoss ? (MINI_BOSS_SKILLS[enemy.id] || []) : (BOSS_SKILLS[enemy.id] || []);
  if (!skills.length) return false;
  for (let offset = 0; offset < skills.length; offset++) {
    const index = (enemy.bossSkillCursor + offset) % skills.length;
    const skill = skills[index];
    const cooldown = enemy.bossCooldowns[skill.id] || 0;
    const lineAligned = enemy.x === hero.x || enemy.y === hero.y;
    if (cooldown > 0 || distance(enemy, hero) > skill.range || !hasLineOfSight(enemy, hero) ||
        (skill.shape === "line" && !lineAligned)) continue;
    const tiles = bossSkillTiles(enemy, skill, { x: hero.x, y: hero.y });
    if (!tiles.length) continue;
    enemy.bossCooldowns[skill.id] = Math.max(enemy.miniBoss ? 4 : 3, skill.cooldown + (enemy.miniBoss ? 1 : 0) - (enemy.bossPhase > 1 ? 1 : 0));
    enemy.bossSkillCursor = (index + 1) % skills.length;
    const color = skill.color || (skill.effect.includes("root") || skill.effect.includes("thorn") || skill.effect.includes("vine") || skill.effect.includes("seed") || skill.effect.includes("ancient") ? "#9bd45b" : skill.effect.includes("dune") || skill.effect.includes("scarab") || skill.effect.includes("sun") || skill.effect.includes("tomb") || skill.effect.includes("royal") ? "#e8c46b" : skill.effect.includes("hell") || skill.effect.includes("meteor") || skill.effect.includes("ember") || skill.effect.includes("lava") || skill.effect.includes("infernal") ? "#ff7542" : "#b49aff");
    RPGCombatAnimation.play(enemy, "attack");
    enemy.bossPending = {
      id: skill.id, name: skill.name, tiles,
      damage: skill.damage * (enemy.miniBoss ? 0.62 : 1), status: skill.status, statusTurns: enemy.miniBoss ? Math.min(1, skill.statusTurns || 1) : skill.statusTurns,
      damageType: skill.damageType, effect: skill.effect, color
    };
    RPGCombatAnimation.emit("boss-skill", enemy.x, enemy.y, color, 1, { bossStyle: skill.effect, duration: 760, bossCast: true });
    for (const tile of tiles) RPGCombatAnimation.emit("boss-skill", tile.x, tile.y, color, 1, { bossStyle: skill.effect, duration: 700, bossImpact: true });
    setMessage(`${enemy.name} chuẩn bị ${skill.name}! Vùng vàng đang báo trước đòn đánh — hãy di chuyển hoặc đỡ đòn.`);
    return true;
  }
  return false;
}

function projectilePath(from, to) {
  const points = [];
  let x = from.x, y = from.y;
  const dx = Math.abs(to.x - x), sx = x < to.x ? 1 : -1;
  const dy = -Math.abs(to.y - y), sy = y < to.y ? 1 : -1;
  let error = dx + dy;
  while (x !== to.x || y !== to.y) {
    const twice = 2 * error;
    if (twice >= dy) { error += dy; x += sx; }
    if (twice <= dx) { error += dx; y += sy; }
    if (isWall(x, y)) break;
    points.push({ x, y });
  }
  return points;
}

function actEnemies() {
  for (const enemy of [...currentFloor.enemies]) {
    if (gameEnded) return;
    if (distance(enemy, hero) > 7 && !enemy.packHunt && !enemy.rangedPending) continue;
    enemy.turns++;
    if (enemy.packHuntTurns > 0 && --enemy.packHuntTurns <= 0) enemy.packHunt = false;
    if (enemy.hp <= 0) continue;
    if (hero.hidden && hero.hiddenTurns <= 2) continue;
    if (hero.hidden) {
      hero.hidden = false;
      setMessage("Cỏ lay động, kẻ địch đã phát hiện ra bạn!");
    }
    if (!enemy.alerted && !hero.hidden && isVisible(enemy.x, enemy.y)) {
      enemy.alerted = true;
      setMessage(`${enemy.name} đã phát hiện ra bạn!`);
      if (typeof RPGSound !== "undefined") RPGSound.SFX.alert();
    }
    if (enemy.howl && !currentFloor.packSignalUsed) {
      enemy.howlCooldown = Math.max(0, enemy.howlCooldown - 1);
      if (enemy.howlCooldown === 0 && distance(enemy, hero) <= 5 && isVisible(enemy.x, enemy.y)) {
        currentFloor.packSignalUsed = true; enemy.howlCooldown = 99;
        let called = 0;
        for (const packmate of currentFloor.enemies) {
          if (packmate === enemy || packmate.hp <= 0 || packmate.boss) continue;
          packmate.packHunt = true; packmate.packHuntTurns = 8; packmate.alerted = true; called++;
        }
        setMessage(called ? `${enemy.name} tru gọi bầy! ${called} quái vật còn sống trong dungeon đang kéo đến.` : `${enemy.name} tru lên, nhưng không còn đồng bọn nào nghe thấy.`);
        if (typeof RPGSound !== "undefined") RPGSound.SFX.howl();
      }
    }
    if (enemy.stun > 0 || enemy.freeze > 0) {
      if (enemy.stun > 0) enemy.stun--;
      if (enemy.freeze > 0) enemy.freeze--;
      continue;
    }
    if (enemy.rangedPending) {
      const pending = enemy.rangedPending;
      let hit = false;
      for (let step = 0; step < pending.speed && pending.index < pending.path.length; step++) {
        const previous = pending.index > 0 ? pending.path[pending.index - 1] : { x: enemy.x, y: enemy.y };
        const tile = pending.path[pending.index++];
        RPGCombatAnimation.emitProjectile(previous, tile, pending.color || "#ef9b79", { style: pending.style || "orb", duration: pending.duration || 180 });
        if (hero.x === tile.x && hero.y === tile.y) { hit = true; break; }
      }
      if (hit) {
        enemy.rangedPending = null;
        RPGCombatAnimation.emit("impact", hero.x, hero.y, pending.color || "#ef9b79", 2, { duration: 260 });
        monsterAttack(enemy, true, false, { projectileAlreadyEmitted: true, target: pending });
      } else if (pending.index >= pending.path.length) {
        enemy.rangedPending = null;
        setMessage(`Đạn của ${enemy.name} bay qua mà không trúng bạn.`);
      } else {
        setMessage(`Đạn của ${enemy.name} đang bay tới — hãy tiếp tục di chuyển!`);
      }
      if (gameEnded) return;
      continue;
    }
    if (hero.invisible > 0) continue;

    if (enemy.boss || enemy.miniBoss) {
      for (const key of Object.keys(enemy.bossCooldowns || {})) {
        enemy.bossCooldowns[key] = Math.max(0, enemy.bossCooldowns[key] - 1);
      }
      if (enemy.rangedCooldown > 0) enemy.rangedCooldown--;
      if (enemy.summon && enemy.summonEvery && enemy.turns % enemy.summonEvery === 0) summonMinion(enemy);
      if (runBossTurn(enemy)) continue;
      if (enemy.teleportEvery && enemy.turns % enemy.teleportEvery === 0) {
        const spot = adjacentOpenSpot(hero.x, hero.y);
        if (spot) moveMonster(enemy, spot.x, spot.y);
      }
    }

    if (enemy.burrow && enemy.turns % enemy.burrow === 0) {
      const spot = adjacentOpenSpot(hero.x, hero.y);
      if (spot) {
        moveMonster(enemy, spot.x, spot.y);
        setMessage(`${enemy.name} độn thổ rồi trồi lên cạnh bạn!`);
      }
    }

    const dist = distance(enemy, hero);
    if (enemy.ranged && dist <= enemy.ranged && hasLineOfSight(enemy, hero) && (dist > 1 || enemy.stationary)) {
      if ((!enemy.boss && !enemy.miniBoss) || enemy.rangedCooldown <= 0) {
        const style = ({ mushroom:"spore", wisp:"fire", pharaoh:"orb", archivist:"bolt", imp:"fire", inkblob:"spore" })[enemy.id] || "orb";
        const color = ({ mushroom:"#a5d65f", wisp:"#ffb45e", pharaoh:"#e5c16b", archivist:"#9d8be4", imp:"#ff7040", inkblob:"#9b6bc7" })[enemy.id] || "#ef9b79";
        const path = projectilePath(enemy, hero);
        if (!path.length) continue;
        const speed = enemy.boss ? 2 : enemy.miniBoss ? 1 : enemy.id === "mushroom" || enemy.id === "inkblob" ? 1 : 2;
        enemy.rangedPending = { x: hero.x, y: hero.y, path, index: 0, speed, style, color, duration: speed === 1 ? 210 : speed === 2 ? 155 : 115 };
        enemy.attackAt = performance.now();
        RPGCombatAnimation.play(enemy, "windup", { effect: "cast", color, x: enemy.x, y: enemy.y });
        if (enemy.boss || enemy.miniBoss) enemy.rangedCooldown = Math.max(1, enemy.rangedEvery || 1);
        setMessage(`${enemy.name} đang ngắm bắn! Đường đạn đã hiện ra — né trước khi nó áp sát.`);
        continue;
      }
    }
    if (dist === 1) {
      monsterAttack(enemy, false);
      if (gameEnded) return;
      continue;
    }
    if (enemy.stationary) continue;
    if (enemy.ghost) {
      const dx = Math.sign(hero.x - enemy.x), dy = Math.sign(hero.y - enemy.y);
      const first = Math.abs(hero.x - enemy.x) >= Math.abs(hero.y - enemy.y) ? [{ x: dx, y: 0 }, { x: 0, y: dy }] : [{ x: 0, y: dy }, { x: dx, y: 0 }];
      const step = first.map(direction => ({ x: enemy.x + direction.x, y: enemy.y + direction.y }))
        .find(point => inBounds(point.x, point.y) && !monsterOccupies(point.x, point.y, enemy));
      if (step) {
        moveMonster(enemy, step.x, step.y);
        if (distance(enemy, hero) === 1) monsterAttack(enemy, false);
      }
      continue;
    }
    if (enemy.erratic && Math.random() < 0.25) {
      const direction = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
      const x = enemy.x + direction.x, y = enemy.y + direction.y;
      if (!isWall(x, y) && !monsterOccupies(x, y, enemy)) moveMonster(enemy, x, y);
      continue;
    }
    let steps = enemy.fast && !enemy.slow ? 2 : 1;
    if (enemy.charge && dist > 2) steps = Math.max(steps, 2);
    while (steps-- > 0) {
      const occupied = new Set(currentFloor.enemies.filter(other => other !== enemy).map(other => `${other.x},${other.y}`));
      const step = findPathStep(enemy, hero, occupied);
      if (!step || (step.x === hero.x && step.y === hero.y)) break;
      moveMonster(enemy, step.x, step.y);
      if (distance(enemy, hero) === 1) {
        monsterAttack(enemy, false, Boolean(enemy.charge));
        break;
      }
    }
  }
}

function monsterAttack(enemy, ranged = false, charge = false, options = {}) {
  enemy.attackAt = performance.now();
  RPGCombatAnimation.play(enemy, "attack");
  if (ranged && !options.projectileAlreadyEmitted) {
    const style = options.target?.style || "orb";
    RPGCombatAnimation.emitProjectile(enemy, options.target || hero, options.target?.color || "#ef9b79", { style, duration: options.target?.duration || 360 });
  }
  const attackVisuals = {
    slime:["spore","#91c77a"], goblin:["slash","#d6b27a"], snake:["bite","#a4d66b"], bee:["sting","#f5df72"], wolf:["bite","#d4c2a0"],
    mushroom:["spore","#a5d65f"], boar:["slam","#bd8b61"], treantKing:["quake","#8fbd69"], scorpion:["sting","#e1b46c"], vulture:["claw","#c9b69b"],
    skeleton:["slash","#c9d0d4"], mummy:["shadow","#c4a77d"], cactus:["spike","#8bc56b"], sandworm:["quake","#d6b07b"], pharaoh:["rune","#e8cb78"],
    book:["slash","#c4d8e8"], inkblob:["spore","#9e7bc7"], wisp:["flare","#ffb45e"], ghost:["shadow","#a99bd2"], gargoyle:["slam","#9faab0"],
    armor:["slam","#c5b8a1"], archivist:["rune","#9e91e8"], imp:["flare","#ff7847"], hellhound:["bite","#ff8558"], fireElemental:["flare","#ff9b4c"],
    boneKnight:["slash","#d9d0bc"], demon:["claw","#f07858"], lavaGolem:["quake","#ff9a56"], demonLord:["flare","#ff7048"], mimic:["bite","#c9a46c"]
  };
  if (!ranged) { const [effect,color] = attackVisuals[enemy.id] || ["slash","#ef9b79"]; RPGCombatAnimation.emit(effect, hero.x, hero.y, color, effect === "claw" || effect === "quake" ? 3 : 2, { duration: 300 }); }
  let damage = enemy.atk + (charge ? 2 : 0);
  if (enemy.ranged && ranged) damage = Math.max(1, damage - 1);
  const applied = damageHero(damage, enemy.name);
  if (!applied || gameEnded) return;
  if (enemy.effects.poison) hero.poison = Math.max(hero.poison, enemy.effects.poison);
  if (enemy.effects.burn) hero.burn = Math.max(hero.burn, enemy.effects.burn);
  if (enemy.effects.blind) hero.blind = Math.max(hero.blind, enemy.effects.blind);
  if (enemy.sticky) {
    hero.stickyTurns = Math.max(hero.stickyTurns || 0, 2);
    setMessage(`${enemy.name} bám chất nhầy vào chân bạn; di chuyển bị chậm trong lượt kế tiếp.`);
  }
  if (enemy.lifesteal) healEnemy(enemy, Math.floor(damage * enemy.lifesteal));
  if (enemy.steal && hero.gold > 0) {
    const stolen = Math.min(3, hero.gold);
    if (spendGold(stolen)) setMessage(`${enemy.name} đánh cắp ${stolen} vàng!`);
  } else {
    setMessage(`${enemy.name} ${ranged ? "tấn công từ xa" : "đánh trúng"} bạn.`);
  }
}

function healEnemy(enemy, amount) {
  enemy.hp = Math.min(enemy.maxHp, enemy.hp + amount);
}

function monsterOccupies(x, y, except) {
  return currentFloor.enemies.some(enemy => enemy !== except && enemy.x === x && enemy.y === y);
}

function adjacentOpenSpot(x, y) {
  return DIRECTIONS.map(direction => ({ x: x + direction.x, y: y + direction.y }))
    .find(point => !isWall(point.x, point.y) && !monsterOccupies(point.x, point.y) && !(point.x === hero.x && point.y === hero.y));
}

function summonMinion(boss) {
  const point = adjacentOpenSpot(boss.x, boss.y);
  const id = boss.summon[Math.floor(Math.random() * boss.summon.length)];
  if (!point) return;
  currentFloor.enemies.push(createMonster(id, point.x, point.y));
  setMessage(`${boss.name} triệu hồi ${MONSTERS[id].name}!`);
}

function advanceFloor() {
  if (!hero || !currentFloor || gameEnded || hero.x !== EXIT.x || hero.y !== EXIT.y) return;
  const finalBossDefeated = !currentFloor.enemies.some(enemy => enemy.boss && enemy.id === currentBiome().boss);
  const floorCleared = currentFloor.enemies.length === 0 || (currentFloor.bossFloor && finalBossDefeated);
  if (!currentFloor.completionRewardClaimed && currentFloor.bossFloor && !finalBossDefeated) {
    setMessage(`${MONSTERS[currentBiome().boss].name} vẫn còn sống. Hãy hạ trùm tầng 10; những quái được triệu hồi còn lại không bắt buộc phải tiêu diệt.`);
    return;
  }
  let floorReward = 0;
  let mercenaryDismissed = false;
  if (!currentFloor.completionRewardClaimed) {
    currentFloor.completionRewardClaimed = true;
    if (typeof RPGCodex !== "undefined") {
      if (floorCleared) RPGCodex.setDiscovery(`dungeon:${currentBiome().id}-${run.floorIndex + 1}`, "fully_researched", "Hoàn thành dungeon");
      RPGCodex.record(floorCleared ? "dungeon-cleared" : "dungeon-escaped", { id: `${currentBiome().id}-${run.floorIndex + 1}`, title: currentFloorName(), depth: run.depth, enemiesLeft: currentFloor.enemies.length });
    }
    const fullFloorReward = 10 + run.depth * 5;
    floorReward = floorCleared || (currentFloor.bossFloor && finalBossDefeated) ? fullFloorReward : Math.floor(fullFloorReward * 0.25);
    grantGold(floorReward);
    if (hero.mercenary) {
      hero.mercenary.remainingDungeons = Math.max(0, (hero.mercenary.remainingDungeons ?? 2) - 1);
      if (hero.mercenary.remainingDungeons === 0) {
        hero.mercenary = null;
        mercenaryDismissed = true;
      }
    }
  }
  if (currentFloor.bossFloor && run.biomeIndex === BIOMES.length - 1 && finalBossDefeated) {
    endRun(true);
    return;
  }
  run.floorHistory[run.depth] = currentFloor;
  if (run.floorIndex < 9) {
    run.floorIndex++;
  } else {
    run.biomeIndex++;
    run.floorIndex = 0;
  }
  run.depth = floorDepth();
  const cachedFloor = run.floorHistory[run.depth];
  const restored = Boolean(cachedFloor);
  if (cachedFloor) {
    currentFloor = cachedFloor;
    hero.x = START.x;
    hero.y = START.y;
    hero.moveFrom = { x: START.x, y: START.y };
    hero.moveAt = 0;
    hero.floorTurns = 0;
    hero.facing = { x: 1, y: 0 };
    hero.poison = 0;
    hero.burn = 0;
  } else {
    hero.hp = Math.min(effectiveMaxHp(), hero.hp + Math.ceil(effectiveMaxHp() * 0.12));
    hero.poison = 0;
    hero.burn = 0;
    buildFloor();
  }
  const floorMessage = currentFloor.bossFloor
    ? `TRÙM TẦNG 10 · ${MONSTERS[currentBiome().boss].name} đang chờ phía trước.`
    : currentFloor.miniBossFloor ? `MINI-BOSS TẦNG 5 · ${MONSTERS[currentBiome().miniBoss].name} đang canh giữ một căn phòng.`
      : `${currentBiome().name}: ${currentFloorName()}. ${currentFloor.events.length} sự kiện đang chờ khám phá.`;
  const escapeNote = !restored && !floorCleared ? ` Bạn đã rút lui, còn ${currentFloor.enemies.length} quái ở tầng trước; thưởng thăm dò chỉ còn 25%.` : "";
  const rewardNote = floorReward > 0 ? ` Thưởng vượt tầng: +${floorReward} vàng.` : "";
  setMessage(`${restored ? "Bạn trở lại tầng đã khám phá. " : ""}${floorMessage}${rewardNote}${escapeNote}${mercenaryDismissed ? " Lính đánh thuê đã hoàn thành hợp đồng hai dungeon và rời đội." : hero.mercenary ? ` Lính đánh thuê còn ${hero.mercenary.remainingDungeons} dungeon.` : ""}`);
  render();
}

function endRun(won) {
  gameEnded = true;
  if (typeof RPGCodex !== "undefined") {
    RPGCodex.record(won ? "run-won" : "run-ended", { kills: hero.kills, level: hero.level, depth: run.depth });
  }
  ui.overlay.hidden = false;
  const title = won ? "Bạn đã chinh phục vực sâu!" : "Dungeon đã đánh bại bạn.";
  const copy = won
    ? `Bạn đã vượt qua 40 dungeon với ${hero.kills} chiến công, cấp ${hero.level} và ${hero.gold} vàng.`
    : `Bạn đã đi đến dungeon ${run.biomeIndex + 1}-${run.floorIndex + 1}, hạ ${hero.kills} quái và đạt cấp ${hero.level}.`;
  ui.overlayContent.className = "overlay-card centered";
  ui.overlayContent.innerHTML = `<span class="overlay-sprite">✦</span><p class="eyebrow">${won ? "CHIẾN THẮNG" : "KẾT THÚC HÀNH TRÌNH"}</p><h2>${title}</h2><p>${copy}</p><button id="restart-run" class="primary-button">CHỌN CLASS KHÁC <span>↗</span></button>`;
  document.querySelector("#restart-run").addEventListener("click", returnToClassSelect);
  render();
}

function resourceSummary() {
  return RPGSystems.MATERIALS.map(material => `${material.name}: ${hero.materials?.[material.id] || 0}`).join(" · ");
}

function salvageYield(item) {
  const index = Math.max(0, ITEM_RARITIES.findIndex(rarity => rarity.id === item.rarity));
  const yields = [
    { scrap: 2 },
    { scrap: 3, essence: 1 },
    { scrap: 4, essence: 2, rareOre: 1 },
    { scrap: 6, essence: 3, rareOre: 2 },
    { scrap: 8, essence: 4, rareOre: 3 }
  ];
  const result = { ...yields[index] };
  if (item.curses?.length) result.cursedAsh = item.curses.length;
  const bonus = Math.max(0, 1 + gearStat("salvageYield"));
  for (const [materialId, amount] of Object.entries(result)) result[materialId] = Math.max(1, Math.floor(amount * bonus));
  return result;
}

function formatMaterials(materials) {
  return Object.entries(materials || {}).map(([id, amount]) => {
    const material = RPGSystems.MATERIALS.find(entry => entry.id === id);
    return `${amount} ${material?.name || id}`;
  }).join(" · ") || "Không cần vật liệu";
}

function serviceAction(label, detail, run, options = {}) {
  return {
    label, detail, run, disabled: Boolean(options.disabled), item: options.item || null,
    selectOptions: options.selectOptions || null, recipeId: options.recipeId || null,
    curseId: options.curseId || null
  };
}

function workshopActions(event, tab) {
  if (tab === "craft") {
    const gearRecipes = RPGSystems.CRAFT_RECIPES
      .filter(recipe => {
        const item = GEAR_ITEMS.find(definition => definition.id === recipe.resultItemId);
        return item && ["helmet", "armor", "boots"].includes(item.slot);
      })
      .map(recipe => {
        const item = GEAR_ITEMS.find(definition => definition.id === recipe.resultItemId);
        const locked = floorDepth() < recipe.requiredDepth;
        const alreadyOwned = ownedEquipment().some(owned => owned.id === recipe.resultItemId);
        const materials = recipe.materials;
        return serviceAction(
          `Rèn: ${recipe.name}`,
          `${recipe.gold} vàng · ${formatMaterials(materials)} · mở ở tầng ${recipe.requiredDepth}`,
          () => {
            if (!item || alreadyOwned || !commitService(recipe.gold, materials, () => addItem(item))) return false;
            setMessage(`Đã rèn ${recipe.name}.`);
            return true;
          },
          { item, recipeId: recipe.id, disabled: locked || alreadyOwned || !hasMaterials(materials) || !canSpendGold(recipe.gold) }
        );
      });
    return gearRecipes;
  }
  if (tab === "enhance") {
    return ownedEquipment().filter(item => !isMysteryGear(item)).map(item => {
      const level = item.enhancementLevel || 0;
      const gold = 20 + level * 15;
      const materials = { scrap: 2 + level, ...(level >= 3 ? { rareOre: 1 } : {}) };
      const stat = ["atk", "def", "maxHp", "crit"].find(key => Number.isFinite(item.stats?.[key])) || "atk";
      const amount = stat === "maxHp" ? 3 : 1;
      return serviceAction(
        `Cường hóa ${item.name} · Cấp ${level}/5`,
        `+${amount} ${stat} · ${gold} vàng · ${formatMaterials(materials)}`,
        () => {
          if (level >= 5 || !commitService(gold, materials, () => {
            item.stats[stat] = (item.stats[stat] || 0) + amount;
            item.enhancementLevel = level + 1;
            return true;
          })) return false;
          setMessage(`${item.name} được cường hóa lên cấp ${item.enhancementLevel}.`);
          return true;
        },
        { item, disabled: level >= 5 || !hasMaterials(materials) || !canSpendGold(gold) }
      );
    });
  }
  if (tab === "salvage") {
    return itemInventory.filter(item => !isMysteryGear(item)).map(item => {
      const rewards = salvageYield(item);
      return serviceAction(
        `Tháo dỡ ${item.name}`,
        `${item.rarity.toUpperCase()} · nhận ${formatMaterials(rewards)}`,
        () => {
          if (!itemInventory.some(owned => owned.id === item.id)) return false;
          itemInventory = itemInventory.filter(owned => owned.id !== item.id);
          addMaterials(rewards);
          setMessage(`Đã tháo dỡ ${item.name}: ${formatMaterials(rewards)}.`);
          return true;
        },
        { item }
      );
    });
  }
  if (tab === "reforge") {
    return ownedEquipment().filter(item => !isMysteryGear(item)).map(item => {
      const stats = Object.keys(item.stats || {}).filter(stat => Number.isFinite(item.stats[stat]));
      const stat = stats[0];
      const gold = 25 + ITEM_RARITIES.findIndex(rarity => rarity.id === item.rarity) * 15;
      const materials = { essence: 1 };
      const nextValue = stat ? Number(Math.max(0.1, item.stats[stat] * (0.8 + Math.random() * 0.4)).toFixed(2)) : 0;
      return serviceAction(
        `Rèn lại ${item.name}`,
        stat ? `${stat}: ${item.stats[stat]} → ${nextValue} · ${gold} vàng · ${formatMaterials(materials)}` : "Không có thuộc tính phù hợp để rèn lại.",
        () => {
          if (!stat || !commitService(gold, materials, () => {
            item.stats[stat] = nextValue;
            return true;
          })) return false;
          setMessage(`${item.name}: thuộc tính ${stat} đã được rèn lại.`);
          return true;
        },
        { item, disabled: !stat || !hasMaterials(materials) || !canSpendGold(gold) }
      );
    });
  }
  if (tab === "random") {
    return ownedEquipment().filter(item => !isMysteryGear(item)).map(item => {
      const available = (RPGSystems.ENCHANTABLE_STATS[item.slot] || []).filter(stat => RPGSystems.canEnchant(item, stat));
      const gold = 25 + Math.max(0, ITEM_RARITIES.findIndex(rarity => rarity.id === item.rarity)) * 20;
      const materials = { essence: item.rarity === "mythic" ? 3 : item.rarity === "legend" ? 2 : 1 };
      return serviceAction(
        `Phù phép ngẫu nhiên: ${item.name}`,
        `${available.length ? available.length + " nhóm chỉ số hợp lệ" : "Đã đủ phù phép"} · ${gold} vàng · ${formatMaterials(materials)}`,
        () => {
          if (!available.length || !commitService(gold, materials, () => {
            const stat = available[Math.floor(Math.random() * available.length)];
            const enchantment = RPGSystems.ENCHANT_RNG.create(stat, "random");
            if (!enchantment) return false;
            enchantment.type = RPGSystems.PERCENT_STATS.has(stat) ? "percentage" : "flat";
            item.enchantments = [...(item.enchantments || []), enchantment];
            return true;
          })) return false;
          const enchantment = item.enchantments[item.enchantments.length - 1];
          setMessage(`${item.name} nhận ${enchantment.stat} ${enchantment.value} (${enchantment.tier}).`);
          return true;
        },
        { item, disabled: !available.length || !hasMaterials(materials) || !canSpendGold(gold) }
      );
    });
  }
  if (tab === "targeted") {
    return ownedEquipment().filter(item => !isMysteryGear(item)).map(item => {
      const available = (RPGSystems.ENCHANTABLE_STATS[item.slot] || []).filter(stat => RPGSystems.canEnchant(item, stat));
      const gold = 65 + Math.max(0, ITEM_RARITIES.findIndex(rarity => rarity.id === item.rarity)) * 35;
      const materials = { essence: 2 };
      return serviceAction(
        `Phù phép chỉ định: ${item.name}`,
        `Chọn nhóm chỉ số; bậc và giá trị vẫn ngẫu nhiên · ${gold} vàng · ${formatMaterials(materials)}`,
        selectedStat => {
          if (!available.includes(selectedStat) || !commitService(gold, materials, () => {
            const enchantment = RPGSystems.ENCHANT_RNG.create(selectedStat, "targeted");
            if (!enchantment) return false;
            enchantment.type = RPGSystems.PERCENT_STATS.has(selectedStat) ? "percentage" : "flat";
            item.enchantments = [...(item.enchantments || []), enchantment];
            return true;
          })) return false;
          const enchantment = item.enchantments[item.enchantments.length - 1];
          setMessage(`${item.name} nhận ${enchantment.stat} ${enchantment.value} (${enchantment.tier}).`);
          return true;
        },
        { item, selectOptions: available, disabled: !available.length || !hasMaterials(materials) || !canSpendGold(gold) }
      );
    });
  }
  if (tab === "cleanse") {
    return ownedEquipment().filter(item => !isMysteryGear(item)).flatMap(item => (item.curses || []).map(curse => {
      const definition = RPGSystems.CURSES.find(entry => entry.id === curse.id);
      if (!definition) return null;
      return serviceAction(
        `Tẩy ${definition.name} · ${item.name}`,
        `${definition.severity.toUpperCase()} · ${definition.cleanseCost} vàng · ${formatMaterials(definition.cleanseMaterials)}`,
        () => {
          if (!commitService(definition.cleanseCost, definition.cleanseMaterials, () => {
            item.curses = item.curses.filter(entry => entry.id !== curse.id);
            return true;
          })) return false;
          setMessage(`Đã tẩy ${definition.name} khỏi ${item.name}.`);
          return true;
        },
        { item, curseId: definition.id, disabled: !hasMaterials(definition.cleanseMaterials) || !canSpendGold(definition.cleanseCost) }
      );
    }).filter(Boolean));
  }
  return [];
}

function renderWorkshop(event, service, tab) {
  const info = EVENT_INFO[event.id];
  const blacksmithTabs = [
    ["craft", "Rèn"], ["enhance", "Cường hóa"], ["salvage", "Tháo dỡ"], ["reforge", "Rèn lại"]
  ];
  const enchanterTabs = [
    ["random", "Phù phép ngẫu nhiên"], ["targeted", "Chỉ định"], ["cleanse", "Tẩy lời nguyền"]
  ];
  const tabs = service === "blacksmith" ? blacksmithTabs : enchanterTabs;
  const currentTab = tabs.some(([id]) => id === tab) ? tab : tabs[0][0];
  const actions = workshopActions(event, currentTab);
  const materialStatus = resourceSummary();
  ui.overlayContent.className = "overlay-card workshop-overlay";
  ui.overlayContent.innerHTML = `<canvas class="overlay-sprite" width="48" height="48" aria-hidden="true"></canvas><p class="eyebrow">${currentBiome().name.toLocaleUpperCase("vi")} · DỊCH VỤ</p><h2>${info.name}</h2><p>${service === "blacksmith" ? "Lò rèn linh khí chế tác trang bị phòng hộ; vũ khí được tìm thấy trong bí cảnh và có thể cường hóa bằng tài nguyên." : "Trận sư khắc phù lên pháp khí: bạn chọn nhóm thuộc tính, còn phẩm chất và trị số phụ thuộc vào linh lực."}</p><div class="service-tabs"></div><p class="service-materials">${materialStatus}</p><div class="overlay-actions service-actions"></div><button class="overlay-close">RỜI ĐI</button>`;
  SpriteCache.portrait(ui.overlayContent.querySelector("canvas"), info.sprite, 3);
  const tabList = ui.overlayContent.querySelector(".service-tabs");
  for (const [id, label] of tabs) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `service-tab ${id === currentTab ? "active" : ""}`;
    button.textContent = label;
    button.addEventListener("click", () => renderWorkshop(event, service, id));
    tabList.append(button);
  }
  const actionList = ui.overlayContent.querySelector(".service-actions");
  if (!actions.length) {
    const empty = document.createElement("p");
    empty.className = "inventory-empty";
    empty.textContent = currentTab === "craft" ? "Chưa có công thức phù hợp." : "Không có vật phẩm phù hợp trong túi hoặc đang trang bị.";
    actionList.append(empty);
  }
  for (const action of actions) {
    const wrapper = document.createElement("div");
    wrapper.className = "service-action-wrap";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "event-action";
    button.disabled = action.disabled;
    button.innerHTML = `<span>${action.label}</span><small>${action.detail}</small>`;
    if (action.item) button.prepend(action.item.type ? itemModel(action.item, 1) : createItemModel(action.item, 1));
    let selector = null;
    if (action.selectOptions) {
      selector = document.createElement("select");
      selector.className = "service-stat-select";
      for (const stat of action.selectOptions) {
        const option = document.createElement("option");
        option.value = stat;
        option.textContent = stat;
        selector.append(option);
      }
      wrapper.append(selector);
    }
    button.addEventListener("click", () => {
      if (event.exhausted) return;
      if (button.dataset.confirmed !== "yes") {
        button.dataset.confirmed = "yes";
        button.querySelector("span").textContent = `XÁC NHẬN · ${action.label}`;
        return;
      }
      if (action.run(selector?.value) === false) {
        setMessage("Không đủ vàng hoặc vật liệu cho giao dịch này.");
        render();
        return;
      }
      if (typeof RPGCodex !== "undefined") {
        const detail = { id: action.item?.id, title: action.item?.name || action.label, service, action: currentTab };
        if (currentTab === "craft") {
          if (action.recipeId) RPGCodex.setDiscovery(`recipe:${action.recipeId}`, "discovered", "Thực hiện công thức");
          RPGCodex.record("item-crafted", { ...detail, recipeId: action.recipeId });
        }
        else if (currentTab === "enhance") RPGCodex.record("item-enhanced", detail);
        else if (currentTab === "random" || currentTab === "targeted") {
          const enchantment = action.item?.enchantments?.[action.item.enchantments.length - 1];
          if (enchantment) {
            RPGCodex.setDiscovery(`enchant-slot:${enchantment.stat}`, "discovered", "Tạo phù phép");
            RPGCodex.setDiscovery(`enchant-tier:${enchantment.tier}`, "discovered", "Tạo phù phép");
          }
          RPGCodex.record("enchanted", detail);
        } else if (currentTab === "cleanse") {
          if (action.curseId) RPGCodex.setDiscovery(`curse:${action.curseId}`, "discovered", "Tẩy lời nguyền");
          RPGCodex.record("curse-cleansed", { ...detail, curseId: action.curseId });
        }
      }
      closeOverlay();
      completeTurn([...hero.cd]);
    });
    wrapper.append(button);
    actionList.append(wrapper);
  }
  ui.overlayContent.querySelector(".overlay-close").addEventListener("click", closeOverlay);
}

function openEvent(event) {
  const info = EVENT_INFO[event.id];
  if (!info) return;
  overlayAction = event;
  if (typeof RPGCodex !== "undefined" && !event.codexEncountered) {
    event.codexEncountered = true;
    RPGCodex.setDiscovery(`event:${event.id}`, "discovered", "Tương tác trong dungeon");
    RPGCodex.record("event-encountered", { id: event.id, title: info.name, depth: run.depth });
  }
  ui.overlay.hidden = false;
  renderEvent(event);
  render();
}

function renderEvent(event) {
  const deity = event.id === "statue" ? GODS.find(god => god.id === event.godId) : null;
  const info = { ...EVENT_INFO[event.id], name: deity ? `Bia Truyền Thừa · ${deity.name}` : EVENT_INFO[event.id].name, sprite: isChestEvent(event) ? chestSpriteFor(event, event.opened) : (event.sprite || EVENT_INFO[event.id].sprite) };
  if (event.exhausted) {
    ui.overlayContent.className = "overlay-card event-exhausted";
    ui.overlayContent.innerHTML = `<canvas class="overlay-sprite" width="48" height="48" aria-hidden="true"></canvas><p class="eyebrow">${currentBiome().name.toLocaleUpperCase("vi")} · SỰ KIỆN</p><h2>${info.name}</h2><p>Nơi này vẫn còn ở đây, nhưng phần thưởng hoặc cơ hội tương tác đã được sử dụng hết trong tầng này.</p><button class="overlay-close">RỜI ĐI</button>`;
    SpriteCache.portrait(ui.overlayContent.querySelector("canvas"), isChestEvent(event) ? chestSpriteFor(event, event.opened) : info.sprite, 3);
    ui.overlayContent.querySelector(".overlay-close").addEventListener("click", closeOverlay);
    return;
  }
  if (event.id === "blacksmith" || event.id === "enchanter") {
    renderWorkshop(event, event.id);
    return;
  }
  const spriteMarkup = `<canvas class="overlay-sprite" width="48" height="48" aria-hidden="true"></canvas>`;
  let description = "";
  let actions = [];
  switch (event.id) {
    case "hiddenSwitch":
      description = "Một trận nhãn cổ bị giấu trong bí cảnh. Kích hoạt nó để mở cơ quan và thu lấy linh tài còn sót lại.";
      actions = [{ label: "GẠT CÔNG TẮC", detail: "Kích hoạt cơ cấu bí mật trong căn phòng", run: () => {
        event.exhausted = true;
        addMaterials({ essence: 1, cursedAsh: 1 });
        setMessage("Trận nhãn sáng lên. Bạn thu được 1 Tinh Chất Ma Thuật và 1 Tro Nguyền.");
      } }];
      break;
    case "relicTrader": {
      if (!event.stock) {
        event.stock = [
          ...Array.from({ length: 2 }, () => { const item = randomItem(); return { kind: "gear", item, remaining: item ? 1 : 0 }; }),
          ...Array.from({ length: 2 }, () => { const item = randomUsableItem(randomRarity()); return { kind: "usable", item, remaining: 1 }; })
        ];
      }
      description = "Người buôn bí bảo là một tán tu lang bạt, chuyên trao đổi pháp khí và dược phẩm hiếm. Quầy hàng ở lại cho đến khi bạn rời bí cảnh.";
      actions = event.stock.filter(stock => stock.remaining > 0 && stock.item).map(stock => {
        const item = stock.item;
        const price = stock.kind === "gear"
          ? Math.ceil((24 + ITEM_RARITIES.findIndex(rarity => rarity.id === item.rarity) * 28) * (1 + gearStat("shop")))
          : isMysteryPotion(item) ? 30 : Math.ceil(14 + item.magnitude * 5);
        return {
          label: stock.kind === "gear" ? `Đổi trang bị: ${item.name}` : `Mua vật phẩm: ${consumableDisplayName(item)}`,
          detail: `${stock.kind === "gear" ? item.rarity.toUpperCase() : consumableDisplayDescription(item)} · ${price} vàng`,
          disabled: hero.gold < price,
          run: () => {
            const purchased = purchaseWithGold(price, () => stock.kind === "gear" ? addItem(item) : (addUsableItem(item), true));
            if (!purchased) return;
            stock.remaining = 0;
            setMessage(`Đã giao dịch ${stock.kind === "gear" ? item.name : consumableDisplayName(item)}. Người buôn vẫn ở đây; các món còn lại vẫn có thể mua.`);
          }
        };
      });
      if (!actions.length) description += " Quầy hàng đã bán hết.";
      break;
    }
    case "chest":
    case "silverChest":
    case "goldChest": {
      const key = matchingChestKey(event);
      description = event.id === "chest"
        ? "Rương thường không khóa. Mở trực tiếp để nhận phần thưởng."
        : event.id === "silverChest"
          ? "Rương Bạc chứa phần thưởng tốt hơn rương thường. Chỉ Chìa Khóa Bạc hoặc Chìa Khóa Đen mới mở được."
          : "Rương Vàng chứa phần thưởng giá trị nhất. Chỉ Chìa Khóa Vàng hoặc Chìa Khóa Đen mới mở được.";
      const locked = event.id !== "chest";
      actions = [{
        label: locked ? "MỞ RƯƠNG" : "MỞ RƯƠNG",
        detail: locked && !key ? (event.id === "silverChest" ? "Cần Chìa Khóa Bạc hoặc Chìa Khóa Đen" : "Cần Chìa Khóa Vàng hoặc Chìa Khóa Đen") : "Phần thưởng sẽ xuất hiện cạnh rương — nhặt bằng E hoặc bước tới",
        disabled: locked && !key,
        run: () => openChest(event)
      }];
      break;
    }
    case "mailman": {
      description = "Một phi kiếm truyền thư bay đến trước mặt bạn. Trên thân kiếm buộc một phong thư niêm phù, bên trong là bản đồ và chút vật tư tiếp tế.";
      actions = [{ label: "Nhận thư", detail: "+25 XP · +12 vàng · 1 bình hồi phục", run: () => {
        gainXp(25);
        grantGold(12);
        const recoveryPotion = USABLE_ITEMS.find(item => item.type === "heal" && item.rarity === "common");
        if (recoveryPotion) {
          addUsableItem(recoveryPotion, 1);
          if (!quickSlots[0]) quickSlots[0] = recoveryPotion.id;
        }
        saveConsumableInventory();
        event.exhausted = true;
        setMessage("Phong thư chứa địa đồ bí cảnh, 12 vàng và một bình thuốc chưa rõ.");
      } }];
      break;
    }
    case "peddler": {
      if (!event.stock) {
        event.stock = [
          ...WARES.map(ware => ({ kind: "ware", id: ware.id, item: ware, remaining: 1 })),
          ...Array.from({ length: 2 }, () => {
            const item = randomItem(randomRarity());
            return { kind: "gear", id: item?.id || "empty", item, remaining: item ? 1 : 0 };
          }),
          ...Array.from({ length: 2 }, () => {
            const item = randomUsableItem(randomRarity());
            return { kind: "usable", id: item.id, item, remaining: 1 };
          })
        ];
      }
      description = "Thương nhân giang hồ dựng quầy bên đường núi. Ông sẽ ở lại đến khi bạn rời tầng; mỗi món chỉ có một chiếc.";
      actions = event.stock.filter(stock => stock.remaining > 0).map(stock => {
        const item = stock.item;
        const isWare = stock.kind === "ware";
        const price = isWare
          ? Math.ceil(item.price * (1 + gearStat("shop")))
          : stock.kind === "gear"
            ? Math.ceil((20 + ITEM_RARITIES.findIndex(rarity => rarity.id === item.rarity) * 30) * (1 + gearStat("shop")))
            : isMysteryPotion(item) ? 30 : Math.ceil(12 + item.magnitude * 6);
        return {
          label: isWare ? item.name : stock.kind === "gear" ? `Trang bị: ${item.name}` : `Vật phẩm: ${consumableDisplayName(item)}`,
          detail: `${isWare ? item.desc : stock.kind === "gear" ? item.rarity.toUpperCase() : consumableDisplayDescription(item)} · ${price} vàng`,
          disabled: hero.gold < price,
          run: () => {
            const purchased = purchaseWithGold(price, () => {
              if (stock.kind === "ware") return item.buy(hero, run, { revealMap: () => { revealMap = true; } }) !== false;
              if (stock.kind === "gear") return addItem(item) !== false;
              addUsableItem(item);
              return true;
            });
            if (!purchased) return;
            stock.remaining = 0;
            if (typeof RPGCodex !== "undefined" && isWare) RPGCodex.setDiscovery(`ware:${item.id}`, "discovered", "Mua từ thương nhân");
            saveConsumableInventory();
            setMessage(`Đã mua ${stock.kind === "usable" ? consumableDisplayName(item) : item.name}. Người bán vẫn ở đây; bạn có thể xem các món còn lại.`);
          }
        };
      });
      if (!actions.length) description += " Quầy hàng đã bán hết.";
      break;
    }
    case "blacksmith":
      description = "Lò rèn linh khí vẫn còn lửa. Bạn có thể quay lại chế tác, cường hóa hoặc tháo dỡ trang bị khi có đủ tài nguyên.";
      actions = [
        { label: "Rèn vũ khí", detail: "+2 ATK · 25 vàng", disabled: hero.gold < 25, run: () => {
          if (!purchaseWithGold(25, () => { hero.atk += 2; return true; })) return;
          setMessage("Lưỡi vũ khí của bạn sắc bén hơn.");
        } },
        { label: "Gia cố giáp", detail: "+1 giáp · +3 HP · 25 vàng", disabled: hero.gold < 25, run: () => {
          if (!purchaseWithGold(25, () => {
            hero.def += 1;
            hero.maxHp += 3;
            hero.hp = Math.min(effectiveMaxHp(), hero.hp + 3);
            return true;
          })) return;
          setMessage("Giáp được gia cố chắc chắn.");
        } },
        ...equippedItems().map(item => ({ label: `Cường hóa ${item.name}`, detail: `${item.description} · +1 chỉ số chính · 20 vàng`, disabled: hero.gold < 20, run: () => {
          if (!purchaseWithGold(20, () => {
            const stat = ["atk", "def", "maxHp", "crit"].find(key => item.stats?.[key]) || "atk";
            item.stats[stat] = (item.stats[stat] || 0) + 1;
            return true;
          })) return;
          setMessage(`${item.name} được cường hóa.`);
        } }))
      ];
      break;
    case "spring":
      description = "Linh tuyền tụ khí từ mạch núi, có thể chữa lành thương thế và thanh lọc độc tố.";
      actions = [{ label: "Tắm suối", detail: `Hồi ${Math.round((hero.classId === "witch" ? 0.25 : 0.5) * 100 + gearStat("spring") * 100)}% HP · giải độc · tối đa 2 lần`, run: () => { healHero(Math.ceil(effectiveMaxHp() * (hero.classId === "witch" ? 0.25 : 0.5) + effectiveMaxHp() * gearStat("spring"))); hero.poison = 0; hero.burn = 0; event.uses = (event.uses || 0) + 1; if (event.uses >= 2) event.exhausted = true; setMessage(event.exhausted ? "Suối tiên đã cạn linh lực sau lần sử dụng thứ hai." : "Suối tiên chữa lành cơ thể bạn. Nguồn nước còn một lần sử dụng."); } }];
      break;
    case "statue":
      description = `Bia đá truyền thừa khắc danh hiệu ${GODS.find(god => god.id === event.godId)?.name || "một vị võ tổ"}. Chạm vào bia để nhận một cơ duyên, nhưng mỗi cơ duyên đều có cái giá.`;
      actions = GODS.filter(god => god.id === event.godId).map(god => ({
        label: god.name, detail: `${god.desc} · ${god.cost.gold ? `${Math.ceil(god.cost.gold * (hero.classId === "witch" ? 2 : 1) * (1 + gearStat("godCost")))} vàng` : god.cost.maxHp ? `${Math.ceil(god.cost.maxHp * (1 + gearStat("godCost")))} HP tối đa` : "hiến máu"}`,
        disabled: !canAffordGod(god),
        run: () => worship(god, event)
      }));
      break;
    case "sacrifice": {
      description = "Huyết khế đàn cho phép đổi một món pháp khí lấy một món ngẫu nhiên có độ hiếm tương đương hoặc cao hơn.";
      const offerings = [...itemInventory, ...equippedItems()];
      actions = offerings.length ? offerings.map(item => ({
        label: `Hiến tế ${item.name}`,
        detail: `${item.rarity.toUpperCase()} · nhận vật phẩm ngẫu nhiên`,
        run: () => {
          itemInventory = itemInventory.filter(owned => owned.id !== item.id);
          for (const [slot, equippedItem] of Object.entries(equipped)) {
            if (equippedItem?.id === item.id) equipped[slot] = null;
          }
          const rank = ITEM_RARITIES.findIndex(rarity => rarity.id === item.rarity);
          const possible = ITEM_RARITIES.slice(Math.max(0, rank)).map(rarity => rarity.id);
          const reward = randomItem(possible[Math.floor(Math.random() * possible.length)]);
          if (reward) {
            addItem(reward);
            setMessage(`Bàn tế nhận ${item.name} và ban cho bạn ${reward.name}.`);
          } else {
            grantGold(25);
            setMessage("Bàn tế không tìm thấy vật phẩm mới, nhưng để lại 25 vàng.");
          }
        }
      })) : [{ label: "Rời bàn tế", detail: "Túi đồ đang trống", disabled: true, run: () => {} }];
      break;
    }
    case "mercenary": {
      const base = MERCENARIES[Math.floor(Math.random() * MERCENARIES.length)];
      const mercClass = CLASSES[Math.floor(Math.random() * CLASSES.length)];
      const profile = {
        ...base,
        classId: mercClass.id,
        hp: mercClass.stats.hp + randomBetween(3, 8),
        atk: mercClass.stats.atk + 2,
        def: mercClass.stats.def,
        gold: 55 + mercClass.stats.hp * 2
      };
      description = `${profile.name}, ${classById(profile.classId).name} cấp cao, đang mang ${profile.gear}. Bạn có thể trả vàng để thuê hoặc thách đấu.`;
      actions = [
        { label: `Thuê ${profile.name}`, detail: `${profile.gold} vàng · đồng hành trong chuyến đi`, disabled: hero.gold < profile.gold || Boolean(hero.mercenary), run: () => {
          if (!purchaseWithGold(profile.gold, () => {
            const followerSpot = adjacentOpenSpot(hero.x, hero.y) || { x: hero.x + 1, y: hero.y };
            hero.mercenary = { ...profile, hp: profile.hp, maxHp: profile.hp, remainingDungeons: 2,
              x: followerSpot.x, y: followerSpot.y, gear: createMercenaryGear(profile) };
            return true;
          })) return;
          event.exhausted = true;
          setMessage(`${profile.name} gia nhập đội với ${profile.gear}.`);
        } },
        { label: "Thách đấu để chiêu mộ", detail: "Đánh bại để tuyển miễn phí", disabled: Boolean(hero.mercenary), run: () => {
          const point = adjacentOpenSpot(event.x, event.y);
          if (!point) return;
          const opponent = {
            id: `merc-${profile.id}`, x: point.x, y: point.y,
            name: profile.name, sprite: profile.sprite, type: "humanoid",
            hp: profile.hp, maxHp: profile.hp, atk: profile.atk, def: profile.def,
            gold: [0, 0], xp: 0, boss: false, turns: 0,
            poison: 0, burn: 0, stun: 0, freeze: 0, blind: 0,
            effects: {}, mercenaryId: profile.id, mercenaryProfile: profile,
            moveFrom: { x: point.x, y: point.y }, moveAt: 0, animationSeed: Math.random() * Math.PI * 2, attackAt: 0
          };
          currentFloor.enemies.push(opponent);
          event.exhausted = true;
          setMessage(`${profile.name} chấp nhận lời thách đấu. Hạ gục họ để chiêu mộ.`);
        } }
      ];
      break;
    }
  }
  ui.overlayContent.className = `overlay-card ${event.id.toLowerCase().includes("chest") ? `chest-event chest-${event.id}` : ""}`;
  ui.overlayContent.innerHTML = `${spriteMarkup}<p class="eyebrow">${currentBiome().name.toLocaleUpperCase("vi")} · SỰ KIỆN</p><h2>${info.name}</h2><p>${description}</p><div class="overlay-actions"></div><button class="overlay-close">RỜI ĐI</button>`;
  SpriteCache.portrait(ui.overlayContent.querySelector("canvas"), event.opened ? "chestOpen" : info.sprite, 3);
  const actionList = ui.overlayContent.querySelector(".overlay-actions");
  actions.forEach(action => {
    const button = document.createElement("button");
    button.className = "event-action";
    button.disabled = Boolean(action.disabled);
    button.innerHTML = `<span>${action.label}</span><small>${action.detail}</small>`;
    button.addEventListener("click", () => {
      if (event.exhausted) return;
      const previousCooldowns = [...hero.cd];
      action.run();
      if (event.exhausted) {
        if (event.id.toLowerCase().includes("chest")) {
          const chestSprite = ui.overlayContent.querySelector(".overlay-sprite");
          if (chestSprite) SpriteCache.portrait(chestSprite, "chestOpen", 3);
          ui.overlayContent.classList.add("chest-opening");
          completeTurn(previousCooldowns);
          window.setTimeout(() => {
            if (overlayAction === event) closeOverlay();
          }, 320);
          return;
        }
        closeOverlay();
        completeTurn(previousCooldowns);
      } else if (event.id === "peddler" || event.id === "relicTrader") {
        renderEvent(event);
        render();
        completeTurn(previousCooldowns);
      } else {
        renderEvent(event);
        render();
        completeTurn(previousCooldowns);
      }
    });
    actionList.append(button);
  });
  ui.overlayContent.querySelector(".overlay-close").addEventListener("click", closeOverlay);
}

function openChest(event, preferredKey = null) {
  if (!event || event.exhausted || !isChestEvent(event)) return false;
  let usedKey = null;
  if (event.id !== "chest") {
    usedKey = matchingChestKey(event, preferredKey);
    if (!usedKey) {
      setMessage(event.id === "silverChest" ? "Rương Bạc cần Chìa Khóa Bạc hoặc Chìa Khóa Đen."
        : "Rương Vàng cần Chìa Khóa Vàng hoặc Chìa Khóa Đen.");
      return false;
    }
    consumeChestKey(usedKey);
  }
  event.exhausted = true;
  event.opened = true;
  if (typeof RPGCodex !== "undefined") RPGCodex.record("chest-opened", { id: event.id, title: EVENT_INFO[event.id]?.name, depth: run.depth });
  const chestColor = event.id === "silverChest" ? "#c8d9e8" : event.id === "goldChest" ? "#ffd36b" : "#d9b27a";
  RPGCombatAnimation.emit("chest-open", event.x, event.y, chestColor, 3);
  if (event.id === "chest" && Math.random() < 0.15) {
    const point = adjacentOpenSpot(event.x, event.y);
    if (point) currentFloor.enemies.push(createMonster("mimic", point.x, point.y));
    setMessage("Rương bật mở và để lộ hàm răng! Rương Ma xuất hiện.");
    return true;
  }
  const source = event.lootSource || event.id;
  const goldRange = event.id === "goldChest" ? [55, 85] : event.id === "silverChest" ? [35, 60] : [18, 35];
  const gold = Math.floor(randomBetween(goldRange[0], goldRange[1]) * (1 + gearStat("goldPct")));
  grantGold(gold);
  const gearDrop = dropGearLoot(source, event);
  const totemDrop = dropTotemLoot(source, event);
  const consumableDrop = dropConsumableLoot(event.id, event);
  if (event.id === "goldChest" && !consumableDrop) {
    const guaranteed = rollConsumableLoot("boss");
    if (guaranteed) spawnLootDrop("consumable", guaranteed.item, guaranteed.quantity, event);
  }
  setMessage(`Mở ${EVENT_INFO[event.id].name}: nhận ${gold} vàng${gearDrop || totemDrop || consumableDrop ? ". Phần thưởng nằm ngay cạnh rương — nhặt bằng E hoặc bước tới." : ". Không tìm thấy vật phẩm trong rương."}`);
  return true;
}

function canAffordGod(god) {
  const cost = god.cost;
  if (hero.classId === "crusader") return true;
  if (cost.gold) return canSpendGold(Math.ceil(cost.gold * (hero.classId === "witch" ? 2 : 1) * (1 + gearStat("godCost"))));
  if (cost.maxHp) return hero.maxHp > Math.ceil(cost.maxHp * (1 + gearStat("godCost"))) + 5;
  if (cost.hpPct) return hero.hp > Math.ceil(hero.hp * cost.hpPct) + 2;
  return true;
}

function worship(god, event) {
  if (event.exhausted || !canAffordGod(god)) return false;
  const cost = god.cost;
  const goldCost = hero.classId === "crusader" || !cost.gold
    ? 0
    : Math.ceil(cost.gold * (hero.classId === "witch" ? 2 : 1) * (1 + gearStat("godCost")));
  const applyBlessing = () => {
    if (hero.classId !== "crusader") {
      if (cost.maxHp && !godMode) {
        hero.maxHp -= Math.ceil(cost.maxHp * (1 + gearStat("godCost")));
        hero.hp = Math.min(hero.hp, hero.maxHp);
      }
      if (cost.hpPct && !godMode) hero.hp -= Math.ceil(hero.hp * cost.hpPct);
    }
    const reward = god.gift(hero, run, grantGold);
    event.exhausted = true;
    if (typeof RPGCodex !== "undefined") {
      RPGCodex.setDiscovery(`lore:god:${god.id}`, "discovered", "Nhận ban phước");
      RPGCodex.record("god-blessed", { id: god.id, title: god.name, reward });
    }
    setMessage(`${god.name} ban phước: ${reward}.`);
    return true;
  };
  if (goldCost > 0) return purchaseWithGold(goldCost, applyBlessing);
  return applyBlessing();
}

function closeOverlay() {
  ui.overlay.hidden = true;
  overlayAction = null;
  render();
}

function activateDungeonPortal(portal) {
  const pair = currentFloor.portals.filter(entry => entry.pairId === portal.pairId);
  const destination = pair.find(entry => entry !== portal);
  if (!destination || portal.used || destination.used) return false;
  portal.used = true;
  destination.used = true;
  const from = { x: hero.x, y: hero.y };
  hero.moveFrom = { ...from };
  hero.x = destination.x;
  hero.y = destination.y;
  hero.moveAt = performance.now();
  RPGCombatAnimation.emit("portal", from.x, from.y, "#a98cff", 12, { duration: 650 });
  RPGCombatAnimation.emit("portal", destination.x, destination.y, "#a98cff", 16, { duration: 760 });
  const room = currentFloor.rooms.find(entry => entry.id === destination.roomId);
  const nearbyEnemies = currentFloor.enemies.filter(enemy => room && enemy.x >= room.x && enemy.x < room.x + room.width && enemy.y >= room.y && enemy.y < room.y + room.height);
  if (distance(destination, from) > 8) {
    for (const enemy of nearbyEnemies) {
      enemy.atk = Math.ceil(enemy.atk * 1.18);
      enemy.maxHp = Math.ceil(enemy.maxHp * 1.18);
      enemy.hp = Math.min(enemy.maxHp, Math.ceil(enemy.hp * 1.18));
      enemy.elite = true;
    }
    setMessage("Cánh cổng ném bạn tới một khu vực xa lạ. Những quái vật ở đây mạnh hơn thường lệ — cổng đã khép lại, không thể quay về.");
  } else setMessage("Bạn được dịch chuyển sang căn phòng liên kết. Cả hai cổng đã tắt, không thể quay ngược lại.");
  render();
  return true;
}

function returnToPreviousFloor() {
  if (!hero || !run || !currentFloor || run.depth <= 1 || !currentFloor.upStair || hero.x !== currentFloor.upStair.x || hero.y !== currentFloor.upStair.y) return false;
  const previousDepth = run.depth - 1;
  const previousFloor = run.floorHistory?.[previousDepth];
  if (!previousFloor) return false;
  run.floorHistory[run.depth] = currentFloor;
  if (run.floorIndex > 0) run.floorIndex--;
  else { run.biomeIndex = Math.max(0, run.biomeIndex - 1); run.floorIndex = 9; }
  run.depth = floorDepth();
  currentFloor = previousFloor;
  const candidates = DIRECTIONS.map(direction => ({ x: EXIT.x + direction.x, y: EXIT.y + direction.y }))
    .filter(point => !isWall(point.x, point.y) &&
      !currentFloor.enemies.some(enemy => enemy.x === point.x && enemy.y === point.y) &&
      !currentFloor.events.some(event => event.x === point.x && event.y === point.y) &&
      !(currentFloor.loot || []).some(drop => drop.x === point.x && drop.y === point.y));
  const landing = candidates[0] || { x: EXIT.x - 1, y: EXIT.y };
  hero.x = landing.x;
  hero.y = landing.y;
  hero.moveFrom = { ...landing };
  hero.moveAt = 0;
  hero.facing = { x: -1, y: 0 };
  hero.floorTurns = 0;
  hero.poison = 0;
  hero.burn = 0;
  setMessage(`Bạn đã quay lại tầng ${run.depth}. Tầng này được khôi phục nguyên trạng; hãy bước lên cầu thang phía dưới để tiếp tục hành trình.`);
  render();
  return true;
}

function interact() {
  if (!hero || gameEnded || overlayAction) return;
  if (collectNearbyLoot()) return;
  const nearbyCampfire = currentFloor.lights.find(light => light.kind === "campfire" && distance(light, hero) <= 1);
  if (nearbyCampfire && !nearbyCampfire.rested) {
    nearbyCampfire.rested = true;
    hero.hunger = Math.min(100, (hero.hunger ?? 100) + 18);
    hero.starvationTicks = 0;
    healHero(3);
    setMessage("Bạn nghỉ bên đống lửa, ăn chút thức ăn dự trữ và lấy lại sức. Đống lửa chỉ dùng một lần.");
    completeTurn([...hero.cd]);
    return;
  }
  const nearbyTorch = currentFloor.lights.find(light => light.kind === "torch" && distance(light, hero) <= 1);
  if (nearbyTorch) {
    nearbyTorch.lit = nearbyTorch.lit === false;
    setMessage(nearbyTorch.lit ? "Bạn châm lại ngọn đuốc trên tường." : "Bạn dập tắt ngọn đuốc trên tường.");
    completeTurn([...hero.cd]);
    return;
  }
  const sealRoom = (currentFloor.specialRooms || []).find(room => room.type === "tripleSeals" && !room.spawnedAmbush &&
    (room.triggerTiles || []).some(tile => distance(tile, hero) <= 1 && !(room.activatedTiles || []).some(point => point.x === tile.x && point.y === tile.y)));
  if (sealRoom) {
    const tile = sealRoom.triggerTiles.find(point => distance(point, hero) <= 1 && !sealRoom.activatedTiles.some(done => done.x === point.x && done.y === point.y));
    if (tile) {
      sealRoom.activatedTiles.push({ x: tile.x, y: tile.y });
      RPGCombatAnimation.emit("ambush", tile.x, tile.y, "#bda5ff", 7, { duration: 420 });
      if (sealRoom.activatedTiles.length === sealRoom.triggerTiles.length) {
        sealRoom.spawnedAmbush = true;
        const entryTile = sealRoom.tiles.slice().sort((a,b)=>distance(a,START)-distance(b,START))[0];
        const spawnTiles = sealRoom.tiles.filter(point => !sealRoom.triggerTiles.some(mark => mark.x === point.x && mark.y === point.y) &&
          !currentFloor.enemies.some(enemy => enemy.x === point.x && enemy.y === point.y) && !(point.x === hero.x && point.y === hero.y))
          .sort((a,b)=>distance(a,entryTile)-distance(b,entryTile));
        const count = 5 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count && spawnTiles.length; i++) {
          const point = spawnTiles.shift();
          const monsterId = currentBiome().monsters[Math.floor(Math.random() * currentBiome().monsters.length)];
          currentFloor.enemies.push(createMonster(monsterId, point.x, point.y));
        }
        RPGCombatAnimation.emit("ambush", sealRoom.room.cx, sealRoom.room.cy, "#ff8a62", 18, { duration: 760 });
        setMessage(`Ba phong ấn đã kích hoạt! ${count} quái vật tràn ra căn phòng!`);
      } else setMessage(`Đã kích hoạt phong ấn ${sealRoom.activatedTiles.length}/3.`);
      completeTurn([...hero.cd]);
      return;
    }
  }
  const event = currentFloor.events.find(item => !item.hidden && distance(item, hero) <= 1);
  if (event) {
    openEvent(event);
    return;
  }
  if (distance(hero, EXIT) <= 1) {
    if (currentFloor.enemies.length) setMessage(`Cửa thoát luôn mở. Bạn có thể rút lui dù còn ${currentFloor.enemies.length} quái sống.`);
    else setMessage("Cửa thoát đã mở. Bước lên cửa để sang tầng tiếp theo.");
    return;
  }
  setMessage("Không có vật phẩm hoặc sự kiện nào ở gần để tương tác.");
}

function returnToClassSelect() {
  gameEnded = false;
  overlayAction = null;
  ui.overlay.hidden = true;
  ui.gameScreen.hidden = true;
  showPanel("classes");
}

function revealEntireMap() {
  revealMap = true;
  drawMap();
  setMessage("Bản đồ tầng này đã được mở hoàn toàn.");
}

function describeDungeonTile(x, y) {
  if (x < 0 || y < 0 || x >= MAP_WIDTH || y >= MAP_HEIGHT) return { title: "Ngoài bản đồ", description: "Không có địa hình nào ở phía bên kia ranh giới dungeon." };
  const key = `${x},${y}`;
  if (!revealMap && (!currentFloor.explored.has(key) || !isVisible(x, y))) return null;
  if (hero.x === x && hero.y === y) return { title: classById(hero.classId).name, description: `Chính là bạn. HP ${hero.hp}/${effectiveMaxHp()}.` };
  if (hero.mercenary?.hp > 0 && hero.mercenary.x === x && hero.mercenary.y === y) return null;
  const enemy = currentFloor.enemies.find(entry => entry.hp > 0 && entry.x === x && entry.y === y);
  if (enemy && isVisible(x, y)) return { title: enemy.name, description: `Sinh vật đang chiếm ô này. ${enemy.boss ? "Đây là một kẻ địch trùm nguy hiểm." : enemy.elite ? "Có dấu hiệu mạnh hơn quái thường." : "Nó có thể phát hiện và tấn công bạn khi ở gần."}` };
  const drop = (currentFloor.loot || []).find(entry => entry.x === x && entry.y === y);
  if (drop) return { title: drop.kind === "gear" ? drop.item.name : consumableDisplayName(drop.item), description: drop.kind === "gear" ? (drop.item.description || "Một món trang bị nằm trên nền dungeon.") : consumableDisplayDescription(drop.item) };
  const event = (currentFloor.events || []).find(entry => !entry.exhausted && entry.x === x && entry.y === y && !entry.hidden);
  if (event) {
    // NPCs are characters, not map objects to inspect.
    if (["mailman", "peddler", "blacksmith", "enchanter", "mercenary", "relicTrader"].includes(event.id)) return null;
    const eventInfo = {
      chest: ["Rương Thường", "Rương không khóa. Đứng cạnh và nhấn E để mở."],
      silverChest: ["Rương Bạc", "Chỉ mở bằng Chìa Khóa Bạc hoặc Chìa Khóa Đen."],
      goldChest: ["Rương Vàng", "Chỉ mở bằng Chìa Khóa Vàng hoặc Chìa Khóa Đen."],
      spring: ["Suối hồi phục", "Nguồn nước ma thuật có thể mang lại lợi ích khi tương tác."],
      statue: ["Tượng thần", "Tượng thờ một vị thần. Có thể dâng hiến để nhận một lời ban phước."],
      sacrifice: ["Bàn tế giao hoán", "Bệ nghi lễ cổ đại. Tương tác có thể yêu cầu đánh đổi tài nguyên hoặc sinh lực."],
      hiddenSwitch: ["Công tắc bí mật", "Cơ cấu giấu trong tường. Kích hoạt có thể mở ra phần thưởng hoặc lối đi bí mật."],
    };
    const info = eventInfo[event.id] || ["Điểm tương tác", "Một vật thể có thể tương tác trong dungeon."];
    return { title: info[0], description: info[1] };
  }
  const trap = (currentFloor.traps || []).find(entry => entry.x === x && entry.y === y && entry.revealed);
  if (trap) {
    const trapNames = { spikes: "Bẫy chông", flame: "Bẫy lửa", poison: "Bẫy khí độc", snare: "Bẫy dây siết", alarm: "Bẫy báo động" };
    const trapDetails = {
      spikes: "Một bàn đạp áp lực bật các mũi chông từ mặt sàn. Tránh bước lên ô này.",
      flame: "Miệng phun lửa giấu dưới nền đá. Khi kích hoạt có thể gây sát thương và bỏng.",
      poison: "Cơ cấu phun khí độc. Khi kích hoạt có thể khiến bạn trúng độc.",
      snare: "Dây bẫy bật lên để trói chân, làm chậm di chuyển.",
      alarm: "Bẫy chuông báo động. Khi kích hoạt sẽ cảnh báo và thu hút quái vật gần đó."
    };
    return { title: trap.specialName || trapNames[trap.kind] || "Bẫy đã lộ diện",
      description: trap.specialDescription || trapDetails[trap.kind] || "Một cơ chế bẫy đã được phát hiện. Hãy cẩn thận khi đi qua." };
  }
  if (x === START.x && y === START.y && run.depth > 1 && run.floorHistory?.[run.depth - 1]) return { title: "Cầu thang lên tầng trước", description: "Đứng cạnh cầu thang và nhấn E để quay lại tầng đã đi qua. Trạng thái tầng cũ được giữ nguyên." };
  if (x === EXIT.x && y === EXIT.y) return { title: "Lối xuống tầng sâu", description: "Lối thoát dẫn đến khu vực tiếp theo. Hãy chuẩn bị trước khi rời tầng." };
  const light = currentFloor.lights.find(entry => entry.x === x && entry.y === y);
  if (light?.kind === "campfire") return { title: "Lửa trại", description: light.rested ? "Đống lửa đã được sử dụng. Bạn đã nghỉ và hồi phục tại đây." : "Một đống lửa dựng tạm trong dungeon. Đứng cạnh và nhấn E để nghỉ, hồi một phần HP và giảm đói." };
  if (light?.kind === "torch") return { title: "Đuốc tường", description: "Nguồn sáng gắn trên tường. Đứng cạnh và nhấn E để châm hoặc dập đuốc." };
  if (light?.kind === "crystal") return { title: "Pha lê phát sáng", description: "Tinh thể ma thuật tỏa ánh sáng lạnh, soi rõ khu vực xung quanh." };
  const terrain = currentFloor.grid[y]?.[x] || "#";
  const descriptions = {
    "#": ["Tường đá", "Bức tường kiên cố ngăn lối đi. Không thể di chuyển xuyên qua."],
    ".": ["Nền đá", "Nền dungeon cũ kỹ, đủ vững để di chuyển và giao chiến."],
    g: ["Cỏ", "Những bụi cỏ mọc len giữa các phiến đá. Không có vật thể đặc biệt nào được phát hiện."],
    "^": ["Lửa", "Ngọn lửa đang cháy trên ô này. Bước vào có thể khiến bạn bị bỏng."],
    "~": ["Nước", "Một vùng nước nông. Bề mặt gợn sóng và có thể ảnh hưởng đến lối di chuyển."],
    s: ["Cát", "Lớp cát khô phủ trên nền đất. Có những vệt cát bị gió bào mòn."],
    b: ["Sàn thư viện", "Những phiến sàn khảm gỗ và gáy sách cũ. Khu vực này từng thuộc một thư khố."],
    d: ["Cửa bí mật", "Một cánh cửa ẩn đã được phát hiện. Có thể tương tác để đi qua."]
  };
  const info = descriptions[terrain] || ["Nền dungeon", "Một ô địa hình trong khu vực này."];
  return { title: info[0], description: info[1] };
}

function searchCells() {
  // Examine uses the complete 3×3 ring around the player (the center tile is excluded).
  // Keep this single source of truth for both the blue highlight and click validation.
  return [
    { x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 },
    { x: -1, y: 0 },                    { x: 1, y: 0 },
    { x: -1, y: 1 },  { x: 0, y: 1 },  { x: 1, y: 1 }
  ];
}

function inspectDungeonTile(x, y) {
  if (!hero || !currentFloor) return;
  const info = describeDungeonTile(x, y);
  if (!info) {
    setMessage("Ô này chưa được khám phá hoặc không có thông tin để Examine.");
    return;
  }
  const panel = document.querySelector("#tile-examine");
  if (panel) {
    drawTileIcon(x, y);
    document.querySelector("#tile-examine-title").textContent = info.title;
    document.querySelector("#tile-examine-description").textContent = info.description;
    panel.hidden = false;
  }
  setMessage(`Examine: ${info.title}.`);
}

// Chụp đúng ô đang xem trên bản đồ để làm biểu tượng cho bảng mô tả.
function drawTileIcon(x, y) {
  const icon = document.querySelector("#tile-examine-icon");
  if (!icon) return;
  const { zoom, ox, oy } = cameraTransform();
  const context = icon.getContext("2d");
  context.imageSmoothingEnabled = false;
  context.clearRect(0, 0, icon.width, icon.height);
  context.drawImage(ui.canvas, ox + x * TILE * zoom, oy + y * TILE * zoom, TILE * zoom, TILE * zoom, 0, 0, icon.width, icon.height);
}

function searchNearby() {
  if (!hero || gameEnded || overlayAction) return;
  throwAim = null;
  const panel = document.querySelector("#tile-examine");
  if (panel) panel.hidden = true;
  const searchHint = document.querySelector("#search-hint");

  if (!searchMode) {
    searchMode = true;
    searchPerformed = false;
    ui.canvas.style.cursor = "crosshair";
    if (searchHint) searchHint.hidden = false;
    setMessage("SEARCHING · Nhấn F lần nữa để tìm bí mật trong vùng xanh 3×3.");
    render();
    return;
  }

  // Lần nhấn F thứ hai thực hiện Search ngay lập tức rồi tự đóng vùng.
  let found = 0;
  for (const cell of searchCells()) {
    const x = hero.x + cell.x, y = hero.y + cell.y;
    const door = currentFloor.secretDoors.find(entry => entry.x === x && entry.y === y && !entry.revealed);
    if (door) {
      door.revealed = true;
      currentFloor.explored.add(`${x},${y}`);
      currentFloor.grid[y][x] = "d";
      const room = currentFloor.secretRooms.find(entry => entry.id === door.roomId);
      if (room) room.discovered = true;
      found++;
    }
    for (const event of currentFloor.events) {
      if (event.id === "hiddenSwitch" && event.x === x && event.y === y && event.hidden) {
        event.hidden = false;
        event.revealed = true;
        currentFloor.explored.add(`${x},${y}`);
        found++;
      }
    }
  }

  searchMode = false;
  searchPerformed = false;
  if (searchHint) searchHint.hidden = true;
  ui.canvas.style.cursor = "default";
  setMessage(found
    ? `Searching hoàn tất: phát hiện ${found} dấu hiệu bí mật trong vùng xung quanh.`
    : "Searching hoàn tất: không phát hiện bí mật nào trong vùng xung quanh.");
  render();
}

function cameraTransform() {
  const zoom = CAMERA_SCALE + Math.max(0, Number(settings.zoom) - 6) * 0.075;
  const progress = Math.min(1, Math.max(0, (performance.now() - hero.moveAt) / 180));
  const cx = hero.moveFrom.x + (hero.x - hero.moveFrom.x) * progress;
  const cy = hero.moveFrom.y + (hero.y - hero.moveFrom.y) * progress;
  return { zoom, ox: ui.canvas.width / 2 - (cx * TILE + TILE / 2) * zoom, oy: ui.canvas.height / 2 - (cy * TILE + TILE / 2) * zoom };
}

function canvasTileFromEvent(event) {
  const rect = ui.canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;

  // Convert viewport coordinates into the canvas's intrinsic pixel coordinates.
  // This remains correct when the responsive canvas is scaled by CSS.
  const sx = (event.clientX - rect.left) * (ui.canvas.width / rect.width);
  const sy = (event.clientY - rect.top) * (ui.canvas.height / rect.height);
  const { zoom, ox, oy } = cameraTransform();
  return {
    x: Math.floor((sx - ox) / (TILE * zoom)),
    y: Math.floor((sy - oy) / (TILE * zoom))
  };
}

function handleCanvasExamine(event) {
  if (event.button !== 0 || !hero || gameEnded || overlayAction) return;
  if (skillAim) {
    const tile = canvasTileFromEvent(event);
    if (!tile) return;
    const valid = skillAimTiles(skillAim.index).some(candidate => candidate.x === tile.x && candidate.y === tile.y);
    if (!valid) {
      setMessage("Mục tiêu nằm ngoài tầm hoặc không hợp lệ. Hãy chọn một ô đang được đánh dấu.");
      return;
    }
    const index = skillAim.index;
    skillAim = null;
    ui.canvas.style.cursor = "default";
    useSkill(index, tile);
    return;
  }
  if (throwAim) {
    const aim = canvasTileFromEvent(event);
    if (aim) throwAt(aim.x, aim.y);
    return;
  }

  // Chỉ cho phép Examine sau khi người chơi bật Searching bằng F.
  if (!searchMode) return;

  const tile = canvasTileFromEvent(event);
  if (!tile) return;

  // Chỉ các ô nằm trong vùng xanh 3×3 (không gồm ô đứng) mới được Examine.
  const isSearchCell = searchCells().some(cell =>
    hero.x + cell.x === tile.x && hero.y + cell.y === tile.y
  );
  if (!isSearchCell) return;

  inspectDungeonTile(tile.x, tile.y);

  // Examine xong thì đóng Searching và xóa vùng highlight ngay lập tức.
  searchMode = false;
  searchPerformed = false;
  const searchHint = document.querySelector("#search-hint");
  if (searchHint) searchHint.hidden = true;
  ui.canvas.style.cursor = "default";
  render();
}

function handleKey(event) {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (!document.querySelector("#item-window").hidden) {
    if (key === "Escape") closeItemWindow();
    return;
  }
  if (!document.querySelector("#codex-root").hidden) return;
  if (key === "Escape" && skillAim) { cancelSkillAim(); return; }
  // While aiming, pressing the same skill hotkey again auto-locks the nearest valid enemy.
  if (skillAim && (key === "1" || key === "2")) {
    const pressedSkillIndex = Number(key) - 1;
    if (skillAim.index === pressedSkillIndex && !event.repeat) useSkill(pressedSkillIndex);
    return;
  }
  const aimMovementKeys = ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "w", "a", "s", "d"];
  if (skillAim && !aimMovementKeys.includes(key)) return;
  if (key === "Escape" && throwAim) { cancelThrow(); return; }
  if (key === "Escape" && searchMode) {
    searchMode = false;
    searchPerformed = false;
    const searchHint = document.querySelector("#search-hint");
    if (searchHint) searchHint.hidden = true;
    ui.canvas.style.cursor = "default";
    setMessage("Đã hủy Searching.");
    render();
    return;
  }
  if (ui.classScreen.hidden === false && !ui.start.disabled && key === "Enter") {
    startRun();
    return;
  }
  if (!hero || gameEnded) {
    if (gameEnded && key === "Enter") returnToClassSelect();
    return;
  }
  if (overlayAction) {
    if (key === "Escape") closeOverlay();
    return;
  }
  const directions = {
    ArrowUp: [0, -1], w: [0, -1],
    ArrowRight: [1, 0], d: [1, 0],
    ArrowDown: [0, 1], s: [0, 1],
    ArrowLeft: [-1, 0], a: [-1, 0]
  };
  if (directions[key]) {
    event.preventDefault();
    // A held key generates repeated keydown events in browsers; one press must equal one turn.
    if (event.repeat) return;
    // Moving while aiming cancels target selection instead of locking the player in place.
    if (skillAim) cancelSkillAim();
    movePlayer(...directions[key]);
  } else if (key === "f") {
    searchNearby();
  } else if (key === "e") {
    interact();
  } else if (key === "r") {
    revealEntireMap();
  } else if (key === "1") {
    useSkill(0);
  } else if (key === "2") {
    useSkill(1);
  } else if (["3", "4", "5"].includes(key)) {
    useQuickSlot(Number(key) - 3);
  } else if (key === "b") {
    blockAction();
  } else if (key === " ") {
    event.preventDefault();
    attackBasic();
  } else if (key === "Escape") {
    setMessage("Dùng nút bỏ cuộc nếu bạn muốn chọn class khác.");
  }
}

renderClassCards();
// Audio integration: wrappers keep the existing game logic intact.
function installAudioHooks() {
  if (typeof RPGSound === "undefined") return;
  const wrap = (name, factory) => { const original = window[name]; if (typeof original === "function") window[name] = factory(original); };
  wrap("showPanel", original => function(panel) {
    RPGSound.SFX.uiClick();
    const result = original(panel);
    if (panel !== "game") RPGSound.startBgm("menu");
    return result;
  });
  wrap("startRun", original => function(...args) {
    const result = original.apply(this, args);
    RPGSound.startBgm(currentFloor?.bossFloor || currentFloor?.miniBossFloor ? "boss" : currentBiome().id);
    return result;
  });
  wrap("advanceFloor", original => function(...args) {
    const before = run?.depth;
    const result = original.apply(this, args);
    if (run?.depth !== before && !gameEnded) {
      RPGSound.SFX.floorClear();
      RPGSound.startBgm(currentFloor?.bossFloor || currentFloor?.miniBossFloor ? "boss" : currentBiome().id);
    }
    return result;
  });
  wrap("endRun", original => function(won, ...args) {
    RPGSound.stopBgm();
    const result = original.call(this, won, ...args);
    won ? RPGSound.SFX.victory() : RPGSound.SFX.defeat();
    return result;
  });
  wrap("movePlayer", original => function(dx, dy, ...args) {
    const beforeX = hero?.x, beforeY = hero?.y;
    const result = original.call(this, dx, dy, ...args);
    if (hero && (hero.x !== beforeX || hero.y !== beforeY)) RPGSound.SFX.step(currentBiome().id);
    else if (hero && isWall(beforeX + dx, beforeY + dy)) RPGSound.SFX.error();
    return result;
  });
  wrap("heroDamage", original => function(...args) {
    const result = original.apply(this, args);
    if (result?.critical) RPGSound.SFX.crit();
    else if (!args[2]?.skill) RPGSound.SFX.attack(hero.classId);
    return result;
  });
  wrap("attackMonster", original => function(enemy, multiplier, options={}) {
    const beforeHp = enemy?.hp;
    const result = original.call(this, enemy, multiplier, options);
    if (!options.skill && result && enemy && enemy.hp >= beforeHp) RPGSound.SFX.miss();
    return result;
  });
  wrap("damageHero", original => function(...args) {
    const beforeHp = hero?.hp, beforeShield = hero?.shield;
    const result = original.apply(this, args);
    if (hero && hero.hp < beforeHp) RPGSound.SFX.hurt();
    else if (hero && hero.shield < beforeShield) RPGSound.SFX.shieldBlock();
    else if (result === false) RPGSound.SFX.dodge();
    return result;
  });
  wrap("monsterAttack", original => function(enemy, ranged, ...args) {
    RPGSound.SFX.monsterAttack(Boolean(ranged));
    return original.call(this, enemy, ranged, ...args);
  });
  wrap("killMonster", original => function(enemy, ...args) {
    const valid = Boolean(enemy && currentFloor?.enemies.includes(enemy));
    const result = original.call(this, enemy, ...args);
    if (valid && result) RPGSound.SFX.monsterDeath(Boolean(enemy.boss || enemy.miniBoss));
    return result;
  });
  wrap("runBossTurn", original => function(...args) {
    const result = original.apply(this, args);
    if (result) RPGSound.SFX.bossAbility();
    return result;
  });
  wrap("updateStealth", original => function(...args) {
    const before = hero?.hidden;
    const result = original.apply(this, args);
    if (hero && !before && hero.hidden) RPGSound.SFX.stealth();
    return result;
  });
  wrap("summonMinion", original => function(...args) {
    const result = original.apply(this, args);
    RPGSound.SFX.bossAbility();
    return result;
  });
  wrap("gainXp", original => function(...args) {
    const level = hero?.level;
    const result = original.apply(this, args);
    if (hero && hero.level > level) RPGSound.SFX.levelUp();
    return result;
  });
  wrap("chooseTreeBranch", original => function(...args) {
    const result = original.apply(this, args);
    RPGSound.SFX.skillTree();
    return result;
  });
  wrap("performSkill", original => function(index, ...args) {
    const skillId = hero ? classById(hero.classId).skills[index]?.id : null;
    const result = original.call(this, index, ...args);
    if (result && skillId) RPGSound.SFX.skill(skillId);
    return result;
  });
  wrap("noTarget", original => function(...args) {
    RPGSound.SFX.error();
    return original.apply(this, args);
  });
  wrap("usePotion", original => function(...args) {
    const before = hero?.potions;
    const result = original.apply(this, args);
    if (hero && hero.potions < before) RPGSound.SFX.potion();
    return result;
  });
  wrap("useConsumable", original => function(index, ...args) {
    const item = usableInventory[index], before = item?.count, type = item?.type;
    const result = original.call(this, index, ...args);
    if (item && item.count < before) RPGSound.SFX.consumable(type);
    return result;
  });
  wrap("collectLootDrop", original => function(drop, ...args) {
    const rarity = drop?.item?.rarity || "common";
    const result = original.call(this, drop, ...args);
    if (result) RPGSound.SFX.pickup(rarity);
    return result;
  });
  wrap("equipItem", original => function(item, ...args) {
    const before = item && equipped[item.slot];
    const result = original.call(this, item, ...args);
    if (item && equipped[item.slot] === item && before !== item) RPGSound.SFX.equip();
    return result;
  });
  wrap("grantGold", original => function(...args) {
    const result = original.apply(this, args);
    if (result > 0) RPGSound.SFX.gold();
    return result;
  });
  wrap("igniteGrass", original => function(...args) {
    const result = original.apply(this, args);
    if (result > 0) RPGSound.SFX.ignite();
    return result;
  });
  wrap("openChest", original => function(event, ...args) {
    const before = currentFloor?.enemies.length || 0;
    const result = original.call(this, event, ...args);
    if (result) {
      if ((currentFloor?.enemies.length || 0) > before) RPGSound.SFX.mimic();
      else RPGSound.SFX.chestOpen(["silverChest", "goldChest"].includes(event?.id));
    }
    return result;
  });
  wrap("worship", original => function(...args) {
    const result = original.apply(this, args);
    if (result) RPGSound.SFX.blessing();
    return result;
  });
  wrap("openEvent", original => function(...args) { RPGSound.SFX.uiOpen(); return original.apply(this, args); });
  wrap("openInventory", original => function(...args) { RPGSound.SFX.uiOpen(); return original.apply(this, args); });
  wrap("openSkillTree", original => function(...args) { RPGSound.SFX.uiOpen(); return original.apply(this, args); });
  wrap("closeOverlay", original => function(...args) { RPGSound.SFX.uiClose(); return original.apply(this, args); });
}

installAudioHooks();
ui.overlayContent.addEventListener("click", event => {
  if (event.target.closest(".service-actions button:not(:disabled)")) {
    if (overlayAction?.id === "enchanter") RPGSound.SFX.enchant();
    else RPGSound.SFX.craft();
  } else if (event.target.closest(".overlay-actions button:not(:disabled)")) {
    if (overlayAction?.id === "sacrifice") RPGSound.SFX.sacrifice();
    if (overlayAction?.id === "spring") RPGSound.SFX.potion();
  }
});
document.querySelector("#character-stats-button")?.addEventListener("click", openCharacterStats);
document.querySelector("#close-character-stats")?.addEventListener("click", () => { document.querySelector("#character-stats-modal").hidden = true; });
document.querySelector("#character-stats-modal")?.addEventListener("click", event => { if (event.target.id === "character-stats-modal") event.currentTarget.hidden = true; });
bindSettings();
installItemUi();
RPGCodex.init();
const soundButtons = document.querySelectorAll("[data-toggle-sound]");
const syncSoundButtons = () => soundButtons.forEach(button => {
  const muted = settings.sound === false;
  const label = button.querySelector("b");
  if (label) label.textContent = muted ? "TẮT TIẾNG" : "ÂM THANH";
  else button.textContent = muted ? "🔇 TẮT TIẾNG" : "🔊 ÂM THANH";
  button.setAttribute("aria-pressed", String(!muted));
});
soundButtons.forEach(button => button.addEventListener("click", () => {
  settings.sound = !RPGSound.toggleMute();
  saveSettings();
  const checkbox = document.querySelector("#setting-sound");
  if (checkbox) checkbox.checked = settings.sound;
  syncSoundButtons();
}));
document.querySelector("#setting-sound")?.addEventListener("change", () => setTimeout(syncSoundButtons));
syncSoundButtons();
document.querySelectorAll("[data-menu]").forEach(button => button.addEventListener("click", () => {
  const destination = button.dataset.menu;
  showPanel(destination === "play" ? "classes" : destination);
}));
const godModeToggle = document.querySelector("#god-mode-toggle");
if (godModeToggle) godModeToggle.addEventListener("click", () => setGodMode(!godMode));
const godModeIndicator = document.querySelector("#god-mode-indicator");
if (godModeIndicator) godModeIndicator.addEventListener("click", () => setGodMode(false));
updateGodModeUI();
document.querySelector("[data-home]").addEventListener("click", event => {
  event.preventDefault();
  showPanel("home");
});
ui.start.addEventListener("click", startRun);
ui.attackCard.addEventListener("click", attackBasic);
ui.attackCard.addEventListener("pointerenter", () => { combatPreview = { type: "attack", index: -1 }; });
ui.attackCard.addEventListener("focus", () => { combatPreview = { type: "attack", index: -1 }; });
ui.skillButtons.forEach((button, index) => {
  button.addEventListener("click", () => useSkill(index));
  button.addEventListener("pointerenter", () => { combatPreview = { type: "skill", index }; });
  button.addEventListener("focus", () => { combatPreview = { type: "skill", index }; });
});
document.querySelectorAll(".action-card").forEach(button => {
  button.addEventListener("pointerleave", () => { combatPreview = { type: "attack", index: -1 }; });
  button.addEventListener("blur", () => { combatPreview = { type: "attack", index: -1 }; });
});
ui.touchPotion.addEventListener("click", usePotion);
document.querySelectorAll(".move-button").forEach(button => {
  button.addEventListener("click", () => {
    const moves = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
    movePlayer(...moves[button.dataset.move]);
  });
});
ui.abandon.addEventListener("click", returnToClassSelect);
ui.treeButton.addEventListener("click", openSkillTree);
ui.inventoryButton.addEventListener("click", () => openInventory());
ui.equipmentSlots.forEach(button => button.addEventListener("click", () => openInventory(button.dataset.slot)));
document.addEventListener("keydown", handleKey);
ui.canvas.addEventListener("pointerdown", handleCanvasExamine);
document.querySelector("#tile-examine-close")?.addEventListener("click", () => {
  const panel = document.querySelector("#tile-examine");
  if (panel) panel.hidden = true;
});

const guideModal = document.querySelector("#controls-guide");
const guideOpenButton = document.querySelector("#guide-open-button");
const guideCloseButton = document.querySelector("#guide-close-button");
if (guideOpenButton && guideModal) guideOpenButton.addEventListener("click", () => { guideModal.hidden = false; guideCloseButton?.focus(); });
if (guideCloseButton && guideModal) guideCloseButton.addEventListener("click", () => { guideModal.hidden = true; guideOpenButton?.focus(); });
if (guideModal) guideModal.addEventListener("click", event => { if (event.target === guideModal) guideModal.hidden = true; });
