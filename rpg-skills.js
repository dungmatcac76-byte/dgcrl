(function (root) {
  const BRANCH_EFFECTS = {
    str: { id: "power", name: "Cường Hóa Kỹ Năng", text: "+12% sát thương kỹ năng", stat: "skillDamage", value: 0.12, type: "percentage" },
    agi: { id: "tempo", name: "Nhịp Độ Tác Chiến", text: "Giảm 1 lượt hồi chiêu", stat: "cooldownReduction", value: 1, type: "flat" },
    int: { id: "control", name: "Khống Chế Tinh Thông", text: "+1 lượt hiệu ứng khống chế", stat: "statusDuration", value: 1, type: "flat" },
    def: { id: "ward", name: "Phản Chấn Phòng Ngự", text: "Nhận 2 khiên trong 2 lượt sau khi dùng kỹ năng", stat: "skillWard", value: 2, type: "special" },
    luck: { id: "fortune", name: "Đòn Đánh May Mắn", text: "+8% chí mạng kỹ năng", stat: "skillCrit", value: 8, type: "special" }
  };
  const CLASS_FLAVOR = {
    mace: ["Chấn Động", "Vung Chùy", "Chùy Trí Tuệ", "Thế Thủ Chắc Chắn", "May Mắn Địa Chấn"],
    swordsman: ["Kiếm Phong", "Liên Kích", "Kiếm Ý", "Thế Kiếm Hộ Thân", "Đường Kiếm Định Mệnh"],
    archer: ["Tên Xuyên Giáp", "Bắn Bồi", "Mắt Ưng", "Ẩn Nấp Tác Chiến", "Mũi Tên Tầm Bảo"],
    mage: ["Hỏa Cầu Nén", "Niệm Chú Tức Thì", "Băng Phong", "Kết Giới Nguyên Tố", "Chí Mạng Ma Thuật"],
    witch: ["Độc Huyết Lan Tràn", "Lướt Qua Bóng Tối", "Độc Kinh Cổ", "Màn Đêm Che Chở", "Vận Độc Khó Lường"],
    crusader: ["Phán Xét Thiêu Đốt", "Xung Phong Chính Nghĩa", "Thánh Quang Kéo Dài", "Khiên Vĩnh Cửu", "Bàn Tay Quan Phòng"],
    berserker: ["Cuồng Nộ Bùng Nổ", "Nhảy Bổ Tàn Khốc", "Máu Nóng Bất Tận", "Chịu Đòn Điên Cuồng", "Cú Chém Định Mệnh"],
    assassin: ["Ám Sát Tuyệt Mệnh", "Liên Kích Vô Hình", "Ảnh Đao Tĩnh Mịch", "Bóng Ma Phản Đòn", "Nhát Dao Định Mệnh"]
  };

  function nodeFor(classId, branch, rank) {
    const effect = BRANCH_EFFECTS[branch];
    if (!effect || rank < 2) return null;
    const flavor = CLASS_FLAVOR[classId]?.[["str", "agi", "int", "def", "luck"].indexOf(branch)] || effect.name;
    return { id: `${classId}-${branch}-2`, name: flavor, branch, rank: 2, ...effect };
  }

  function activeUpgrades(classId, ranks) {
    return Object.entries(ranks || {}).map(([branch, rank]) => nodeFor(classId, branch, rank)).filter(Boolean);
  }

  function skillModifiers(classId, skillIndex, ranks) {
    const upgrades = activeUpgrades(classId, ranks);
    const modifiers = [];
    for (const upgrade of upgrades) {
      if (upgrade.stat === "skillDamage") modifiers.push({ id: upgrade.id, stat: "skillDamage", type: "percentage", value: upgrade.value });
      if (upgrade.stat === "cooldownReduction") modifiers.push({ id: upgrade.id, stat: "cooldownReduction", type: "flat", value: upgrade.value });
      if (upgrade.stat === "statusDuration") modifiers.push({ id: upgrade.id, stat: "statusDuration", type: "flat", value: upgrade.value });
      if (upgrade.stat === "skillCrit") modifiers.push({ id: upgrade.id, stat: "skillCrit", type: "flat", value: upgrade.value });
    }
    return modifiers;
  }

  function respecCost(ranks) {
    const spent = Object.values(ranks || {}).reduce((sum, rank) => sum + rank, 0);
    return spent ? 30 + spent * 20 : 0;
  }

  root.RPGSkills = Object.freeze({ BRANCH_EFFECTS, CLASS_FLAVOR, nodeFor, activeUpgrades, skillModifiers, respecCost });
})(globalThis);
