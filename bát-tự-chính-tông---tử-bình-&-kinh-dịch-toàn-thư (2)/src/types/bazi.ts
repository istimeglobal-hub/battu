export type WuXing = 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';

export type HeavenlyStem = 'Giáp' | 'Ất' | 'Bính' | 'Đinh' | 'Mậu' | 'Kỷ' | 'Canh' | 'Tân' | 'Nhâm' | 'Quý';

export type EarthlyBranch = 'Tý' | 'Sửu' | 'Dần' | 'Mão' | 'Thìn' | 'Tỵ' | 'Ngọ' | 'Mùi' | 'Thân' | 'Dậu' | 'Tuất' | 'Hợi';

export interface HiddenStem {
  stem: HeavenlyStem;
  element: WuXing;
  god: string; // Thập Thần
  percentage?: number;
}

export interface Pillar {
  stem: HeavenlyStem;
  stemElement: WuXing;
  branch: EarthlyBranch;
  branchElement: WuXing;
  stemGod: string; // Thập Thần của Can
  hiddenStems: HiddenStem[];
  naYin: string; // Nạp Âm
  naYinElement: WuXing;
  phase12: string; // Vòng Tràng Sinh
  shenSha?: string[]; // Thần Sát
}

export interface LuckPillar {
  order: number;
  ageStart: number;
  ageEnd: number;
  yearStart: number;
  stem: HeavenlyStem;
  branch: EarthlyBranch;
  element: WuXing;
  stemGod: string;
  phase12?: string;
}

export interface BaziChart {
  id?: string;
  fullName: string;
  gender: 'Nam' | 'Nữ';
  solarDate: string; // YYYY-MM-DD
  birthHour: number; // 0-23
  birthMinute: number; // 0-59
  lunarDate: string; // ví dụ: "Ngày 15 tháng 4 năm Giáp Thân"
  timeZone: number; // GMT offset (e.g. 7, 9, -5...)
  country?: string;
  placeOfBirth?: string;

  // 4 Trụ
  yearPillar: Pillar;
  monthPillar: Pillar;
  dayPillar: Pillar;
  hourPillar: Pillar;

  // Cốt lõi mệnh lý
  dayMaster: HeavenlyStem; // Nhật Chủ
  dayMasterElement: WuXing;
  strength: 'Thân Vượng' | 'Thân Nhược' | 'Thân Trung Hòa' | 'Tòng Cách';
  pattern: string; // Cách cục: Chính Quan cách, Thiên Tài cách, v.v.

  // Dụng hỷ kỵ
  usefulGod: WuXing; // Dụng Thần
  favorableGod: WuXing; // Hỷ Thần
  unfavorableGod: WuXing; // Kỵ Thần
  idleGod?: WuXing; // Nhàn Thần

  // Bát trạch & Cung phi
  guaMing: string; // Cung Phi / Mệnh Quái: Càn, Khảm, Cấn, Chấn, Tốn, Ly, Khôn, Đoài
  guaGroup: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh';
  favorableDirections: string[]; // 4 hướng tốt
  unfavorableDirections: string[]; // 4 hướng xấu

  // Đại vận & Thần sát
  luckPillars: LuckPillar[];
  shenShaList: string[]; // Danh sách Thần Sát
  elementPercentages?: Record<WuXing, number>;
}

export interface Profile {
  id: string;
  name: string;
  gender: 'Nam' | 'Nữ';
  birthDate: string; // YYYY-MM-DD
  birthHour: number;
  birthMinute: number;
  birthPlace: string;
  country?: string;
  gmtOffset?: number;
  notes?: string;
  chart?: BaziChart;
  createdAt: number;
}
