// Thuốc chưa nhận diện theo kiểu Shattered Pixel Dungeon: mỗi lượt chơi xáo lại màu,
// mọi loại đều uống hoặc ném được, chỉ biết công dụng sau khi thử hoặc định danh.
const POTION_LOOKS = [
  { name: "hồng", color: ["#ee6fa8", "#7d2c57", "#ffd0e6"] },
  { name: "đỏ thẫm", color: ["#c9313d", "#5e1420", "#ff9a9a"] },
  { name: "cam", color: ["#f28a2e", "#7f3c12", "#ffd0a0"] },
  { name: "vàng", color: ["#e8cf3f", "#776018", "#fff6a8"] },
  { name: "xanh lục", color: ["#5fc04c", "#26591f", "#c8ffb0"] },
  { name: "ngọc bích", color: ["#35b99a", "#155246", "#c0fff0"] },
  { name: "xanh da trời", color: ["#5ac8ee", "#20607e", "#d8f6ff"] },
  { name: "chàm", color: ["#4f67d8", "#232d72", "#c4ceff"] },
  { name: "tím", color: ["#9d5fd0", "#43245f", "#e6c8ff"] },
  { name: "nâu", color: ["#9a6a42", "#48301c", "#e0bc94"] },
  { name: "bạc", color: ["#bfc6cc", "#59626a", "#ffffff"] },
  { name: "đen", color: ["#4a4650", "#201e24", "#a8a0b4"] },
  { name: "băng lam", color: ["#8ce8ff", "#28658b", "#efffff"] },
  { name: "tím nhạt", color: ["#d9d5ff", "#6254a0", "#ffffff"] }
];
const THROW_BY_DEFAULT = new Set(["poison", "fire", "stun", "smoke", "freeze"]);
const THROW_RANGE = 5;
let potionAppearance = {};
let throwAim = null;

function shufflePotionLooks() {
  const looks = [...POTION_LOOKS];
  for (let i = looks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [looks[i], looks[j]] = [looks[j], looks[i]];
  }
  potionAppearance = Object.fromEntries([...MYSTERY_POTION_TYPES].map((type, i) => [type, looks[i]]));
}

function isPotion(item) {
  return Boolean(item && MYSTERY_POTION_TYPES.has(item.type));
}

function potionLook(item) {
  if (!potionAppearance[item.type]) shufflePotionLooks();
  return potionAppearance[item.type];
}

// Hình vật phẩm: thuốc luôn là một bình thủy tinh mang màu của lượt chơi.
function itemModel(item, scale = 2) {
  if (!isPotion(item)) return createConsumableModel(item, scale);
  return createConsumableModel({ id: "potion-01", type: "mystery", color: potionLook(item).color, rarity: "common" }, scale);
}

function identifyPotion(type) {
  if (!MYSTERY_POTION_TYPES.has(type) || knownPotionTypes.has(type)) return false;
  knownPotionTypes.add(type);
  if (typeof RPGCodex !== "undefined") {
    for (const entry of usableInventory.filter(item => item.type === type)) RPGCodex.markItem(entry.id);
  }
  return true;
}

// Trả về lời nhắn, hoặc null nếu hành động bị hủy (không mất bình).
function drinkPotion(item, wasUnknown) {
  const refuse = text => { setMessage(text); return null; };
  switch (item.type) {
    case "heal":
      if (!wasUnknown && hero.hp >= effectiveMaxHp()) return refuse("HP của bạn đã đầy.");
      healHero(Math.ceil(effectiveMaxHp() * Math.min(0.9, item.magnitude)));
      return "Hơi ấm lan khắp người, vết thương khép lại.";
    case "poison":
      hero.poison = Math.max(hero.poison || 0, Math.min(9, Math.ceil(item.magnitude)));
      if (!godMode) hero.hp = Math.max(1, hero.hp - Math.max(1, Math.ceil(item.potency)));
      return "Đó là thuốc độc! Bạn đã tự đầu độc chính mình.";
    case "fire":
      hero.burn = Math.max(hero.burn || 0, 3);
      hero.hidden = false;
      igniteGrass({ x: hero.x, y: hero.y });
      return "Lửa bùng lên trong cổ họng, người bạn bốc cháy!";
    case "stun":
      return "Đầu óc quay cuồng! Bạn đứng choáng váng trong 2 lượt.";
    case "smoke":
      hero.blind = Math.max(hero.blind || 0, 4);
      return "Khói đặc xộc vào mắt, đòn đánh của bạn dễ trượt trong vài lượt.";
    case "revive":
      if (!wasUnknown && hero.reviveCharge) return refuse("Thánh lực hồi sinh đã được kích hoạt.");
      hero.reviveCharge = true;
      return "Thánh lực sẽ hồi sinh bạn một lần nếu gục ngã.";
    case "antidote":
      hero.poison = 0;
      hero.poisonImmuneTurns = Math.max(hero.poisonImmuneTurns || 0, 9);
      return "Độc tố bị trung hòa. Một lớp kháng độc tạm thời bảo vệ bạn.";
    case "freeze":
      hero.freeze = Math.max(hero.freeze || 0, 2);
      return "Hơi lạnh đóng băng cơ thể bạn trong chốc lát!";
    case "flight":
      hero.flyTurns = Math.max(hero.flyTurns || 0, Math.ceil(item.magnitude));
      RPGCombatAnimation.emit("flight", hero.x, hero.y, "#d9d5ff", 12, { duration: 720 });
      return "Bạn được nâng khỏi mặt đất, có thể bay qua vực sâu!";
    case "purge":
      if (!wasUnknown && !hero.poison && !hero.burn && !hero.blind && !hero.stickyTurns) return refuse("Không có hiệu ứng bất lợi cần tẩy uế.");
      hero.poison = hero.burn = hero.blind = hero.stickyTurns = 0;
      return "Mọi hiệu ứng bất lợi được tẩy sạch.";
    case "cleanse":
      if (!wasUnknown && !hero.poison && !hero.burn && !hero.blind && hero.hp >= effectiveMaxHp()) return refuse("Bạn không có hiệu ứng xấu cần thanh tẩy.");
      hero.poison = hero.burn = hero.blind = 0;
      healHero(Math.ceil(effectiveMaxHp() * Math.min(0.25, 0.06 * item.potency)));
      return "Độc tố và hiệu ứng bất lợi đã được thanh tẩy.";
    case "ward":
      hero.shield += Math.ceil(item.magnitude);
      hero.shieldTurns = Math.max(hero.shieldTurns, 3 + Math.floor(item.potency));
      return `Một lớp khiên ${Math.ceil(item.magnitude)} điểm bao quanh bạn.`;
    case "scout":
      currentFloor.scoutReveal = { x: hero.x, y: hero.y, radius: 4, turns: 6 + Math.ceil(item.potency) };
      revealVisible();
      return "Giác quan bạn mở rộng ra xung quanh.";
    case "reveal":
      return revealTrapsAround(hero, item);
  }
  return refuse("Không thể uống vật phẩm này.");
}

function revealTrapsAround(center, item) {
  let revealed = 0;
  for (const trap of currentFloor.traps || []) {
    if (!trap.revealed && distance(trap, center) <= Math.max(3, Math.ceil(item.magnitude))) {
      trap.revealed = true;
      trap.detectedAt = run.turns || 0;
      revealed++;
    }
  }
  return revealed ? `Ánh sáng làm lộ diện ${revealed} bẫy vô hình!` : "Một luồng sáng quét qua nhưng không có bẫy nào gần đó.";
}

// identified = hiệu ứng nhìn thấy được nên người chơi biết đó là thuốc gì.
function shatterPotion(item, target) {
  const around = radius => currentFloor.enemies.filter(enemy => enemy.hp > 0 &&
    Math.max(Math.abs(enemy.x - target.x), Math.abs(enemy.y - target.y)) <= radius);
  const hurt = (enemy, amount) => {
    const damage = Math.max(1, Math.ceil(amount) - enemy.def);
    enemy.hp -= damage;
    addDamageFloat(enemy.x, enemy.y, damage, true);
  };
  const finish = targets => { for (const enemy of targets) if (enemy.hp <= 0) killMonster(enemy); };
  const nothing = { identified: false, message: "Bình vỡ tan. Dung dịch chảy ra nhưng không thấy gì xảy ra." };
  switch (item.type) {
    case "freeze": {
      let cooled = 0;
      for (let y = target.y - 1; y <= target.y + 1; y++) for (let x = target.x - 1; x <= target.x + 1; x++) {
        const key = `${x},${y}`;
        if (currentFloor.fireWallTiles?.[key]) { delete currentFloor.fireWallTiles[key]; cooled++; }
        if (currentFloor.fireTiles?.[key]) { delete currentFloor.fireTiles[key]; delete currentFloor.fireTerrain[key]; cooled++; }
        for (const enemy of currentFloor.enemies.filter(entry => entry.x === x && entry.y === y)) enemy.freeze = Math.max(enemy.freeze || 0, 2);
      }
      RPGCombatAnimation.emit("frost-burst", target.x, target.y, "#8ce8ff", 16, { duration: 680 });
      return { identified: true, message: cooled ? "Băng giá lan rộng, dập tắt một phần bức tường lửa!" : "Bình vỡ, luồng băng giá đóng băng khu vực xung quanh." };
    }
    case "flight":
      if (distance(hero, target) <= 1) {
        hero.flyTurns = Math.max(hero.flyTurns || 0, Math.ceil(item.magnitude));
        RPGCombatAnimation.emit("flight", hero.x, hero.y, "#d9d5ff", 12, { duration: 720 });
        return { identified: true, message: "Luồng khí nâng bạn lên khỏi mặt đất. Bạn có thể bay qua vực sâu!" };
      }
      RPGCombatAnimation.emit("flight", target.x, target.y, "#d9d5ff", 10, { duration: 650 });
      return { identified: true, message: "Luồng gió xoáy tan đi trước khi có thể nâng bạn lên." };
    case "fire": {
      const targets = around(1);
      for (const enemy of targets) { enemy.burn = Math.max(enemy.burn || 0, Math.min(6, Math.ceil(item.magnitude))); hurt(enemy, item.magnitude * 1.6); }
      finish(targets);
      if (distance(hero, target) <= 1) hero.burn = Math.max(hero.burn || 0, 2);
      igniteGrass(target);
      return { identified: true, message: "Bình vỡ, lửa bùng lên trên sàn và bắt đầu lan rộng!" };
    }
    case "poison": {
      const targets = around(1);
      for (const enemy of targets) enemy.poison = Math.max(enemy.poison || 0, Math.min(9, Math.ceil(item.magnitude)));
      if (distance(hero, target) <= 1) hero.poison = Math.max(hero.poison || 0, 3);
      createPoisonCloud(target, 1, 5);
      return { identified: true, message: "Khí độc xanh tràn ra mặt sàn và bắt đầu lan rộng!" };
    }
    case "stun": {
      const targets = around(2);
      for (const enemy of targets) { enemy.stun = Math.max(enemy.stun || 0, Math.min(5, Math.ceil(item.magnitude))); hurt(enemy, item.magnitude * 1.5); }
      finish(targets);
      return { identified: true, message: "Bình nổ đanh tai, sóng chấn động lan ra!" };
    }
    case "smoke":
      hero.invisible = Math.max(hero.invisible || 0, Math.min(8, Math.ceil(item.magnitude)));
      hero.hidden = true;
      hero.hiddenTurns = 0;
      return { identified: true, message: "Khói mù mịt tỏa ra, quái mất dấu bạn." };
    case "scout":
      currentFloor.scoutReveal = { x: target.x, y: target.y, radius: 4, turns: 6 + Math.ceil(item.potency) };
      revealVisible();
      return { identified: true, message: "Sương trinh sát lan ra, mở rộng tầm nhìn." };
    case "reveal":
      return { identified: true, message: revealTrapsAround(target, item) };
    case "heal":
    case "cleanse": {
      const targets = around(1);
      if (!targets.length) return nothing;
      for (const enemy of targets) healEnemy(enemy, Math.ceil(item.potency * 4));
      return { identified: true, message: "Vết thương của quái khép lại. Đây là thuốc hồi phục!" };
    }
    default:
      return nothing;
  }
}

function startThrow(index, fromInventory = false) {
  const item = usableInventory[index];
  if (!item || (!isPotion(item) && item.type !== "rawMeat") || gameEnded) return;
  if (fromInventory) closeOverlay();
  searchMode = false;
  searchPerformed = false;
  const searchHint = document.querySelector("#search-hint");
  if (searchHint) searchHint.hidden = true;
  throwAim = item.id;
  ui.canvas.style.cursor = "crosshair";
  setMessage(item.type === "rawMeat"
    ? `Ném ${consumableDisplayName(item)} vào ô đang cháy trong tầm ${THROW_RANGE} để nướng (Esc để hủy).`
    : `Ném ${consumableDisplayName(item)}: chọn một ô trong tầm ${THROW_RANGE} (Esc để hủy).`);
}

function cancelThrow() {
  if (!throwAim) return false;
  throwAim = null;
  ui.canvas.style.cursor = "default";
  setMessage("Đã hủy ném.");
  return true;
}

function throwAt(x, y) {
  const index = usableInventory.findIndex(item => item.id === throwAim);
  if (index < 0) return cancelThrow();
  const target = { x, y };
  const targetIsFireWall = Boolean(currentFloor.fireWallTiles?.[`${x},${y}`]?.active);
  if ((isWall(x, y) && !targetIsFireWall) || !isVisible(x, y) || Math.max(Math.abs(x - hero.x), Math.abs(y - hero.y)) > THROW_RANGE || !hasLineOfSight(hero, target)) {
    setMessage("Không thể ném tới ô đó.");
    return false;
  }
  throwAim = null;
  ui.canvas.style.cursor = "default";
  useConsumable(index, false, "throw", target);
  return true;
}
