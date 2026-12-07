import { Solar } from 'lunar-javascript';
import { HEXAGRAMS_64, HexagramMeta, findHexagramByLines } from './ichingData.ts';

export type ElementWuXing = 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';

export interface NajiaLineInfo {
  position: number; // 1 to 6 (1 is bottom)
  positionName: string; // Sơ, Nhị, Tam, Tứ, Ngũ, Thượng
  isYang: boolean; // true = Dương, false = Âm
  isMoving: boolean; // có động không
  ganChi: string; // ví dụ: Tý Thủy, Dần Mộc
  branch: string; // Tý, Sửu, Dần...
  element: ElementWuXing; // Thủy, Thổ...
  liuQin: string; // Thê Tài, Huynh Đệ, Quan Quỷ, Phụ Mẫu, Tử Tôn
  liuShou: string; // Thanh Long, Chu Tước, Câu Trần, Đằng Xà, Bạch Hổ, Huyền Vũ
  isShi: boolean; // Hào Thế
  isYing: boolean; // Hào Ứng
  // Quẻ Biến tương ứng (nếu có biến)
  transformedLine?: {
    isYang: boolean;
    ganChi: string;
    branch: string;
    element: ElementWuXing;
    liuQin: string;
  };
}

export interface LiuyaoChart {
  palace: string; // Càn cung, Đoài cung...
  palaceElement: ElementWuXing;
  queChu: HexagramMeta;
  queBien?: HexagramMeta;
  queHo?: HexagramMeta;
  movingPositions: number[];
  lines: NajiaLineInfo[];
  dayGanChi: string;
  monthGanChi: string;
  yearGanChi: string;
  hourGanChi: string;
  // Mai hoa Thể - Dụng (nếu có hào động)
  meihua?: {
    tiTrigram: string; // Quẻ Thể
    tiElement: ElementWuXing;
    yongTrigram: string; // Quẻ Dụng
    yongElement: ElementWuXing;
    relation: string; // Dụng sinh Thể, Thể Dụng tỷ hòa...
    evaluation: string; // Đại Cát, Cát, Bình Hòa, Tiểu Hung, Hung
  };
}

// Bát Quái ngũ hành và can chi nạp giáp
const EIGHT_PALACES: Record<string, { element: ElementWuXing; trigram: string }> = {
  'Càn': { element: 'Kim', trigram: 'Càn' },
  'Đoài': { element: 'Kim', trigram: 'Đoài' },
  'Ly': { element: 'Hỏa', trigram: 'Ly' },
  'Chấn': { element: 'Mộc', trigram: 'Chấn' },
  'Tốn': { element: 'Mộc', trigram: 'Tốn' },
  'Khảm': { element: 'Thủy', trigram: 'Khảm' },
  'Cấn': { element: 'Thổ', trigram: 'Cấn' },
  'Khôn': { element: 'Thổ', trigram: 'Khôn' }
};

// Thứ tự 8 quái theo số Mai Hoa (Tiên Thiên Bát Quái): 1 Càn, 2 Đoài, 3 Ly, 4 Chấn, 5 Tốn, 6 Khảm, 7 Cấn, 8 Khôn
export const MEIHUA_TRIGRAM_ORDER = ['Càn', 'Đoài', 'Ly', 'Chấn', 'Tốn', 'Khảm', 'Cấn', 'Khôn'];

// Nạp Giáp Địa Chi cho nội quái (hào 1, 2, 3) và ngoại quái (hào 4, 5, 6)
const NAJIA_BRANCHES: Record<string, { inner: [string, string, string]; outer: [string, string, string] }> = {
  'Càn': { inner: ['Tý', 'Dần', 'Thìn'], outer: ['Ngọ', 'Thân', 'Tuất'] },
  'Khôn': { inner: ['Mùi', 'Tỵ', 'Mão'], outer: ['Sửu', 'Hợi', 'Dậu'] },
  'Chấn': { inner: ['Tý', 'Dần', 'Thìn'], outer: ['Ngọ', 'Thân', 'Tuất'] },
  'Tốn': { inner: ['Sửu', 'Hợi', 'Dậu'], outer: ['Mùi', 'Tỵ', 'Mão'] },
  'Khảm': { inner: ['Dần', 'Thìn', 'Ngọ'], outer: ['Thân', 'Tuất', 'Tý'] },
  'Ly': { inner: ['Mão', 'Sửu', 'Hợi'], outer: ['Dậu', 'Mùi', 'Tỵ'] },
  'Cấn': { inner: ['Thìn', 'Ngọ', 'Thân'], outer: ['Tuất', 'Tý', 'Dần'] },
  'Đoài': { inner: ['Tỵ', 'Mão', 'Sửu'], outer: ['Hợi', 'Dậu', 'Mùi'] }
};

const BRANCH_ELEMENT: Record<string, ElementWuXing> = {
  'Tý': 'Thủy', 'Hợi': 'Thủy',
  'Dần': 'Mộc', 'Mão': 'Mộc',
  'Tỵ': 'Hỏa', 'Ngọ': 'Hỏa',
  'Thân': 'Kim', 'Dậu': 'Kim',
  'Thìn': 'Thổ', 'Tuất': 'Thổ', 'Sửu': 'Thổ', 'Mùi': 'Thổ'
};

// Phân loại Cung và Hào Thế - Ứng cho 64 quẻ
// 8 Quẻ trong mỗi cung:
// 1: Thuần (Thế 6, Ứng 3)
// 2: Sơ biến (Thế 1, Ứng 4)
// 3: Nhị biến (Thế 2, Ứng 5)
// 4: Tam biến (Thế 3, Ứng 6)
// 5: Tứ biến (Thế 4, Ứng 1)
// 6: Ngũ biến (Thế 5, Ứng 2)
// 7: Du Hồn (Thế 4, Ứng 1)
// 8: Quy Hồn (Thế 3, Ứng 6)
interface PalaceHexInfo {
  palace: string;
  shiLine: number;
  yingLine: number;
}

// Bảng tra cứu Cung, Thế, Ứng cho 64 quẻ (theo số thứ tự 1 - 64)
const HEX_PALACE_MAP: Record<number, PalaceHexInfo> = {
  1: { palace: 'Càn', shiLine: 6, yingLine: 3 }, // Càn
  2: { palace: 'Khôn', shiLine: 6, yingLine: 3 }, // Khôn
  3: { palace: 'Khảm', shiLine: 2, yingLine: 5 }, // Truân
  4: { palace: 'Ly', shiLine: 4, yingLine: 1 }, // Mông
  5: { palace: 'Khôn', shiLine: 4, yingLine: 1 }, // Nhu (Du Hồn)
  6: { palace: 'Ly', shiLine: 4, yingLine: 1 }, // Tụng (Du Hồn)
  7: { palace: 'Khảm', shiLine: 3, yingLine: 6 }, // Sư (Quy Hồn)
  8: { palace: 'Khôn', shiLine: 3, yingLine: 6 }, // Tỷ (Quy Hồn)
  9: { palace: 'Tốn', shiLine: 1, yingLine: 4 }, // Tiểu Súc
  10: { palace: 'Cấn', shiLine: 5, yingLine: 2 }, // Lý
  11: { palace: 'Khôn', shiLine: 3, yingLine: 6 }, // Thái
  12: { palace: 'Càn', shiLine: 3, yingLine: 6 }, // Bĩ
  13: { palace: 'Ly', shiLine: 3, yingLine: 6 }, // Đồng Nhân (Quy Hồn)
  14: { palace: 'Càn', shiLine: 3, yingLine: 6 }, // Đại Hữu (Quy Hồn)
  15: { palace: 'Đoài', shiLine: 5, yingLine: 2 }, // Khiêm
  16: { palace: 'Chấn', shiLine: 1, yingLine: 4 }, // Dự
  17: { palace: 'Chấn', shiLine: 3, yingLine: 6 }, // Tùy (Quy Hồn)
  18: { palace: 'Tốn', shiLine: 3, yingLine: 6 }, // Cổ (Quy Hồn)
  19: { palace: 'Khôn', shiLine: 2, yingLine: 5 }, // Lâm
  20: { palace: 'Càn', shiLine: 4, yingLine: 1 }, // Quan
  21: { palace: 'Tốn', shiLine: 5, yingLine: 2 }, // Phệ Hạp
  22: { palace: 'Cấn', shiLine: 1, yingLine: 4 }, // Bí
  23: { palace: 'Càn', shiLine: 5, yingLine: 2 }, // Bác
  24: { palace: 'Khôn', shiLine: 1, yingLine: 4 }, // Phục
  25: { palace: 'Tốn', shiLine: 4, yingLine: 1 }, // Vô Vọng
  26: { palace: 'Cấn', shiLine: 2, yingLine: 5 }, // Đại Súc
  27: { palace: 'Tốn', shiLine: 4, yingLine: 1 }, // Di (Du Hồn)
  28: { palace: 'Chấn', shiLine: 4, yingLine: 1 }, // Đại Quá (Du Hồn)
  29: { palace: 'Khảm', shiLine: 6, yingLine: 3 }, // Khảm
  30: { palace: 'Ly', shiLine: 6, yingLine: 3 }, // Ly
  31: { palace: 'Đoài', shiLine: 4, yingLine: 1 }, // Hàm
  32: { palace: 'Chấn', shiLine: 3, yingLine: 6 }, // Hằng
  33: { palace: 'Càn', shiLine: 2, yingLine: 5 }, // Độn
  34: { palace: 'Khôn', shiLine: 4, yingLine: 1 }, // Đại Tráng
  35: { palace: 'Càn', shiLine: 4, yingLine: 1 }, // Tấn (Du Hồn)
  36: { palace: 'Khảm', shiLine: 4, yingLine: 1 }, // Minh Di (Du Hồn)
  37: { palace: 'Tốn', shiLine: 2, yingLine: 5 }, // Gia Nhân
  38: { palace: 'Cấn', shiLine: 4, yingLine: 1 }, // Khuê
  39: { palace: 'Đoài', shiLine: 5, yingLine: 2 }, // Kiển
  40: { palace: 'Chấn', shiLine: 2, yingLine: 5 }, // Giải
  41: { palace: 'Cấn', shiLine: 3, yingLine: 6 }, // Tổn
  42: { palace: 'Tốn', shiLine: 3, yingLine: 6 }, // Ích
  43: { palace: 'Khôn', shiLine: 5, yingLine: 2 }, // Quái
  44: { palace: 'Càn', shiLine: 1, yingLine: 4 }, // Cấu
  45: { palace: 'Đoài', shiLine: 2, yingLine: 5 }, // Tụy
  46: { palace: 'Chấn', shiLine: 4, yingLine: 1 }, // Thăng
  47: { palace: 'Đoài', shiLine: 1, yingLine: 4 }, // Khốn
  48: { palace: 'Chấn', shiLine: 5, yingLine: 2 }, // Tỉnh
  49: { palace: 'Khảm', shiLine: 4, yingLine: 1 }, // Cách
  50: { palace: 'Ly', shiLine: 2, yingLine: 5 }, // Đỉnh
  51: { palace: 'Chấn', shiLine: 6, yingLine: 3 }, // Chấn
  52: { palace: 'Cấn', shiLine: 6, yingLine: 3 }, // Cấn
  53: { palace: 'Cấn', shiLine: 3, yingLine: 6 }, // Tiệm (Quy Hồn)
  54: { palace: 'Đoài', shiLine: 3, yingLine: 6 }, // Quy Muội (Quy Hồn)
  55: { palace: 'Khảm', shiLine: 5, yingLine: 2 }, // Phong
  56: { palace: 'Ly', shiLine: 1, yingLine: 4 }, // Lữ
  57: { palace: 'Tốn', shiLine: 6, yingLine: 3 }, // Tốn
  58: { palace: 'Đoài', shiLine: 6, yingLine: 3 }, // Đoài
  59: { palace: 'Ly', shiLine: 5, yingLine: 2 }, // Hoán
  60: { palace: 'Khảm', shiLine: 1, yingLine: 4 }, // Tiết
  61: { palace: 'Cấn', shiLine: 4, yingLine: 1 }, // Trung Phu (Du Hồn)
  62: { palace: 'Đoài', shiLine: 4, yingLine: 1 }, // Tiểu Quá (Du Hồn)
  63: { palace: 'Khảm', shiLine: 3, yingLine: 6 }, // Ký Tế
  64: { palace: 'Ly', shiLine: 3, yingLine: 6 }  // Vị Tế
};

// Tính Lục Thân giữa Ngũ Hành Cung và Ngũ Hành của Chi
function getLiuQin(palaceElement: ElementWuXing, branchElement: ElementWuXing): string {
  if (palaceElement === branchElement) return 'Huynh Đệ';

  const shengMap: Record<ElementWuXing, ElementWuXing> = {
    'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc'
  };

  const keMap: Record<ElementWuXing, ElementWuXing> = {
    'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc'
  };

  if (shengMap[palaceElement] === branchElement) return 'Tử Tôn'; // Cung sinh Chi
  if (shengMap[branchElement] === palaceElement) return 'Phụ Mẫu'; // Chi sinh Cung
  if (keMap[palaceElement] === branchElement) return 'Thê Tài'; // Cung khắc Chi
  if (keMap[branchElement] === palaceElement) return 'Quan Quỷ'; // Chi khắc Cung

  return 'Huynh Đệ';
}

// Tính Lục Thú dựa vào Thiên Can ngày
export function getSixBeasts(dayCan: string): string[] {
  // Lục thú: Thanh Long, Chu Tước, Câu Trần, Đằng Xà, Bạch Hổ, Huyền Vũ
  const allBeasts = ['Thanh Long', 'Chu Tước', 'Câu Trần', 'Đằng Xà', 'Bạch Hổ', 'Huyền Vũ'];
  let startIndex = 0;

  if (dayCan.includes('Giáp') || dayCan.includes('Ất')) startIndex = 0;
  else if (dayCan.includes('Bính') || dayCan.includes('Đinh')) startIndex = 1;
  else if (dayCan.includes('Mậu')) startIndex = 2;
  else if (dayCan.includes('Kỷ')) startIndex = 3;
  else if (dayCan.includes('Canh') || dayCan.includes('Tân')) startIndex = 4;
  else if (dayCan.includes('Nhâm') || dayCan.includes('Quý')) startIndex = 5;

  const result: string[] = [];
  for (let i = 0; i < 6; i++) {
    result.push(allBeasts[(startIndex + i) % 6]);
  }
  return result; // Hào 1 đến hào 6
}

// Tính Hỗ Quái (Nuclear Hexagram) từ 6 hào
export function getNuclearHexagram(lines: number[]): HexagramMeta {
  // Hạ quái của Hỗ quái = Hào 2, 3, 4 (chỉ số 1, 2, 3)
  // Thượng quái của Hỗ quái = Hào 3, 4, 5 (chỉ số 2, 3, 4)
  const nuclearLines = [lines[1], lines[2], lines[3], lines[2], lines[3], lines[4]];
  return findHexagramByLines(nuclearLines);
}

// Xây dựng bảng Lục Hào Nạp Giáp toàn diện
export function buildLiuyaoChart(
  queChu: HexagramMeta,
  movingLines: number[], // mảng các số hào động (1 đến 6)
  date?: Date
): LiuyaoChart {
  const d = date || new Date();
  const solar = Solar.fromDate(d);
  const lunar = solar.getLunar();

  const dayGanChi = `${lunar.getDayGan()} ${lunar.getDayZhi()}`;
  const monthGanChi = `${lunar.getMonthGan()} ${lunar.getMonthZhi()}`;
  const yearGanChi = `${lunar.getYearGan()} ${lunar.getYearZhi()}`;
  const hourGanChi = `${lunar.getTimeGan()} ${lunar.getTimeZhi()}`;

  const palaceInfo = HEX_PALACE_MAP[queChu.number] || { palace: queChu.trigramLower, shiLine: 6, yingLine: 3 };
  const palaceElement = EIGHT_PALACES[palaceInfo.palace]?.element || 'Kim';

  const sixBeasts = getSixBeasts(lunar.getDayGan());

  // Tính quẻ biến nếu có hào động
  let transformedHex: HexagramMeta | undefined = undefined;
  let transformedLinesArray: number[] | undefined = undefined;

  const movingSet = new Set(movingLines);

  if (movingLines.length > 0) {
    transformedLinesArray = queChu.lines.map((val, idx) => {
      const pos = idx + 1;
      return movingSet.has(pos) ? (val === 1 ? 0 : 1) : val;
    });
    transformedHex = findHexagramByLines(transformedLinesArray);
  }

  // Quẻ Hỗ
  const queHo = getNuclearHexagram(queChu.lines);

  // Lấy nạp giáp cho quẻ chủ
  const innerBranches = NAJIA_BRANCHES[queChu.trigramLower]?.inner || ['Tý', 'Dần', 'Thìn'];
  const outerBranches = NAJIA_BRANCHES[queChu.trigramUpper]?.outer || ['Ngọ', 'Thân', 'Tuất'];
  const allBranches = [...innerBranches, ...outerBranches];

  // Nạp giáp cho quẻ biến (nếu có)
  let transformedBranches: string[] = [];
  if (transformedHex) {
    const tInner = NAJIA_BRANCHES[transformedHex.trigramLower]?.inner || ['Tý', 'Dần', 'Thìn'];
    const tOuter = NAJIA_BRANCHES[transformedHex.trigramUpper]?.outer || ['Ngọ', 'Thân', 'Tuất'];
    transformedBranches = [...tInner, ...tOuter];
  }

  const posNames = ['Sơ Hào', 'Hào Nhị', 'Hào Tam', 'Hào Tứ', 'Hào Ngũ', 'Thượng Hào'];

  const lines: NajiaLineInfo[] = [];

  for (let i = 0; i < 6; i++) {
    const pos = i + 1;
    const isYang = queChu.lines[i] === 1;
    const isMoving = movingSet.has(pos);
    const branch = allBranches[i];
    const element = BRANCH_ELEMENT[branch] || 'Thổ';
    const liuQin = getLiuQin(palaceElement, element);
    const liuShou = sixBeasts[i];
    const isShi = pos === palaceInfo.shiLine;
    const isYing = pos === palaceInfo.yingLine;

    let transLineInfo: NajiaLineInfo['transformedLine'] = undefined;
    if (isMoving && transformedHex && transformedLinesArray) {
      const tBranch = transformedBranches[i];
      const tElement = BRANCH_ELEMENT[tBranch] || 'Thổ';
      // Lục thân của hào biến vẫn đối chiếu với ngũ hành cung của Quẻ Chủ
      const tLiuQin = getLiuQin(palaceElement, tElement);
      transLineInfo = {
        isYang: transformedLinesArray[i] === 1,
        branch: tBranch,
        element: tElement,
        ganChi: `${tBranch} ${tElement}`,
        liuQin: tLiuQin
      };
    }

    lines.push({
      position: pos,
      positionName: posNames[i],
      isYang,
      isMoving,
      branch,
      element,
      ganChi: `${branch} ${element}`,
      liuQin,
      liuShou,
      isShi,
      isYing,
      transformedLine: transLineInfo
    });
  }

  // Mai hoa Thể - Dụng (nếu có hào động)
  let meihua: LiuyaoChart['meihua'] = undefined;
  if (movingLines.length > 0) {
    const firstMove = movingLines[0];
    let tiTrigram = '';
    let yongTrigram = '';

    if (firstMove >= 4) {
      // Hào động ở Thượng quái -> Hạ quái là THỂ, Thượng quái là DỤNG
      tiTrigram = queChu.trigramLower;
      yongTrigram = queChu.trigramUpper;
    } else {
      // Hào động ở Hạ quái -> Thượng quái là THỂ, Hạ quái là DỤNG
      tiTrigram = queChu.trigramUpper;
      yongTrigram = queChu.trigramLower;
    }

    const tiElement = EIGHT_PALACES[tiTrigram]?.element || 'Kim';
    const yongElement = EIGHT_PALACES[yongTrigram]?.element || 'Kim';

    let relation = '';
    let evaluation = '';

    const shengMap: Record<ElementWuXing, ElementWuXing> = {
      'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc'
    };
    const keMap: Record<ElementWuXing, ElementWuXing> = {
      'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc'
    };

    if (tiElement === yongElement) {
      relation = 'Thể Dụng Tỷ Hòa (đồng hành tương trợ)';
      evaluation = 'Cát';
    } else if (shengMap[yongElement] === tiElement) {
      relation = 'Dụng Sinh Thể (người/việc sinh trợ cho mình)';
      evaluation = 'Đại Cát';
    } else if (shengMap[tiElement] === yongElement) {
      relation = 'Thể Sinh Dụng (hao tổn tâm lực, sinh xuất)';
      evaluation = 'Bình Hòa';
    } else if (keMap[tiElement] === yongElement) {
      relation = 'Thể Khắc Dụng (vất vả nỗ lực ắt đoạt tài lộc)';
      evaluation = 'Cát';
    } else if (keMap[yongElement] === tiElement) {
      relation = 'Dụng Khắc Thể (bị cản trở, áp lực khắc ngược)';
      evaluation = 'Tiểu Hung';
    }

    meihua = {
      tiTrigram,
      tiElement,
      yongTrigram,
      yongElement,
      relation,
      evaluation
    };
  }

  return {
    palace: `${palaceInfo.palace} Cung (${palaceElement})`,
    palaceElement,
    queChu,
    queBien: transformedHex,
    queHo,
    movingPositions: movingLines,
    lines,
    dayGanChi,
    monthGanChi,
    yearGanChi,
    hourGanChi,
    meihua
  };
}

// Phương pháp Mai Hoa Dịch Số theo Tâm Niệm (Nhập số)
export function castMeihuaByNumbers(num1: number, num2: number, movingInput?: number): {
  queChu: HexagramMeta;
  movingLines: number[];
  queBien: HexagramMeta;
} {
  const n1 = Math.abs(num1) || 1;
  const n2 = Math.abs(num2) || 1;

  // Thượng quái = (n1 % 8) || 8 -> index = (rem - 1)
  const rem1 = n1 % 8 === 0 ? 8 : n1 % 8;
  const rem2 = n2 % 8 === 0 ? 8 : n2 % 8;

  const upperTrigram = MEIHUA_TRIGRAM_ORDER[rem1 - 1];
  const lowerTrigram = MEIHUA_TRIGRAM_ORDER[rem2 - 1];

  // Hào động = (n1 + n2) % 6 || 6
  let movingLine = movingInput ? (movingInput >= 1 && movingInput <= 6 ? movingInput : ((n1 + n2) % 6 || 6)) : ((n1 + n2) % 6 || 6);

  // Tìm quẻ chủ có thượng quái và hạ quái tương ứng
  const queChu = HEXAGRAMS_64.find(h => h.trigramUpper === upperTrigram && h.trigramLower === lowerTrigram) || HEXAGRAMS_64[0];

  // Tính quẻ biến
  const movingSet = new Set([movingLine]);
  const transformedLines = queChu.lines.map((val, idx) => (movingSet.has(idx + 1) ? (val === 1 ? 0 : 1) : val));
  const queBien = findHexagramByLines(transformedLines);

  return {
    queChu,
    movingLines: [movingLine],
    queBien
  };
}

// Phương pháp Mai Hoa Dịch Số theo Thời Gian Âm Lịch
export function castMeihuaByCurrentTime(date?: Date): {
  queChu: HexagramMeta;
  movingLines: number[];
  queBien: HexagramMeta;
  timeDetails: {
    yearZhiIndex: number;
    lunarMonth: number;
    lunarDay: number;
    hourZhiIndex: number;
  };
} {
  const d = date || new Date();
  const solar = Solar.fromDate(d);
  const lunar = solar.getLunar();

  // Địa chi năm: Tý=1 ... Hợi=12
  const zhiList = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const yZhi = lunar.getYearZhi();
  const yearZhiIndex = (zhiList.indexOf(yZhi) >= 0 ? zhiList.indexOf(yZhi) : 0) + 1;

  const lunarMonth = Math.abs(lunar.getMonth());
  const lunarDay = Math.abs(lunar.getDay());

  const hZhi = lunar.getTimeZhi();
  const hourZhiIndex = (zhiList.indexOf(hZhi) >= 0 ? zhiList.indexOf(hZhi) : 0) + 1;

  // Thượng quái = (Năm + Tháng + Ngày) % 8
  const sumUpper = yearZhiIndex + lunarMonth + lunarDay;
  const remUpper = sumUpper % 8 === 0 ? 8 : sumUpper % 8;
  const upperTrigram = MEIHUA_TRIGRAM_ORDER[remUpper - 1];

  // Hạ quái = (Năm + Tháng + Ngày + Giờ) % 8
  const sumLower = sumUpper + hourZhiIndex;
  const remLower = sumLower % 8 === 0 ? 8 : sumLower % 8;
  const lowerTrigram = MEIHUA_TRIGRAM_ORDER[remLower - 1];

  // Hào động = (Năm + Tháng + Ngày + Giờ) % 6
  const movingLine = sumLower % 6 === 0 ? 6 : sumLower % 6;

  const queChu = HEXAGRAMS_64.find(h => h.trigramUpper === upperTrigram && h.trigramLower === lowerTrigram) || HEXAGRAMS_64[0];
  const movingSet = new Set([movingLine]);
  const transformedLines = queChu.lines.map((val, idx) => (movingSet.has(idx + 1) ? (val === 1 ? 0 : 1) : val));
  const queBien = findHexagramByLines(transformedLines);

  return {
    queChu,
    movingLines: [movingLine],
    queBien,
    timeDetails: {
      yearZhiIndex,
      lunarMonth,
      lunarDay,
      hourZhiIndex
    }
  };
}
