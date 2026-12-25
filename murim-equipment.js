/* Murim weapon-slot migration. Loaded after gear.js and before RPGSystems. */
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
  const palette = {
    steel:["#b8c6ce","#596c79","#f0f4df"], jade:["#72b99b","#315e50","#d4f0bb"],
    blood:["#b33d4d","#542334","#f3b36f"], gold:["#d5ad56","#76512c","#fff0a6"],
    frost:["#8fc9e7","#3e628c","#e6fbff"], violet:["#a68bd0","#51416f","#eee0ff"],
    wood:["#a77a4b","#563b2b","#e0bd7b"], dark:["#686174","#30283d","#d0b7df"]
  };
  const weapons = [
    ["murim-w-long","common","Thái Cực Trường Kiếm","sword","steel",{atk:1},"Võ Đang · kiếm khí cân bằng"],
    ["murim-w-short","common","Đoản Kiếm","shortsword","steel",{atk:1,crit:1},"Rút kiếm nhanh, hợp lối đánh linh hoạt"],
    ["murim-w-great","common","Trọng Kiếm","greatsword","steel",{atk:3,dodge:-1},"Lưỡi nặng, thiên về phá giáp"],
    ["murim-w-dual","common","Song Kiếm Hoa Sơn","dualblade","jade",{atk:2,crit:1},"Hoa Sơn · liên chiêu"],
    ["murim-w-ancient","common","Cổ Kiếm","ancientsword","gold",{atk:2,maxMana:2},"Kiếm cổ khắc văn tự"],
    ["murim-w-broad","common","Kiếm Bản Rộng","broadblade","steel",{atk:2,def:1},"Lưỡi rộng thiên về đỡ gạt"],
    ["murim-w-soft","common","Nga Mi Nhuyễn Kiếm","softsword","jade",{atk:1,dodge:2},"Nga Mi · thân pháp"],
    ["murim-w-flying","common","Phi Kiếm Bách Kiếm","flyingblade","frost",{atk:1,skillDamage:0.02},"Bách Kiếm · ngự kiếm"],
    ["murim-w-saber","common","Huyết Đao","saber","blood",{atk:2},"Ma Giáo · huyết khí"],
    ["murim-w-greatsaber","common","Đại Đao","greatsaber","blood",{atk:3,dodge:-1},"Đao nặng, lực chém mạnh"],
    ["murim-w-dualsaber","common","Song Đao","dualsaber","blood",{atk:2,crit:1},"Song đao áp sát liên tục"],
    ["murim-w-horsecleaver","common","Trảm Mã Đao","horsecleaver","steel",{atk:3,def:1},"Đao dài chuyên phá thế xung phong"],
    ["murim-w-spear","common","Trường Thương","spear","wood",{atk:2,def:1},"Côn Luân · giữ khoảng cách"],
    ["murim-w-firelance","common","Lôi Hỏa Thương","firelance","violet",{atk:2,lightningDamage:0.03},"Mũi thương dẫn lôi hỏa"],
    ["murim-w-halberd","common","Phương Thiên Họa Kích","halberd","gold",{atk:3,crit:1},"Kích dài quét rộng"],
    ["murim-w-shortspear","common","Đoản Thương","shortspear","wood",{atk:2,dodge:1},"Thương ngắn linh hoạt"],
    ["murim-w-ironstaff","common","Thiết Côn","ironstaff","wood",{atk:2,def:1},"Thiếu Lâm · côn pháp chắc nịch"],
    ["murim-w-longstaff","common","Trường Côn","longstaff","wood",{atk:2,dodge:1},"Trường côn thiên về kiểm soát"],
    ["murim-w-qimei","common","Tề Mi Côn","qimeistaff","wood",{atk:2,crit:1},"Côn pháp liên hoàn"],
    ["murim-w-monk","common","Thiền Trượng","monkstaff","gold",{atk:1,def:2},"Thiếu Lâm · hộ thể"],
    ["murim-w-ironfan","uncommon","Thiết Phiến","ironfan","steel",{atk:2,crit:2},"Phiến thép giấu lưỡi"],
    ["murim-w-jadefan","uncommon","Ngọc Phiến","jadefan","jade",{atk:2,skillDamage:0.05},"Phiến ngọc dẫn khí"],
    ["murim-w-needle","uncommon","Độc Châm","needle","jade",{atk:2,poisonChance:0.05},"Đường Môn · kim châm tẩm độc"],
    ["murim-w-dart","uncommon","Phi Tiêu","dart","steel",{atk:2,crit:2},"Ám khí hình thoi"],
    ["murim-w-sleeve","uncommon","Tụ Tiễn","sleevearrow","dark",{atk:2,crit:3},"Mũi tên giấu trong tay áo"],
    ["murim-w-crossbow","uncommon","Liên Nỏ Đường Môn","repeatingcrossbow","wood",{atk:2,crit:2},"Đường Môn · ám khí tầm xa"],
    ["murim-w-poison-dart","uncommon","Độc Tiêu Bích Lân","poisondart","jade",{atk:2,poisonChance:0.1},"Ám khí có độc tính cao"],
    ["murim-w-coin","uncommon","Kim Tiền Tiêu","coinblade","gold",{atk:2,crit:3},"Tiền tiêu sắc cạnh"],
    ["murim-w-throwing","uncommon","Phi Đao","throwingknife","steel",{atk:2,crit:2},"Đao nhỏ dùng ném"],
    ["murim-w-rings","uncommon","Song Hoàn Nguyệt Luân","twinrings","steel",{atk:2,dodge:3},"Song hoàn xoay chuyển liên tục"],
    ["murim-w-whip","rare","Nhuyễn Tiên","whip","violet",{atk:3,crit:2},"Roi mềm đánh theo cung"],
    ["murim-w-chain","rare","Xích Sắt","chain","dark",{atk:3,def:1},"Xích sắt kéo và khóa mục tiêu"],
    ["murim-w-hook","rare","Câu Liêm","hookblade","steel",{atk:3,crit:2},"Lưỡi câu kéo lệch thế đứng"],
    ["murim-w-claw","rare","Thiết Trảo","claw","blood",{atk:3,crit:3},"Trảo thép cận chiến"],
    ["murim-w-gauntlet","rare","Hộ Thủ Quyền Sáo","gauntlet","gold",{atk:3,def:2},"Quyền sáo gia cố đòn cận chiến"],
    ["murim-w-bronze-hammer","rare","Đồng Chùy","hammer","gold",{atk:4,def:1},"Chùy đồng nặng, phá giáp"],
    ["murim-w-meteor","legend","Lưu Tinh Chùy","meteorhammer","gold",{atk:6,crit:3},"Chùy xích tạo lực đánh bùng nổ"],
    ["murim-w-ninewhip","legend","Cửu Tiết Tiên","ninewhip","violet",{atk:5,dodge:4},"Roi chín khúc biến hóa khó lường"],
    ["murim-w-swordarray","legend","Kiếm Trận Phù Khí","swordtalisman","frost",{atk:4,skillDamage:0.12,maxMana:5},"Phù khí điều khiển kiếm trận"],
    ["murim-w-lifesword","mythic","Linh Kiếm Bản Mệnh","lifesword","gold",{atk:8,skillDamage:0.15,crit:4},"Bản mệnh linh kiếm cộng hưởng với tâm pháp"]
  ];
  GEAR_STAT_LABELS.lightningDamage = "sát thương lôi";
  const counts = {common:0,uncommon:0,rare:0,legend:0,mythic:0};
  for (const [id,rarity,name,model,tone,stats,special] of weapons) {
    counts[rarity]++;
    GEAR_ITEMS.push({
      id, slot:"weapon", rarity, name, model, colors:palette[tone], stats,
      description:Object.entries(stats).map(([key,value])=>`${value>0?"+":""}${value} ${GEAR_STAT_LABELS[key]||key}`).join(" · ") + ` · ${special}`,
      weaponType:model, special, craftedOnly:false
    });
  }
  if (weapons.length !== 40 || counts.common !== 20 || counts.uncommon !== 10 ||
      counts.rare !== 6 || counts.legend !== 3 || counts.mythic !== 1) {
    throw new Error(`Murim weapon distribution mismatch: ${JSON.stringify(counts)}`);
  }
})();
