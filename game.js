const MAP = [
  "###############",
  "#.....#.......#",
  "#.##..#..##...#",
  "#......#......#",
  "###.#..####.###",
  "#...#.........#",
  "#.#...##.##...#",
  "#.#...........#",
  "#.###.##.###..#",
  "#.............#",
  "###############"
];

const START = { x: 1, y: 1 };
const EXIT = { x: 13, y: 9 };
const MAX_HEALTH = 10;

const dungeon = document.querySelector("#dungeon");
const turnCount = document.querySelector("#turn-count");
const enemyCount = document.querySelector("#enemy-count");
const healthValue = document.querySelector("#health-value");
const healthBar = document.querySelector("#health-bar");
const healthFill = healthBar.querySelector("span");
const healthHearts = document.querySelector("#health-hearts");
const potionCount = document.querySelector("#potion-count");
const killCount = document.querySelector("#kill-count");
const gameMessage = document.querySelector("#game-message");
const gameOverlay = document.querySelector("#game-overlay");
const touchPotion = document.querySelector("#touch-potion");

let player;
let enemies;
let potions;
let turns;
let killed;
let gameOver;

function freshState() {
  player = { ...START, health: MAX_HEALTH, potions: 2 };
  enemies = [
    { x: 3, y: 3, health: 2 },
    { x: 11, y: 5, health: 2 },
    { x: 8, y: 7, health: 2 },
    { x: 11, y: 9, health: 2 }
  ];
  potions = [{ x: 5, y: 5 }, { x: 1, y: 8 }];
  turns = 0;
  killed = 0;
  gameOver = false;
  gameOverlay.hidden = true;
  setMessage("The air is cold. Find a way through.");
  render();
}

function isWall(x, y) {
  return MAP[y]?.[x] !== ".";
}

function samePosition(a, b) {
  return a.x === b.x && a.y === b.y;
}

function setMessage(message) {
  gameMessage.textContent = message;
}

function render() {
  const enemyAt = new Map(enemies.map(enemy => [`${enemy.x},${enemy.y}`, enemy]));
  const potionAt = new Set(potions.map(potion => `${potion.x},${potion.y}`));
  dungeon.replaceChildren();

  MAP.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      const tile = document.createElement("div");
      const key = `${x},${y}`;
      tile.className = `tile ${cell === "#" ? "wall" : "floor"}`;
      tile.setAttribute("role", "gridcell");

      if (samePosition(player, { x, y })) {
        tile.classList.add("player");
        tile.textContent = "◆";
        tile.setAttribute("aria-label", "You");
      } else if (enemyAt.has(key)) {
        tile.classList.add("enemy");
        tile.textContent = "◆";
        tile.setAttribute("aria-label", "Monster");
      } else if (potionAt.has(key)) {
        tile.classList.add("potion");
        tile.textContent = "✦";
        tile.setAttribute("aria-label", "Healing potion");
      } else if (samePosition(EXIT, { x, y })) {
        tile.classList.add("exit");
        if (enemies.length > 0) tile.classList.add("locked");
        tile.textContent = "↗";
        tile.setAttribute("aria-label", enemies.length ? "Sealed exit" : "Exit");
      } else {
        tile.setAttribute("aria-label", cell === "#" ? "Wall" : "Floor");
      }

      dungeon.append(tile);
    });
  });

  turnCount.textContent = turns;
  enemyCount.textContent = `${enemies.length} ${enemies.length === 1 ? "CREATURE" : "CREATURES"} REMAIN`;
  healthValue.textContent = `${player.health} / ${MAX_HEALTH}`;
  healthBar.setAttribute("aria-valuenow", player.health);
  healthFill.style.width = `${player.health / MAX_HEALTH * 100}%`;
  healthFill.style.background = player.health <= 3 ? "#ef7c74" : "#a7d879";
  healthHearts.innerHTML = `${"♥".repeat(player.health)}<span class="empty-heart">${"♥".repeat(MAX_HEALTH - player.health)}</span>`;
  healthHearts.setAttribute("aria-label", `${player.health} health`);
  potionCount.textContent = `× ${player.potions}`;
  killCount.textContent = `${killed} / 4`;
}

function finish(won) {
  gameOver = true;
  document.querySelector("#overlay-icon").textContent = won ? "✦" : "☠";
  document.querySelector("#overlay-kicker").textContent = won ? "DUNGEON CLEARED" : "ADVENTURE OVER";
  document.querySelector("#overlay-title").textContent = won ? "You made it out." : "The dungeon claims you.";
  document.querySelector("#overlay-copy").textContent = won
    ? `You defeated every creature in ${turns} turns. The catacombs will remember your name.`
    : `You made it through ${turns} turns and defeated ${killed} creatures. Take another run?`;
  gameOverlay.hidden = false;
  render();
}

function shortestStep(enemy, occupied) {
  const queue = [{ x: enemy.x, y: enemy.y, firstStep: null }];
  const visited = new Set([`${enemy.x},${enemy.y}`]);
  const directions = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];

  for (let index = 0; index < queue.length; index++) {
    const current = queue[index];
    if (samePosition(current, player)) return current.firstStep;

    for (const direction of directions) {
      const next = { x: current.x + direction.x, y: current.y + direction.y };
      const key = `${next.x},${next.y}`;
      if (isWall(next.x, next.y) || visited.has(key) || (occupied.has(key) && !samePosition(next, player))) continue;
      visited.add(key);
      queue.push({ ...next, firstStep: current.firstStep ?? next });
    }
  }
  return null;
}

function advanceEnemies() {
  for (const enemy of enemies) {
    if (Math.abs(enemy.x - player.x) + Math.abs(enemy.y - player.y) === 1) {
      player.health = Math.max(0, player.health - 1);
      setMessage(`A creature strikes you. ${player.health} health remaining.`);
      if (player.health === 0) {
        finish(false);
        return;
      }
      continue;
    }

    const occupied = new Set(enemies.filter(other => other !== enemy).map(other => `${other.x},${other.y}`));
    const step = shortestStep(enemy, occupied);
    if (step) {
      enemy.x = step.x;
      enemy.y = step.y;
    }
  }
}

function move(dx, dy) {
  if (gameOver) return;
  const next = { x: player.x + dx, y: player.y + dy };
  if (isWall(next.x, next.y)) return;

  turns++;
  const enemy = enemies.find(candidate => samePosition(candidate, next));
  if (enemy) {
    enemy.health--;
    setMessage(enemy.health === 0 ? "The creature falls. The path is clear." : "You strike the creature. It snarls and fights back.");
    if (enemy.health === 0) {
      enemies = enemies.filter(candidate => candidate !== enemy);
      killed++;
    }
  } else {
    player.x = next.x;
    player.y = next.y;
    const potionIndex = potions.findIndex(potion => samePosition(potion, player));
    if (potionIndex !== -1) {
      potions.splice(potionIndex, 1);
      player.potions++;
      setMessage("You found a healing potion.");
    } else {
      setMessage("You step carefully through the darkness.");
    }
  }

  if (samePosition(player, EXIT)) {
    if (enemies.length === 0) {
      finish(true);
      return;
    }
    setMessage("The exit is sealed. Defeat every creature to unlock it.");
  }

  advanceEnemies();
  if (!gameOver) render();
}

function drinkPotion() {
  if (gameOver || player.potions === 0 || player.health === MAX_HEALTH) {
    if (!gameOver) setMessage(player.potions === 0 ? "You have no healing potions left." : "Your health is already full.");
    return;
  }
  player.potions--;
  player.health = Math.min(MAX_HEALTH, player.health + 4);
  turns++;
  setMessage("You drink a potion and recover 4 health.");
  advanceEnemies();
  if (!gameOver) render();
}

const moveByKey = {
  ArrowUp: [0, -1], w: [0, -1],
  ArrowRight: [1, 0], d: [1, 0],
  ArrowDown: [0, 1], s: [0, 1],
  ArrowLeft: [-1, 0], a: [-1, 0]
};

document.addEventListener("keydown", event => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (moveByKey[key]) {
    event.preventDefault();
    move(...moveByKey[key]);
  } else if (key === "q") {
    drinkPotion();
  } else if (key === "Enter" && gameOver) {
    freshState();
  }
});

document.querySelectorAll(".move-button").forEach(button => {
  button.addEventListener("click", () => {
    const direction = button.dataset.move;
    const moves = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
    move(...moves[direction]);
  });
});

touchPotion.addEventListener("click", drinkPotion);
document.querySelector("#restart-button").addEventListener("click", freshState);
freshState();
