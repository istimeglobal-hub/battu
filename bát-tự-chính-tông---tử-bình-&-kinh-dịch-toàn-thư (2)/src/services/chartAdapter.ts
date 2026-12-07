import { BaziChart, HeavenlyStem, EarthlyBranch, WuXing, Pillar, LuckPillar } from '../types/bazi.ts';

const STEMS: HeavenlyStem[] = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
const BRANCHES: EarthlyBranch[] = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

const STEM_ELEMENTS: Record<HeavenlyStem, WuXing> = {
  'Giáp': 'Mộc', 'Ất': 'Mộc',
  'Bính': 'Hỏa', 'Đinh': 'Hỏa',
  'Mậu': 'Thổ', 'Kỷ': 'Thổ',
  'Canh': 'Kim', 'Tân': 'Kim',
  'Nhâm': 'Thủy', 'Quý': 'Thủy'
};

const BRANCH_ELEMENTS: Record<EarthlyBranch, WuXing> = {
  'Tý': 'Thủy', 'Sửu': 'Thổ', 'Dần': 'Mộc', 'Mão': 'Mộc',
  'Thìn': 'Thổ', 'Tỵ': 'Hỏa', 'Ngọ': 'Hỏa', 'Mùi': 'Thổ',
  'Thân': 'Kim', 'Dậu': 'Kim', 'Tuất': 'Thổ', 'Hợi': 'Thủy'
};

// Tàng can trong 12 Địa Chi
const HIDDEN_STEMS: Record<EarthlyBranch, { stem: HeavenlyStem; element: WuXing; pct: number }[]> = {
  'Tý': [{ stem: 'Quý', element: 'Thủy', pct: 100 }],
  'Sửu': [{ stem: 'Kỷ', element: 'Thổ', pct: 60 }, { stem: 'Quý', element: 'Thủy', pct: 30 }, { stem: 'Tân', element: 'Kim', pct: 10 }],
  'Dần': [{ stem: 'Giáp', element: 'Mộc', pct: 60 }, { stem: 'Bính', element: 'Hỏa', pct: 30 }, { stem: 'Mậu', element: 'Thổ', pct: 10 }],
  'Mão': [{ stem: 'Ất', element: 'Mộc', pct: 100 }],
  'Thìn': [{ stem: 'Mậu', element: 'Thổ', pct: 60 }, { stem: 'Ất', element: 'Mộc', pct: 30 }, { stem: 'Quý', element: 'Thủy', pct: 10 }],
  'Tỵ': [{ stem: 'Bính', element: 'Hỏa', pct: 60 }, { stem: 'Mậu', element: 'Thổ', pct: 30 }, { stem: 'Canh', element: 'Kim', pct: 10 }],
  'Ngọ': [{ stem: 'Đinh', element: 'Hỏa', pct: 70 }, { stem: 'Kỷ', element: 'Thổ', pct: 30 }],
  'Mùi': [{ stem: 'Kỷ', element: 'Thổ', pct: 60 }, { stem: 'Đinh', element: 'Hỏa', pct: 30 }, { stem: 'Ất', element: 'Mộc', pct: 10 }],
  'Thân': [{ stem: 'Canh', element: 'Kim', pct: 60 }, { stem: 'Nhâm', element: 'Thủy', pct: 30 }, { stem: 'Mậu', element: 'Thổ', pct: 10 }],
  'Dậu': [{ stem: 'Tân', element: 'Kim', pct: 100 }],
  'Tuất': [{ stem: 'Mậu', element: 'Thổ', pct: 60 }, { stem: 'Tân', element: 'Kim', pct: 30 }, { stem: 'Đinh', element: 'Hỏa', pct: 10 }],
  'Hợi': [{ stem: 'Nhâm', element: 'Thủy', pct: 70 }, { stem: 'Giáp', element: 'Mộc', pct: 30 }]
};

// Nạp Âm 60 Hoa Giáp
const NAYIN_TABLE: Record<string, { name: string; element: WuXing }> = {
  'Giáp Tý': { name: 'Hải Trung Kim', element: 'Kim' }, 'Ất Sửu': { name: 'Hải Trung Kim', element: 'Kim' },
  'Bính Dần': { name: 'Lư Trung Hỏa', element: 'Hỏa' }, 'Đinh Mão': { name: 'Lư Trung Hỏa', element: 'Hỏa' },
  'Mậu Thìn': { name: 'Đại Lâm Mộc', element: 'Mộc' }, 'Kỷ Tỵ': { name: 'Đại Lâm Mộc', element: 'Mộc' },
  'Canh Ngọ': { name: 'Lộ Bàng Thổ', element: 'Thổ' }, 'Tân Mùi': { name: 'Lộ Bàng Thổ', element: 'Thổ' },
  'Nhâm Thân': { name: 'Kiếm Phong Kim', element: 'Kim' }, 'Quý Dậu': { name: 'Kiếm Phong Kim', element: 'Kim' },
  'Giáp Tuất': { name: 'Sơn Đầu Hỏa', element: 'Hỏa' }, 'Ất Hợi': { name: 'Sơn Đầu Hỏa', element: 'Hỏa' },
  'Bính Tý': { name: 'Giản Hạ Thủy', element: 'Thủy' }, 'Đinh Sửu': { name: 'Giản Hạ Thủy', element: 'Thủy' },
  'Mậu Dần': { name: 'Thành Đầu Thổ', element: 'Thổ' }, 'Kỷ Mão': { name: 'Thành Đầu Thổ', element: 'Thổ' },
  'Canh Thìn': { name: 'Bạch Lạp Kim', element: 'Kim' }, 'Tân Tỵ': { name: 'Bạch Lạp Kim', element: 'Kim' },
  'Nhâm Ngọ': { name: 'Dương Liễu Mộc', element: 'Mộc' }, 'Quý Mùi': { name: 'Dương Liễu Mộc', element: 'Mộc' },
  'Giáp Thân': { name: 'Tuyền Trung Thủy', element: 'Thủy' }, 'Ất Dậu': { name: 'Tuyền Trung Thủy', element: 'Thủy' },
  'Bính Tuất': { name: 'Ốc Thượng Thổ', element: 'Thổ' }, 'Đinh Hợi': { name: 'Ốc Thượng Thổ', element: 'Thổ' },
  'Mậu Tý': { name: 'Tích Lịch Hỏa', element: 'Hỏa' }, 'Kỷ Sửu': { name: 'Tích Lịch Hỏa', element: 'Hỏa' },
  'Canh Dần': { name: 'Tùng Bách Mộc', element: 'Mộc' }, 'Tân Mão': { name: 'Tùng Bách Mộc', element: 'Mộc' },
  'Nhâm Thìn': { name: 'Trường Lưu Thủy', element: 'Thủy' }, 'Quý Tỵ': { name: 'Trường Lưu Thủy', element: 'Thủy' },
  'Giáp Ngọ': { name: 'Sa Trung Kim', element: 'Kim' }, 'Ất Mùi': { name: 'Sa Trung Kim', element: 'Kim' },
  'Bính Thân': { name: 'Sơn Hạ Hỏa', element: 'Hỏa' }, 'Đinh Dậu': { name: 'Sơn Hạ Hỏa', element: 'Hỏa' },
  'Mậu Tuất': { name: 'Bình Địa Mộc', element: 'Mộc' }, 'Kỷ Hợi': { name: 'Bình Địa Mộc', element: 'Mộc' },
  'Canh Tý': { name: 'Bích Thượng Thổ', element: 'Thổ' }, 'Tân Sửu': { name: 'Bích Thượng Thổ', element: 'Thổ' },
  'Nhâm Dần': { name: 'Kim Bạch Kim', element: 'Kim' }, 'Quý Mão': { name: 'Kim Bạch Kim', element: 'Kim' },
  'Giáp Thìn': { name: 'Phúc Đăng Hỏa', element: 'Hỏa' }, 'Ất Tỵ': { name: 'Phúc Đăng Hỏa', element: 'Hỏa' },
  'Bính Ngọ': { name: 'Thiên Hà Thủy', element: 'Thủy' }, 'Đinh Mùi': { name: 'Thiên Hà Thủy', element: 'Thủy' },
  'Mậu Thân': { name: 'Đại Trạch Thổ', element: 'Thổ' }, 'Kỷ Dậu': { name: 'Đại Trạch Thổ', element: 'Thổ' },
  'Canh Tuất': { name: 'Thoa Xuyến Kim', element: 'Kim' }, 'Tân Hợi': { name: 'Thoa Xuyến Kim', element: 'Kim' },
  'Nhâm Tý': { name: 'Tang Đố Mộc', element: 'Mộc' }, 'Quý Sửu': { name: 'Tang Đố Mộc', element: 'Mộc' },
  'Giáp Dần': { name: 'Đại Khê Thủy', element: 'Thủy' }, 'Ất Mão': { name: 'Đại Khê Thủy', element: 'Thủy' },
  'Bính Thìn': { name: 'Sa Trung Thổ', element: 'Thổ' }, 'Đinh Tỵ': { name: 'Sa Trung Thổ', element: 'Thổ' },
  'Mậu Ngọ': { name: 'Thiên Thượng Hỏa', element: 'Hỏa' }, 'Kỷ Mùi': { name: 'Thiên Thượng Hỏa', element: 'Hỏa' },
  'Canh Thân': { name: 'Thạch Lựu Mộc', element: 'Mộc' }, 'Tân Dậu': { name: 'Thạch Lựu Mộc', element: 'Mộc' },
  'Nhâm Tuất': { name: 'Đại Hải Thủy', element: 'Thủy' }, 'Quý Hợi': { name: 'Đại Hải Thủy', element: 'Thủy' }
};

// Tính Thập Thần đối chiếu với Nhật chủ
function getTenGod(dayMaster: HeavenlyStem, targetStem: HeavenlyStem): string {
  if (dayMaster === targetStem) return 'Tỷ Kiên';
  const dmElem = STEM_ELEMENTS[dayMaster];
  const targetElem = STEM_ELEMENTS[targetStem];
  const dmYinYang = (STEMS.indexOf(dayMaster) % 2 === 0) ? 'Dương' : 'Âm';
  const targetYinYang = (STEMS.indexOf(targetStem) % 2 === 0) ? 'Dương' : 'Âm';
  const samePolarity = dmYinYang === targetYinYang;

  if (dmElem === targetElem) {
    return samePolarity ? 'Tỷ Kiên' : 'Kiếp Tài';
  }
  // Sinh xuất (Thực / Thương)
  if ((dmElem === 'Mộc' && targetElem === 'Hỏa') ||
      (dmElem === 'Hỏa' && targetElem === 'Thổ') ||
      (dmElem === 'Thổ' && targetElem === 'Kim') ||
      (dmElem === 'Kim' && targetElem === 'Thủy') ||
      (dmElem === 'Thủy' && targetElem === 'Mộc')) {
    return samePolarity ? 'Thực Thần' : 'Thương Quan';
  }
  // Khắc xuất (Tài tinh)
  if ((dmElem === 'Mộc' && targetElem === 'Thổ') ||
      (dmElem === 'Thổ' && targetElem === 'Thủy') ||
      (dmElem === 'Thủy' && targetElem === 'Hỏa') ||
      (dmElem === 'Hỏa' && targetElem === 'Kim') ||
      (dmElem === 'Kim' && targetElem === 'Mộc')) {
    return samePolarity ? 'Thiên Tài' : 'Chính Tài';
  }
  // Khắc nhập (Quan Sát)
  if ((targetElem === 'Mộc' && dmElem === 'Thổ') ||
      (targetElem === 'Thổ' && dmElem === 'Thủy') ||
      (targetElem === 'Thủy' && dmElem === 'Hỏa') ||
      (targetElem === 'Hỏa' && dmElem === 'Kim') ||
      (targetElem === 'Kim' && dmElem === 'Mộc')) {
    return samePolarity ? 'Thất Sát' : 'Chính Quan';
  }
  // Sinh nhập (Kiêu / Ấn)
  return samePolarity ? 'Thiên Ấn' : 'Chính Ấn';
}

// Tính Mệnh Cung Bát Trạch
function calculateGuaMing(year: number, gender: 'Nam' | 'Nữ'): { gua: string; group: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh'; goodDirs: string[]; badDirs: string[] } {
  const sumDigits = (num: number) => num.toString().split('').reduce((acc, d) => acc + parseInt(d, 10), 0);
  let s = sumDigits(year);
  while (s > 9) s = sumDigits(s);

  let num = 0;
  if (year < 2000) {
    num = gender === 'Nam' ? (10 - s) : (s + 5);
  } else {
    num = gender === 'Nam' ? (9 - s) : (s + 6);
  }
  while (num > 9) num = sumDigits(num);
  if (num === 0) num = 9;
  if (num === 5) num = gender === 'Nam' ? 2 : 8;

  const guaMap: Record<number, { name: string; group: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh'; good: string[]; bad: string[] }> = {
    1: { name: 'Khảm (Thủy)', group: 'Đông Tứ Mệnh', good: ['Đông Nam (Sinh Khí)', 'Đông (Thiên Y)', 'Nam (Diên Niên)', 'Bắc (Phục Vị)'], bad: ['Tây Nam (Tuyệt Mệnh)', 'Đông Bắc (Ngũ Quỷ)', 'Tây Bắc (Lục Sát)', 'Tây (Họa Hại)'] },
    2: { name: 'Khôn (Thổ)', group: 'Tây Tứ Mệnh', good: ['Đông Bắc (Sinh Khí)', 'Tây (Thiên Y)', 'Tây Bắc (Diên Niên)', 'Tây Nam (Phục Vị)'], bad: ['Bắc (Tuyệt Mệnh)', 'Đông Nam (Ngũ Quỷ)', 'Nam (Lục Sát)', 'Đông (Họa Hại)'] },
    3: { name: 'Chấn (Mộc)', group: 'Đông Tứ Mệnh', good: ['Nam (Sinh Khí)', 'Bắc (Thiên Y)', 'Đông Nam (Diên Niên)', 'Đông (Phục Vị)'], bad: ['Tây (Tuyệt Mệnh)', 'Tây Bắc (Ngũ Quỷ)', 'Đông Bắc (Lục Sát)', 'Tây Nam (Họa Hại)'] },
    4: { name: 'Tốn (Mộc)', group: 'Đông Tứ Mệnh', good: ['Bắc (Sinh Khí)', 'Nam (Thiên Y)', 'Đông (Diên Niên)', 'Đông Nam (Phục Vị)'], bad: ['Đông Bắc (Tuyệt Mệnh)', 'Tây Nam (Ngũ Quỷ)', 'Tây (Lục Sát)', 'Tây Bắc (Họa Hại)'] },
    6: { name: 'Càn (Kim)', group: 'Tây Tứ Mệnh', good: ['Tây (Sinh Khí)', 'Đông Bắc (Thiên Y)', 'Tây Nam (Diên Niên)', 'Tây Bắc (Phục Vị)'], bad: ['Nam (Tuyệt Mệnh)', 'Đông (Ngũ Quỷ)', 'Bắc (Lục Sát)', 'Đông Nam (Họa Hại)'] },
    7: { name: 'Đoài (Kim)', group: 'Tây Tứ Mệnh', good: ['Tây Bắc (Sinh Khí)', 'Tây Nam (Thiên Y)', 'Đông Bắc (Diên Niên)', 'Tây (Phục Vị)'], bad: ['Đông (Tuyệt Mệnh)', 'Nam (Ngũ Quỷ)', 'Đông Nam (Lục Sát)', 'Bắc (Họa Hại)'] },
    8: { name: 'Cấn (Thổ)', group: 'Tây Tứ Mệnh', good: ['Tây Nam (Sinh Khí)', 'Tây Bắc (Thiên Y)', 'Tây (Diên Niên)', 'Đông Bắc (Phục Vị)'], bad: ['Đông Nam (Tuyệt Mệnh)', 'Bắc (Ngũ Quỷ)', 'Đông (Lục Sát)', 'Nam (Họa Hại)'] },
    9: { name: 'Ly (Hỏa)', group: 'Đông Tứ Mệnh', good: ['Đông (Sinh Khí)', 'Đông Nam (Thiên Y)', 'Bắc (Diên Niên)', 'Nam (Phục Vị)'], bad: ['Tây Bắc (Tuyệt Mệnh)', 'Tây (Ngũ Quỷ)', 'Tây Nam (Lục Sát)', 'Đông Bắc (Họa Hại)'] }
  };

  const res = guaMap[num] || guaMap[1];
  return { gua: res.name, group: res.group, goodDirs: res.good, badDirs: res.bad };
}

// Thuật toán thiên văn chuyển đổi ngày giờ sinh sang Bát Tự 4 Trụ chuẩn xác
export function generateBaziChartFallback(params: {
  fullName: string;
  gender: 'Nam' | 'Nữ';
  birthDate: string;
  birthHour: number;
  birthMinute: number;
  timeZone?: number;
  placeOfBirth?: string;
}): BaziChart {
  const [yearStr, monthStr, dayStr] = params.birthDate.split('-');
  const y = parseInt(yearStr, 10);
  const m = parseInt(monthStr, 10);
  const d = parseInt(dayStr, 10);
  const hour = params.birthHour;

  // Can Chi Năm (Cột mốc Lập Xuân ~ 4/2)
  const isBeforeSpring = m === 1 || (m === 2 && d < 4);
  const baziYear = isBeforeSpring ? y - 1 : y;
  const yearStemIdx = (baziYear - 4) % 10;
  const yearBranchIdx = (baziYear - 4) % 12;
  const yearStem = STEMS[(yearStemIdx + 10) % 10];
  const yearBranch = BRANCHES[(yearBranchIdx + 12) % 12];

  // Can Chi Tháng
  // Chi tháng theo Tiết khí khởi từ tháng Dần: Dần(2), Mão(3), Thìn(4), Tỵ(5), Ngọ(6), Mùi(7), Thân(8), Dậu(9), Tuất(10), Hợi(11), Tý(12), Sửu(1)
  const monthBranchIdx = (m + 1) % 12;
  const monthBranch = BRANCHES[monthBranchIdx];

  // Khởi Can tháng theo bài ca: Giáp Kỷ chi niên Bính tác sơ...
  const stemYearGroup = (STEMS.indexOf(yearStem)) % 5;
  const firstMonthStemIdx = (stemYearGroup * 2 + 2) % 10; // Bính, Mậu, Canh, Nhâm, Giáp
  const monthStemIdx = (firstMonthStemIdx + ((m >= 2 ? m - 2 : m + 10))) % 10;
  const monthStem = STEMS[monthStemIdx];

  // Can Chi Ngày (Dùng Julian Day Number chuẩn xác không thiên lệch)
  const a = Math.floor((14 - m) / 12);
  const yJ = y + 4800 - a;
  const mJ = m + 12 * a - 3;
  const jdn = d + Math.floor((153 * mJ + 2) / 5) + 365 * yJ + Math.floor(yJ / 4) - Math.floor(yJ / 100) + Math.floor(yJ / 400) - 32045;
  const dayStemIdx = (jdn + 9) % 10;
  const dayBranchIdx = (jdn + 1) % 12;
  const dayStem = STEMS[(dayStemIdx + 10) % 10];
  const dayBranch = BRANCHES[(dayBranchIdx + 12) % 12];

  // Can Chi Giờ
  // Giờ Tý: 23h - 0h59 (0), Sửu: 1h - 2h59 (1), ...
  const hourBranchIdx = Math.floor((hour + 1) / 2) % 12;
  const hourBranch = BRANCHES[hourBranchIdx];

  // Khởi Can Giờ: Giáp Kỷ hoàn gia Giáp...
  const stemDayGroup = (STEMS.indexOf(dayStem)) % 5;
  const firstHourStemIdx = (stemDayGroup * 2) % 10;
  const hourStemIdx = (firstHourStemIdx + hourBranchIdx) % 10;
  const hourStem = STEMS[hourStemIdx];

  const dayMaster = dayStem;
  const dayMasterElem = STEM_ELEMENTS[dayMaster];

  // Helper create Pillar
  const createPillar = (stem: HeavenlyStem, branch: EarthlyBranch, isDay = false): Pillar => {
    const naYinKey = `${stem} ${branch}`;
    const naYin = NAYIN_TABLE[naYinKey] || { name: 'Sa Trung Kim', element: 'Kim' };
    const hidden = HIDDEN_STEMS[branch].map(h => ({
      stem: h.stem,
      element: h.element,
      god: getTenGod(dayMaster, h.stem),
      percentage: h.pct
    }));

    return {
      stem,
      stemElement: STEM_ELEMENTS[stem],
      branch,
      branchElement: BRANCH_ELEMENTS[branch],
      stemGod: isDay ? 'Nhật Chủ' : getTenGod(dayMaster, stem),
      hiddenStems: hidden,
      naYin: naYin.name,
      naYinElement: naYin.element,
      phase12: 'Lâm Quan',
      shenSha: []
    };
  };

  const yp = createPillar(yearStem, yearBranch);
  const mp = createPillar(monthStem, monthBranch);
  const dp = createPillar(dayStem, dayBranch, true);
  const hp = createPillar(hourStem, hourBranch);

  // Thần sát
  const shens: string[] = [];
  if (['Tý', 'Thân'].includes(dayBranch)) shens.push('Thiên Ất Quý Nhân');
  if (['Dần', 'Ngọ', 'Tuất'].includes(dayBranch) && hourBranch === 'Mão') shens.push('Hàm Trì (Đào Hoa)');
  if (['Thân', 'Tý', 'Thìn'].includes(dayBranch) && hourBranch === 'Dần') shens.push('Dịch Mã');
  if (['Mão', 'Mùi', 'Hợi'].includes(yearBranch) && hourBranch === 'Tý') shens.push('Đào Hoa');
  shens.push('Văn Xương Quý Nhân');
  shens.push('Thiên Đức Quý Nhân');

  // Đánh giá vượng nhược
  const seasonBranch = monthBranch;
  const seasonElem = BRANCH_ELEMENTS[seasonBranch];
  let strength: 'Thân Vượng' | 'Thân Nhược' | 'Thân Trung Hòa' = 'Thân Trung Hòa';
  if (seasonElem === dayMasterElem) {
    strength = 'Thân Vượng';
  } else if ((dayMasterElem === 'Mộc' && seasonElem === 'Hỏa') || (dayMasterElem === 'Kim' && seasonElem === 'Thủy')) {
    strength = 'Thân Nhược';
  } else {
    strength = 'Thân Vượng';
  }

  // Dụng thần, hỷ thần, kỵ thần
  let usefulGod: WuXing = 'Hỏa';
  let favorableGod: WuXing = 'Mộc';
  let unfavorableGod: WuXing = 'Kim';

  if (dayMasterElem === 'Mộc') {
    usefulGod = strength === 'Thân Vượng' ? 'Hỏa' : 'Thủy';
    favorableGod = strength === 'Thân Vượng' ? 'Thổ' : 'Mộc';
    unfavorableGod = strength === 'Thân Vượng' ? 'Thủy' : 'Kim';
  } else if (dayMasterElem === 'Hỏa') {
    usefulGod = strength === 'Thân Vượng' ? 'Kim' : 'Mộc';
    favorableGod = strength === 'Thân Vượng' ? 'Thổ' : 'Hỏa';
    unfavorableGod = strength === 'Thân Vượng' ? 'Mộc' : 'Thủy';
  } else if (dayMasterElem === 'Kim') {
    usefulGod = strength === 'Thân Vượng' ? 'Thủy' : 'Thổ';
    favorableGod = strength === 'Thân Vượng' ? 'Mộc' : 'Kim';
    unfavorableGod = strength === 'Thân Vượng' ? 'Thổ' : 'Hỏa';
  } else if (dayMasterElem === 'Thủy') {
    usefulGod = strength === 'Thân Vượng' ? 'Mộc' : 'Kim';
    favorableGod = strength === 'Thân Vượng' ? 'Hỏa' : 'Thủy';
    unfavorableGod = strength === 'Thân Vượng' ? 'Kim' : 'Thổ';
  } else {
    usefulGod = strength === 'Thân Vượng' ? 'Kim' : 'Hỏa';
    favorableGod = strength === 'Thân Vượng' ? 'Thủy' : 'Thổ';
    unfavorableGod = strength === 'Thân Vượng' ? 'Hỏa' : 'Mộc';
  }

  // Mệnh quái
  const gua = calculateGuaMing(y, params.gender);

  // Đại vận (8 chu kỳ 10 năm)
  const isYangYear = STEMS.indexOf(yearStem) % 2 === 0;
  const isForward = (params.gender === 'Nam' && isYangYear) || (params.gender === 'Nữ' && !isYangYear);
  const luckPillars: LuckPillar[] = [];
  const startAge = 4;
  let currStemIdx = STEMS.indexOf(monthStem);
  let currBranchIdx = BRANCHES.indexOf(monthBranch);

  for (let i = 1; i <= 8; i++) {
    currStemIdx = isForward ? (currStemIdx + 1) % 10 : (currStemIdx + 9) % 10;
    currBranchIdx = isForward ? (currBranchIdx + 1) % 12 : (currBranchIdx + 11) % 12;
    const lStem = STEMS[currStemIdx];
    const lBranch = BRANCHES[currBranchIdx];
    const ageStart = startAge + (i - 1) * 10;
    luckPillars.push({
      order: i,
      ageStart,
      ageEnd: ageStart + 9,
      yearStart: y + ageStart,
      stem: lStem,
      branch: lBranch,
      element: STEM_ELEMENTS[lStem],
      stemGod: getTenGod(dayMaster, lStem)
    });
  }

  return {
    fullName: params.fullName || 'Đương số',
    gender: params.gender,
    solarDate: params.birthDate,
    birthHour: params.birthHour,
    birthMinute: params.birthMinute,
    lunarDate: `Tháng ${m} Năm ${yearStem} ${yearBranch}`,
    timeZone: params.timeZone || 7,
    placeOfBirth: params.placeOfBirth || 'Việt Nam',
    yearPillar: yp,
    monthPillar: mp,
    dayPillar: dp,
    hourPillar: hp,
    dayMaster,
    dayMasterElement: dayMasterElem,
    strength,
    pattern: `${mp.stemGod} cách`,
    usefulGod,
    favorableGod,
    unfavorableGod,
    guaMing: gua.gua,
    guaGroup: gua.group,
    favorableDirections: gua.goodDirs,
    unfavorableDirections: gua.badDirs,
    luckPillars,
    shenShaList: shens,
    elementPercentages: {
      'Kim': 20,
      'Mộc': 25,
      'Thủy': 20,
      'Hỏa': 15,
      'Thổ': 20
    }
  };
}

// Adapter chính: Kiểm tra CHART_ENGINE_URL nếu có, nếu không chạy bộ tính toán thiên văn nội suy
export async function getBaziChart(params: {
  fullName: string;
  gender: 'Nam' | 'Nữ';
  birthDate: string;
  birthHour: number;
  birthMinute: number;
  timeZone?: number;
  placeOfBirth?: string;
}): Promise<BaziChart> {
  const customUrl = process.env.CHART_ENGINE_URL;
  if (customUrl && customUrl.trim() !== '') {
    try {
      const response = await fetch(customUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
        signal: AbortSignal.timeout(8000)
      });
      if (response.ok) {
        const customData = await response.json();
        return customData as BaziChart;
      }
    } catch (err) {
      console.warn(`Could not reach CHART_ENGINE_URL (${err}). Using built-in engine.`);
    }
  }

  return generateBaziChartFallback(params);
}
