/* Murim theme data layer.
 * Keeps legacy gameplay IDs where combat code depends on them.
 * Loaded after data.js + sprites.js and before gear/game.js.
 */
(() => {
  const byId = id => CLASSES.find(entry => entry.id === id);
  const makeSect = (baseId, values) => ({ ...byId(baseId), ...values });

  // Eight selectable sects. Legacy IDs are deliberately retained so existing
  // class-specific combat modifiers, skill-tree profiles and save data remain valid.
  CLASSES.splice(0, CLASSES.length,
    makeSect("crusader", {
      sprite: "murim_wudang", name: "Võ Đang", en: "Wudang", role: "Thái Cực · Kiếm khí · Phản kích",
      lore: "Đạo kiếm lấy nhu thắng cương, dẫn lực đối phương trở về chính họ.",
      starterWeapon: "murim-w-long",
      skills: [
        { id: "holyShield", name: "Thái Cực Hộ Thể", cd: 7, mana: 5, desc: "Dựng vòng khí hộ thể trong 5 lượt, phản lại một phần sát thương trong 3 lượt, hồi 3 HP và giải độc/bỏng." },
        { id: "judgement", name: "Tử Tiêu Kiếm Quyết", cd: 5, mana: 5, desc: "Dồn kiếm khí vào một nhát chém cận chiến, gây 200% sát thương và hồi 5 HP + 1 mỗi cấp." }
      ],
      passive: { name: "Tứ Lạng Bạt Thiên Cân", pros: ["Hồi 1 HP mỗi 3 lượt", "Tăng 50% sát thương lên cương thi và ma vật", "Bia truyền thừa ban phước miễn phí"], con: "Tâm pháp thanh tĩnh: nhận ít hơn 35% vàng." }
    }),
    makeSect("swordsman", {
      sprite: "murim_huashan", name: "Hoa Sơn", en: "Mount Hua", role: "Kiếm pháp · Liên chiêu · Phá thế",
      lore: "Kiếm đi như hoa nở, chiêu nối chiêu, không cho đối thủ kịp ổn định thế thủ.",
      starterWeapon: "murim-w-dual",
      skills: [
        { id: "whirl", name: "Lạc Anh Kiếm Vũ", cd: 4, mana: 4, desc: "Xoay người xuất liên hoàn kiếm, chém 8 ô xung quanh; mỗi mục tiêu nhận 150% sát thương." },
        { id: "lunge", name: "Trường Hồng Quán Nhật", cd: 6, mana: 6, desc: "Lướt xuyên theo hướng nhìn tối đa 4 ô, gây 240% sát thương; tăng lên 280% nếu mục tiêu đang bị choáng." }
      ],
      passive: { name: "Hoa Ảnh Kiếm Tâm", pros: ["+10% chí mạng", "25% phản kích 60% sát thương cận chiến", "+20% sát thương khi HP từ 80% trở lên"], con: "Dược phẩm hồi phục ít hơn 30%." }
    }),
    makeSect("archer", {
      sprite: "murim_tangmen", name: "Đường Môn", en: "Tang Sect", role: "Ám khí · Độc công · Cạm bẫy",
      lore: "Một chiếc kim nhỏ cũng đủ định đoạt trận chiến; độc và ám khí luôn đến trước tiếng động.",
      starterWeapon: "murim-w-crossbow",
      skills: [
        { id: "pierceShot", name: "Bạo Vũ Lê Hoa", cd: 2, mana: 3, desc: "Phóng ám khí xuyên thẳng tối đa 7 ô, gây 165% sát thương lên từng kẻ địch trên đường bay." },
        { id: "arrowRain", name: "Vạn Độc Tề Phát", cd: 7, mana: 6, desc: "Rải ám khí tẩm độc lên mọi kẻ địch trong tầm nhìn 5 ô, gây 105% sát thương mỗi mục tiêu." }
      ],
      passive: { name: "Thiên Cơ Độc Kinh", pros: ["Tầm nhìn +2 ô", "+15% né tránh", "Đòn đầu lên mục tiêu đầy HP gây thêm 50% sát thương"], con: "Đòn đánh thường cận chiến giảm 25% sát thương." }
    }),
    makeSect("witch", {
      sprite: "murim_mogiao", name: "Ma Giáo", en: "Demonic Cult", role: "Ma công · Huyết khí · Hút sinh lực",
      lore: "Giáo đồ tu luyện ma công, lấy chiến trường làm lò luyện và sinh lực địch làm dưỡng chất.",
      starterWeapon: "murim-w-saber",
      skills: [
        { id: "curse", name: "Huyết Sát Ma Chú", cd: 4, mana: 4, desc: "Đánh kẻ địch gần nhất trong 5 ô, gây 110% sát thương, khiến mục tiêu trúng ma độc 5 lượt và giảm 30% ATK một lần." },
        { id: "drain", name: "Phệ Hồn Đại Pháp", cd: 6, mana: 6, desc: "Hút 185% sát thương từ kẻ địch gần nhất trong 5 ô, chuyển 70% sát thương thực gây ra thành HP." }
      ],
      passive: { name: "Huyết Hải Ma Công", pros: ["Đòn thường có 35% gây ma độc", "Hạ kẻ địch trúng độc hồi 2 HP", "Kẻ địch chết vì độc truyền độc sang mục tiêu gần nhất"], con: "Bia truyền thừa bài xích ma khí: hồ tiên hồi một nửa, tế đàn đòi giá gấp đôi." }
    }),
    makeSect("mace", {
      sprite: "murim_shaolin", name: "Thiếu Lâm", en: "Shaolin", role: "Thiết côn · Hộ thể · Khống chế",
      lore: "Thiền võ hợp nhất, lấy căn cơ vững chắc và một đòn trầm ổn để khuất phục đối thủ.",
      starterWeapon: "murim-w-monk",
      skills: [
        { id: "stunStrike", name: "Kim Cang Phục Ma", cd: 4, mana: 4, desc: "Dồn lực vào một đòn côn trước mặt, gây 185% sát thương và choáng 2 lượt; gây 225% nếu mục tiêu đã choáng." },
        { id: "quake", name: "Địa Chấn Phục Hổ", cd: 7, mana: 7, desc: "Nện côn xuống đất, gây 125% sát thương và choáng kẻ địch trong bán kính 2 ô; mỗi mục tiêu bị choáng tạo 2 khiên, tối đa 10, trong 3 lượt." }
      ],
      passive: { name: "Kim Chung Tráo", pros: ["+2 Giáp", "Đòn thường có 20% làm choáng 1 lượt", "Mỗi lần làm choáng hồi 2 HP"], con: "Côn pháp nặng, không thể gây chí mạng." }
    }),
    makeSect("mage", {
      sprite: "murim_baikiem", name: "Bách Kiếm", en: "Hundred Swords", role: "Ngự kiếm · Kiếm trận · Diện rộng",
      lore: "Lấy kiếm làm niệm, điều khiển kiếm ảnh kết thành trận thế công thủ liên hoàn.",
      starterWeapon: "murim-w-flying",
      skills: [
        { id: "fireball", name: "Kiếm Vũ Lưu Quang", cd: 3, mana: 5, desc: "Ngự kiếm phóng một luồng kiếm quang đến 6 ô, nổ thành trận kiếm 3×3 gây 200% sát thương và thiêu đốt 3 lượt." },
        { id: "frost", name: "Vạn Kiếm Quy Tông", cd: 8, mana: 8, desc: "Triệu hồi kiếm ảnh đánh toàn bộ kẻ địch trong 3 ô, gây 120% sát thương và phong tỏa chúng 2 lượt." }
      ],
      passive: { name: "Kiếm Tâm Thông Minh", pros: ["Kỹ năng hồi nhanh hơn 1 lượt", "Kỹ năng gây thêm 25% sát thương", "Dùng kỹ năng hồi 1 HP"], con: "Thân pháp không chuyên phòng thủ: −20% HP tối đa." }
    }),
    makeSect("berserker", {
      sprite: "murim_kunlun", name: "Côn Luân", en: "Kunlun", role: "Lôi kiếm · Bộc phát · Chấn động",
      lore: "Tu sĩ Côn Luân dẫn lôi nhập thể, dồn sức mạnh thiên địa vào những đòn đánh bộc phát.",
      starterWeapon: "murim-w-firelance",
      skills: [
        { id: "rage", name: "Lôi Thần Giáng Thế", cd: 8, mana: 4, desc: "Dẫn lôi nhập thể trong 4 lượt: +75% ATK và chuyển thêm 25% sát thương gây ra thành HP." },
        { id: "leap", name: "Thiên Lôi Phá Sơn", cd: 6, mana: 6, desc: "Lao vút tối đa 3 ô, giáng xuống tạo chấn động, gây 180% sát thương và choáng 1 lượt trong vùng quanh điểm đáp." }
      ],
      passive: { name: "Lôi Mạch Chi Thể", pros: ["+1 ATK cho mỗi 20% HP đã mất", "Hút máu 10% sát thương gây ra", "Mỗi tầng, đòn chí tử đầu tiên để lại 1 HP"], con: "Lấy công làm thủ: nhận thêm 15% sát thương." }
    }),
    makeSect("assassin", {
      sprite: "murim_emei", name: "Nga Mi", en: "Emei", role: "Thân pháp · Kiếm ảnh · Ám sát",
      lore: "Kiếm pháp mềm mại, thân pháp biến hóa; một bước lướt qua đã để lại kiếm ảnh phía sau.",
      starterWeapon: "murim-w-soft",
      skills: [
        { id: "vanish", name: "Vân Ảnh Bộ", cd: 8, mana: 4, desc: "Ẩn thân trong 4 lượt khiến quái mất dấu; đòn đánh kế tiếp chắc chắn chí mạng." },
        { id: "execute", name: "Tuyệt Ảnh Thức", cd: 5, mana: 6, desc: "Lướt áp sát kẻ địch gần nhất trong 5 ô, gây 225% sát thương; kết liễu quái thường dưới 30% HP, boss nhận 325% sát thương." }
      ],
      passive: { name: "Tĩnh Thủy Kiếm Tâm", pros: ["Chí mạng gây ×2.2 sát thương", "+10% né tránh", "Hạ kẻ địch giảm 1 lượt hồi mọi kỹ năng"], con: "Thể chất mảnh: −25% HP tối đa." }
    })
  );

  const monster = (name, sprite, type, hp, atk, def, xp, gold, desc, extra = {}) =>
    ({ name, sprite, type, hp, atk, def, xp, gold, desc, dodge: 0, ...extra });

  Object.assign(MONSTERS, {
    demonHound: monster("Chó Quỷ", "murim_demon_hound", "demon", 13, 4, 0, 5, [2, 5], "Chó săn ma hỏa, lao nhanh và để lại vệt lửa sau cú vồ.", { fast: true, burn: 1, meatDropChance: 0.25, dodge: 14 }),
    jiangshi: monster("Cương Thi", "murim_jiangshi", "undead", 20, 4, 2, 7, [2, 6], "Thi thể luyện hóa bằng thi khí; chậm nhưng lì đòn và tự hồi 1 HP mỗi lượt.", { slow: true, regen: 1, humanoid: true }),
    resentfulDancer: monster("Vũ Nữ Oán Hồn", "murim_resentful_dancer", "spirit", 12, 5, 0, 7, [3, 7], "Oán hồn lướt qua các ô trống, phóng âm sát từ xa.", { fast: true, erratic: true, flying: true, ranged: 3, rangedEvery: 2, dodge: 28, damageType: "shadow" }),
    demonicDisciple: monster("Đệ Tử Ma Giáo", "murim_demonic_disciple", "demon", 18, 5, 1, 8, [4, 9], "Giáo đồ cầm đao, áp sát bằng ma công. Đây là quái hình người, không phải môn phái người chơi.", { humanoid: true, charge: true, dodge: 8, damageType: "shadow" }),
    guWorm: monster("Cổ Trùng", "murim_gu_worm", "beast", 10, 3, 0, 6, [1, 4], "Trùng độc ẩn dưới nền đá, phun dịch độc vào mục tiêu ở gần.", { stationary: true, ranged: 3, poison: 3, dodge: 12, damageType: "poison" }),
    cultDeputy: monster("Phó Giáo Chủ Ma Giáo", "murim_cult_deputy", "demon", 620, 12, 5, 120, [65, 90], "Kẻ chấp chưởng Quỷ Động, dùng huyết đao, ma chưởng và trận đồ hiến tế.", { humanoid: true, damageType: "shadow", summon: ["demonicDisciple", "jiangshi"], summonEvery: 7, bossTitle: "Chấp Chưởng Quỷ Động" }),
    demonGod: monster("Ma Thần", "murim_demon_god", "demon", 1050, 17, 7, 240, [120, 160], "Ma thần bị phong ấn dưới Quỷ Động; mỗi lần chuyển phase, ma khí phủ kín chiến trường.", { boss: true, humanoid: false, damageType: "shadow", summon: ["demonHound", "demonicDisciple"], summonEvery: 6, enrage: true, bossTitle: "Chủ Tể Cửu U" }),

    mountainBandit: monster("Sơn Tặc", "murim_bandit", "beast", 19, 5, 1, 8, [3, 7], "Cướp đường dùng đao ngắn, tìm cách áp sát và vây đánh.", { humanoid: true, charge: true, dodge: 8 }),
    corruptedSwordsman: monster("Kiếm Sĩ Hắc Hóa", "murim_corrupted_swordsman", "undead", 22, 6, 1, 10, [4, 8], "Võ giả bị ma dược làm tha hóa; kiếm chiêu giật cục nhưng bộc phát rất mạnh.", { humanoid: true, fast: true, dodge: 10, damageType: "shadow" }),
    evilCultivator: monster("Tà Tu", "murim_evil_cultivator", "spirit", 17, 6, 0, 10, [4, 9], "Kẻ tu huyết đạo và tà thuật, dùng nguyền chú tấn công từ xa.", { humanoid: true, ranged: 4, rangedEvery: 2, poison: 2, dodge: 8, damageType: "shadow" }),
    mountainWolf: monster("Sói Núi", "murim_mountain_wolf", "beast", 15, 5, 0, 7, [2, 5], "Sói săn theo bầy, di chuyển nhanh và tìm cách bao vây.", { fast: true, howl: true, meatDropChance: 0.4, dodge: 18 }),
    venomSerpent: monster("Rắn Độc", "murim_venom_serpent", "beast", 13, 5, 0, 8, [2, 5], "Rắn núi có nọc độc mạnh, khó đánh trúng khi ở địa hình rộng.", { poison: 3, dodge: 34, damageType: "poison" }),
    mountainBoar: monster("Lợn Rừng", "murim_mountain_boar", "beast", 23, 6, 2, 10, [3, 7], "Lấy đà húc thẳng, phá đội hình và đẩy lùi mục tiêu.", { charge: true, meatDropChance: 0.7, dodge: 3 }),
    huashanExile: monster("Kẻ Bị Trục Xuất Hoa Sơn", "murim_huashan_exile", "beast", 700, 13, 4, 140, [70, 100], "Cựu đệ tử Hoa Sơn bị trục xuất, biến kiếm pháp chính thống thành những thế kiếm hiểm độc.", { humanoid: true, damageType: "physical", bossTitle: "Kiếm Khách Lưu Đày" }),
    whiteTigerGuardian: monster("Bạch Hổ Sơn Thần", "murim_white_tiger", "beast", 520, 14, 5, 130, [70, 100], "Sơn thần hóa thân thành bạch hổ, canh giữ linh mạch sâu trong Tuyệt Tình Cốc.", { bossTitle: "Thủ Hộ Linh Mạch", fast: true, charge: true }),
    mountainDragon: monster("Cốc Long", "murim_mountain_dragon", "beast", 1120, 18, 7, 260, [130, 180], "Cự long chiếm giữ đỉnh núi, điều khiển phong áp và long tức.", { boss: true, damageType: "fire", summon: ["mountainWolf", "venomSerpent"], summonEvery: 7, enrage: true, bossTitle: "Chúa Tể Tuyệt Tình Cốc" }),

    fireHound: monster("Khuyển Hỏa", "murim_fire_hound", "demon", 22, 7, 1, 11, [4, 8], "Ma thú phun hỏa, để lại ô cháy sau khi tấn công.", { fast: true, burn: 2, meatDropChance: 0.25, damageType: "fire" }),
    earthElephant: monster("Voi Đất", "murim_earth_elephant", "construct", 38, 8, 4, 15, [5, 10], "Ma thú bọc giáp đất, dậm chân tạo chấn động làm chậm mục tiêu.", { slow: true, charge: true, dodge: 0, damageType: "physical" }),
    thunderPhoenix: monster("Phượng Hoàng Điện", "murim_thunder_phoenix", "beast", 25, 8, 1, 15, [5, 10], "Linh điểu hệ lôi, lao xuyên tuyến và đánh dấu điểm sét trước khi giáng xuống.", { flying: true, fast: true, ranged: 4, rangedEvery: 2, dodge: 22, damageType: "lightning" }),
    poisonCentipede: monster("Rết Độc", "murim_poison_centipede", "beast", 27, 7, 2, 14, [4, 9], "Thân dài nhiều đốt, phun độc và luồn lách qua các khe hẹp.", { poison: 3, fast: true, dodge: 14, damageType: "poison" }),
    spiritBear: monster("Hùng Thú", "murim_spirit_bear", "beast", 42, 9, 3, 18, [6, 12], "Gấu ma thú mang linh lực trọng thổ; cú nện tạo vùng chấn động làm chậm.", { slow: true, charge: true, thorns: 2, dodge: 2, damageType: "physical" }),
    poisonBloom: monster("Hoa Độc Cổ Mộc", "murim_poison_bloom", "plant", 760, 14, 5, 160, [80, 110], "Cổ mộc nở hoa độc; rễ khóa đường, phấn hoa tạo vùng nguy hiểm theo chu kỳ.", { stationary: true, poison: 3, thorns: 3, summon: ["poisonCentipede", "fireHound"], summonEvery: 8, bossTitle: "Mẫu Thụ Vạn Độc" }),
    sealedBeastLord: monster("Linh Thú Vương", "murim_beast_lord", "beast", 1250, 19, 7, 280, [140, 190], "Thủ lĩnh ma thú canh giữ linh mạch trung tâm. Bộ kỹ năng và danh tính cuối cùng sẽ được thiết kế ở giai đoạn boss.", { boss: true, charge: true, summon: ["fireHound", "spiritBear"], summonEvery: 7, enrage: true, bossTitle: "Chủ Nhân Sơn Lâm" })
  });

  const oldFourthBiome = BIOMES[3];
  BIOMES.splice(0, 3,
    {
      id: "murim_quydong", name: "Quỷ Động", subtitle: "Địa cung bị ma khí và thi oán nuốt chửng",
      floors: ["Cửa Động U Minh", "Đường Hầm Thi Khí", "Mộ Đá Vỡ", "Huyết Trì", "Điện Phó Giáo Chủ", "Hành Lang Oán Hồn", "Trùng Quật", "Tế Đàn Ma Văn", "Cửu U Thâm Uyên", "Ma Thần Điện"],
      monsters: ["demonHound", "jiangshi", "resentfulDancer", "demonicDisciple", "guWorm"],
      miniBoss: "cultDeputy", boss: "demonGod",
      colors: { floor: "#49333a", floor2: "#563a43", speck: "#79515a", flower: "#b54d63", flower2: "#d7a15e", wallTop: "#211b27", wallFace: "#493340", wallLine: "#332432", wallMoss: "#74414d", fog: "#09070d", accent: "#d88aa5" }
    },
    {
      id: "murim_tuyet_tinh_coc", name: "Tuyệt Tình Cốc", subtitle: "Quần sơn trùng điệp chìm trong mây mù",
      floors: ["Đường Núi Mờ Sương", "Cầu Gỗ Vạn Trượng", "Rừng Trúc", "Vách Đá Vọng Kiếm", "Kiếm Đài Lưu Đày", "Thác Mây", "Cổ Đạo Sơn Tặc", "Động Linh Tuyền", "Đỉnh Bạch Vân", "Long Môn Tuyệt Tình"],
      monsters: ["mountainBandit", "corruptedSwordsman", "evilCultivator", "mountainWolf", "venomSerpent", "mountainBoar"],
      miniBoss: "huashanExile", boss: "mountainDragon",
      colors: { floor: "#66745c", floor2: "#77866b", speck: "#a4ad83", flower: "#d6c18a", flower2: "#9bcbbe", wallTop: "#394c48", wallFace: "#61766a", wallLine: "#485e56", wallMoss: "#78916d", fog: "#101b20", accent: "#c2d7c1" }
    },
    {
      id: "murim_mathu_sonlam", name: "Ma Thú Sơn Lâm", subtitle: "Linh mạch hoang dã nơi ma thú tranh giành lãnh địa",
      floors: ["Rìa Linh Lâm", "Thung Lũng Hỏa Khuyển", "Đồng Đất Chấn Động", "Tổ Phượng Điện", "Cổ Mộc Vạn Độc", "Khe Núi Rết", "Rừng Trọng Thổ", "Hồ Linh Khí", "Linh Mạch Sâu", "Sào Huyệt Thú Vương"],
      monsters: ["fireHound", "earthElephant", "thunderPhoenix", "poisonCentipede", "spiritBear"],
      miniBoss: "poisonBloom", boss: "sealedBeastLord",
      colors: { floor: "#385b43", floor2: "#456d4c", speck: "#6e9b5d", flower: "#d4d36c", flower2: "#bd7bc4", wallTop: "#203d32", wallFace: "#476d4f", wallLine: "#31513b", wallMoss: "#5d8c50", fog: "#08140f", accent: "#b8e08b" }
    }
  );
  if (oldFourthBiome && BIOMES.length === 3) BIOMES.push(oldFourthBiome);

  // The new sprite art remains on the same integer pixel grid as the original
  // sprite renderer. During the first data migration, palettes and silhouettes
  // are deliberately kept compatible; bespoke frame sheets follow in the art pass.
  const recolor = (id, source, palette) => {
    const base = SPRITES[source];
    if (!base) throw new Error(`Missing source sprite: ${source}`);
    SPRITES[id] = { rows: base.rows.map(row => row), pal: { ...(base.pal || {}), ...palette } };
  };
  const skin = "#e9bf9c", ink = "#25202b";
  recolor("murim_wudang", "crusader", { w:"#e9e5d5", a:"#c9d4dd", l:"#f5f2e8", y:"#d7b968", r:"#547b9c", k:ink, s:skin });
  recolor("murim_huashan", "swordsman", { n:"#583a35", l:"#e6e0d4", b:"#a83f45", B:"#6f2635", s:skin, y:"#e8c66f" });
  recolor("murim_tangmen", "archer", { G:"#31583d", g:"#668b4b", w:"#d8d3c2", n:"#4c342b", s:skin, k:ink });
  recolor("murim_mogiao", "witch", { P:"#4b1728", p:"#9d263f", G:"#6b2438", g:"#d34b52", s:skin, y:"#d8a45c", w:"#e9d6c8" });
  recolor("murim_shaolin", "mace", { r:"#b88a43", o:"#d5b45f", Y:"#80602f", s:skin, n:"#725039", a:"#9d9b91" });
  recolor("murim_baikiem", "mage", { b:"#9aa7dc", B:"#46518e", y:"#e8dc9a", w:"#f1eadc", s:skin, n:"#53413c" });
  recolor("murim_kunlun", "berserker", { o:"#7b9bc4", a:"#d2e2f0", w:"#e9f5ff", r:"#456eb0", s:skin, n:"#564239" });
  recolor("murim_emei", "assassin", { d:"#496d62", D:"#243c3b", r:"#a9d4b4", l:"#f0e9d6", s:skin, k:"#d8c48d" });

  recolor("murim_demon_hound", "hellhound", { r:"#a72c36", o:"#ed6b37", O:"#74232e", y:"#ffc15b" });
  recolor("murim_jiangshi", "mummy", { n:"#597b58", N:"#344a3a", t:"#b9c08b", T:"#7d895f", r:"#9b3b45" });
  recolor("murim_resentful_dancer", "ghost", { l:"#d8c7df", a:"#8e7b9f", p:"#a77ac7", P:"#563d72", s:"#e4c6ba" });
  recolor("murim_demonic_disciple", "boneKnight", { a:"#4e3b4b", A:"#2b2433", r:"#9f2e3e", l:"#d8c8b6", s:skin });
  recolor("murim_gu_worm", "snake", { g:"#b1c85b", G:"#607a32", r:"#743b63", y:"#e2d27a" });
  recolor("murim_cult_deputy", "pharaoh", { y:"#c49b4c", Y:"#78552e", r:"#8e2939", R:"#4b1728", a:"#4a3b48" });
  recolor("murim_demon_god", "demonLord", { r:"#b92f43", R:"#64182c", o:"#f07840", y:"#f6d06d", k:"#1a101b" });

  recolor("murim_bandit", "goblin", { g:"#8b7955", G:"#554a3a", n:"#49362c", r:"#9a3438", s:skin });
  recolor("murim_corrupted_swordsman", "skeleton", { a:"#a5a6a1", A:"#53565c", r:"#a92f43", n:"#4c3030" });
  recolor("murim_evil_cultivator", "librarian", { d:"#39283d", D:"#201927", p:"#9a4eb1", t:"#d3b48c", s:skin });
  recolor("murim_mountain_wolf", "wolf", { a:"#8e9696", l:"#d8d7c9", k:"#26232b" });
  recolor("murim_venom_serpent", "snake", { g:"#9bbf45", G:"#466d34", y:"#d7d15d", r:"#6d2c47" });
  recolor("murim_mountain_boar", "boar", { n:"#76523c", N:"#493329", S:"#d9b08c" });
  recolor("murim_huashan_exile", "swordsman", { n:"#3d2e34", b:"#714b6e", B:"#34243e", y:"#bd9c62", s:skin });
  recolor("murim_white_tiger", "wolf", { a:"#f0eee1", l:"#ffffff", k:"#34343a", r:"#9e3c45" });
  recolor("murim_mountain_dragon", "demonLord", { r:"#397b70", R:"#1d4948", o:"#83c6a4", y:"#e1d18a", k:"#152b2b" });

  recolor("murim_fire_hound", "hellhound", { r:"#c44b2d", R:"#712a27", o:"#ff9c3c", y:"#ffe07a" });
  recolor("murim_earth_elephant", "lavaGolem", { a:"#8f8b79", A:"#55594e", n:"#8b6945", y:"#c8b77a" });
  recolor("murim_thunder_phoenix", "vulture", { a:"#8d83c9", A:"#494c91", y:"#f4e77c", b:"#75b7ed" });
  recolor("murim_poison_centipede", "scorpion", { r:"#8f3d67", R:"#4d234e", g:"#a7c75c", G:"#526b35" });
  recolor("murim_spirit_bear", "boar", { n:"#6d4a39", N:"#3f302c", S:"#c59b70", y:"#d6c47c" });
  recolor("murim_poison_bloom", "briarMatriarch", { G:"#355d3c", g:"#6d9d45", y:"#e4dc78", r:"#a24e72" });
  recolor("murim_beast_lord", "treantKing", { g:"#6d8f55", G:"#334f3a", n:"#6d4b37", y:"#e1c66e", r:"#9b4b5b" });

  Object.assign(EVENT_INFO, {
    chest: { name:"Rương Bí Cảnh", sprite:"chest" },
    silverChest: { name:"Hòm Linh Thiết", sprite:"chest" },
    goldChest: { name:"Bảo Khố Kim Văn", sprite:"chest" },
    hiddenSwitch: { name:"Trận Nhãn Ẩn", sprite:"murim_formation_stone" },
    mailman: { name:"Phi Kiếm Truyền Thư", sprite:"murim_message_sword" },
    peddler: { name:"Thương Nhân Giang Hồ", sprite:"murim_wander_merchant" },
    blacksmith: { name:"Lò Rèn Linh Khí", sprite:"murim_spirit_forge" },
    enchanter: { name:"Trận Sư Khắc Phù", sprite:"murim_rune_master" },
    spring: { name:"Linh Tuyền", sprite:"murim_spirit_spring" },
    statue: { name:"Bia Đá Truyền Thừa", sprite:"murim_ancestral_stone" },
    sacrifice: { name:"Huyết Khế Đàn", sprite:"murim_blood_altar" },
    mercenary: { name:"Tán Tu Đồng Hành", sprite:"murim_wandering_guard" },
    relicTrader: { name:"Người Buôn Bí Bảo", sprite:"murim_relic_broker" }
  });
  const inheritanceNames = ["Võ Tổ Thái Hư", "Huyền Vũ Hộ Mạch", "Lôi Tổ Côn Luân", "Dược Tổ Thanh Mộc"];
  GODS.forEach((god, index) => {
    god.name = inheritanceNames[index] || ["Kiếm Tổ Vô Danh","Đạo Tổ Trường Sinh"][index % 2];
    god.desc = god.desc.replaceAll("Tượng thần", "Bia truyền thừa").replaceAll("thần linh", "chính đạo");
  });

  recolor("murim_formation_stone", "statue", { a:"#8c877d", A:"#4b4a4b", y:"#d7bd79", p:"#8d739d" });
  recolor("murim_message_sword", "mailman", { b:"#8abbd5", B:"#426d8d", y:"#d8bd78", n:"#684c3d" });
  recolor("murim_wander_merchant", "peddler", { n:"#79543b", N:"#493127", y:"#d6b46a", g:"#647e58" });
  recolor("murim_spirit_forge", "blacksmith", { r:"#a64b38", R:"#5d2a2b", y:"#e4b95e", n:"#6b4934" });
  recolor("murim_rune_master", "enchanter", { p:"#9b82c6", P:"#4c3b6b", c:"#91dce1", y:"#e6d28c" });
  recolor("murim_spirit_spring", "spring", { c:"#8dd8d8", b:"#4e93b5", B:"#2e526f", y:"#d8d58a" });
  recolor("murim_ancestral_stone", "statue", { a:"#a7a397", A:"#5b5b5a", y:"#d9bb73", g:"#66875a" });
  recolor("murim_blood_altar", "statue", { r:"#a53b4c", R:"#54202e", y:"#d8a65d", a:"#5e5056" });
  recolor("murim_wandering_guard", "mercCaptain", { a:"#687e83", A:"#35484f", r:"#8f3b42", y:"#d8bb7a" });
  recolor("murim_relic_broker", "librarian", { d:"#44364d", D:"#211a2d", t:"#d5b879", p:"#8e6aa9" });

  // Bespoke hand-authored pixel grids for the first biome's creatures and two bosses.
  const fitPixelRows = (rows, width) => rows.map(row => {
    if (row.length > width) {
      const start = Math.floor((row.length - width) / 2);
      return row.slice(start, start + width);
    }
    const left = Math.floor((width - row.length) / 2);
    return ".".repeat(left) + row + ".".repeat(width - left - row.length);
  });
  Object.assign(SPRITES, {
    murim_demon_hound: { pal:{r:"#a9343f",R:"#64202e",o:"#f07a38",O:"#a74729",s:"#d99c78",k:"#201923",N:"#432b2c"}, rows:fitPixelRows([
      "............","...rr..rr...","..rRrrrrRr..",".rrrrrrrrrr.",".rrsskkssrr.","..rssssssr..","..rrroooorr..","...rrOOrr....","....rr..rr...","...NN....NN..","...NN....NN..","............"
    ],12) },
    murim_jiangshi: { pal:{g:"#78966a",G:"#435c48",s:"#c1b68d",k:"#20252a",r:"#a33c49",R:"#5e2734",N:"#4d4035"}, rows:fitPixelRows([
      "............","...gggggg...","..gGggggGg..","..gssgsssgg..","..gskgksggg..","...gggggg...","..rrrrrrrr..",".rRrrrrrrRr.","..rrrrrrrr..","...NN..NN...","...NN..NN...","..NN....NN.."
    ],12) },
    murim_resentful_dancer: { pal:{p:"#b18acb",P:"#624477",w:"#e6dced",l:"#b8b9d4",k:"#32243d"}, rows:fitPixelRows([
      "....pppp....","...pPppPp...","...pwwwwp...","..pwwkwwwwp.","..pwwwwwwwp.","...wwwwwww..","..llwwwwll..",".llwwwwwwwll","..llwwwwwll..","...ll...ll...","...ll...ll...","............"
    ],12) },
    murim_demonic_disciple: { pal:{r:"#a53a49",R:"#582333",s:"#d6a985",k:"#211923",N:"#49332f",a:"#77727a"}, rows:fitPixelRows([
      "...rrrrrr...","..rRrrrrRr..","..rrssssrr..","..rskssksr..","...rrrrrr...","..rrrNNrrr..",".rrNNNNNNrr.","..rNNNNNNr..","...NN..NN...","...NN..NN...","..NN....NN..","............"
    ],12) },
    murim_gu_worm: { pal:{g:"#a6c94e",G:"#557a35",y:"#e0d66d",r:"#7c3b6a",k:"#24212b"}, rows:fitPixelRows([
      "............","............","..gg........",".gGgg.......","..ggGgg.....","....ggGgg...","......ggGg..",".......ggg..","......gGg...",".....gg......","............","............"
    ],12) },
    murim_cult_deputy: { pal:{r:"#a83b4b",R:"#541c2b",a:"#767b82",A:"#3a3d49",y:"#e2bd67",s:"#d7ad8e",k:"#201923",N:"#4b302d"}, rows:fitPixelRows([
      "......rrrr......",".....rRRRrr.....","....rrrkkrrr....","....rskssksr....",".....rrrrrr.....","...aaYYYYaa......","..aarrYYrraaaa....","..aarrYYYYrraa...","...rrrNNrrr......","....NN..NN........","...NN....NN.......","...rr....rr.......","..rr......rr......","..NN......NN......","................","................"
    ],16) },
    murim_demon_god: { pal:{r:"#c23e50",R:"#671b32",o:"#ef733e",y:"#f3d16d",Y:"#ad813a",s:"#d6a17e",k:"#1d1420",N:"#40242b"}, rows:fitPixelRows([
      ".......rr.......","......rRRr......","....rrrkkrrr....","...rrskssksrr...","....rrrrrrrr....","..aaYYYYYYYYaa..",".aarrYYYYYYYYrra.","..rrrNNNNNNrrr...","..rrNNNNNNNNrr...","...NNNNNNNNNN....","..rrNNNNNNNNrr...","..rrNN....NNrr...","..rrNN....NNrr...","..NNNN....NNNN...","................","................"
    ],16) }
  });


  // Biome IV — the ancient celestial palace. Keep the legacy fourth-biome slot,
  // but replace its data in-place so floor progression and save structure remain stable.
  Object.assign(MONSTERS, {
    celestialGuard: monster("Thiên Binh", "murim_celestial_guard", "construct", 48, 10, 4, 22, [8, 14], "Vệ binh tiên cung tuần tra theo đội hình, đánh cận chiến và giữ vị trí.", { humanoid: true, dodge: 5, damageType: "light" }),
    swordWraith: monster("Kiếm Linh", "murim_sword_wraith", "spirit", 34, 11, 1, 24, [8, 15], "Kiếm ý còn sót lại tự kết thành linh thể, lướt qua hàng trước rồi chém từ xa.", { flying: true, fast: true, ranged: 4, rangedEvery: 2, dodge: 24, damageType: "light" }),
    thunderCrane: monster("Lôi Hạc", "murim_thunder_crane", "beast", 39, 11, 2, 25, [9, 16], "Linh điểu đánh dấu một đường sét trước khi lao xuống.", { flying: true, fast: true, ranged: 5, rangedEvery: 2, dodge: 26, damageType: "lightning" }),
    soulLantern: monster("Hồn Đăng", "murim_soul_lantern", "spirit", 30, 10, 0, 23, [8, 14], "Ngọn đèn hút linh lực, phóng hỏa quang và làm suy yếu mục tiêu.", { stationary: true, ranged: 5, rangedEvery: 2, burn: 2, dodge: 0, damageType: "fire" }),
    jadeGolem: monster("Ngọc Khôi Lỗi", "murim_jade_golem", "construct", 68, 10, 7, 28, [10, 18], "Khôi lỗi ngọc thạch chậm chạp, có giáp cao và tạo chấn động khi áp sát.", { slow: true, charge: true, dodge: 0, damageType: "physical" }),
    fallenImmortal: monster("Tàn Tiên", "murim_fallen_immortal", "spirit", 44, 13, 2, 30, [11, 19], "Tiên nhân sa đọa dùng kiếm khí và chú thuật để bào mòn sinh lực.", { humanoid: true, ranged: 4, rangedEvery: 2, poison: 2, dodge: 12, damageType: "shadow" }),
    heavenlySwordMarshal: monster("Thiên Kiếm Thống Lĩnh", "murim_sword_marshal", "construct", 980, 17, 7, 190, [100, 135], "Thống lĩnh cấm vệ tiên cung, điều khiển kiếm trận và triệu hồi kiếm linh.", { humanoid: true, damageType: "light", summon: ["swordWraith", "celestialGuard"], summonEvery: 7, bossTitle: "Chấp Kiếm Thiên Môn" }),
    xuanEmperor: monster("Huyền Thiên Đế", "murim_xuan_emperor", "spirit", 1550, 22, 9, 360, [180, 240], "Tiên đế bị thiên đạo phản phệ, trấn giữ cấm điện bằng lôi kiếp và vạn kiếm.", { boss: true, humanoid: true, damageType: "lightning", summon: ["swordWraith", "jadeGolem"], summonEvery: 7, enrage: true, bossTitle: "Chủ Tể Cửu Thiên" })
  });
  BIOMES[3] = {
    id: "murim_tien_cung",
    name: "Cửu Thiên Tiên Cung",
    subtitle: "Tiên điện đổ nát treo giữa tầng mây, nơi thiên đạo hóa thành xiềng xích",
    floors: ["Thiên Môn Vỡ", "Bậc Đá Vân Tiêu", "Vườn Ngọc Hoang", "Hành Lang Kiếm Ảnh", "Điện Chấp Kiếm", "Hồ Lôi Trì", "Tháp Hồn Đăng", "Cấm Viện Tàn Tiên", "Cửu Thiên Vân Đỉnh", "Đại Điện Huyền Đế"],
    monsters: ["celestialGuard", "swordWraith", "thunderCrane", "soulLantern", "jadeGolem", "fallenImmortal"],
    miniBoss: "heavenlySwordMarshal",
    boss: "xuanEmperor",
    colors: { floor:"#77758f", floor2:"#8986a5", speck:"#b9b4c9", flower:"#e7d58c", flower2:"#9cc9d2", wallTop:"#34344f", wallFace:"#5c5a78", wallLine:"#45445f", wallMoss:"#77739a", fog:"#0b0b1a", accent:"#d9d0ff" }
  };

  // Bespoke pixel-grid sprites for the complete fourth-biome roster.
  Object.assign(SPRITES, {
    murim_celestial_guard: { pal:{w:"#ded8c5",W:"#a9a8b4",b:"#597da7",B:"#344966",y:"#e5c878",k:"#202432",s:"#d7ae91"}, rows:fitPixelRows(["....wwww....","...wWWWWw...","...wkkkww...","...wskksw...","....wwww....","..bbbyybb...","..bBbyybB...","..bbbyybb...","...BB..BB...","...BB..BB...","..BB....BB..","............"],12) },
    murim_sword_wraith: { pal:{c:"#a9d7e2",C:"#568eac",b:"#5874b5",B:"#303d77",w:"#e9f5ed",k:"#202438",y:"#d9cb88"}, rows:fitPixelRows([".....cc.....","....cCCc....","...ccwwcc...","...cwkkwc...","....cccc....","...bbwwbb...","..bBBwwBBb..","...bbwwbb...","....BB......","...BB........","............","............"],12) },
    murim_thunder_crane: { pal:{w:"#eee9dc",g:"#9aa7c7",G:"#59668d",b:"#7ac6df",y:"#f2d36d",k:"#25283b"}, rows:fitPixelRows(["....ww......","...wggw.....","..wwgGww....","...wkkw.....","....wwyy....","..bbwwwwbb..",".bBbbwwbbBb.","...bbwwbb....","....ww......","...ww..ww....","..ww....ww...","............"],12) },
    murim_soul_lantern: { pal:{p:"#b68ad9",P:"#684b91",y:"#f4d77a",Y:"#b77b42",c:"#8bd7dd",k:"#292338"}, rows:fitPixelRows(["....pppp....","...pPyyPp...","..pPyyyyPp..","..pPyc yPp..".replaceAll(" ",""),"...pPyyPp...","....PYY.....","...PYYP.....","..PPccPP....","...PccP.....","....PP......","............","............"],12) },
    murim_jade_golem: { pal:{g:"#83b99c",G:"#426f68",w:"#d1e2c6",y:"#d9c47a",k:"#26353a"}, rows:fitPixelRows(["....gggg....","...gGGGGg...","..ggwkkwgg..","..gGwwwwGg..","...gggggg...","..GGGyyGGG..",".gGGGyyGGGg.","..GGGGGGGG..","...GG..GG...","...GG..GG...","..GG....GG..","............"],12) },
    murim_fallen_immortal: { pal:{p:"#a98ac1",P:"#59436f",w:"#e4d9e8",r:"#9d526c",k:"#25202f",y:"#d6bd78"}, rows:fitPixelRows(["....pppp....","...pPwwPp...","...pwwwwp...","...pwkkwp...","....pppp....","..rryyyyrr..",".rPPyyyyPPr.","..PPPPPPPP..","...PP..PP....","...PP..PP....","..PP....PP...","............"],12) },
    murim_sword_marshal: { pal:{w:"#e6e0d1",W:"#9ba8b8",b:"#5477a9",B:"#2e4267",y:"#e6c36e",k:"#202433",s:"#d9b092"}, rows:fitPixelRows(["......wwww......",".....wWWWWw.....","....wwkkkkww....","....wwskkswww...",".....wwwwww......","...bbbyyyybbb....","..bBbyyyyyybBb...","..bbbyyyyyybb....","...BBBBBBBB......","..BBB..BB..BBB....","..BB...BB...BB....","..BB...BB...BB....","................","................","................","................"],16) },
    murim_xuan_emperor: { pal:{p:"#8e76b8",P:"#493d70",w:"#e8e2f2",y:"#f2d47b",Y:"#aa8747",b:"#6b9fc5",B:"#345477",k:"#211d31"}, rows:fitPixelRows([".......pppp......","......pPPPPp.....",".....ppkkkkpp....",".....pwkkkwp.....","......ppwwpp......","...yyyyyyyyyy.....","..yYyyyyyyyyYy....",".yyYyyyyyyyyYyy...",".ppPPPPPPPPPPpp...","..PPPPPPPPPPPP....","..PPBBPPPPBBPP....","...PPBB..BBPP.....","...PP......PP.....","..PPP......PPP....","..PP........PP....","................"],16) }
  });


  // Bespoke sect portraits: replace palette-only legacy silhouettes with original
  // integer-grid designs while preserving the sprite keys consumed by class data.
  Object.assign(SPRITES, {
    murim_wudang: { pal:{w:"#e9e5d5",a:"#c9d4dd",l:"#f5f2e8",y:"#d7b968",r:"#547b9c",k:"#25202b",s:"#e9bf9c"}, rows:fitPixelRows([
      "....wwww....","...waaaaw...","...wkkkkw...","...wskksw...","....wwww....","..rrryyrrr..",".rrryyyrrr..","..rrryyrrr..","...rr..rr...","...rr..rr...","..rr....rr..","............"
    ],12) },
    murim_huashan: { pal:{n:"#583a35",l:"#e6e0d4",b:"#a83f45",B:"#6f2635",s:"#e9bf9c",y:"#e8c66f",k:"#25202b"}, rows:fitPixelRows([
      "....nnnn....","...nkkkk n...".replaceAll(" ",""),"...n sksn...".replaceAll(" ",""),"....nnnn....","..lllyylll..",".lllbbybll..","..lllyylll..","...bb..bb...","...bb..bb...","..bb....bb..","............","............"
    ],12) },
    murim_tangmen: { pal:{G:"#31583d",g:"#668b4b",w:"#d8d3c2",n:"#4c342b",s:"#e9bf9c",k:"#25202b",y:"#d4b56d"}, rows:fitPixelRows([
      "....GGGG....","...GkkkkG...","...GskksG...","....GGGG....","..ggwwwwgg..",".gggwwyyggg.", "..ggwwwwgg..","...nn..nn...","..nng..gnn..","..nn....nn..","............","............"
    ],12) },
    murim_mogiao: { pal:{P:"#4b1728",p:"#9d263f",G:"#6b2438",g:"#d34b52",s:"#e9bf9c",y:"#d8a45c",k:"#25202b"}, rows:fitPixelRows([
      "....PPPP....","...PkkkkP...","...PskksP...","....PPPP....","..GGGyyGGG..",".GgGyyyGgG..","..GGGyyGGG..","...PP..PP...","...PP..PP...","..PP....PP..","............","............"
    ],12) },
    murim_shaolin: { pal:{r:"#b88a43",o:"#d5b45f",Y:"#80602f",s:"#e9bf9c",n:"#725039",a:"#9d9b91",k:"#25202b"}, rows:fitPixelRows([
      "....rrrr....","...rkkkkr...","...rskksr...","....rrrr....","..aaYYYYaa..",".aaoYYYYoa..","..aaYYYYaa..","...YY..YY...","...YY..YY...","..YY....YY..","............","............"
    ],12) },
    murim_baikiem: { pal:{b:"#9aa7dc",B:"#46518e",y:"#e8dc9a",w:"#f1eadc",s:"#e9bf9c",n:"#53413c",k:"#25202b"}, rows:fitPixelRows([
      "....bbbb....","...bBkkBb...","...bwkkwb...","....bbbb....","..BBByyBBB..",".BwwByyBwwB.","..BBByyBBB..","...BB..BB...","..BByyBB....","...BB..BB...","............","............"
    ],12) },
    murim_kunlun: { pal:{o:"#7b9bc4",a:"#d2e2f0",w:"#e9f5ff",r:"#456eb0",s:"#e9bf9c",n:"#564239",k:"#25202b"}, rows:fitPixelRows([
      "....oooo....","...oakkka...","...owskwo...","....oooo....","..rrrwwrrr..",".rRrwwwwrRr.","..rrrwwrrr..","...rr..rr...","...rr..rr...","..rr....rr..","............","............"
    ],12) },
    murim_emei: { pal:{d:"#496d62",D:"#243c3b",r:"#a9d4b4",l:"#f0e9d6",s:"#e9bf9c",k:"#25202b",y:"#d8c48d"}, rows:fitPixelRows([
      "....dddd....","...dDkkDd...","...dskksd...","....dddd....","..rrryyrrr..",".rllryyrllr.","..rrryyrrr..","...DD..DD...","...DD..DD...","..DD....DD..","............","............"
    ],12) }
  });

})();