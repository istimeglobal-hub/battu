// -*- coding: utf-8 -*-
/**
 * Bảng dữ liệu Bát Tự chuẩn
 */

// ── Thiên Can ────────────────────────────────────────────────
export const GAN = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
export const GAN_WX: Record<string, string> = {
  "甲":"木","乙":"木","丙":"火","丁":"火","戊":"土",
  "己":"土","庚":"金","辛":"金","壬":"水","癸":"水"
};
export const GAN_YY: Record<string, number> = {
  "甲":1,"乙":0,"丙":1,"丁":0,"戊":1,
  "己":0,"庚":1,"辛":0,"壬":1,"癸":0
};
export const GAN_VI: Record<string, string> = {
  "甲":"Giáp","乙":"Ất","丙":"Bính","丁":"Đinh",
  "戊":"Mậu","己":"Kỷ","庚":"Canh","辛":"Tân","壬":"Nhâm","癸":"Quý"
};

// ── Địa Chi ──────────────────────────────────────────────────
export const ZHI = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
export const ZHI_WX: Record<string, string> = {
  "子":"水","丑":"土","寅":"木","卯":"木","辰":"土","巳":"火",
  "午":"火","未":"土","申":"金","酉":"金","戌":"土","亥":"水"
};
export const ZHI_YY: Record<string, number> = {
  "子":1,"丑":0,"寅":1,"卯":0,"辰":1,"巳":0,
  "午":1,"未":0,"申":1,"酉":0,"戌":1,"亥":0
};
export const ZHI_VI: Record<string, string> = {
  "子":"Tý","丑":"Sửu","寅":"Dần","卯":"Mão","辰":"Thìn",
  "巳":"Tỵ","午":"Ngọ","未":"Mùi","申":"Thân","酉":"Dậu",
  "戌":"Tuất","亥":"Hợi"
};

// ── Ngũ Hành ─────────────────────────────────────────────────
export const WX_VI: Record<string, string> = {"木":"Mộc","火":"Hỏa","土":"Thổ","金":"Kim","水":"Thủy"};
export const WX_SHENG: Record<string, string> = {"木":"火","火":"土","土":"金","金":"水","水":"木"};
export const WX_KE: Record<string, string>    = {"木":"土","土":"水","水":"火","火":"金","金":"木"};

// ── Địa Chi Tàng Can ─────────────────────────────────────────
export const ZHI_CANG: Record<string, [string, number][]> = {
  "子": [["癸", 10]],
  "丑": [["己", 6], ["癸", 3], ["辛", 1]],
  "寅": [["甲", 6], ["丙", 3], ["戊", 1]],
  "卯": [["乙", 10]],
  "辰": [["戊", 6], ["乙", 3], ["癸", 1]],
  "巳": [["丙", 6], ["庚", 3], ["戊", 1]],
  "午": [["丁", 7], ["己", 3]],
  "未": [["己", 6], ["丁", 3], ["乙", 1]],
  "申": [["庚", 6], ["壬", 3], ["戊", 1]],
  "酉": [["辛", 10]],
  "戌": [["戊", 6], ["辛", 3], ["丁", 1]],
  "亥": [["壬", 7], ["甲", 3]],
};

// ── Thập Nhị Trường Sinh ─────────────────────────────────────
export const CHANG_SHENG_ORDER = ["长生","沐浴","冠带","临官","帝旺","衰","病","死","墓","绝","胎","养"];
export const CS_VI: Record<string, string> = {
  "长生":"Trường Sinh","沐浴":"Mộc Dục","冠带":"Quan Đới",
  "临官":"Lâm Quan","帝旺":"Đế Vượng","衰":"Suy",
  "病":"Bệnh","死":"Tử","墓":"Mộ","绝":"Tuyệt","胎":"Thai","养":"Dưỡng"
};
export const CS_SCORE: Record<string, number> = {
  "长生":4,"沐浴":1,"冠带":2,"临官":5,"帝旺":6,
  "衰":2,"病":1,"死":0,"墓":1,"绝":0,"胎":0,"养":1
};

export function getChangsheng(can: string, zhi: string) {
  const wx = GAN_WX[can];
  const yang = GAN_YY[can];
  let start: string;
  if (yang) {
    const starts: Record<string, string> = {"木":"亥","火":"寅","土":"寅","金":"巳","水":"申"};
    start = starts[wx];
    const step = (ZHI.indexOf(zhi) - ZHI.indexOf(start) + 12) % 12;
    return CHANG_SHENG_ORDER[step];
  } else {
    const starts: Record<string, string> = {"木":"午","火":"酉","土":"酉","金":"子","水":"卯"};
    start = starts[wx];
    const step = (ZHI.indexOf(start) - ZHI.indexOf(zhi) + 12) % 12;
    return CHANG_SHENG_ORDER[step];
  }
}

// ── Thập Thần ────────────────────────────────────────────────
export const SHISHEN_VI: Record<string, string> = {
  "比肩":"Tỷ Kiên","劫财":"Kiếp Tài",
  "食神":"Thực Thần","伤官":"Thương Quan",
  "正财":"Chính Tài","偏财":"Thiên Tài",
  "正官":"Chính Quan","七杀":"Thất Sát",
  "正印":"Chính Ấn","偏印":"Thiên Ấn",
};

export function getShishen(rizhuCan: string, targetCan: string) {
  const rzWx = GAN_WX[rizhuCan];
  const rzYy = GAN_YY[rizhuCan];
  const tgWx = GAN_WX[targetCan];
  const tgYy = GAN_YY[targetCan];
  const sameYy = (rzYy === tgYy);

  if (rzWx === tgWx) return sameYy ? "比肩" : "劫财";
  if (WX_SHENG[tgWx] === rzWx) return sameYy ? "偏印" : "正印";
  if (WX_SHENG[rzWx] === tgWx) return sameYy ? "食神" : "伤官";
  if (WX_KE[rzWx] === tgWx) return sameYy ? "偏财" : "正财";
  if (WX_KE[tgWx] === rzWx) return sameYy ? "七杀" : "正官";
  return "?";
}

// ── Điều Hậu Dụng Thần ──────────────────────────────────────
export const TIAOHOU: Record<string, string[]> = {
  "甲寅":["丙","癸"], "甲卯":["庚","丙","丁"], "甲辰":["庚","丁","壬"], "甲巳":["癸","丁","庚"],
  "甲午":["癸","丁","庚"], "甲未":["癸","丁","庚"], "甲申":["庚","丁","壬"], "甲酉":["庚","丁","丙"],
  "甲戌":["庚","甲","丁","壬"], "甲亥":["庚","丁","丙","戊"], "甲子":["丁","庚","丙"], "甲丑":["丁","庚","丙"],

  "乙寅":["丙","癸"], "乙卯":["丙","癸"], "乙辰":["癸","丙","戊"], "乙巳":["癸"],
  "乙午":["癸","丙"], "乙未":["癸","丙","丁"], "乙申":["丙","癸","己"], "乙酉":["癸","丙","丁"],
  "乙戌":["癸","辛","甲"], "乙亥":["丙","戊"], "乙子":["丙"], "乙丑":["丙"],

  "丙寅":["壬","庚"], "丙卯":["壬","己"], "丙辰":["壬","甲"], "丙巳":["壬","庚","癸"],
  "丙午":["壬","庚"], "丙未":["壬","庚"], "丙申":["壬","戊"], "丙酉":["壬","癸"],
  "丙戌":["甲","壬"], "丙亥":["甲","戊","庚","壬"], "丙子":["壬","戊","己"], "丙丑":["壬","甲"],

  "丁寅":["甲","庚"], "丁卯":["甲","庚"], "丁辰":["甲","庚"], "丁巳":["甲","庚"],
  "丁午":["壬","庚","癸"], "丁未":["甲","壬","庚"], "丁申":["甲","庚","丙","戊"], "丁酉":["甲","庚","丙","戊"],
  "丁戌":["甲","庚","戊"], "丁亥":["甲","庚"], "丁子":["甲","庚"], "丁丑":["甲","庚"],

  "戊寅":["丙","甲","癸"], "戊卯":["丙","甲","癸"], "戊辰":["甲","丙","癸"], "戊巳":["甲","丙","癸"],
  "戊午":["壬","甲","丙"], "戊未":["癸","丙","甲"], "戊申":["丙","甲","癸"], "戊酉":["丙","癸"],
  "戊戌":["甲","丙","癸"], "戊亥":["甲","丙"], "戊子":["丙","甲"], "戊丑":["丙","甲"],

  "己寅":["丙","庚","甲"], "己卯":["甲","癸","丙"], "己辰":["丙","癸","甲"], "己巳":["癸","丙"],
  "己午":["癸","丙"], "己未":["癸","丙"], "己申":["丙","癸"], "己酉":["丙","癸"],
  "己戌":["甲","丙","癸"], "己亥":["丙","甲","戊"], "己子":["丙","甲","戊"], "己丑":["丙","甲","戊"],

  "庚寅":["丙","甲","戊","丁"], "庚卯":["丁","甲","丙"], "庚辰":["甲","丁","壬","癸"], "庚巳":["壬","戊","丙","丁"],
  "庚午":["壬","癸"], "庚未":["丁","甲"], "庚申":["丁","甲"], "庚酉":["丁","甲","丙"],
  "庚戌":["甲","壬"], "庚亥":["丁","丙"], "庚子":["丁","丙","甲"], "庚丑":["丙","丁","甲"],

  "辛寅":["己","壬","庚"], "辛卯":["壬","甲"], "辛辰":["壬","甲"], "辛巳":["壬","甲","癸"],
  "辛午":["壬","己","癸"], "辛未":["壬","庚","甲"], "辛申":["壬","甲","戊"], "辛酉":["壬","甲"],
  "辛戌":["壬","甲"], "辛亥":["壬","丙"], "辛子":["丙","壬","戊"], "辛丑":["丙","壬","戊"],

  "壬寅":["庚","丙","戊"], "壬卯":["戊","辛","庚"], "壬辰":["甲","庚"], "壬巳":["壬","辛","庚","癸"],
  "壬午":["癸","辛","庚"], "壬未":["辛","甲"], "壬申":["戊","丁"], "壬酉":["甲","庚"],
  "壬戌":["甲","丙"], "壬亥":["戊","丙","庚"], "壬子":["戊","丙"], "壬丑":["丙","丁","甲"],

  "癸寅":["辛","丙"], "癸卯":["庚","辛"], "癸辰":["丙","辛","甲"], "癸巳":["辛","庚","壬"],
  "癸午":["庚","壬","辛"], "癸未":["庚","辛","壬"], "癸申":["丁","甲"], "癸酉":["辛","丙"],
  "癸戌":["辛","甲","壬"], "癸亥":["庚","辛","戊","丁"], "癸子":["丙","辛"], "癸丑":["丙","丁"],
};

// ── Thần Sát ─────────────────────────────────────────────────
export const YIMA: Record<string, string> = {
  "申":"寅","子":"寅","辰":"寅","寅":"申","午":"申","戌":"申",
  "亥":"巳","卯":"巳","未":"巳","巳":"亥","酉":"亥","丑":"亥"
};
export const TAOHUA: Record<string, string> = {
  "申":"酉","子":"酉","辰":"酉","亥":"子","卯":"子","未":"子",
  "寅":"卯","午":"卯","戌":"卯","巳":"午","酉":"午","丑":"午"
};
export const TIANYI: Record<string, string[]> = {
  "甲":["丑","未"],"乙":["子","申"],"丙":["亥","酉"],
  "丁":["亥","酉"],"戊":["丑","未"],"己":["子","申"],
  "庚":["丑","未"],"辛":["寅","午"],"壬":["卯","巳"],"癸":["卯","巳"]
};
export const WENCHANG: Record<string, string> = {
  "甲":"巳","乙":"午","丙":"申","丁":"酉","戊":"申",
  "己":"酉","庚":"亥","辛":"子","壬":"寅","癸":"卯"
};

// ── Địa Chi Quan Hệ ──────────────────────────────────────────
export const ZHI_CHONG: Record<string, string> = {
  "子":"午","午":"子","丑":"未","未":"丑","寅":"申","申":"寅",
  "卯":"酉","酉":"卯","辰":"戌","戌":"辰","巳":"亥","亥":"巳"
};
export const ZHI_LIUHE: Record<string, string> = {
  "子":"丑","丑":"子","寅":"亥","亥":"寅","卯":"戌","戌":"卯",
  "辰":"酉","酉":"辰","巳":"申","申":"巳","午":"未","未":"午"
};
export const ZHI_SANHE: [Set<string>, string][] = [
  [new Set(["申","子","辰"]), "水"], [new Set(["亥","卯","未"]), "木"],
  [new Set(["寅","午","戌"]), "火"], [new Set(["巳","酉","丑"]), "金"]
];
export const ZHI_SANHUI: [Set<string>, string][] = [
  [new Set(["寅","卯","辰"]), "木"], [new Set(["巳","午","未"]), "火"],
  [new Set(["申","酉","戌"]), "金"], [new Set(["亥","子","丑"]), "水"]
];
export const ZHI_XING: (Set<string> | string)[] = [
  new Set(["寅","巳","申"]),
  new Set(["丑","戌","未"]),
  new Set(["子","卯"]),
  "辰","午","酉","亥"
];
export const ZHI_HAI: Record<string, string> = {
  "子":"未","未":"子","丑":"午","午":"丑","寅":"巳","巳":"寅",
  "卯":"辰","辰":"卯","申":"亥","亥":"申","酉":"戌","戌":"酉"
};
export const ZHI_PHA: Record<string, string> = {
  "子":"酉","酉":"子","丑":"辰","辰":"丑",
  "寅":"亥","亥":"寅","卯":"午","午":"卯",
  "巳":"申","申":"巳","未":"戌","戌":"未"
};

// ── Thiên Can Hợp ─────────────────────────────────────────────
export const GAN_HE: Record<string, string> = {
  "甲":"己","己":"甲","乙":"庚","庚":"乙","丙":"辛","辛":"丙",
  "丁":"壬","壬":"丁","戊":"癸","癸":"戊"
};
export const GAN_HE_WX: Record<string, string> = {"甲己":"土","乙庚":"金","丙辛":"水","丁壬":"木","戊癸":"火"};

export const ZHI_6HES: Record<string, string> = {
  "子丑": "土", "寅亥": "木", "卯戌": "火",
  "辰酉": "金", "巳申": "水", "午未": "土"
};

export const KINH_DUONG: Record<string, string> = {
  "甲": "卯", "乙": "辰", "丙": "午", "丁": "未",
  "戊": "午", "己": "未", "庚": "酉", "辛": "戌",
  "壬": "子", "癸": "丑"
};
export const TUYET_DIA: Record<string, string> = {
  "甲": "申", "乙": "酉", "丙": "亥", "丁": "子",
  "戊": "亥", "己": "子", "庚": "寅", "辛": "卯",
  "壬": "巳", "癸": "午"
};
export const TU_DIA: Record<string, string> = {
  "甲": "午", "乙": "亥", "丙": "子", "丁": "卯",
  "戊": "子", "己": "卯", "庚": "子", "辛": "卯",
  "壬": "卯", "癸": "酉"
};

// ── Trọng số Ngũ Hành ────────────────────────────────────────
export const WX_SCORE_BASE: Record<string, number> = {"旺": 1.0, "相": 0.7, "休": 0.4, "囚": 0.3, "死": 0.1};
export const SEASON_STATE: Record<string, Record<string, string>> = {
  "木": {"木":"旺","火":"相","土":"死","金":"囚","水":"休"},
  "火": {"火":"旺","土":"相","金":"死","水":"囚","木":"休"},
  "土": {"土":"旺","金":"相","水":"死","木":"囚","火":"休"},
  "金": {"金":"旺","水":"相","木":"死","火":"囚","土":"休"},
  "水": {"水":"旺","木":"相","火":"死","土":"囚","金":"休"},
};
export const KHO_CUA_HANH: Record<string, string> = {"木":"未","火":"戌","土":"辰","金":"丑","水":"辰"};

// ── 12 Thần Sát Lưu Niên ────────────────────────────────────
export const THAN_SAT_12_ORDER = [
  "Thái Tuế","Thái Dương","Tang Môn","Thái Âm",
  "Quan Phù","Tử Phù","Tuế Phá","Long Đức",
  "Bạch Hổ","Phúc Đức","Điếu Khách","Bệnh Phù"
];

export const LUU_NIEN_THAN_SAT: Record<string, string[]> = {};
for (const z of ZHI) LUU_NIEN_THAN_SAT[z] = [...THAN_SAT_12_ORDER];

export const THAN_SAT_MEANING: Record<string, { type: string; meaning: string; source: string; advice: string }> = {
  "Thái Tuế": {
    type: "hung",
    meaning: "Thái Tuế đương đầu, như hổ rình mồi. Năm gặp Thái Tuế, mọi việc cần thận trọng, tránh xung đột với cấp trên, người có quyền.",
    source: "《欽定協紀辨方書》云: '太歲君也，坐之吉，向之凶，衝破坐山故也'",
    advice: "Không nên khởi công xây dựng, động thổ, cãi vã với người lớn tuổi, cấp trên. Cần nhẫn nại, khiêm tốn."
  },
  "Thái Dương": {
    type: "cat",
    meaning: "Thái Dương chiếu mệnh, quý nhân phù trợ. Năm gặp Thái Dương, công danh, sự nghiệp hanh thông.",
    source: "Dân gian: 'Thái Dương cao chiếu, vạn sự hanh thông'",
    advice: "Nên nắm bắt cơ hội, mở rộng quan hệ, ký kết hợp đồng."
  },
  "Tang Môn": {
    type: "hung",
    meaning: "Tang Môn nhập mệnh, dễ gặp tang sự, bệnh tật trong gia đình, người thân.",
    source: "《流年十二神煞》云: '丧门原是哭丧星，孝服重重灾祸临'",
    advice: "Chú ý sức khỏe người lớn tuổi trong gia đình, tránh đi thăm bệnh, dự đám tang."
  },
  "Thái Âm": {
    type: "cat",
    meaning: "Thái Âm tinh chiếu, âm thầm trợ giúp, có quý nhân phụ nữ giúp đỡ.",
    source: "Dân gian: 'Thái Âm nhập mệnh, nữ quý nhân phù trợ'",
    advice: "Nên nhờ sự giúp đỡ từ phụ nữ, làm việc thiện, tích đức."
  },
  "Quan Phù": {
    type: "hung",
    meaning: "Quan Phù nhập mệnh, dễ gặp kiện tụng, thị phi, tranh chấp pháp lý.",
    source: "《流年十二神煞》云: '官符原是是非星，口舌官灾祸不轻'",
    advice: "Tránh ký kết hợp đồng quan trọng, kiện tụng, tranh cãi. Nếu có tranh chấp, nên hòa giải."
  },
  "Tử Phù": {
    type: "hung",
    meaning: "Tử Phù nhập mệnh, dễ gặp bệnh tật, tai nạn, hao tổn sức khỏe.",
    source: "《流年十二神煞》云: '死符入命最堪忧，疾病缠身不止休'",
    advice: "Chú ý sức khỏe, đi khám định kỳ, tránh lao lực quá sức."
  },
  "Tuế Phá": {
    type: "hung",
    meaning: "Tuế Phá là hung tinh, chủ về phá hoại, xung đột, thị phi, hao tài.",
    source: "《欽定協紀辨方書》云: '歲破即大耗，太歲所沖之辰'",
    advice: "Cẩn thận hao tài, tránh đầu tư mạo hiểm, không nên khởi sự công trình lớn."
  },
  "Long Đức": {
    type: "cat",
    meaning: "Long Đức nhập mệnh, có quý nhân cao cấp giúp đỡ, tai họa tiêu tan.",
    source: "《流年十二神煞》云: '龙德入命福星照，逢凶化吉灾难消'",
    advice: "Nên mạnh dạn tiến lên, tin tưởng vào bản thân và sự giúp đỡ từ người khác."
  },
  "Bạch Hổ": {
    type: "hung",
    meaning: "Bạch Hổ nhập mệnh, dễ gặp tai ương, máu me, đao thương, tranh đấu.",
    source: "《流年十二神煞》云: '白虎入命最凶险，血光之灾在眼前'",
    advice: "Tránh đi lại ban đêm, không tham gia vào các cuộc ẩu đả, chú ý an toàn giao thông."
  },
  "Phúc Đức": {
    type: "cat",
    meaning: "Phúc Đức nhập mệnh, may mắn, phúc lộc dồi dào, làm việc thiện sẽ được báo đáp.",
    source: "Dân gian: 'Phúc Đức nhập mệnh, vạn sự hanh thông'",
    advice: "Nên làm việc thiện, giúp đỡ người khác, tích đức sẽ được hưởng phúc."
  },
  "Điếu Khách": {
    type: "hung",
    meaning: "Điếu Khách nhập mệnh, dễ gặp tang sự, chia ly, người thân đi xa.",
    source: "《流年十二神煞》云: '吊客入门有孝服，远行离别泪沾襟'",
    advice: "Chú ý sức khỏe người thân, tránh đi xa vào thời điểm nhạy cảm."
  },
  "Bệnh Phù": {
    type: "hung",
    meaning: "Bệnh Phù nhập mệnh, cơ thể suy nhược, dễ mắc bệnh vặt, sức khỏe giảm sút.",
    source: "《流年十二神煞》云: '病符入命体虚弱，小病缠身药不离'",
    advice: "Chú trọng sức khỏe, ăn uống đầy đủ, tập thể dục nhẹ nhàng, đi khám định kỳ."
  }
};

export const PHAM_THAI_TUE = {
  description: "Lưu niên chi trùng với niên chi (còn gọi là 'Phục Ngâm Thái Tuế')",
  source: "《三命通会》云: '太岁者，岁星也，犯之者凶'",
  meaning: "Năm bản mệnh, thường gặp nhiều biến động trong cuộc sống, công việc và tình cảm.",
  effect: {
    career: "Công việc có thể thay đổi, thăng chức hoặc chuyển việc đột ngột",
    marriage: "Hôn nhân có biến động, có thể kết hôn hoặc ly hôn",
    health: "Sức khỏe suy giảm, dễ bệnh",
    wealth: "Tài chính biến động, hao hụt"
  },
  advice: "Cần bình tĩnh, không nên vội vàng quyết định lớn. Năm này thích hợp 'động' để thay đổi, không nên 'tĩnh'."
};

export const XUNG_THAI_TUE = {
  description: "Lưu niên chi xung với niên chi (còn gọi là 'Phản Ngâm Thái Tuế' hoặc 'Tuế Phá')",
  source: "《三命通会》云: '太岁者，岁星也，冲之者凶，破财败家'",
  meaning: "Năm xung tuổi, mọi việc đều bất lợi, dễ gặp tai ương, phá sản, chia ly.",
  effect: {
    career: "Sự nghiệp đứt gãy, thay đổi công việc đột ngột",
    marriage: "Hôn nhân đổ vỡ, ly hôn, ly thân",
    health: "Tai nạn, bệnh nặng, nguy hiểm tính mạng",
    wealth: "Phá sản, hao tài, nợ nần"
  },
  advice: "Cực kỳ thận trọng trong mọi quyết định. Tránh đầu tư, thay đổi công việc, kết hôn trong năm này."
};

export const HINH_THAI_TUE = {
  description: "Lưu niên chi hình với niên chi",
  source: "《三命通会》云: '太岁者，岁星也，刑之者凶，官非牢狱'",
  meaning: "Năm hình tuổi, dễ gặp thị phi, kiện tụng, căng thẳng tinh thần.",
  effect: {
    career: "Mâu thuẫn với đồng nghiệp, cấp trên, dễ bị kỷ luật",
    marriage: "Mâu thuẫn vợ chồng, căng thẳng kéo dài",
    health: "Căng thẳng thần kinh, áp lực tâm lý",
    wealth: "Hao tài vì kiện tụng, phạt vạ"
  },
  advice: "Giữ bình tĩnh, tránh tranh cãi. Học cách kiềm chế cảm xúc."
};

export const HAI_THAI_TUE = {
  description: "Lưu niên chi hại với niên chi",
  source: "Dân gian: '害太岁者，小人暗害，有苦说不出'",
  meaning: "Năm hại tuổi, dễ bị tiểu nhân hãm hại, mưu đồ ngầm phá hoại.",
  effect: {
    career: "Bị người khác phá hoại, cướp công, đâm sau lưng",
    marriage: "Người thứ ba xen vào, hiểu lầm",
    health: "Bị hại ngầm, bệnh khó chẩn đoán",
    wealth: "Bị lừa, mất tiền oan"
  },
  advice: "Cẩn thận với những người xung quanh, không nên quá tin tưởng người khác."
};

export const PHA_THAI_TUE = {
  description: "Lưu niên chi phá với niên chi",
  source: "Dân gian: '破太岁者，事业破败，功亏一篑'",
  meaning: "Năm phá tuổi, công việc dễ bị đổ vỡ, hao tài, áp lực công việc tăng cao.",
  effect: {
    career: "Công việc bị phá hoại, mất cơ hội",
    marriage: "Tình cảm đổ vỡ, bất hòa",
    health: "Sức khỏe suy kiệt vì áp lực",
    wealth: "Tiền bạc thất thoát, đầu tư thua lỗ"
  },
  advice: "Nên giữ vững tinh thần, không đầu tư lớn, tập trung vào công việc hiện tại."
};

export const CHAN_THAI_TUE = {
  description: "Lưu niên can chi trùng với niên trụ can chi (tức là phục ngâm toàn bộ niên trụ)",
  source: "《三命通会》云: '真太岁者，岁君也，逢之者大贵大凶，看喜忌 mà định'",
  meaning: "Đây là trường hợp đặc biệt quan trọng, thường xảy ra ở tuổi 60.",
  effect: {
    career: "Thay đổi lớn trong sự nghiệp",
    marriage: "Biến động lớn trong hôn nhân",
    health: "Sức khỏe có vấn đề nghiêm trọng",
    wealth: "Tài chính biến động cực lớn"
  },
  advice: "Nếu là Dụng Thần thì Đại Cát, có sự thăng tiến vượt bậc. Nếu là Kỵ Thần thì Đại Hung, cần phòng ngừa tai họa."
};
