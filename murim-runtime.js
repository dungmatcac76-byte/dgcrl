/* Murim boss move sets and dedicated boss HUD. Loaded after game.js. */
(() => {
  Object.assign(MINI_BOSS_SKILLS, {
    cultDeputy: [
      { id:"bloodSaberArc", name:"Huyết Đao Trảm Nguyệt", shape:"cone", length:5, width:1, range:6, cooldown:5, damage:0.78, status:"burn", statusTurns:1, damageType:"shadow", effect:"boss-ember-crescent" },
      { id:"demonicSeal", name:"Ma Văn Trấn Mạch", shape:"cross", radius:2, range:6, cooldown:6, damage:0.72, status:"stun", statusTurns:1, damageType:"shadow", effect:"boss-rune-prism" }
    ],
    huashanExile: [
      { id:"fallenPetals", name:"Tàn Hoa Kiếm Vũ", shape:"cone", length:5, width:1, range:6, cooldown:5, damage:0.76, status:"blind", statusTurns:1, damageType:"physical", effect:"boss-thorn-fan" },
      { id:"brokenFormation", name:"Phá Kiếm Trận", shape:"cross", radius:2, range:6, cooldown:6, damage:0.8, status:"stun", statusTurns:1, damageType:"physical", effect:"boss-tomb-wave" }
    ],
    poisonBloom: [
      { id:"toxicPollen", name:"Vạn Độc Phấn Hoa", shape:"burst", radius:2, range:6, cooldown:6, damage:0.72, status:"poison", statusTurns:2, damageType:"poison", effect:"boss-seed-volley" },
      { id:"rootPrison", name:"Địa Mạch Căn Lao", shape:"cross", radius:2, range:6, cooldown:7, damage:0.78, status:"stickyTurns", statusTurns:1, damageType:"physical", effect:"boss-root-cage" }
    ]
  });

  Object.assign(BOSS_SKILLS, {
    demonGod: [
      { id:"netherCrescent", name:"U Minh Liệt Trảm", shape:"cone", length:7, width:1, range:8, cooldown:5, damage:0.82, status:"burn", statusTurns:1, damageType:"shadow", effect:"boss-ember-crescent" },
      { id:"soulRift", name:"Cửu U Hồn Liệt", shape:"line", length:8, range:8, cooldown:6, damage:0.88, status:"blind", statusTurns:1, damageType:"shadow", effect:"boss-void-quill" },
      { id:"abyssPulse", name:"Ma Uyên Chấn", shape:"burst", radius:2, range:6, cooldown:7, damage:0.9, status:"stun", statusTurns:1, damageType:"shadow", effect:"boss-infernal-nova" },
      { id:"bloodMoonSeal", name:"Huyết Nguyệt Phong Thiên", shape:"cross", radius:2, range:7, cooldown:7, damage:0.84, status:"poison", statusTurns:2, damageType:"shadow", effect:"boss-rune-prism" },
      { id:"demonArmy", name:"Vạn Ma Triều Bái", shape:"burst", radius:1, range:7, cooldown:9, damage:0.7, status:"burn", statusTurns:1, damageType:"shadow", effect:"boss-scarab-spiral" }
    ],
    mountainDragon: [
      { id:"dragonBreath", name:"Long Tức Phá Vân", shape:"line", length:8, range:8, cooldown:5, damage:0.9, status:"burn", statusTurns:1, damageType:"fire", effect:"boss-sun-lance" },
      { id:"tailRupture", name:"Long Vĩ Đoạn Sơn", shape:"cross", radius:2, range:6, cooldown:6, damage:0.82, status:"stun", statusTurns:1, damageType:"physical", effect:"boss-tomb-wave" },
      { id:"skyfall", name:"Thiên Long Trụy Nhật", shape:"burst", radius:2, range:7, cooldown:7, damage:0.9, status:"burn", statusTurns:1, damageType:"fire", effect:"boss-meteor-fall" },
      { id:"stormWings", name:"Phong Lôi Song Dực", shape:"cone", length:7, width:1, range:8, cooldown:7, damage:0.82, status:"blind", statusTurns:1, damageType:"lightning", effect:"boss-page-cyclone" },
      { id:"dragonRoar", name:"Long Uy Chấn Cốc", shape:"burst", radius:2, range:6, cooldown:9, damage:0.88, status:"stun", statusTurns:1, damageType:"lightning", effect:"boss-ancient-pulse" }
    ],
    sealedBeastLord: [
      { id:"primalCharge", name:"Man Hoang Xung Kích", shape:"line", length:8, range:8, cooldown:5, damage:0.88, status:"stun", statusTurns:1, damageType:"physical", effect:"boss-lava-surge" },
      { id:"earthShatter", name:"Trọng Thổ Băng Sơn", shape:"cross", radius:2, range:6, cooldown:6, damage:0.86, status:"stickyTurns", statusTurns:1, damageType:"physical", effect:"boss-tomb-wave" },
      { id:"spiritHowl", name:"Vạn Thú Gầm", shape:"burst", radius:2, range:7, cooldown:7, damage:0.78, status:"blind", statusTurns:1, damageType:"shadow", effect:"boss-scarab-spiral" },
      { id:"predatorPounce", name:"Liệp Ảnh Phục Kích", shape:"cone", length:6, width:1, range:7, cooldown:6, damage:0.84, status:"stun", statusTurns:1, damageType:"physical", effect:"boss-thorn-fan" },
      { id:"beastStorm", name:"Linh Thú Bạo Triều", shape:"burst", radius:2, range:6, cooldown:9, damage:0.94, status:"poison", statusTurns:1, damageType:"physical", effect:"boss-infernal-nova" }
    ]
  });

  window.updateMurimBossHud = function updateMurimBossHud() {
    const hud = document.getElementById("murim-boss-hud");
    if (!hud) return;
    const floorState = typeof currentFloor !== "undefined" ? currentFloor : null;
    const enemy = floorState?.enemies?.find(entry => entry.boss || entry.miniBoss);
    if (!enemy || enemy.hp <= 0) {
      hud.hidden = true;
      return;
    }
    const rank = document.getElementById("murim-boss-rank");
    const name = document.getElementById("murim-boss-name");
    const hpText = document.getElementById("murim-boss-hp-text");
    const fill = document.getElementById("murim-boss-hp-fill");
    if (!rank || !name || !hpText || !fill) return;
    rank.textContent = enemy.boss ? "ĐẠI BOSS" : "MINI-BOSS";
    name.textContent = enemy.title ? `${enemy.name} · ${enemy.title}` : enemy.name;
    const ratio = Math.max(0, Math.min(1, enemy.hp / Math.max(1, enemy.maxHp)));
    hpText.textContent = `${Math.max(0, Math.ceil(enemy.hp))} / ${enemy.maxHp}`;
    fill.style.width = `${ratio * 100}%`;
    fill.dataset.phase = String(enemy.bossPhase || 1);
    hud.hidden = false;
  };


  // Fourth-biome encounters use independent move sets and signatures.
  Object.assign(MINI_BOSS_SKILLS, {
    heavenlySwordMarshal: [
      { id:"skywardCross", name:"Thiên Môn Thập Tự", shape:"cross", radius:3, range:7, cooldown:5, damage:0.84, status:"stun", statusTurns:1, damageType:"light", effect:"boss-rune-prism" },
      { id:"swordRain", name:"Vạn Kiếm Quyết", shape:"burst", radius:2, range:7, cooldown:6, damage:0.78, status:"blind", statusTurns:1, damageType:"light", effect:"boss-page-cyclone" },
      { id:"marshalCharge", name:"Chấp Kiếm Xung Trận", shape:"line", length:7, range:8, cooldown:7, damage:0.9, status:"stickyTurns", statusTurns:1, damageType:"physical", effect:"boss-sun-lance" }
    ]
  });
  Object.assign(BOSS_SKILLS, {
    xuanEmperor: [
      { id:"heavenlyTribulation", name:"Cửu Thiên Lôi Kiếp", shape:"burst", radius:3, range:8, cooldown:5, damage:0.92, status:"stun", statusTurns:1, damageType:"lightning", effect:"boss-meteor-fall" },
      { id:"myriadSwords", name:"Vạn Kiếm Triều Tông", shape:"line", length:9, range:9, cooldown:6, damage:0.88, status:"blind", statusTurns:1, damageType:"light", effect:"boss-page-cyclone" },
      { id:"emperorSeal", name:"Huyền Thiên Đế Ấn", shape:"cross", radius:3, range:8, cooldown:7, damage:0.86, status:"stun", statusTurns:1, damageType:"shadow", effect:"boss-rune-prism" },
      { id:"cloudRift", name:"Phá Toái Vân Thiên", shape:"cone", length:8, width:2, range:9, cooldown:7, damage:0.9, status:"burn", statusTurns:1, damageType:"lightning", effect:"boss-ember-crescent" },
      { id:"immortalArmy", name:"Thiên Cung Hộ Giá", shape:"burst", radius:2, range:7, cooldown:9, damage:0.76, status:"poison", statusTurns:2, damageType:"light", effect:"boss-scarab-spiral" }
    ]
  });

})();