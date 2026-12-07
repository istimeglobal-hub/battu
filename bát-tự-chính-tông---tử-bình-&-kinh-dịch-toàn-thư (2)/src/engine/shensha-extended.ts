// -*- coding: utf-8 -*-
/** Bảng tra 26+ thần sát */

import { ZHI_VI, GAN_VI } from './data.ts';

export const TIEN_AT: Record<string, string[]> = { "甲":["丑","未"],"乙":["子","申"],"丙":["亥","酉"],"丁":["亥","酉"],"戊":["丑","未"],"己":["子","申"],"庚":["丑","未"],"辛":["寅","午"],"壬":["卯","巳"],"癸":["卯","巳"] };
export const THAI_CUC: Record<string, string[]> = { "甲":["子","午"],"乙":["子","午"],"丙":["卯","酉"],"丁":["卯","酉"],"戊":["辰","戌","丑","未"],"己":["辰","戌","丑","未"],"庚":["寅","亥"],"辛":["寅","亥"],"壬":["巳","申"],"癸":["巳","申"] };
export const QUOC_AN: Record<string, string> = { "甲":"戌","乙":"亥","丙":"丑","丁":"寅","戊":"丑","己":"寅","庚":"辰","辛":"巳","壬":"未","癸":"申" };
export const PHUC_DUC: Record<string, string> = { "甲":"寅","乙":"丑","丙":"子","丁":"亥","戊":"申","己":"未","庚":"午","辛":"巳","壬":"辰","癸":"卯" };
export const THIEN_Y: Record<string, string> = { "甲":"卯","乙":"寅","丙":"丑","丁":"子","戊":"亥","己":"戌","庚":"酉","辛":"申","壬":"未","癸":"午" };
export const HONG_DIEM: Record<string, string> = { "甲":"午","乙":"午","丙":"寅","丁":"未","戊":"辰","己":"辰","庚":"戌","辛":"酉","壬":"子","癸":"申" };
export const LUU_HA: Record<string, string> = { "甲":"酉","乙":"戌","丙":"未","丁":"申","戊":"巳","己":"午","庚":"辰","辛":"卯","壬":"亥","癸":"寅" };
export const THIEN_TRU: Record<string, string[]> = { "甲":["巳","午"],"乙":["午","未"],"丙":["子","申"],"丁":["巳","酉"],"戊":["午","申"],"己":["申","酉"],"庚":["亥","辰"],"辛":["子","巳"],"壬":["寅","丑"],"癸":["卯","未"] };
export const THAP_LINH: Record<string, string> = { "甲":"子","乙":"亥","丙":"辰","丁":"巳","戊":"午","己":"未","庚":"戌","辛":"丑","壬":"寅","癸":"卯" };
export const NGU_QUY: Record<string, string> = { "甲":"丑","乙":"子","丙":"亥","丁":"戌","戊":"酉","己":"申","庚":"未","辛":"午","壬":"巳","癸":"辰" };

export const HOA_CAI: Record<string, string> = {
  "申":"辰","子":"辰","辰":"辰",
  "寅":"戌","午":"戌","戌":"戌",
  "巳":"丑","酉":"丑","丑":"丑",
  "亥":"未","卯":"未","未":"未"
};

export const TUONG_TINH: Record<string, string> = { "申":"子","子":"子","辰":"子","寅":"午","午":"午","戌":"午","巳":"酉","酉":"酉","丑":"酉","亥":"卯","卯":"卯","未":"卯" };
export const KIM_QUY: Record<string, string> = { ...TUONG_TINH };
export const CO_THAN: Record<string, string> = { "亥":"寅","子":"寅","丑":"寅","寅":"巳","卯":"巳","辰":"巳","巳":"申","午":"申","未":"申","申":"亥","酉":"亥","戌":"亥" };
export const QUA_TU: Record<string, string> = { "亥":"戌","子":"戌","丑":"戌","寅":"丑","卯":"丑","辰":"丑","巳":"辰","午":"辰","未":"辰","申":"未","酉":"未","戌":"未" };
export const QUYEN_THIET: Record<string, string> = { "申":"戌","子":"戌","辰":"戌","寅":"巳","午":"巳","戌":"巳","巳":"丑","酉":"丑","丑":"丑","亥":"申","卯":"申","未":"申" };
export const CACH_GIAC: Record<string, string> = { "申":"寅","子":"寅","辰":"寅","寅":"子","午":"子","戌":"子","巳":"卯","酉":"卯","丑":"卯","亥":"酉","卯":"酉","未":"酉" };
export const TANG_MON: Record<string, string> = { "子":"寅","丑":"卯","寅":"辰","卯":"巳","辰":"午","巳":"未","午":"申","未":"酉","申":"戌","酉":"亥","戌":"子","亥":"丑" };
export const THIEN_CAU: Record<string, string> = { "子":"戌","丑":"亥","寅":"子","卯":"丑","辰":"寅","巳":"卯","午":"辰","未":"巳","申":"午","酉":"未","戌":"申","亥":"酉" };
export const TAI_SAT: Record<string, string> = { "申":"午","子":"午","辰":"午","寅":"子","午":"子","戌":"子","巳":"卯","酉":"卯","丑":"卯","亥":"酉","卯":"酉","未":"酉" };
export const DIA_GIAI: Record<string, string> = { "子":"未","丑":"午","寅":"巳","卯":"辰","辰":"卯","巳":"寅","午":"丑","未":"子","申":"酉","酉":"申","戌":"亥","亥":"戌" };
export const GIAI_THAN: Record<string, string> = { "子":"戌","丑":"酉","寅":"申","卯":"未","辰":"午","巳":"巳","午":"辰","未":"卯","申":"寅","酉":"丑","戌":"子","亥":"亥" };
export const HONG_LOAN: Record<string, string> = { "子":"卯","丑":"寅","寅":"丑","卯":"子","辰":"亥","巳":"戌","午":"酉","未":"申","申":"未","酉":"午","戌":"巳","亥":"辰" };
export const THIEN_HY: Record<string, string> = { "子":"酉","丑":"申","寅":"未","卯":"午","辰":"巳","巳":"辰","午":"卯","未":"寅","申":"丑","酉":"子","戌":"亥","亥":"戌" };
export const THAI_AM: Record<string, string> = { "子":"戌","丑":"亥","寅":"子","卯":"丑","辰":"寅","巳":"卯","午":"辰","未":"巳","申":"午","酉":"未","戌":"申","亥":"酉" };
export const QUAN_PHU: Record<string, string> = { "子":"辰","丑":"巳","寅":"午","卯":"未","辰":"申","巳":"酉","午":"戌","未":"亥","申":"子","酉":"丑","戌":"寅","亥":"卯" };
export const CAU_GIAO: Record<string, string[]> = { "申":["卯","酉"],"子":["卯","酉"],"辰":["卯","酉"],"寅":["丑","未"],"午":["丑","未"],"戌":["丑","未"],"巳":["申","寅"],"酉":["申","寅"],"丑":["申","寅"],"亥":["巳","亥"],"卯":["巳","亥"],"未":["巳","亥"] };
export const TUE_HINH: Record<string, string> = { "子":"卯","丑":"戌","寅":"巳","卯":"子","辰":"辰","巳":"申","午":"午","未":"丑","申":"寅","酉":"酉","戌":"未","亥":"亥" };
export const HAM_TRI: Record<string, string> = { "申":"酉","子":"酉","辰":"酉","寅":"卯","午":"卯","戌":"卯","巳":"午","酉":"午","丑":"午","亥":"子","卯":"子","未":"子" };
export const THIEN_CUONG: Record<string, string> = { "寅":"巳","卯":"子","辰":"午","巳":"未","午":"寅","未":"卯","申":"辰","酉":"亥","戌":"申","亥":"酉","子":"戌","丑":"丑" };
export const HUYET_NHAN: Record<string, string> = { "寅":"丑","卯":"戌","辰":"未","巳":"寅","午":"亥","未":"申","申":"卯","酉":"子","戌":"酉","亥":"辰","子":"丑","丑":"午" };

const PILLAR_VI: Record<number, string> = { 0: "Niên", 1: "Nguyệt", 2: "Nhật", 3: "Thời" };

function findPositions(targetZhi: string, allZhis: string[]) {
  const r: number[] = [];
  for (let i = 0; i < allZhis.length; i++) if (allZhis[i] === targetZhi) r.push(i);
  return r;
}

export function analyzeShenshaExtended(sizhu: any) {
  const dayGan = sizhu.day.gan;
  const yearGan = sizhu.year.gan;
  const yearZhi = sizhu.year.zhi;
  const dayZhi = sizhu.day.zhi;
  const monthZhi = sizhu.month.zhi;
  const allZhis = ["year","month","day","hour"].map(p => sizhu[p].zhi);

  const catList: string[] = [];
  const hungList: string[] = [];
  const details: string[] = [];

  function addSao(tenSao: string, targetZhi?: string, kind="cat", source="nhật can") {
    if (!targetZhi) return;
    if (allZhis.includes(targetZhi)) {
      const posStr = findPositions(targetZhi, allZhis).map(i => PILLAR_VI[i]).join(", ");
      const detail = `${tenSao} (${source}) tại ${ZHI_VI[targetZhi] || targetZhi} — trụ ${posStr}`;
      if (!details.includes(detail)) {
        (kind === "cat" ? catList : hungList).push(tenSao);
        details.push(detail);
      }
    }
  }

  // ── CÁT TINH ──
  (THAI_CUC[dayGan] || []).forEach(z => addSao("Thái Cực Q.Nhân", z, "cat", "nhật can"));
  addSao("Quốc Ấn", QUOC_AN[dayGan], "cat", "nhật can");
  addSao("Phúc Đức", PHUC_DUC[dayGan], "cat", "nhật can");
  addSao("Thiên Y", THIEN_Y[dayGan], "cat", "nhật can");
  (THIEN_TRU[dayGan] || []).forEach(z => addSao("Thiên Trù", z, "cat", "nhật can"));
  addSao("Thập Linh", THAP_LINH[dayGan], "cat", "nhật can");
  addSao("Ngũ Quý", NGU_QUY[yearGan], "cat", "niên can");
  addSao("Thiên Cương", THIEN_CUONG[monthZhi], "cat", "nguyệt chi");

  addSao("Hoa Cái", HOA_CAI[yearZhi], "cat", "niên chi");
  if (HOA_CAI[dayZhi] !== HOA_CAI[yearZhi]) {
    addSao("Hoa Cái (nhật)", HOA_CAI[dayZhi], "cat", "nhật chi");
  }

  const tt = TUONG_TINH[yearZhi];
  if (tt) addSao("Tướng Tinh", tt, "cat", "niên chi");
  const tt2 = TUONG_TINH[dayZhi];
  if (tt2 && tt2 !== tt) addSao("Tướng Tinh (nhật)", tt2, "cat", "nhật chi");

  const kq = KIM_QUY[yearZhi];
  if (kq) addSao("Kim Quỹ", kq, "cat", "niên chi");

  addSao("Địa Giải", DIA_GIAI[yearZhi], "cat", "niên chi");
  addSao("Giải Thần", GIAI_THAN[yearZhi], "cat", "niên chi");
  addSao("Hồng Loan", HONG_LOAN[yearZhi], "cat", "niên chi");
  addSao("Thiên Hỷ", THIEN_HY[yearZhi], "cat", "niên chi");
  addSao("Thái Âm", THAI_AM[yearZhi], "cat", "niên chi");

  // ── HUNG TINH ──
  addSao("Hồng Diễm", HONG_DIEM[dayGan], "hung", "nhật can");
  addSao("Lưu Hà", LUU_HA[dayGan], "hung", "nhật can");
  addSao("Cô Thần", CO_THAN[yearZhi], "hung", "niên chi");
  addSao("Quả Tú", QUA_TU[yearZhi], "hung", "niên chi");
  addSao("Quyền Thiệt", QUYEN_THIET[yearZhi], "hung", "niên chi");
  addSao("Cách Giác", CACH_GIAC[yearZhi], "hung", "niên chi");
  addSao("Tang Môn", TANG_MON[yearZhi], "hung", "niên chi");
  addSao("Thiên Cẩu", THIEN_CAU[yearZhi], "hung", "niên chi");
  addSao("Tai Sát", TAI_SAT[yearZhi], "hung", "niên chi");
  addSao("Huyết Nhẫn", HUYET_NHAN[monthZhi], "hung", "nguyệt chi");
  addSao("Quan Phù", QUAN_PHU[yearZhi], "hung", "niên chi");
  (CAU_GIAO[yearZhi] || []).forEach(z => addSao("Câu Giáo", z, "hung", "niên chi"));
  addSao("Tuế Hình", TUE_HINH[yearZhi], "hung", "niên chi");
  addSao("Hàm Trì", HAM_TRI[yearZhi], "hung", "niên chi");

  return {
    cat: [...new Set(catList)],
    hung: [...new Set(hungList)],
    details,
    total: details.length
  };
}
