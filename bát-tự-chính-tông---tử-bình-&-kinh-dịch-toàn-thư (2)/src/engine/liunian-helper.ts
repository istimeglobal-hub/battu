// -*- coding: utf-8 -*-
import {
  GAN, ZHI, GAN_VI, ZHI_VI, ZHI_CANG,
  getShishen, SHISHEN_VI, THAN_SAT_MEANING, THAN_SAT_12_ORDER
} from './data.ts';

// ── Không Vong ──────────────────────────────────────────────
export function getKongwang(gan: string, zhi: string) {
  const gIdx = GAN.indexOf(gan);
  const zIdx = ZHI.indexOf(zhi);
  const startIdx = (zIdx - gIdx + 12) % 12;
  return [ZHI[(startIdx + 10) % 12], ZHI[(startIdx + 11) % 12]];
}

export function analyzeKongwang(sizhu: any) {
  const pillars = ["year", "month", "day", "hour"];
  const allZhis = pillars.map(p => sizhu[p].zhi);
  const result: Record<string, any> = {};
  for (const p of pillars) {
    const { gan, zhi } = sizhu[p];
    const [kw1, kw2] = getKongwang(gan, zhi);
    const hits: string[] = [];
    pillars.forEach((other, i) => {
      if (other === p) return;
      if (allZhis[i] === kw1 || allZhis[i] === kw2) hits.push(other);
    });
    result[p] = { gan, zhi, kw1, kw2, kw1_vi: ZHI_VI[kw1], kw2_vi: ZHI_VI[kw2], hits };
  }
  return result;
}

// ── 12 Thần Sát lưu niên ────────────────────────────────────
export function get12ThanSat(nienChi: string, liunianChi: string) {
  const offset = (ZHI.indexOf(liunianChi) - ZHI.indexOf(nienChi) + 12) % 12;
  return THAN_SAT_12_ORDER[offset];
}

export function getThanSatType(tenSat: string) {
  return (THAN_SAT_MEANING[tenSat] || {}).type || "";
}

// ── Lưu niên theo đại vận ───────────────────────────────────
export function getYearGanzhi(year: number): [string, string] {
  return [GAN[(year - 4) % 10], ZHI[(year - 4) % 12]];
}

export function getLiunianShishen(lnGan: string, lnZhi: string, riCan: string): [string, string] {
  const ssGan = getShishen(riCan, lnGan);
  const benCan = ZHI_CANG[lnZhi][0][0];
  const ssZhi = getShishen(riCan, benCan);
  return [ssGan, ssZhi];
}

export function renderDayunTable(dayunList: any[], riCan: string, birthYear: number, nienChi: string | null = null) {
  const lines: string[] = [];
  if (!dayunList || !birthYear) return lines;

  dayunList.forEach((dy, idx) => {
    const ganVi = dy.gan_vi || GAN_VI[dy.gan];
    const zhiVi = dy.zhi_vi || ZHI_VI[dy.zhi];
    const ageStart = dy.age_start || 0;
    const ageEnd = dy.age_end !== undefined ? dy.age_end : ageStart + 9;
    const yearStart = birthYear + ageStart - 1;
    const yearEnd = birthYear + ageEnd - 1;

    const ssDv = getShishen(riCan, dy.gan);
    const ssDvVi = SHISHEN_VI[ssDv] || ssDv;

    const cangStr = (ZHI_CANG[dy.zhi] || []).map(([c]) => {
      const ss = getShishen(riCan, c);
      return `${GAN_VI[c]}(${SHISHEN_VI[ss] || ss})`;
    }).join(" · ");

    lines.push("");
    lines.push(`  ┌─ ĐẠI VẬN ${idx + 1}: ${ganVi} ${zhiVi}   (${ageStart}–${ageEnd} tuổi, ${yearStart}–${yearEnd})`);
    lines.push(`  │  Can ${ganVi} = ${ssDvVi}  |  Chi ${zhiVi} tàng: ${cangStr}`);
    lines.push(`  │`);

    for (let year = yearStart; year <= yearEnd; year++) {
      const [lnGan, lnZhi] = getYearGanzhi(year);
      const [ssGan, ssZhi] = getLiunianShishen(lnGan, lnZhi, riCan);
      const age = year - birthYear + 1;
      let line = `  │  ${year} (${String(age).padStart(2)}t):  ${GAN_VI[lnGan]} ${ZHI_VI[lnZhi].padEnd(4)}  — ${(SHISHEN_VI[ssGan]||ssGan).padEnd(12)} | ${(SHISHEN_VI[ssZhi]||ssZhi).padEnd(12)}`;
      if (nienChi) {
        const sao = get12ThanSat(nienChi, lnZhi);
        const kind = getThanSatType(sao);
        const marker = kind === "cat" ? "⭐" : (kind === "hung" ? "⚠ " : "  ");
        line += `  | ${marker}${sao}`;
      }
      lines.push(line);
    }
    lines.push(`  └─`);
  });
  return lines;
}
