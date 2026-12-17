// Game data: classes, biomes, monsters, gods and shop wares.

const CLASSES = [
  {
    id: "mace", sprite: "mace", name: "Chùy Sĩ", en: "Mace", role: "Đỡ đòn · Khống chế",
    lore: "Chiến binh râu rậm vác cây chùy gai, mỗi cú vung đủ khiến kẻ địch choáng váng.",
    stats: { hp: 26, atk: 5, def: 3, crit: 0, dodge: 5, critMult: 1.6 },
    skills: [
      { id: "stunStrike", name: "Nện Chấn Cốt", cd: 4, mana: 4, desc: "Đánh mục tiêu phía trước 185% sát thương, choáng 2 lượt; gây 225% nếu mục tiêu đã bị choáng." },
      { id: "quake", name: "Chấn Địa", cd: 7, mana: 7, desc: "Gây 125% sát thương và choáng kẻ địch trong bán kính 2 ô; mỗi mục tiêu bị choáng tạo 2 khiên, tối đa 10, trong 3 lượt." }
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
    stats: { hp: 24, atk: 6, def: 1, crit: 15, dodge: 12, critMult: 1.6 },
    skills: [
      { id: "whirl", name: "Kiếm Vũ", cd: 4, mana: 4, desc: "Chém 8 ô xung quanh, gây 150% sát thương lên mỗi mục tiêu." },
      { id: "lunge", name: "Xuyên Tâm", cd: 6, mana: 6, desc: "Lao theo hướng nhìn tối đa 4 ô, gây 240% sát thương; tăng lên 280% nếu mục tiêu đang bị choáng." }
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
      { id: "pierceShot", name: "Xuyên Vân Tiễn", cd: 2, mana: 3, desc: "Bắn xuyên theo hướng nhìn tối đa 7 ô, gây 165% sát thương lên từng kẻ địch trên đường bay." },
      { id: "arrowRain", name: "Thiên Vũ", cd: 7, mana: 6, desc: "Bắn phá mọi kẻ địch trong tầm nhìn 5 ô, gây 105% sát thương lên mỗi mục tiêu." }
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
      { id: "fireball", name: "Hỏa Cầu Bạo Liệt", cd: 3, mana: 5, desc: "Phóng cầu lửa tối đa 6 ô, phát nổ 3×3 gây 200% sát thương và thiêu đốt 3 lượt." },
      { id: "frost", name: "Hàn Triều", cd: 8, mana: 8, desc: "Gây 120% sát thương lên kẻ địch trong 3 ô và đóng băng chúng 2 lượt." }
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
      { id: "curse", name: "Độc Chú Ăn Mòn", cd: 4, mana: 4, desc: "Đánh kẻ địch gần nhất trong 5 ô gây 110% sát thương, đầu độc 5 lượt và giảm 30% ATK một lần." },
      { id: "drain", name: "Thực Hồn", cd: 6, mana: 6, desc: "Gây 185% sát thương lên kẻ địch gần nhất trong 5 ô và hồi 70% sát thương thực gây ra thành HP." }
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
    stats: { hp: 28, atk: 4, def: 3, crit: 5, dodge: 4, critMult: 1.6 },
    skills: [
      { id: "holyShield", name: "Thánh Thuẫn Phản Kích", cd: 7, mana: 5, desc: "Tạo khiên (10 + 2× Giáp) trong 5 lượt, phản 30% sát thương nhận vào trong 3 lượt, hồi 3 HP và giải độc/bỏng." },
      { id: "judgement", name: "Thẩm Phán", cd: 5, mana: 5, desc: "Giáng búa thánh lên kẻ địch kế bên, gây 200% sát thương và hồi 5 HP + 1 mỗi cấp." }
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
    stats: { hp: 30, atk: 6, def: 0, crit: 8, dodge: 6, critMult: 1.6 },
    skills: [
      { id: "rage", name: "Huyết Cuồng", cd: 8, mana: 4, desc: "Trong 4 lượt: +75% ATK và chuyển thêm 25% sát thương gây ra thành HP." },
      { id: "leap", name: "Sơn Băng Địa Liệt", cd: 6, mana: 6, desc: "Nhảy tối đa 3 ô theo hướng nhìn, gây 180% sát thương và choáng 1 lượt trong vùng quanh điểm đáp." }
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
      { id: "vanish", name: "Vô Ảnh", cd: 8, mana: 4, desc: "Tàng hình trong 4 lượt khiến quái mất dấu; đòn đánh kế tiếp chắc chắn chí mạng." },
      { id: "execute", name: "Tử Ảnh", cd: 5, mana: 6, desc: "Áp sát kẻ địch gần nhất trong 5 ô, gây 225% sát thương; kết liễu mục tiêu thường dưới 30% HP, boss nhận 325% sát thương."}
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
  slime:   { name: "Slime Xanh", sprite: "slime", type: "beast", hp: 7, atk: 2, def: 0, xp: 3, gold: [1, 3], sticky: true, dodge: 5, desc: "Dẻo dai, chậm chạp. Chất nhầy làm chậm bước di chuyển của mục tiêu." },
  goblin:  { name: "Yêu Tinh Cỏ", sprite: "goblin", type: "beast", humanoid: true, hp: 9, atk: 3, def: 0, xp: 4, gold: [2, 5], dodge: 12, desc: "Tham lam, hay cướp vàng." , steal: true },
  snake:   { name: "Rắn Độc", sprite: "snake", type: "beast", hp: 8, atk: 3, def: 0, xp: 5, gold: [2, 4], poison: 3, dodge: 38, desc: "Răng nanh tẩm độc; hạ gục trước khi độc bào mòn HP." },
  bee:     { name: "Ong Bắp Cày", sprite: "bee", type: "beast", hp: 5, atk: 2, def: 0, xp: 3, gold: [0, 2], fast: true, erratic: true, poison: 1, flying: true, deathBurst: 3, deathPoison: 2, dodge: 28, desc: "Bay loạn xạ, chích độc nhẹ. Khi bị hạ, phát nổ trong phạm vi 1 ô và để lại độc." },
  wolf:    { name: "Sói Xám", sprite: "wolf", type: "beast", hp: 10, atk: 3, def: 0, xp: 5, gold: [1, 3], fast: true, howl: true, meatDropChance: 0.4, dodge: 18, desc: "Di chuyển nhanh. Khi phát hiện bạn, hú gọi những quái vật còn sống trong dungeon kéo đến." },
  mushroom:{ name: "Nấm Độc", sprite: "mushroom", type: "plant", hp: 12, atk: 3, def: 1, xp: 5, gold: [1, 4], stationary: true, ranged: 3, poison: 3, dodge: 0, desc: "Đứng yên, phun bào tử độc 3 ô." },
  boar:    { name: "Lợn Rừng", sprite: "boar", type: "beast", hp: 16, atk: 4, def: 1, xp: 7, gold: [2, 6], charge: true, meatDropChance: 0.7, dodge: 4, desc: "Lấy đà trước khi húc. Cú lao gây thêm sát thương nhưng có thể đoán trước." },
  briarMatriarch: { name: "Mẫu Hậu Gai", sprite: "briarMatriarch", type: "plant", hp: 95, atk: 7, def: 3, xp: 42, gold: [35, 50], poison: 2, thorns: 2, summon: ["snake", "bee"], summonEvery: 8, desc: "Thủ lĩnh gai cổ đại, gieo rễ độc và quật ngã kẻ xâm nhập." },
  treantKing: { name: "Lão Mộc Vương", sprite: "treantKing", type: "plant", boss: true, hp: 95, atk: 5, def: 2, xp: 60, gold: [60, 80],
    summon: ["slime", "bee"], summonEvery: 5, slamEvery: 4, desc: "Cổ thụ ngàn năm canh giữ đồng cỏ." },

  // Desert
  scorpion:{ name: "Bọ Cạp Cát", sprite: "scorpion", type: "beast", hp: 15, atk: 5, def: 2, xp: 7, gold: [3, 6], poison: 3, dodge: 8, desc: "Đuôi độc, vỏ cứng." },
  vulture: { name: "Kền Kền", sprite: "vulture", type: "beast", hp: 12, atk: 5, def: 0, xp: 6, gold: [2, 5], fast: true, erratic: true, flying: true, dodge: 30, desc: "Lượn quanh chờ con mồi kiệt sức." },
  skeleton:{ name: "Xương Cướp Cát", sprite: "skeleton", type: "undead", humanoid: true, hp: 16, atk: 6, def: 1, xp: 8, gold: [4, 9], dodge: 5, desc: "Tên cướp đã chết vẫn chưa buông đao." },
  mummy:   { name: "Xác Ướp", sprite: "mummy", type: "undead", humanoid: true, hp: 24, atk: 6, def: 2, xp: 9, gold: [3, 7], slow: true, regen: 1, dodge: 0, desc: "Chậm chạp nhưng tự hồi phục." },
  cactus:  { name: "Xương Rồng Gai", sprite: "cactus", type: "plant", hp: 20, atk: 5, def: 2, xp: 8, gold: [2, 6], stationary: true, thorns: 3, dodge: 0, desc: "Đứng yên. Đánh cận chiến sẽ bị gai đâm." },
  sandworm:{ name: "Sâu Cát Khổng Lồ", sprite: "sandworm", type: "beast", hp: 22, atk: 8, def: 1, xp: 11, gold: [5, 10], burrow: 4, dodge: 18, desc: "Độn thổ rồi trồi lên cạnh bạn." },
  scarabRegent: { name: "Bọ Hung Hoàng Triều", sprite: "scarabRegent", type: "beast", hp: 190, atk: 9, def: 4, xp: 65, gold: [50, 70], poison: 2, burrow: 4, desc: "Bọ hung khổng lồ trồi lên từ cát, điều khiển đàn bọ trong lăng mộ." },
  pharaoh: { name: "Sa Hoàng Bất Tử", sprite: "pharaoh", type: "undead", boss: true, humanoid: true, hp: 190, atk: 8, def: 3, xp: 120, gold: [110, 140],
    summon: ["mummy", "scorpion"], summonEvery: 6, ranged: 6, rangedEvery: 2, slamEvery: 5, desc: "Vị vua bị chôn sống, nguyền rủa cả sa mạc." },

  // Library
  book:    { name: "Sách Ma", sprite: "book", type: "construct", hp: 18, atk: 7, def: 1, xp: 10, gold: [3, 8], fast: true, erratic: true, flying: true, dodge: 24, desc: "Trang sách sắc như dao cạo." },
  inkblob: { name: "Mực Sống", sprite: "inkblob", type: "spirit", hp: 22, atk: 6, def: 1, xp: 10, gold: [3, 7], blind: 3, dodge: 12, desc: "Bắn mực làm mù mắt, thu hẹp tầm nhìn." },
  wisp:    { name: "Hồn Nến", sprite: "wisp", type: "spirit", hp: 14, atk: 6, def: 0, xp: 11, gold: [4, 8], ranged: 4, burn: 2, dodge: 22, desc: "Bắn lửa nến từ xa, gây bỏng." },
  ghost:   { name: "Hồn Ma Thủ Thư", sprite: "ghost", type: "undead", humanoid: true, hp: 20, atk: 7, def: 0, xp: 12, gold: [4, 9], ghost: true, burrow: 5, dodge: 42, desc: "Né 42% đòn đánh và dịch chuyển xuyên tường." },
  gargoyle:{ name: "Cú Đá Canh Gác", sprite: "gargoyle", type: "construct", humanoid: true, hp: 26, atk: 8, def: 4, xp: 13, gold: [5, 10], fast: true, dodge: 6, desc: "Tượng đá biết bay, cứng và nhanh." },
  armor:   { name: "Giáp Rỗng", sprite: "armor", type: "construct", humanoid: true, hp: 34, atk: 9, def: 5, xp: 15, gold: [6, 12], slow: true, dodge: 0, desc: "Bộ giáp trống rỗng, cực kỳ cứng cáp." },
  inkboundCurator: { name: "Giám Thủ Mực Đen", sprite: "inkboundCurator", type: "spirit", hp: 290, atk: 10, def: 3, xp: 85, gold: [65, 90], blind: 2, ranged: 4, rangedEvery: 3, desc: "Thực thể được kết từ những trang sách bị nguyền và mực sống." },
  archivist: { name: "Đại Thủ Thư Vô Diện", sprite: "archivist", type: "spirit", boss: true, humanoid: true, hp: 290, atk: 11, def: 4, xp: 200, gold: [160, 200],
    summon: ["book", "wisp"], summonEvery: 6, ranged: 7, rangedEvery: 2, teleportEvery: 5, blind: 3, desc: "Kẻ đã đọc mọi cuốn sách và đánh mất khuôn mặt." },

  // Hell
  imp:     { name: "Tiểu Quỷ", sprite: "imp", type: "demon", humanoid: true, hp: 22, atk: 9, def: 1, xp: 15, gold: [5, 10], ranged: 4, burn: 2, erratic: true, dodge: 22, desc: "Ném cầu lửa nhỏ rồi chạy lung tung." },
  hellhound:{ name: "Chó Địa Ngục", sprite: "hellhound", type: "demon", hp: 30, atk: 10, def: 2, xp: 17, gold: [5, 11], fast: true, burn: 2, meatDropChance: 0.25, dodge: 20, desc: "Bờm lửa, chạy 2 ô mỗi lượt." },
  fireElemental: { name: "Tinh Linh Lửa", sprite: "fireElemental", type: "spirit", humanoid: true, hp: 26, atk: 10, def: 2, xp: 17, gold: [6, 12], explode: 8, burn: 3, dodge: 8, desc: "Phát nổ khi chết, đừng đứng gần." },
  boneKnight:{ name: "Kỵ Sĩ Xương", sprite: "boneKnight", type: "undead", humanoid: true, hp: 40, atk: 12, def: 5, xp: 20, gold: [8, 14], lifesteal: 0.3, dodge: 4, desc: "Hút máu bằng thanh kiếm nguyền." },
  demon:   { name: "Ác Quỷ Sừng", sprite: "demon", type: "demon", humanoid: true, hp: 48, atk: 13, def: 3, xp: 22, gold: [8, 15], charge: true, dodge: 8, desc: "Húc cực mạnh khi lao tới." },
  lavaGolem:{ name: "Người Đá Dung Nham", sprite: "lavaGolem", type: "construct", humanoid: true, hp: 56, atk: 13, def: 6, xp: 25, gold: [10, 16], slow: true, burn: 3, thorns: 4, dodge: 0, desc: "Chậm, cực cứng, chạm vào là bỏng." },
  cinderJuggernaut: { name: "Phá Quân Tro Tàn", sprite: "cinderJuggernaut", type: "construct", hp: 430, atk: 12, def: 6, xp: 110, gold: [80, 110], burn: 2, charge: true, thorns: 3, desc: "Khối giáp dung nham khổng lồ nghiền nát mọi thứ trên đường tiến." },
  demonLord: { name: "Chúa Quỷ Malgrath", sprite: "demonLord", type: "demon", boss: true, humanoid: true, hp: 430, atk: 15, def: 5, xp: 0, gold: [0, 0],
    summon: ["imp", "hellhound"], summonEvery: 6, ranged: 6, rangedEvery: 3, slamEvery: 4, burn: 3, enrage: true, desc: "Kẻ cai trị lò lửa, mục tiêu cuối cùng." },

  // Event monster
  mimic:   { name: "Rương Ma", sprite: "mimic", type: "construct", hp: 22, atk: 7, def: 2, xp: 14, gold: [25, 45], dodge: 16, desc: "Rương báu… có răng." }
};

const BIOMES = [
  {
    id: "grass", name: "Đồng Cỏ Xanh", subtitle: "Nơi khởi đầu của mọi chuyến phiêu lưu",
    floors: ["Bìa Rừng", "Thảo Nguyên Gió", "Thung Lũng Nấm", "Suối Rễ Cổ", "Rừng Sương", "Đầm Lầy Rêu", "Thánh Địa Cổ Thụ", "Hang Rễ Đan", "Vực Mộc Tâm", "Điện Lão Mộc"],
    monsters: ["slime", "goblin", "snake", "bee", "wolf", "mushroom", "boar"], miniBoss: "briarMatriarch", boss: "treantKing",
    colors: { floor: "#3f6b34", floor2: "#467a39", speck: "#5f9a48", flower: "#f4e27a", flower2: "#f08cb0",
      wallTop: "#2a4a2c", wallFace: "#5c6b4a", wallLine: "#46533a", wallMoss: "#4f8a3c", fog: "#0c140d", accent: "#c8ec8d" }
  },
  {
    id: "desert", name: "Sa Mạc Thiêu Đốt", subtitle: "Cát nóng chôn vùi một vương triều",
    floors: ["Cồn Cát Đỏ", "Ốc Đảo Khô", "Lăng Mộ Ngoài", "Biển Cát Lún", "Hẻm Núi Xương", "Thành Cổ Chìm", "Đường Hầm Pha Lê", "Mê Cung Sa Thạch", "Điện Mặt Trời", "Ngai Sa Hoàng"],
    monsters: ["scorpion", "vulture", "skeleton", "mummy", "cactus", "sandworm"], miniBoss: "scarabRegent", boss: "pharaoh",
    colors: { floor: "#c9a061", floor2: "#d4ad6c", speck: "#b38a4e", flower: "#e8c98a", flower2: "#a8743a",
      wallTop: "#7a5430", wallFace: "#b3814a", wallLine: "#8f6438", wallMoss: "#d09a5a", fog: "#150f08", accent: "#f6d55c" }
  },
  {
    id: "library", name: "Thư Viện Cấm", subtitle: "Những trang sách thì thầm trong bóng tối",
    floors: ["Sảnh Đọc", "Kho Lưu Trữ", "Phòng Cấm Thư", "Hành Lang Mực", "Thư Khố Bị Lãng Quên", "Phòng Gương", "Tháp Đồng Hồ", "Mê Cung Cổ Ngữ", "Đại Sảnh Vô Diện", "Tháp Thủ Thư"],
    monsters: ["book", "inkblob", "wisp", "ghost", "gargoyle", "armor"], miniBoss: "inkboundCurator", boss: "archivist",
    colors: { floor: "#5a3a2a", floor2: "#634030", speck: "#4a2e22", flower: "#8a2a3a", flower2: "#c9a04a",
      wallTop: "#2c1a14", wallFace: "#6a4430", wallLine: "#3a2418", wallMoss: "#8a5a3a", fog: "#0c0808", accent: "#b9a0ff", shelves: true }
  },
  {
    id: "hell", name: "Địa Ngục Lửa", subtitle: "Ngọn lửa không bao giờ tắt",
    floors: ["Cổng Lưu Huỳnh", "Sông Dung Nham", "Pháo Đài Xương", "Cầu Tro Đỏ", "Hố Lửa Đen", "Nhà Ngục Quỷ", "Lò Rèn Địa Ngục", "Đền Hỏa Ngục", "Vực Malgrath", "Ngai Vàng Malgrath"],
    monsters: ["imp", "hellhound", "fireElemental", "boneKnight", "demon", "lavaGolem"], miniBoss: "cinderJuggernaut", boss: "demonLord",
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
  chest: { name: "Rương Thường", sprite: "chest" },
  silverChest: { name: "Rương Bạc", sprite: "chest" },
  goldChest: { name: "Rương Vàng", sprite: "chest" },
  hiddenSwitch: { name: "Công Tắc Ẩn", sprite: "statue" },
  mailman: { name: "Người Đưa Thư", sprite: "mailman" },
  peddler: { name: "Người Bán Hàng Rong", sprite: "peddler" },
  blacksmith: { name: "Thợ Rèn", sprite: "blacksmith" },
  enchanter: { name: "Pháp Sư Phù Phép", sprite: "enchanter" },
  spring: { name: "Hồ Suối Tiên", sprite: "spring" },
  statue: { name: "Tượng Thần", sprite: "statue" },
  sacrifice: { name: "Bàn Tế Giao Hoán", sprite: "statue" },
  mercenary: { name: "Lính Đánh Thuê", sprite: "mercCaptain" },
  relicTrader: { name: "Người Buôn Di Vật", sprite: "librarian" }
};
