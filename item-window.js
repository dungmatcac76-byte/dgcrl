// Cửa sổ vật phẩm và tooltip chung: mọi vật phẩm đều đọc được mô tả.
function closeItemWindow() {
  document.querySelector("#item-window").hidden = true;
}

function openItemWindow({ model, title, subtitle, description, actions = [] }) {
  const root = document.querySelector("#item-window");
  root.querySelector(".item-window-icon").replaceChildren(model);
  root.querySelector("h3").textContent = title;
  root.querySelector("small").textContent = subtitle || "";
  root.querySelector("p").textContent = description;
  const bar = root.querySelector(".item-window-actions");
  bar.replaceChildren(...actions.map(action => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    button.addEventListener("click", () => { closeItemWindow(); action.run(); });
    return button;
  }));
  root.hidden = false;
  hideTip();
  (bar.querySelector("button") || root.querySelector(".item-window-close")).focus();
}

function openConsumableWindow(itemId, fromInventory = false) {
  const item = usableInventory.find(entry => entry.id === itemId);
  if (!item || gameEnded) return;
  const indexNow = () => usableInventory.findIndex(entry => entry.id === itemId);
  const actions = [];
  if (isPotion(item)) {
    actions.push({ label: "UỐNG", run: () => useConsumable(indexNow(), fromInventory, "drink") });
    actions.push({ label: "NÉM", run: () => startThrow(indexNow(), fromInventory) });
    const scroll = usableInventory.find(entry => entry.type === "identify");
    if (scroll && isMysteryPotion(item)) actions.push({ label: "ĐỊNH DANH", run: () => useConsumable(usableInventory.indexOf(scroll), fromInventory, "use", null, item.type) });
  } else if (item.type === "rawMeat") {
    actions.push({ label: "NÉM VÀO LỬA ĐỂ NƯỚNG", run: () => startThrow(indexNow(), fromInventory) });
  } else if (item.category === "food") {
    actions.push({ label: "ĂN", run: () => useConsumable(indexNow(), fromInventory, "eat") });
  } else {
    actions.push({ label: "DÙNG", run: () => useConsumable(indexNow(), fromInventory, "use") });
  }
  if (fromInventory) actions.push({ label: "GÁN PHÍM", run: () => {
    const empty = quickSlots.findIndex(id => !id);
    assignQuickSlot(empty < 0 ? 0 : empty, itemId);
    openInventory(null, "consumables");
  } });
  openItemWindow({
    model: itemModel(item, 3),
    title: consumableDisplayName(item),
    subtitle: item.type === "blackKey" ? `Số lượng: ${item.count} · Còn ${item.usesRemaining || 3}/3 lượt` : `Số lượng: ${item.count}`,
    description: consumableDisplayDescription(item),
    actions
  });
}

function gearDescription(item) {
  if (item?.identified === false) return "Một món trang bị chưa được định danh. Các thuộc tính, đặc tính và lời nguyền vẫn còn bị che giấu. Dùng Cuộn Giấy Định Danh để hé lộ.";
  return [item.description || item.pros?.join(" · ") || "Trang bị dungeon.", item.affix && `Đặc tính: ${item.affix}`, item.con && `Điểm yếu: ${item.con}`].filter(Boolean).join("\n");
}

let tipElement = null;
function hideTip() {
  if (tipElement) tipElement.hidden = true;
}
function showTip(text, x, y) {
  tipElement.textContent = text;
  tipElement.hidden = false;
  const box = tipElement.getBoundingClientRect();
  tipElement.style.left = `${Math.max(6, Math.min(window.innerWidth - box.width - 6, x + 14))}px`;
  tipElement.style.top = `${y + 18 + box.height > window.innerHeight ? Math.max(6, y - box.height - 10) : y + 18}px`;
}

function installItemUi() {
  tipElement = document.createElement("div");
  tipElement.className = "pixel-tip";
  tipElement.hidden = true;
  document.body.append(tipElement);
  document.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const target = event.target.closest?.("[title], [data-tip]");
    if (!target) return hideTip();
    if (target.hasAttribute("title")) {
      target.dataset.tip = target.getAttribute("title");
      target.removeAttribute("title");
    }
    if (target.dataset.tip) showTip(target.dataset.tip, event.clientX, event.clientY);
    else hideTip();
  });
  document.addEventListener("pointerdown", hideTip);
  const root = document.querySelector("#item-window");
  root.addEventListener("click", event => {
    if (event.target === root || event.target.closest(".item-window-close")) closeItemWindow();
  });
}
