/* Murim weapon-slot migration. Loaded immediately after gear.js. */
(() => {
  if (!GEAR_SLOTS.some(slot => slot.id === "weapon")) {
    GEAR_SLOTS.push({ id: "weapon", name: "Vũ khí", models: [
      "sword","shortsword","greatsword","dualblade","ancientsword","broadblade","softsword","flyingblade",
      "saber","greatsaber","dualsaber","horsecleaver","spear","firelance","halberd","shortspear",
      "ironstaff","longstaff","qimeistaff","monkstaff","ironfan","jadefan","needle","dart",
      "sleevearrow","repeatingcrossbow","poisondart","coinblade","throwingknife","twinrings","whip",
      "chain","hookblade","claw","gauntlet","hammer","meteorhammer","ninewhip","swordtalisman","lifesword"
    ] });
  }

  const colors = {
    steel:["#b8c6ce","#596c79","#f0f4df"], jade:["#72b99b","#315e50","#d4f0bb"],
    blood:["#b33d4d","#542334","#f3b36f"], gold:["#d5ad56","#76512c","#fff0a6"],
    frost:["#8fc9e7","#3e628c","#e6fbff"], violet:["#a68bd0","#51416f","#eee0ff"],
    wood:["#a77a4b","#563b2b","#e0bd7b"], dark:["#686174","#30283d","#d0b7df"]
  };
  const defs = [
    ["kiem-thai-cuc","weapon","common","Thái Cực Kiếm","sword","steel",{atk:1},"Võ Đang · kiếm khí cân bằng"],
    ["kiem-hoa-son","weapon","common","Hoa Sơn Kiếm","sword","jade",{atk:1,crit:1},"Hoa Sơn · liên chiêu"],
    ["lien-no-tang-mon","weapon","common","Liên Nỏ Đường Môn","repeatingcrossbow","wood",{atk:1,crit:1},"Đường Môn · ám khí tầm xa"],
    ["huyet-dao","weapon","common","Huyết Đao","saber","blood",{atk:2},"Ma Giáo · huyết khí"],
    ["thien-con","weapon","common","Thiền Côn","monkstaff","wood",{atk:1,def:1},"Thiếu Lâm · hộ thể"],
    ["phi-kiem-bach-kiem","weapon","common","Phi Kiếm Sơ Cấp","flyingblade","frost",{atk:1,skillDamage:0.02},"Bách Kiếm · ngự kiếm"],
    ["loi-thuong-con-luan","weapon","common","Lôi Thương","spear","violet",{atk:2},"Côn Luân · lôi pháp"],
    ["kiem-nga-mi","weapon","common","Nga Mi Kiếm","softsword","jade",{atk:1,dodge:1},"Nga Mi · thân pháp"],
    ["doan-kiem","weapon","common","Đoản Kiếm","shortsword","steel",{atk:1,crit:1},"Kiếm ngắn, tốc độ rút kiếm cao"],
    ["trong-kiem","weapon","common","Trọng Kiếm","greatsword","steel",{atk:3,dodge:-1},"Sức nặng đổi lấy lực phá giáp"],
    ["song-kiem","weapon","common","Song Kiếm","dualblade","frost",{atk:2,crit:1},"Hai lưỡi kiếm đánh nối tiếp"],
    ["co-kiem","weapon","common","Cổ Kiếm","ancientsword","gold",{atk:2,maxMana:2},"Kiếm cổ khắc văn tự"],
    ["kiem-ban-rong","weapon","common","Kiếm Bản Rộng","broadblade","steel",{atk:2,def:1},"Lưỡi rộng thiên về đỡ gạt"],
    ["kiem-mem","weapon","common","Nhuyễn Kiếm","softsword","jade",{atk:1,dodge:2},"Kiếm dẻo biến hóa quỹ đạo"],
    ["don-dao","weapon","common","Đơn Đao","saber","blood",{atk:2},"Đao pháp trực diện"],
    ["song-dao","weapon","common","Song Đao","dualsaber","blood",{atk:2,crit:1},"Song đao áp sát liên tục"],
    ["doan-thuong","weapon","common","Đoản Thương","shortspear","wood",{atk:2},"Thương ngắn linh hoạt"],
    ["thiet-con","weapon","common","Thiết Côn","ironstaff","wood",{atk:2,def:1},"Côn sắt nặng, thế đánh chắc"],
    ["thiet-phien","weapon","common","Thiết Phiến","ironfan","steel",{atk:1,crit:2},"Phiến thép giấu lưỡi"],
    ["phi-dao","weapon","common","Phi Đao","throwingknife","steel",{atk:1,crit:2},"Đao nhỏ dùng ném"],
    ["truong-kiem","weapon","uncommon","Trường Kiếm Thanh Phong","sword","jade",{atk:3,crit:2},"Kiếm dài cân bằng, tăng sát thương chí mạng"],
    ["dai-dao","weapon","uncommon","Đại Đao Trảm Phong","greatsaber","blood",{atk:4,dodge:-1},"Đại đao có lực chém mạnh"],
    ["trang-thuong","weapon","uncommon","Trường Thương Phá Trận","spear","wood",{atk:3,def:1},"Thương dài giữ khoảng cách"],
    ["hoa-tiem-thuong","weapon","uncommon","Hỏa Tiêm Thương","firelance","blood",{atk:3,fireDamage:0.05},"Mũi thương mang hỏa kình"],
    ["phuong-thien-hoa-kich","weapon","uncommon","Phương Thiên Họa Kích","halberd","gold",{atk:4,crit:1},"Kích dài quét rộng"],
    ["te-mi-con","weapon","uncommon","Tề Mi Côn","qimeistaff","wood",{atk:3,def:1},"Côn pháp liên hoàn"],
    ["truong-con","weapon","uncommon","Trường Côn","longstaff","wood",{atk:3,dodge:1},"Trường côn thiên về kiểm soát"],
    ["ngoc-phien","weapon","uncommon","Ngọc Phiến","jadefan","jade",{atk:2,skillDamage:0.05},"Phiến ngọc dẫn khí"],
    ["doc-cham","weapon","uncommon","Độc Châm","needle","jade",{atk:2,poisonChance:0.05},"Kim châm tẩm độc"],
    ["phi-tieu","weapon","uncommon","Phi Tiêu","dart","steel",{atk:2,crit:2},"Ám khí hình thoi"],
    ["tu-tien","weapon","rare","Tụ Tiễn","sleevearrow","dark",{atk:3,crit:3},"Mũi tên giấu trong tay áo"],
    ["doc-tieu","weapon","rare","Độc Tiêu Bích Lân","poisondart","jade",{atk:3,poisonChance:0.1},"Ám khí có độc tính cao"],
    ["kim-tien-tieu","weapon","rare","Kim Tiền Tiêu","coinblade","gold",{atk:3,crit:3},"Tiền tiêu sắc cạnh"],
    ["song-hoan","weapon","rare","Song Hoàn Nguyệt Luân","twinrings","steel",{atk:3,dodge:3},"Song hoàn xoay chuyển liên tục"],
    ["nhuyen-tien","weapon","rare","Nhuyễn Tiên","whip","violet",{atk:3,crit:2},"Roi mềm đánh theo cung"],
    ["xich-sat","weapon","rare","Xích Sắt Phá Giáp","chain","dark",{atk:4,def:1},"Xích sắt kéo và khóa mục tiêu"],
    ["thiet-tr ao","weapon","rare","Thiết Trảo","claw","blood",{atk:4,crit:2},"Trảo thép cận chiến"],
    ["luu-tinh-chuy","weapon","legend","Lưu Tinh Chùy","meteorhammer","gold",{atk:6,crit:3},"Chùy xích tạo lực đánh bùng nổ"],
    ["cuu-tiet-tien","weapon","legend","Cửu Tiết Tiên","ninewhip","violet",{atk:5,dodge:4},"Roi chín khúc biến hóa khó lường"],
    ["kiem-tran-phu-khi","weapon","legend","Kiếm Trận Phù Khí","swordtalisman","frost",{atk:4,skillDamage:0.12,maxMana:5},"Phù khí điều khiển kiếm trận"],
    ["linh-kiem-ban-menh","weapon","mythic","Linh Kiếm Bản Mệnh","lifesword","gold",{atk:8,skillDamage:0.15,crit:4},"Bản mệnh linh kiếm cộng hưởng với tâm pháp"]
  ];
  const counts = { common:0, uncommon:0, rare:0, legend:0, mythic:0 };
  for (const [id,slot,rarity,name,model,palette,stats,special] of defs) {
    counts[rarity]++;
    GEAR_ITEMS.push({
      id, slot, rarity, name, model, colors: colors[palette], stats,
      description: Object.entries(stats).map(([key,value]) => `${value>0?"+":""}${value} ${GEAR_STAT_LABELS[key] || key}`).join(" · "),
      weaponType: model, special, craftedOnly: false
    });
  }
  if (defs.length !== 40 || counts.common !== 20 || counts.uncommon !== 10 ||
      counts.rare !== 6 || counts.legend !== 3 || counts.mythic !== 1) {
    throw new Error(`Murim weapon distribution mismatch: ${JSON.stringify(counts)}`);
  }
  Object.assign(GEAR_STAT_LABELS, { bossDamage:"sát thương boss", lightningDamage:"sát thương lôi", poisonChance:"tỉ lệ gây độc" });
  Object.assign(RPGSystems?.ENCHANTABLE_STATS || {}, {
    weapon: ["atk","crit","skillDamage","poisonChance","fireDamage","lightningDamage","dodge"]
  });
})();
