// Game data: classes, biomes, monsters, gods and shop wares.

const CLASSES = [
  {
    id: "mace", sprite: "mace", name: "Chùy Sĩ", en: "Mace", role: "Đỡ đòn · Khống chế",
    lore: "Chiến binh râu rậm vác cây chùy gai, mỗi cú vung đủ khiến kẻ địch choáng váng.",
    stats: { hp: 26, atk: 5, def: 3, crit: 0, dodge: 0, critMult: 1.6 },
    skills: [
      { id: "stunStrike", name: "Đập Choáng", cd: 4, desc: "Nện kẻ địch ngay trước mặt (hoặc kế bên) 160% sát thương và làm choáng 2 lượt." },
      { id: "quake", name: "Địa Chấn", cd: 7, desc: "Đập đất: mọi kẻ địch trong bán kính 2 ô nhận 110% sát thương và bị choáng 1 lượt." }
    ],
    passive: {
      name: "Xương Đồng Da Sắt",
      pros: ["+2 Giáp (đã tính vào chỉ số)", "Đòn thường có 20% làm choáng 1 lượt", "Hồi 2 HP mỗi khi làm choáng kẻ địch"],
      con: "Đòn đánh chậm chắc: không bao giờ gây chí mạng"
    }
  },
  {
    id: "swordsman", sprite: "swordsman", name: "Kiếm Sĩ", en: "Swordman", role: "Cận chiến · Linh hoạt",
    lore: "Kiếm khách lang bạt, nhanh nhẹn và cân bằng giữa công lẫn thủ.",
    stats: { hp: 24, atk: 6, def: 1, crit: 15, dodge: 5, critMult: 1.6 },
    skills: [
      { id: "whirl", name: "Chém Xoáy", cd: 4, desc: "Xoay kiếm chém toàn bộ 8 ô xung quanh, 120% sát thương." },
      { id: "lunge", name: "Đột Kích", cd: 6, desc: "Lao tới tối đa 4 ô theo hướng đang nhìn, đâm kẻ địch đầu tiên 220% sát thương." }
    ],
    passive: {
      name: "Kiếm Tâm",
      pros: ["+10% chí mạng (đã tính vào chỉ số)", "25% phản đòn 60% sát thương khi bị đánh cận chiến", "+20% sát thương khi HP từ 80% trở lên"],
      con: "Bình máu hồi ít hơn 30%"
    }
  },
  {
    id: "archer", sprite: "archer", name: "Cung Thủ", en: "Archer", role: "Tầm xa · Né tránh",
    lore: "Xạ thủ của rừng xanh, thấy kẻ địch từ xa trước khi chúng kịp thấy mình.",
    stats: { hp: 20, atk: 5, def: 0, crit: 12, dodge: 20, critMult: 1.6 },
    skills: [
      { id: "pierceShot", name: "Tên Xuyên Thấu", cd: 2, desc: "Bắn mũi tên theo hướng đang nhìn, xuyên qua mọi kẻ địch trong 7 ô, 140% sát thương." },
      { id: "arrowRain", name: "Mưa Tên", cd: 7, desc: "Trút mưa tên lên mọi kẻ địch nhìn thấy trong 5 ô, mỗi mục tiêu 80% sát thương." }
    ],
    passive: {
      name: "Mắt Ưng",
      pros: ["Tầm nhìn +2 ô", "+15% né tránh (đã tính vào chỉ số)", "Đòn đầu lên kẻ địch còn đầy máu +50% sát thương"],
      con: "Đòn đánh thường cận chiến giảm 25% sát thương"
    }
  },
  {
    id: "mage", sprite: "mage", name: "Pháp Sư", en: "Mage", role: "Phép thuật · Diện rộng",
    lore: "Học giả của những ngôn ngữ cổ, biến lửa và băng thành vũ khí.",
    stats: { hp: 18, atk: 5, def: 0, crit: 5, dodge: 5, critMult: 1.6 },
    skills: [
      { id: "fireball", name: "Cầu Lửa", cd: 3, desc: "Phóng cầu lửa theo hướng đang nhìn (6 ô), nổ trúng 3×3 ô gây 200% sát thương và thiêu đốt." },
      { id: "frost", name: "Bão Băng", cd: 8, desc: "Mọi kẻ địch trong 3 ô nhận 100% sát thương và bị đóng băng 2 lượt." }
    ],
    passive: {
      name: "Thông Thái Cổ Ngữ",
      pros: ["Mọi kỹ năng hồi nhanh hơn 1 lượt", "Kỹ năng gây thêm 25% sát thương", "Hồi 1 HP mỗi lần dùng kỹ năng"],
      con: "Thể chất yếu: −20% HP tối đa (đã tính vào chỉ số)"
    }
  },
  {
    id: "witch", sprite: "witch", name: "Phù Thủy", en: "Witch", role: "Độc · Hút máu",
    lore: "Kẻ giao kèo với bóng tối, dùng độc dược và linh hồn kẻ thù để sống sót.",
    stats: { hp: 21, atk: 5, def: 1, crit: 5, dodge: 8, critMult: 1.6 },
    skills: [
      { id: "curse", name: "Lời Nguyền Độc", cd: 4, desc: "Nguyền kẻ địch gần nhất trong 5 ô: trúng độc 5 lượt và giảm 30% tấn công." },
      { id: "drain", name: "Hút Hồn", cd: 6, desc: "Hút linh hồn kẻ địch gần nhất trong 5 ô, 160% sát thương và hồi 60% lượng đó." }
    ],
    passive: {
      name: "Khế Ước Bóng Tối",
      pros: ["Đòn thường có 35% gây độc", "Hạ kẻ địch đang trúng độc hồi 2 HP", "Kẻ trúng độc khi chết lây độc sang kẻ địch kế bên"],
      con: "Bị thần linh ghét bỏ: hồ tiên hồi một nửa, tượng thần đòi giá gấp đôi"
    }
  },
  {
    id: "crusader", sprite: "crusader", name: "Thập Tự Quân", en: "Crusader", role: "Thánh chiến · Bền bỉ",
    lore: "Hiệp sĩ mang lời thề thánh, khiên và đức tin là bức tường không thể phá.",
    stats: { hp: 28, atk: 4, def: 3, crit: 5, dodge: 0, critMult: 1.6 },
    skills: [
      { id: "holyShield", name: "Khiên Thánh", cd: 7, desc: "Tạo khiên chặn sát thương (6 + 2× Giáp) trong 5 lượt và giải mọi độc, bỏng." },
      { id: "judgement", name: "Phán Xét", cd: 5, desc: "Giáng búa thánh lên kẻ địch kế bên 170% sát thương và hồi 3 HP + 1 mỗi cấp." }
    ],
    passive: {
      name: "Ánh Sáng Thánh",
      pros: ["Hồi 1 HP mỗi 3 lượt", "+50% sát thương lên xác sống & ác quỷ", "Tượng thần ban phước miễn phí"],
      con: "Lời thề thanh bần: nhận ít hơn 35% vàng"
    }
  },
  {
    id: "berserker", sprite: "berserker", name: "Cuồng Chiến Binh", en: "Berserker", role: "Sát thương · Liều lĩnh",
    lore: "Đứa con của bão tuyết phương Bắc, càng đổ máu càng mạnh.",
    stats: { hp: 30, atk: 6, def: 0, crit: 8, dodge: 0, critMult: 1.6 },
    skills: [
      { id: "rage", name: "Cuồng Nộ", cd: 8, desc: "Trong 4 lượt: +60% tấn công và hút thêm 20% máu từ sát thương gây ra." },
      { id: "leap", name: "Nhảy Bổ", cd: 6, desc: "Nhảy tối đa 3 ô theo hướng đang nhìn, nện mọi kẻ địch quanh chỗ đáp 150% và làm choáng 1 lượt." }
    ],
    passive: {
      name: "Máu Chiến",
      pros: ["+1 tấn công cho mỗi 20% HP đã mất", "Hút máu 10% sát thương gây ra", "Bất khuất: mỗi tầng, đòn chí tử đầu tiên để lại 1 HP"],
      con: "Không giáp, không sợ: nhận thêm 15% sát thương"
    }
  },
  {
    id: "assassin", sprite: "assassin", name: "Sát Thủ", en: "Assassin", role: "Chí mạng · Ám sát",
    lore: "Bóng ma của hội sát thủ, một nhát dao là đủ — nếu đánh đúng chỗ.",
    stats: { hp: 18, atk: 6, def: 0, crit: 25, dodge: 15, critMult: 2.2 },
    skills: [
      { id: "vanish", name: "Ẩn Thân", cd: 8, desc: "Tàng hình 4 lượt: kẻ địch mất dấu bạn. Đòn đánh kế tiếp chắc chắn chí mạng ×1.5." },
      { id: "execute", name: "Đoạt Mệnh", cd: 5, desc: "Dịch chuyển tới kẻ địch gần nhất trong 5 ô, đâm 200%. Kẻ địch dưới 35% HP bị kết liễu (trùm nhận 300%)." }
    ],
    passive: {
      name: "Bóng Ma",
      pros: ["Chí mạng gây ×2.2 sát thương (thay vì ×1.6)", "+10% né tránh (đã tính vào chỉ số)", "Hạ kẻ địch giảm 1 lượt hồi mọi kỹ năng"],
      con: "Thân thể mỏng manh: −25% HP tối đa (đã tính vào chỉ số)"
    }
  }
];

// type: beast | undead | demon | construct | spirit | plant
const MONSTERS = {
  // Grass
  slime:   { name: "Slime Xanh", sprite: "slime", type: "beast", hp: 7, atk: 2, def: 0, xp: 3, gold: [1, 3], desc: "Dẻo dai, chậm chạp." },
  goblin:  { name: "Yêu Tinh Cỏ", sprite: "goblin", type: "beast", hp: 9, atk: 3, def: 0, xp: 4, gold: [2, 5], desc: "Tham lam, hay cướp vàng." , steal: true },
  snake:   { name: "Rắn Độc", sprite: "snake", type: "beast", hp: 8, atk: 3, def: 0, xp: 5, gold: [2, 4], poison: 3, desc: "Răng nanh tẩm độc; hạ gục trước khi độc bào mòn HP." },
  bee:     { name: "Ong Bắp Cày", sprite: "bee", type: "beast", hp: 5, atk: 2, def: 0, xp: 3, gold: [0, 2], fast: true, erratic: true, poison: 2, flying: true, desc: "Bay loạn xạ, chích có độc." },
  wolf:    { name: "Sói Xám", sprite: "wolf", type: "beast", hp: 10, atk: 3, def: 0, xp: 5, gold: [1, 3], fast: true, desc: "Di chuyển 2 ô mỗi lượt." },
  mushroom:{ name: "Nấm Độc", sprite: "mushroom", type: "plant", hp: 12, atk: 3, def: 1, xp: 5, gold: [1, 4], stationary: true, ranged: 3, poison: 3, desc: "Đứng yên, phun bào tử độc 3 ô." },
  boar:    { name: "Lợn Rừng", sprite: "boar", type: "beast", hp: 16, atk: 4, def: 1, xp: 7, gold: [2, 6], charge: true, desc: "Húc mạnh khi lao từ xa tới." },
  treantKing: { name: "Lão Mộc Vương", sprite: "treantKing", type: "plant", boss: true, hp: 95, atk: 5, def: 2, xp: 60, gold: [60, 80],
    summon: ["slime", "bee"], summonEvery: 5, slamEvery: 4, desc: "Cổ thụ ngàn năm canh giữ đồng cỏ." },

  // Desert
  scorpion:{ name: "Bọ Cạp Cát", sprite: "scorpion", type: "beast", hp: 15, atk: 5, def: 2, xp: 7, gold: [3, 6], poison: 3, desc: "Đuôi độc, vỏ cứng." },
  vulture: { name: "Kền Kền", sprite: "vulture", type: "beast", hp: 12, atk: 5, def: 0, xp: 6, gold: [2, 5], fast: true, erratic: true, flying: true, desc: "Lượn quanh chờ con mồi kiệt sức." },
  skeleton:{ name: "Xương Cướp Cát", sprite: "skeleton", type: "undead", hp: 16, atk: 6, def: 1, xp: 8, gold: [4, 9], desc: "Tên cướp đã chết vẫn chưa buông đao." },
  mummy:   { name: "Xác Ướp", sprite: "mummy", type: "undead", hp: 24, atk: 6, def: 2, xp: 9, gold: [3, 7], slow: true, regen: 1, desc: "Chậm chạp nhưng tự hồi phục." },
  cactus:  { name: "Xương Rồng Gai", sprite: "cactus", type: "plant", hp: 20, atk: 5, def: 2, xp: 8, gold: [2, 6], stationary: true, thorns: 3, desc: "Đứng yên. Đánh cận chiến sẽ bị gai đâm." },
  sandworm:{ name: "Sâu Cát Khổng Lồ", sprite: "sandworm", type: "beast", hp: 22, atk: 8, def: 1, xp: 11, gold: [5, 10], burrow: 4, desc: "Độn thổ rồi trồi lên cạnh bạn." },
  pharaoh: { name: "Sa Hoàng Bất Tử", sprite: "pharaoh", type: "undead", boss: true, hp: 190, atk: 8, def: 3, xp: 120, gold: [110, 140],
    summon: ["mummy", "scorpion"], summonEvery: 6, ranged: 6, rangedEvery: 2, slamEvery: 5, desc: "Vị vua bị chôn sống, nguyền rủa cả sa mạc." },

  // Library
  book:    { name: "Sách Ma", sprite: "book", type: "construct", hp: 18, atk: 7, def: 1, xp: 10, gold: [3, 8], fast: true, erratic: true, flying: true, desc: "Trang sách sắc như dao cạo." },
  inkblob: { name: "Mực Sống", sprite: "inkblob", type: "spirit", hp: 22, atk: 6, def: 1, xp: 10, gold: [3, 7], blind: 3, desc: "Bắn mực làm mù mắt, thu hẹp tầm nhìn." },
  wisp:    { name: "Hồn Nến", sprite: "wisp", type: "spirit", hp: 14, atk: 6, def: 0, xp: 11, gold: [4, 8], ranged: 4, burn: 2, desc: "Bắn lửa nến từ xa, gây bỏng." },
  ghost:   { name: "Hồn Ma Thủ Thư", sprite: "ghost", type: "undead", hp: 20, atk: 7, def: 0, xp: 12, gold: [4, 9], ghost: true, burrow: 5, dodge: 25, desc: "Né 25% đòn đánh và dịch chuyển xuyên tường." },
  gargoyle:{ name: "Cú Đá Canh Gác", sprite: "gargoyle", type: "construct", hp: 26, atk: 8, def: 4, xp: 13, gold: [5, 10], fast: true, desc: "Tượng đá biết bay, cứng và nhanh." },
  armor:   { name: "Giáp Rỗng", sprite: "armor", type: "construct", hp: 34, atk: 9, def: 5, xp: 15, gold: [6, 12], slow: true, desc: "Bộ giáp trống rỗng, cực kỳ cứng cáp." },
  archivist: { name: "Đại Thủ Thư Vô Diện", sprite: "archivist", type: "spirit", boss: true, hp: 290, atk: 11, def: 4, xp: 200, gold: [160, 200],
    summon: ["book", "wisp"], summonEvery: 6, ranged: 7, rangedEvery: 2, teleportEvery: 5, blind: 3, desc: "Kẻ đã đọc mọi cuốn sách và đánh mất khuôn mặt." },

  // Hell
  imp:     { name: "Tiểu Quỷ", sprite: "imp", type: "demon", hp: 22, atk: 9, def: 1, xp: 15, gold: [5, 10], ranged: 4, burn: 2, erratic: true, desc: "Ném cầu lửa nhỏ rồi chạy lung tung." },
  hellhound:{ name: "Chó Địa Ngục", sprite: "hellhound", type: "demon", hp: 30, atk: 10, def: 2, xp: 17, gold: [5, 11], fast: true, burn: 2, desc: "Bờm lửa, chạy 2 ô mỗi lượt." },
  fireElemental: { name: "Tinh Linh Lửa", sprite: "fireElemental", type: "spirit", hp: 26, atk: 10, def: 2, xp: 17, gold: [6, 12], explode: 8, burn: 3, desc: "Phát nổ khi chết, đừng đứng gần." },
  boneKnight:{ name: "Kỵ Sĩ Xương", sprite: "boneKnight", type: "undead", hp: 40, atk: 12, def: 5, xp: 20, gold: [8, 14], lifesteal: 0.3, desc: "Hút máu bằng thanh kiếm nguyền." },
  demon:   { name: "Ác Quỷ Sừng", sprite: "demon", type: "demon", hp: 48, atk: 13, def: 3, xp: 22, gold: [8, 15], charge: true, desc: "Húc cực mạnh khi lao tới." },
  lavaGolem:{ name: "Người Đá Dung Nham", sprite: "lavaGolem", type: "construct", hp: 56, atk: 13, def: 6, xp: 25, gold: [10, 16], slow: true, burn: 3, thorns: 4, desc: "Chậm, cực cứng, chạm vào là bỏng." },
  demonLord: { name: "Chúa Quỷ Malgrath", sprite: "demonLord", type: "demon", boss: true, hp: 430, atk: 15, def: 5, xp: 0, gold: [0, 0],
    summon: ["imp", "hellhound"], summonEvery: 6, ranged: 6, rangedEvery: 3, slamEvery: 4, burn: 3, enrage: true, desc: "Kẻ cai trị lò lửa, mục tiêu cuối cùng." },

  // Event monster
  mimic:   { name: "Rương Ma", sprite: "mimic", type: "construct", hp: 22, atk: 7, def: 2, xp: 14, gold: [25, 45], desc: "Rương báu… có răng." }
};

const BIOMES = [
  {
    id: "grass", name: "Đồng Cỏ Xanh", subtitle: "Nơi khởi đầu của mọi chuyến phiêu lưu",
    floors: ["Bìa Rừng", "Thảo Nguyên Gió", "Thung Lũng Nấm", "Hang Lão Mộc"],
    monsters: ["slime", "goblin", "snake", "bee", "wolf", "mushroom", "boar"], boss: "treantKing",
    colors: { floor: "#3f6b34", floor2: "#467a39", speck: "#5f9a48", flower: "#f4e27a", flower2: "#f08cb0",
      wallTop: "#2a4a2c", wallFace: "#5c6b4a", wallLine: "#46533a", wallMoss: "#4f8a3c", fog: "#0c140d", accent: "#c8ec8d" }
  },
  {
    id: "desert", name: "Sa Mạc Thiêu Đốt", subtitle: "Cát nóng chôn vùi một vương triều",
    floors: ["Cồn Cát Đỏ", "Ốc Đảo Khô", "Lăng Mộ Ngoài", "Điện Sa Hoàng"],
    monsters: ["scorpion", "vulture", "skeleton", "mummy", "cactus", "sandworm"], boss: "pharaoh",
    colors: { floor: "#c9a061", floor2: "#d4ad6c", speck: "#b38a4e", flower: "#e8c98a", flower2: "#a8743a",
      wallTop: "#7a5430", wallFace: "#b3814a", wallLine: "#8f6438", wallMoss: "#d09a5a", fog: "#150f08", accent: "#f6d55c" }
  },
  {
    id: "library", name: "Thư Viện Cấm", subtitle: "Những trang sách thì thầm trong bóng tối",
    floors: ["Sảnh Đọc", "Kho Lưu Trữ", "Phòng Cấm Thư", "Tháp Thủ Thư"],
    monsters: ["book", "inkblob", "wisp", "ghost", "gargoyle", "armor"], boss: "archivist",
    colors: { floor: "#5a3a2a", floor2: "#634030", speck: "#4a2e22", flower: "#8a2a3a", flower2: "#c9a04a",
      wallTop: "#2c1a14", wallFace: "#6a4430", wallLine: "#3a2418", wallMoss: "#8a5a3a", fog: "#0c0808", accent: "#b9a0ff", shelves: true }
  },
  {
    id: "hell", name: "Địa Ngục Lửa", subtitle: "Ngọn lửa không bao giờ tắt",
    floors: ["Cổng Lưu Huỳnh", "Sông Dung Nham", "Pháo Đài Xương", "Ngai Vàng Malgrath"],
    monsters: ["imp", "hellhound", "fireElemental", "boneKnight", "demon", "lavaGolem"], boss: "demonLord",
    colors: { floor: "#3a1a1e", floor2: "#421e22", speck: "#5a2228", flower: "#ff6a2a", flower2: "#ffb03a",
      wallTop: "#1a0c10", wallFace: "#4a2228", wallLine: "#2e1216", wallMoss: "#ff5a2a", fog: "#0a0406", accent: "#ff8a5a" }
  }
];

const GODS = [
  { id: "war", name: "Varok — Chiến Thần", eye: "#ff5a4a", desc: "Dâng 25% HP hiện tại để nhận +2 tấn công vĩnh viễn.", cost: { hpPct: 0.25 }, gift: h => { h.atk += 2; return "+2 tấn công"; } },
  { id: "guard", name: "Aelis — Nữ Thần Hộ Mệnh", eye: "#7ad0ff", desc: "Dâng 30 vàng để nhận +1 giáp vĩnh viễn và khiên 10 điểm.", cost: { gold: 30 }, gift: h => { h.def += 1; h.shield = Math.max(h.shield, 10); h.shieldTurns = 6; return "+1 giáp, khiên 10"; } },
  { id: "life", name: "Sylvara — Thần Sự Sống", eye: "#8cf05a", desc: "Dâng 35 vàng để nhận +5 HP tối đa và hồi đầy máu.", cost: { gold: 35 }, gift: h => { h.maxHp += 5; h.hp = h.maxHp; return "+5 HP tối đa, hồi đầy"; } },
  { id: "time", name: "Chronis — Thần Thời Gian", eye: "#d0a0ff", desc: "Dâng 40 vàng để làm mới kỹ năng và giảm vĩnh viễn 1 lượt hồi của kỹ năng 2.", cost: { gold: 40 }, gift: h => { h.cdBonus[1] = (h.cdBonus[1] || 0) + 1; h.cd = [0, 0]; return "Kỹ năng 2 hồi nhanh hơn 1 lượt"; } },
  { id: "shadow", name: "Umbra — Thần Bóng Tối", eye: "#c070ff", desc: "Dâng 3 HP tối đa để nhận +6% chí mạng và +5% né tránh.", cost: { maxHp: 3 }, gift: h => { h.crit += 6; h.dodge += 5; return "+6% chí mạng, +5% né"; } },
  { id: "fortune", name: "Aurum — Thần Tài Lộc", eye: "#ffe46a", desc: "Dâng 15% HP hiện tại để nhận vàng (40 + 15 mỗi tầng).", cost: { hpPct: 0.15 }, gift: (h, run, grantGold) => { const g = 40 + 15 * run.depth; grantGold(g); return `+${g} vàng`; } }
];

const WARES = [
  { id: "potion", name: "Bình Máu", desc: "Thêm 1 bình máu (hồi 40% HP).", price: 18, buy: h => { h.potions++; } },
  { id: "elixir", name: "Tiên Dược", desc: "+4 HP tối đa vĩnh viễn.", price: 45, buy: h => { h.maxHp += 4; h.hp += 4; } },
  { id: "whetstone", name: "Đá Mài Kiếm", desc: "+4% chí mạng vĩnh viễn.", price: 35, buy: h => { h.crit += 4; } },
  { id: "boots", name: "Giày Nhẹ", desc: "+4% né tránh vĩnh viễn.", price: 35, buy: h => { h.dodge += 4; } },
  { id: "map", name: "Bản Đồ Tầng", desc: "Hiện toàn bộ bản đồ tầng này.", price: 15, buy: (h, run, game) => { game.revealMap(); } },
  { id: "antidote", name: "Thuốc Giải", desc: "Hồi 8 HP và giải độc, bỏng, mù.", price: 12, buy: h => { h.hp = Math.min(h.maxHp, h.hp + 8); h.poison = 0; h.burn = 0; h.blind = 0; } },
  { id: "tome", name: "Sách Kinh Nghiệm", desc: "Nhận ngay 60% kinh nghiệm cấp hiện tại.", price: 40, buy: (h, run, game) => { game.gainXp(Math.ceil(h.xpNext * 0.6)); } }
];

const EVENT_INFO = {
  chest: { name: "Rương Báu", sprite: "chest" },
  rareChest: { name: "Rương Hiếm", sprite: "chest" },
  lockedChest: { name: "Rương Khóa", sprite: "chest" },
  specialChest: { name: "Rương Hầm Ngục", sprite: "chest" },
  hiddenChest: { name: "Rương Bí Mật", sprite: "chest" },
  mailman: { name: "Người Đưa Thư", sprite: "mailman" },
  peddler: { name: "Người Bán Hàng Rong", sprite: "peddler" },
  blacksmith: { name: "Thợ Rèn", sprite: "blacksmith" },
  enchanter: { name: "Pháp Sư Phù Phép", sprite: "enchanter" },
  spring: { name: "Hồ Suối Tiên", sprite: "spring" },
  statue: { name: "Tượng Thần", sprite: "statue" },
  sacrifice: { name: "Bàn Tế Giao Hoán", sprite: "statue" },
  mercenary: { name: "Lính Đánh Thuê", sprite: "mercCaptain" },
  librarian: { name: "Thủ Thư", sprite: "librarian" }
};
