// -*- coding: utf-8 -*-
/**
 * Phân tích nâng cao cho Bát Tự
 */

import {
  GAN_WX, GAN_VI, ZHI_WX, ZHI_VI, WX_VI, WX_KE, WX_SHENG, GAN_HE, GAN_HE_WX,
  ZHI_CHONG, ZHI_LIUHE, ZHI_SANHE, ZHI_SANHUI, ZHI_XING, ZHI_HAI, ZHI_PHA,
  ZHI_CANG, ZHI_6HES, GAN_YY, ZHI_YY, getShishen, SHISHEN_VI, getChangsheng,
  CS_VI, KINH_DUONG, KHO_CUA_HANH, TIANYI, WENCHANG, TAOHUA, YIMA,
  LUU_NIEN_THAN_SAT, THAN_SAT_MEANING,
  PHAM_THAI_TUE, XUNG_THAI_TUE, HINH_THAI_TUE, HAI_THAI_TUE,
  PHA_THAI_TUE, CHAN_THAI_TUE,
  GAN, ZHI
} from './data.ts';
import { analyzeShenshaExtended } from './shensha-extended.ts';
import { getThaiNguyenCungMenh } from './thai-nguyen-cung-menh.ts';

// ── 1. ĐIỀU CHỈNH ĐIỂM NGŨ HÀNH ──────────────────────────────
export function adjustScoresForRelationships(sizhu: any, scores: Record<string, number>) {
  const adjusted = { ...scores };
  const zhis = ["year", "month", "day", "hour"].map(p => sizhu[p].zhi);
  const gans = ["year", "month", "day", "hour"].map(p => sizhu[p].gan);

  for (let i = 0; i < gans.length; i++) {
    for (let j = i + 1; j < gans.length; j++) {
      if (GAN_HE[gans[i]] === gans[j]) {
        const pair = [gans[i], gans[j]].sort().join("");
        const huaWx = GAN_HE_WX[pair];
        if (huaWx) adjusted[huaWx] = (adjusted[huaWx] || 0) + 1.5;
      }
    }
  }
  for (const [triple, wx] of ZHI_SANHE) {
    if ([...triple].every(z => zhis.includes(z))) adjusted[wx] = (adjusted[wx] || 0) + 2.0;
  }
  for (const [triple, wx] of ZHI_SANHUI) {
    if ([...triple].every(z => zhis.includes(z))) adjusted[wx] = (adjusted[wx] || 0) + 1.5;
  }
  for (const [z1, z2] of Object.entries(ZHI_LIUHE)) {
    if (zhis.includes(z1) && zhis.includes(z2)) {
      const wx1 = ZHI_WX[z1], wx2 = ZHI_WX[z2];
      adjusted[wx1] = (adjusted[wx1] || 0) + 0.8;
      adjusted[wx2] = (adjusted[wx2] || 0) + 0.8;
    }
  }
  for (const [z1, z2] of Object.entries(ZHI_CHONG)) {
    if (zhis.includes(z1) && zhis.includes(z2)) {
      const wx1 = ZHI_WX[z1], wx2 = ZHI_WX[z2];
      adjusted[wx1] = Math.max(0, (adjusted[wx1] || 0) - 0.5);
      adjusted[wx2] = Math.max(0, (adjusted[wx2] || 0) - 0.5);
    }
  }
  for (const wx of Object.keys(adjusted)) adjusted[wx] = Math.max(0, adjusted[wx]);
  return adjusted;
}

// ── 2. TỔ HỢP THẬP THẦN ──────────────────────────────────────
export function analyzeShishenPatterns(sizhu: any, riCan: string) {
  const notes: string[] = [];
  const allGans = ["year", "month", "day", "hour"].map(p => sizhu[p].gan);
  const ssCount: Record<string, number> = {};
  for (const g of allGans) {
    if (g === riCan) continue;
    const ss = getShishen(riCan, g);
    ssCount[ss] = (ssCount[ss] || 0) + 1;
  }
  if (ssCount['食神'] && ssCount['七杀']) notes.push("食神制杀 – Thông minh, giải quyết khó khăn tốt, nhưng áp lực cao.");
  if (ssCount['伤官'] && ssCount['正官']) notes.push("伤官见官 – Dễ thị phi, mâu thuẫn cấp trên, cần kiềm chế.");
  if (ssCount['正印'] && ssCount['伤官']) notes.push("印星制伤官 – Học vấn cao, nghề nghiệp ổn định.");
  if (ssCount['偏财'] && ssCount['劫财']) notes.push("劫财见偏财 – Dễ hao tài, nhưng nếu thân vượng có thể kinh doanh.");
  if (ssCount['正财'] && ssCount['正官']) notes.push("财官相生 – Công danh, tài lộc thuận lợi.");
  if (ssCount['偏印'] && ssCount['食神']) notes.push("枭神夺食 – Khó khăn trong kế hoạch, cần kiên trì.");
  if ((ssCount['劫财'] || 0) >= 2 && (ssCount['正财'] || 0) >= 1) notes.push("劫财重重 – Dễ hao tài, cẩn thận cho vay mượn.");
  if ((ssCount['正官'] || 0) >= 2) notes.push("双官透出 – Quyền lực kép, áp lực, cần Ấn hóa giải.");
  if ((ssCount['七杀'] || 0) >= 2 && !ssCount['正印']) notes.push("杀重无印 – Áp lực nặng, dễ bệnh tật, cần tu thân.");
  if ((ssCount['正财'] || 0) >= 2 && !ssCount['比肩']) notes.push("财多身弱 – Giàu nhưng khó giữ, cần Ấn hoặc Tỷ.");
  return notes;
}

// ── 3. PHÂN TÍCH VỊ TRÍ TỨ TRỤ ──────────────────────────────
export function analyzePillars(sizhu: any, riCan: string, gender = "male") {
  const result: Record<string, any> = {};
  for (const p of ['year', 'month', 'day', 'hour']) {
    const gan = sizhu[p].gan;
    const zhi = sizhu[p].zhi;
    const ss = p !== 'day' ? getShishen(riCan, gan) : 'Nhật Chủ';
    const cs = getChangsheng(riCan, zhi);
    let meaning = "";
    if (p === 'year') meaning = "Tổ tiên, gia đình gốc, môi trường ban đầu. ";
    else if (p === 'month') meaning = "Cha mẹ, anh em, sự nghiệp, bạn bè. ";
    else if (p === 'day') meaning = "Bản thân, phối ngẫu. ";
    else if (p === 'hour') meaning = "Con cái, hậu vận. ";

    if (ss !== 'Nhật Chủ') {
      meaning += `Thập thần: ${SHISHEN_VI[ss] || ss}. `;
      if (['正官', '七杀'].includes(ss)) meaning += "Có trách nhiệm, quyền uy, có thể giữ chức vụ. ";
      else if (['正财', '偏财'].includes(ss)) meaning += "Quan tâm đến tài sản, vật chất, có khả năng kiếm tiền. ";
      else if (['正印', '偏印'].includes(ss)) meaning += "Học vấn, tri thức, sự bảo trợ. ";
      else if (['食神', '伤官'].includes(ss)) meaning += "Sáng tạo, tài năng, thích tự do. ";
      else if (['比肩', '劫财'].includes(ss)) meaning += "Cạnh tranh, hợp tác, bạn bè. ";
    }
    meaning += `Trường Sinh: ${CS_VI[cs] || cs}.`;
    result[p] = { gan, zhi, ss, cs, meaning };
  }
  return result;
}

// ── 4. THẦN SÁT CƠ BẢN ──────────────────────────────────────
export function analyzeShensha(sizhu: any) {
  const notes: string[] = [];
  const dayGan = sizhu.day.gan;
  const yearZhi = sizhu.year.zhi, dayZhi = sizhu.day.zhi;
  const allZhis = ["year", "month", "day", "hour"].map(p => sizhu[p].zhi);

  for (const zhi of (TIANYI[dayGan] || [])) {
    if (allZhis.includes(zhi)) notes.push(`Thiên Ất Quý Nhân tại ${ZHI_VI[zhi]} → có quý nhân giúp đỡ.`);
  }
  const wc = WENCHANG[dayGan];
  if (wc && allZhis.includes(wc)) notes.push(`Văn Xương tại ${ZHI_VI[wc]} → học giỏi, tài văn chương.`);
  const th = TAOHUA[yearZhi] || TAOHUA[dayZhi];
  if (th && allZhis.includes(th)) notes.push(`Đào Hoa tại ${ZHI_VI[th]} → duyên tình cảm phong phú.`);
  const ym = YIMA[yearZhi] || YIMA[dayZhi];
  if (ym && allZhis.includes(ym)) notes.push(`Dịch Mã tại ${ZHI_VI[ym]} → hay đi xa, thay đổi nơi ở.`);
  return notes;
}

// ── 5. QUAN HỆ HỢP-XUNG-HÌNH-HẠI CƠ BẢN ──────────────────────
export function analyzeRelationships(sizhu: any) {
  const notes: string[] = [];
  const zhis = ["year", "month", "day", "hour"].map(p => sizhu[p].zhi);

  for (const [z1, z2] of Object.entries(ZHI_CHONG)) {
    if (zhis.includes(z1) && zhis.includes(z2))
      notes.push(`Xung: ${ZHI_VI[z1]} – ${ZHI_VI[z2]} → thay đổi, mâu thuẫn.`);
  }
  for (const [z1, z2] of Object.entries(ZHI_LIUHE)) {
    if (zhis.includes(z1) && zhis.includes(z2))
      notes.push(`Hợp: ${ZHI_VI[z1]} – ${ZHI_VI[z2]} → hòa hợp, kết nối.`);
  }
  for (const [triple, wx] of ZHI_SANHE) {
    if ([...triple].every(z => zhis.includes(z))) {
      const names = [...triple].map(z => ZHI_VI[z]).join(", ");
      notes.push(`Tam hợp ${names} hóa ${WX_VI[wx]} → thế cục mạnh.`);
    }
  }
  for (const [triple, wx] of ZHI_SANHUI) {
    if ([...triple].every(z => zhis.includes(z))) {
      const names = [...triple].map(z => ZHI_VI[z]).join(", ");
      notes.push(`Tam hội ${names} hội phương ${WX_VI[wx]} → ủng hộ mạnh.`);
    }
  }
  for (const xingSet of ZHI_XING) {
    if (xingSet instanceof Set) {
      if ([...xingSet].every(z => zhis.includes(z))) {
        notes.push(`Hình: ${[...xingSet].map(z => ZHI_VI[z]).join(", ")} → căng thẳng, bệnh tật.`);
      }
    } else if (zhis.includes(xingSet as string)) {
      notes.push(`Tự hình: ${ZHI_VI[xingSet as string]} → nội tâm mâu thuẫn.`);
    }
  }
  for (const [z1, z2] of Object.entries(ZHI_HAI)) {
    if (zhis.includes(z1) && zhis.includes(z2))
      notes.push(`Hại: ${ZHI_VI[z1]} – ${ZHI_VI[z2]} → trở ngại nhỏ.`);
  }
  return notes;
}

// ── 5b. QUAN HỆ NÂNG CAO THEO LĨNH VỰC ──────────────────────
export function analyzeRelationshipsAdvanced(sizhu: any) {
  const zhis = ["year", "month", "day", "hour"].map(p => sizhu[p].zhi);
  const impact: Record<string, string[]> = { career: [], wealth: [], marriage: [], health: [] };

  if (ZHI_CHONG[zhis[1]] === zhis[3]) {
    impact.wealth.push("Nguyệt-Thời xung → tài lộc biến động, con cái muộn.");
    impact.career.push("Nguyệt-Thời xung → công việc có thể thay đổi đột ngột.");
  }
  if (ZHI_CHONG[zhis[0]] === zhis[2]) {
    impact.marriage.push("Niên-Nhật xung → hôn nhân có thể gặp trở ngại, gia đình ít hỗ trợ.");
  }
  for (const xingSet of ZHI_XING) {
    if (xingSet instanceof Set && [...xingSet].every(z => zhis.includes(z))) {
      impact.health.push(`Hình ${[...xingSet].join(", ")} → sức khỏe cần chú ý, dễ căng thẳng.`);
      impact.marriage.push(`Hình → mâu thuẫn trong các mối quan hệ.`);
    }
  }
  for (const [z1, z2] of Object.entries(ZHI_HAI)) {
    if (zhis.includes(z1) && zhis.includes(z2)) {
      impact.health.push(`Hại ${z1}-${z2} → sức khỏe dễ bị ảnh hưởng bởi stress.`);
      impact.marriage.push(`Hại ${z1}-${z2} → mâu thuẫn nhỏ trong hôn nhân.`);
    }
  }
  return impact;
}

// ── 6. ÂM DƯƠNG ──────────────────────────────────────────────
export function analyzeYinYang(sizhu: any) {
  let yang = 0, yin = 0;
  for (const p of ["year", "month", "day", "hour"]) {
    const g = sizhu[p].gan, z = sizhu[p].zhi;
    yang += GAN_YY[g] || 0; yin += 1 - (GAN_YY[g] || 0);
    yang += ZHI_YY[z] || 0; yin += 1 - (ZHI_YY[z] || 0);
  }
  const total = yang + yin;
  if (!total) return { balance: "Không rõ", note: "", yang: 0, yin: 0 };
  const ratio = yang / total;
  let balance, note;
  if (ratio >= 0.6) { balance = "Dương thịnh"; note = "Mạnh mẽ, quyết đoán, nhưng dễ bốc đồng."; }
  else if (ratio <= 0.4) { balance = "Âm thịnh"; note = "Nhạy cảm, kiên nhẫn, nhưng dễ thụ động."; }
  else { balance = "Cân bằng"; note = "Hài hòa, linh hoạt."; }
  return { balance, note, yang, yin };
}

// ── 6b. ÂM DƯƠNG NÂNG CAO ────────────────────────────────────
export function yinYangAdvanced(sizhu: any) {
  const yy = analyzeYinYang(sizhu);
  const result: any = {
    balance: yy.balance,
    ratio: +((yy.yang) / (yy.yang + yy.yin + 0.001)).toFixed(2),
    impact: {}
  };
  if (yy.balance === "Dương thịnh") {
    result.impact.personality = "Hoạt bát, quyết đoán, dễ nóng nảy, thích lãnh đạo.";
    result.impact.health = "Dễ gặp vấn đề về tim mạch, huyết áp, căng thẳng.";
    result.suggest = "Nên thiền, yoga, hoạt động nhẹ nhàng; tránh căng thẳng kéo dài.";
  } else if (yy.balance === "Âm thịnh") {
    result.impact.personality = "Điềm tĩnh, kiên nhẫn, sâu sắc, nhưng dễ thụ động.";
    result.impact.health = "Dễ gặp vấn đề về tuần hoàn, tiêu hóa, trầm cảm.";
    result.suggest = "Nên tập thể dục nhẹ, hoạt động ngoài trời; tăng cường giao tiếp.";
  } else {
    result.impact.personality = "Cân bằng, thích ứng tốt, linh hoạt.";
    result.impact.health = "Sức khỏe ổn định.";
    result.suggest = "Duy trì lối sống lành mạnh, cân bằng công việc và nghỉ ngơi.";
  }
  return result;
}

// ── 7. CÁCH CỤC ĐẶC BIỆT ─────────────────────────────────────
export function detectSpecialGeju(sizhu: any, scores: Record<string, number>, strength: any) {
  const riCan = sizhu.day.gan, riWx = GAN_WX[riCan];
  const result = { name: "Thông thường", description: "", note: "" };

  if (strength.is_cong) {
    const yiWxs = ['木', '火', '土', '金', '水'].filter(wx => wx !== riWx);
    if (yiWxs.length) {
      const dominant = yiWxs.reduce((a, b) => (scores[a] || 0) > (scores[b] || 0) ? a : b);
      result.name = `Tòng ${WX_VI[dominant]} cách`;
      result.description = `Mệnh cực nhược, theo hành ${WX_VI[dominant]}.`;
      result.note = `Kỵ năm gặp hành ${WX_VI[riWx]} (Tỷ Kiếp).`;
      return result;
    }
  }
  if (strength.is_zhuan_wang) {
    result.name = `Chuyên vượng ${WX_VI[riWx]} cách`;
    result.description = `Mệnh cực vượng hành ${WX_VI[riWx]}.`;
    result.note = `Kỵ năm gặp hành ${WX_VI[WX_KE[riWx] || '?']} (Quan Sát).`;
    return result;
  }
  const dayGan = sizhu.day.gan, monthGan = sizhu.month.gan;
  if (GAN_HE[dayGan] === monthGan) {
    const pair = [dayGan, monthGan].sort().join("");
    const huaWx = GAN_HE_WX[pair];
    const maxScore = Math.max(...Object.values(scores));
    if (huaWx && (scores[huaWx] || 0) > maxScore * 0.6) {
      result.name = `Hóa ${WX_VI[huaWx]} cách`;
      result.description = `Nhật chủ và nguyệt can hợp hóa thành ${WX_VI[huaWx]}.`;
      result.note = `Cần duy trì hành ${WX_VI[huaWx]}.`;
      return result;
    }
  }
  return result;
}

// ── 8. KHỐ (MỞ/ĐÓNG) ─────────────────────────────────────────
const KHO_KEY: Record<string, { xung: string; tam_hop: Set<string> }> = {
  "丑": { xung: "未", tam_hop: new Set(["巳", "酉"]) },
  "未": { xung: "丑", tam_hop: new Set(["亥", "卯"]) },
  "戌": { xung: "辰", tam_hop: new Set(["寅", "午"]) },
  "辰": { xung: "戌", tam_hop: new Set(["申", "子"]) }
};

export function analyzeStorage(sizhu: any) {
  const riCan = sizhu.day.gan, riWx = GAN_WX[riCan];
  const allZhis = ["year", "month", "day", "hour"].map(p => sizhu[p].zhi);
  const taiWx = WX_KE[riWx];
  const quanWx = Object.keys(WX_KE).find(k => WX_KE[k] === riWx) || null;
  const anWx = Object.keys(WX_SHENG).find(k => WX_SHENG[k] === riWx) || null;
  const thucWx = WX_SHENG[riWx];
  const tyWx = riWx;

  const hasKey = (khoZhi: string, zhiSet: Set<string>): [boolean, string] => {
    if (!KHO_KEY[khoZhi]) return [false, "Không có thông tin"];
    const info = KHO_KEY[khoZhi];
    if (zhiSet.has(info.xung)) return [true, `Xung bởi ${ZHI_VI[info.xung]}`];
    if (info.tam_hop && [...info.tam_hop].every(z => zhiSet.has(z))) {
      return [true, `Tam hợp ${[...info.tam_hop].map(z => ZHI_VI[z]).join(", ")} hóa`];
    }
    return [false, "Thiếu chìa khóa"];
  };

  const isBlocked = (khoZhi: string, zhiSet: Set<string>): [boolean, string] => {
    for (const [z1, z2] of Object.entries(ZHI_LIUHE)) {
      if (khoZhi === z1 || khoZhi === z2) {
        const other = z1 === khoZhi ? z2 : z1;
        if (zhiSet.has(other)) return [true, `bị hợp bởi ${ZHI_VI[other]}`];
      }
    }
    for (const xingSet of ZHI_XING) {
      if (xingSet instanceof Set && xingSet.has(khoZhi)) {
        if ([...xingSet].every(z => zhiSet.has(z))) {
          return [true, `bị hình bởi ${[...xingSet].filter(z => z !== khoZhi).map(z => ZHI_VI[z]).join(", ")}`];
        }
      } else if (xingSet === khoZhi) {
        return [true, "bị tự hình"];
      }
    }
    return [false, ""];
  };

  const khoTypes: Record<string, { hanh: string | null; label: string }> = {
    tai_kho: { hanh: taiWx, label: "Tài khố" },
    quan_kho: { hanh: quanWx, label: "Quan khố" },
    an_kho: { hanh: anWx, label: "Ấn khố" },
    thuc_kho: { hanh: thucWx, label: "Thực Thương khố" },
    ty_kho: { hanh: tyWx, label: "Tỷ Kiếp khố" }
  };

  const result: Record<string, any> = {};
  const zhiSet = new Set(allZhis);
  for (const [key, info] of Object.entries(khoTypes)) {
    const wx = info.hanh;
    const khoZhi = wx ? KHO_CUA_HANH[wx] : null;
    result[key] = {
      hanh: wx, kho_zhi: khoZhi, label: info.label,
      present: false, open: false, has_key: false, blocked: false,
      key_reason: "", block_reason: "", note: ""
    };
    if (!khoZhi) {
      result[key].note = "Không có hành này (hoặc không xác định được khố)";
      continue;
    }
    if (zhiSet.has(khoZhi)) {
      result[key].present = true;
      const [hasK, reason] = hasKey(khoZhi, zhiSet);
      result[key].has_key = hasK;
      result[key].key_reason = reason;
      const [blocked, blockReason] = isBlocked(khoZhi, zhiSet);
      result[key].blocked = blocked;
      result[key].block_reason = blockReason;
      if (hasK && !blocked) {
        result[key].open = true;
        result[key].note = `Khố mở nhờ ${reason}`;
      } else if (hasK && blocked) {
        result[key].open = false;
        result[key].note = `Có chìa khóa (${reason}) nhưng ${blockReason} → chưa mở được`;
      } else {
        result[key].open = false;
        result[key].note = `Khố đóng, ${reason}`;
      }
    } else {
      result[key].note = `Khố không xuất hiện trong tứ trụ, cần đợi đại vận hoặc lưu niên`;
    }
  }
  return result;
}

// ── 9. THẬP THẦN TÀNG ẨN ─────────────────────────────────────
export function analyzeHiddenShishen(sizhu: any, riCan: string) {
  const result: Record<string, any> = {};
  const allGans = ["year", "month", "day", "hour"].map(p => sizhu[p].gan);
  for (const p of ['year', 'month', 'day', 'hour']) {
    const z = sizhu[p].zhi;
    const hidden: any[] = [];
    for (const [can] of (ZHI_CANG[z] || [])) {
      const ss = getShishen(riCan, can);
      const isExposed = allGans.includes(can);
      hidden.push({ can, shishen: ss, exposed: isExposed });
    }
    result[p] = hidden;
  }
  return result;
}

// ── 10. DỰ BÁO SỨC KHỎE ─────────────────────────────────────
export function healthForecast(scores: Record<string, number>, jiWx: string) {
  const wxOrgan: Record<string, string[]> = {
    "木": ["Gan", "Mật", "Mắt", "Gân cơ"],
    "火": ["Tim", "Tiểu tràng", "Huyết áp", "Thần kinh"],
    "土": ["Tỳ", "Vị", "Dạ dày", "Cơ bắp"],
    "金": ["Phổi", "Đại tràng", "Da", "Hô hấp"],
    "水": ["Thận", "Bàng quang", "Xương", "Sinh dục"]
  };
  const notes: string[] = [];
  const entries = Object.entries(scores);
  if (!entries.length) return notes;
  const [minWx] = entries.reduce((a, b) => (a[1] < b[1] ? a : b));
  if (scores[minWx] < 0.3) {
    notes.push(`Hành ${WX_VI[minWx]} yếu nhất → chú ý: ${(wxOrgan[minWx] || []).join(", ")}`);
  }
  if ((scores[jiWx] || 0) > 1.5) {
    notes.push(`Kỵ Thần ${WX_VI[jiWx]} quá vượng → dễ gặp vấn đề với ${(wxOrgan[jiWx] || []).join(", ")}`);
  }
  return notes;
}

// ── 11. LỜI KHUYÊN TỔNG HỢP ─────────────────────────────────
export function adviceGenerator(sizhu: any, yongshen: any, strength: any) {
  const wx = yongshen.yongshen;
  const colorMap: Record<string, string> = { "木": "xanh lục", "火": "đỏ/cam", "土": "vàng/nâu", "金": "trắng/kim", "水": "đen/xanh dương" };
  const dirMap: Record<string, string> = { "木": "Đông", "火": "Nam", "土": "Trung tâm", "金": "Tây", "水": "Bắc" };
  const luckyNums: Record<string, number[]> = { "木": [3, 7], "火": [4, 9], "土": [2, 8], "金": [5, 0], "水": [1, 6] };
  return {
    color: colorMap[wx] || "",
    direction: dirMap[wx] || "",
    lucky_numbers: luckyNums[wx] || []
  };
}

// ── 12. GỢI Ý NGHỀ NGHIỆP ───────────────────────────────────
export function careerSuggestions(sizhu: any, yongshen: any, strength: any, geju: any) {
  const riCan = strength.rizhu_can;
  const riWx = GAN_WX[riCan];
  const yongWx = yongshen.yongshen;
  const qiang = strength.strength;

  const prominent: Record<string, number> = {};
  for (const p of ["year", "month", "day", "hour"]) {
    const g = sizhu[p].gan;
    if (g !== riCan) {
      const ss = getShishen(riCan, g);
      prominent[ss] = (prominent[ss] || 0) + 1.5;
    }
    const z = sizhu[p].zhi;
    for (const [can, weight] of (ZHI_CANG[z] || [])) {
      if (can !== riCan) {
        const ss = getShishen(riCan, can);
        prominent[ss] = (prominent[ss] || 0) + 0.3 * (weight / 10);
      }
    }
  }
  const hasSs = (...names: string[]) => names.some(n => (prominent[n] || 0) > 0.2);

  const wxCareerMap: Record<string, string[]> = {
    "木": ["Giáo dục, đào tạo", "Văn hóa, viết lách", "Nông lâm nghiệp", "Đông y, tư vấn"],
    "火": ["Truyền thông, báo chí", "Công nghệ thông tin", "Ẩm thực, nhà hàng", "Nghệ thuật, giải trí"],
    "土": ["Bất động sản, xây dựng", "Nội thất, địa ốc", "Môi giới, thương mại", "Quản lý dự án"],
    "金": ["Tài chính, ngân hàng", "Luật pháp, tư vấn pháp lý", "Kỹ thuật, cơ khí", "Quân sự, an ninh"],
    "水": ["Logistics, vận tải", "Marketing, truyền thông", "Du lịch, dịch vụ", "Tư vấn, nghiên cứu"]
  };
  const suggestions = [...(wxCareerMap[yongWx] || [])];

  if (hasSs("食神", "伤官")) suggestions.push("Kỹ thuật, sáng tạo nội dung", "Thiết kế, mỹ thuật", "Lập trình, phân tích dữ liệu");
  if (hasSs("正官", "七杀")) suggestions.push("Quản lý điều hành", "Luật sư, thẩm phán", "Quân đội, công an", "Tâm lý học");
  if (hasSs("正印", "偏印")) suggestions.push("Nghiên cứu khoa học", "Phong thủy, tử vi", "Công nghệ thông tin chuyên sâu", "Triết học, giáo dục đại học");
  if (hasSs("比肩", "劫财")) suggestions.push("Khởi nghiệp", "Thể thao chuyên nghiệp", "Kinh doanh mạo hiểm", "Lãnh đạo nhóm");

  if (["身强", "极旺-专旺"].includes(qiang)) suggestions.push("Công việc độc lập, tự chủ, ít bị kiểm soát");
  else suggestions.push("Công việc hợp tác, theo nhóm, hỗ trợ");

  return [...new Set(suggestions)].slice(0, 8);
}

// ── 13. TƯ VẤN CHỌN VỢ/CHỒNG ────────────────────────────────
export function marriagePartnerAdvice(sizhu: any, yongshen: any, strength: any, gender = "male") {
  const riCan = sizhu.day.gan;
  const riWx = GAN_WX[riCan];
  const yongWx = yongshen.yongshen;
  const jiWx = yongshen.jishen;
  const xiWx = yongshen.xishen;

  let voWx: string | null = null;
  let partnerLabel = "vợ";
  let partnerTerm = "Chính Tài";
  let desc = "";

  if (gender === "male") {
    voWx = WX_KE[riWx];
    partnerLabel = "vợ";
    partnerTerm = "Chính Tài";
    const taiGan = ["year", "month", "day", "hour"].filter(p => GAN_WX[sizhu[p].gan] === voWx);
    const taiZhi = ["year", "month", "day", "hour"].filter(p =>
      (ZHI_CANG[sizhu[p].zhi] || []).some(([c]) => GAN_WX[c] === voWx));
    if (taiGan.length) desc = `Tài tinh lộ ra ở ${taiGan.join(", ")}`;
    else if (taiZhi.length) desc = `Tài tinh ẩn trong ${taiZhi.join(", ")}`;
    else desc = "Tài tinh không xuất hiện, cần đợi vận";
  } else {
    voWx = Object.keys(WX_KE).find(k => WX_KE[k] === riWx) || null;
    partnerLabel = "chồng";
    partnerTerm = "Chính Quan";
    desc = "Quan tinh trong trụ cần xem xét cụ thể";
  }

  let status = "Trung bình";
  let score = 2;
  if (voWx === yongWx) { status = "Rất tốt – Đối tượng là Dụng Thần"; score = 5; }
  else if (voWx === xiWx) { status = "Tốt – Đối tượng là Hỉ Thần"; score = 4; }
  else if (voWx === jiWx) { status = "Xấu – Đối tượng là Kỵ Thần"; score = 1; }
  else { status = "Trung bình – Không nằm trong Dụng-Hỉ-Kỵ"; score = 2; }

  const suggestedWx = Object.keys(WX_SHENG).find(k => WX_SHENG[k] === yongWx);
  const compatibleWx: string[] = [];
  for (const wx of ["木", "火", "土", "金", "水"]) {
    if (![yongWx, jiWx].includes(wx) && wx !== voWx) {
      if (WX_KE[wx] !== yongWx && WX_KE[yongWx] !== wx) compatibleWx.push(wx);
    }
  }

  let yearAdvice = "Các năm có Tài tinh (Kim) hoặc Thủy (Dụng) xuất hiện là thuận lợi cho hôn nhân.";
  if (gender === "male") {
    yearAdvice += " Ví dụ: 2024 (Giáp Thìn – khố Quan), 2028 (Mậu Thân – mở khố), 2032 (Nhâm Tý – Thủy vượng).";
  }

  const colorMap: Record<string, string> = { "木": "xanh lục", "火": "đỏ/cam", "土": "vàng/nâu", "金": "trắng/kim", "水": "đen/xanh dương" };
  const adviceLines: string[] = [];
  adviceLines.push(`📌 ${partnerLabel} theo mệnh lý: ${partnerTerm} = hành ${voWx ? WX_VI[voWx] : 'Không xác định'}`);
  adviceLines.push(`   → ${status}`);
  adviceLines.push(`   📍 ${desc}`);
  if (suggestedWx) adviceLines.push(`   💡 Hành lý tưởng cho ${partnerLabel}: ${WX_VI[suggestedWx]} (sinh cho Dụng Thần ${WX_VI[yongWx]})`);
  if (compatibleWx.length) adviceLines.push(`   🔄 Hành tương hợp khác: ${compatibleWx.map(wx => WX_VI[wx]).join(", ")}`);
  if (voWx) adviceLines.push(`   🎨 Màu sắc phù hợp: ${colorMap[voWx] || ''}`);
  adviceLines.push(`   📅 ${yearAdvice}`);

  return {
    partner_term: partnerTerm,
    partner_wx: voWx,
    partner_wx_vi: voWx ? WX_VI[voWx] : "Không xác định",
    partner_status: status,
    partner_score: score,
    suggested_wx: suggestedWx,
    suggested_wx_vi: suggestedWx ? WX_VI[suggestedWx] : "",
    compatible_wx: compatibleWx.map(wx => WX_VI[wx]),
    advice: adviceLines.join("\n")
  };
}

// ── 15. THÁI TUẾ & 12 THẦN SÁT ──────────────────────────────
export function getLuuNienThanSat(nienChi: string) {
  return LUU_NIEN_THAN_SAT[nienChi] || new Array(12).fill("Không xác định");
}

export function getThanSatMeaning(tenSat: string) {
  return THAN_SAT_MEANING[tenSat] || {
    type: "unknown", meaning: "Không xác định", source: "", advice: ""
  };
}

export function checkThaiTue(nienChi: string, namSinhChi: string) {
  const results: any[] = [];
  if (nienChi === namSinhChi) results.push({ type: "pham", info: PHAM_THAI_TUE });
  if (ZHI_CHONG[nienChi] === namSinhChi) results.push({ type: "xung", info: XUNG_THAI_TUE });

  for (const xingSet of ZHI_XING) {
    if (xingSet instanceof Set) {
      if (xingSet.has(nienChi) && xingSet.has(namSinhChi)) {
        results.push({ type: "hinh", info: HINH_THAI_TUE });
      }
    } else if (nienChi === namSinhChi && ["辰","午","酉","亥"].includes(nienChi)) {
      results.push({ type: "hinh", info: HINH_THAI_TUE });
    }
  }
  if (ZHI_HAI[nienChi] === namSinhChi) results.push({ type: "hai", info: HAI_THAI_TUE });
  if (ZHI_PHA[nienChi] === namSinhChi) results.push({ type: "pha", info: PHA_THAI_TUE });
  return results;
}

export function analyzeThaiTue(sizhu: any, yearZhi: string) {
  const namSinhChi = sizhu.year.zhi;
  const results = checkThaiTue(yearZhi, namSinhChi);
  if (!results.length) {
    return {
      has_thai_tue: false, types: [],
      summary: "Năm nay không phạm Thái Tuế.",
      advice: "Vẫn nên cẩn thận."
    };
  }
  const typeNames: Record<string, string> = {
    pham: "Phạm Thái Tuế", xung: "Xung Thái Tuế", hinh: "Hình Thái Tuế",
    hai: "Hại Thái Tuế", pha: "Phá Thái Tuế"
  };
  return {
    has_thai_tue: true,
    types: results.map(r => typeNames[r.type] || r.type),
    summary: results.map(r => r.info.description).join(" | "),
    advice: results.map(r => r.info.advice).join(" | "),
    details: results
  };
}

// ── 16. HÀM TIỆN ÍCH CHO TƯƠNG TÁC ──────────────────────────
export function getPillarWeight(pillarName: string) {
  const weights: Record<string, number> = { year: 1.0, month: 1.5, day: 2.0, hour: 1.0 };
  return weights[pillarName] || 1.0;
}

export function getRelationshipScore(relType: string, wx: string, yongshen: any) {
  const yongWx = yongshen.yongshen;
  const jiWx = yongshen.jishen;
  const xiWx = yongshen.xishen;
  const chouWx = yongshen.choushen || "";

  let base: number;
  if (wx === yongWx) base = 3;
  else if (wx === xiWx) base = 2;
  else if (wx === jiWx) base = -3;
  else if (wx === chouWx) base = -2;
  else base = 0;

  if (["hop", "tamhop", "tamhoi", "hop_hoa"].includes(relType)) return base;
  if (["xung", "phan_ngam"].includes(relType)) return base * 2;
  if (["hinh", "hai", "pha"].includes(relType)) return base < 0 ? base : -Math.floor(Math.abs(base) / 2);
  if (relType === "phuc_ngam") return base;
  if (relType === "tue_van_tinh_lam") return base * 3;
  return 0;
}

// ── 20. PHÂN TÍCH TƯƠNG TÁC ĐẠI VẬN ─────────────────────────
const PRIORITY_LEVEL: Record<string, number> = {
  tamhop: 10, xung: 8, hop_hoa: 7, hop: 6,
  hinh: 5, hai: 4, pha: 3, khac: 2, sinh: 1
};

export function getDominantInteraction(interactions: any[]) {
  if (!interactions.length) {
    return { type: "binh", score: 0, details: {}, note: "Không có tương tác đặc biệt" };
  }
  let best = interactions[0];
  for (const it of interactions) {
    const cur = PRIORITY_LEVEL[it.type || "sinh"] || 0;
    const bestScore = PRIORITY_LEVEL[best.type || "sinh"] || 0;
    if (cur > bestScore) best = it;
  }
  const bestType = best.type || "sinh";
  let bestScore = PRIORITY_LEVEL[bestType] || 0;
  const sameType = interactions.filter(x => x.type === bestType);
  if (sameType.length > 1) bestScore += Math.min(sameType.length - 1, 2);

  if (bestType === "xung") {
    const hasHop = interactions.some(x => x.type === "hop" || x.type === "hop_hoa");
    if (hasHop) {
      bestScore -= 2;
      best.note = (best.note || "") + " (có hợp hóa giải, giảm nhẹ)";
    }
  }

  return { type: bestType, score: bestScore, details: best, note: best.note || "" };
}

export function analyzePillarInteractions(agentGan: string, agentZhi: string, pillarGan: string, pillarZhi: string, pillarName: string, yongshen: any, riCan: string) {
  const result: any = {
    gan_interactions: [],
    zhi_interactions: [],
    impact: { career: 0, wealth: 0, marriage: 0, health: 0, children: 0 },
    summary: ""
  };

  if (agentGan && pillarGan) {
    if (GAN_HE[agentGan] === pillarGan) {
      const pair = [agentGan, pillarGan].sort().join("");
      const huaWx = GAN_HE_WX[pair];
      if (huaWx) {
        const baseScore = getRelationshipScore("hop_hoa", huaWx, yongshen);
        result.gan_interactions.push({
          type: "hop_hoa",
          pair: [agentGan, pillarGan],
          hua_wx: huaWx,
          score: baseScore,
          note: `Can ${GAN_VI[agentGan]} hợp can ${GAN_VI[pillarGan]} hóa ${WX_VI[huaWx]}`
        });
        if (pillarName === "month") result.impact.career += baseScore;
        else if (pillarName === "day") result.impact.marriage += baseScore;
        else result.impact.wealth += baseScore * 0.5;
      }
    }
  }

  if (agentZhi && pillarZhi) {
    if (ZHI_CHONG[agentZhi] === pillarZhi) {
      const wx = ZHI_WX[agentZhi];
      const baseScore = getRelationshipScore("xung", wx, yongshen);
      result.zhi_interactions.push({
        type: "xung",
        pair: [agentZhi, pillarZhi],
        score: baseScore,
        note: `${ZHI_VI[agentZhi]} xung ${ZHI_VI[pillarZhi]}`
      });
      if (pillarName === "month") result.impact.career += baseScore * 0.5;
      else if (pillarName === "day") {
        result.impact.marriage += baseScore * 0.8;
        result.impact.health += baseScore * 0.5;
      } else result.impact.wealth += baseScore * 0.3;
    } else if (ZHI_LIUHE[agentZhi] === pillarZhi) {
      const pair = agentZhi + pillarZhi;
      const huaWx = ZHI_6HES[pair] || ZHI_6HES[pillarZhi + agentZhi];
      if (huaWx) {
        const baseScore = getRelationshipScore("hop", huaWx, yongshen);
        result.zhi_interactions.push({
          type: "hop_hoa",
          pair: [agentZhi, pillarZhi],
          hua_wx: huaWx,
          score: baseScore,
          note: `${ZHI_VI[agentZhi]} hợp ${ZHI_VI[pillarZhi]} hóa ${WX_VI[huaWx]}`
        });
        if (pillarName === "month") result.impact.career += baseScore;
        else if (pillarName === "day") result.impact.marriage += baseScore;
        else if (pillarName === "hour") result.impact.children += baseScore;
        else result.impact.wealth += baseScore * 0.5;
      }
    } else if (ZHI_XING.some(x => x instanceof Set && x.has(agentZhi) && x.has(pillarZhi))) {
      const baseScore = getRelationshipScore("hinh", ZHI_WX[agentZhi], yongshen);
      result.zhi_interactions.push({
        type: "hinh",
        pair: [agentZhi, pillarZhi],
        score: baseScore,
        note: `${ZHI_VI[agentZhi]} hình ${ZHI_VI[pillarZhi]}`
      });
      if (pillarName === "day") {
        result.impact.health += baseScore * 0.5;
        result.impact.marriage += baseScore * 0.3;
      } else result.impact.health += baseScore * 0.5;
    } else if (ZHI_HAI[agentZhi] === pillarZhi) {
      const baseScore = getRelationshipScore("hai", ZHI_WX[agentZhi], yongshen);
      result.zhi_interactions.push({
        type: "hai",
        pair: [agentZhi, pillarZhi],
        score: baseScore,
        note: `${ZHI_VI[agentZhi]} hại ${ZHI_VI[pillarZhi]}`
      });
      if (pillarName === "day") {
        result.impact.marriage += baseScore * 0.3;
        result.impact.health += baseScore * 0.3;
      }
    } else if (ZHI_PHA[agentZhi] === pillarZhi) {
      const baseScore = getRelationshipScore("pha", ZHI_WX[agentZhi], yongshen);
      result.zhi_interactions.push({
        type: "pha",
        pair: [agentZhi, pillarZhi],
        score: baseScore,
        note: `${ZHI_VI[agentZhi]} phá ${ZHI_VI[pillarZhi]}`
      });
      result.impact.wealth += baseScore * 0.5;
    }
  }

  if (result.gan_interactions.length || result.zhi_interactions.length) {
    const all = [...result.gan_interactions.map((x: any) => x.note), ...result.zhi_interactions.map((x: any) => x.note)];
    result.summary = all.join(" | ");
  } else {
    result.summary = "Không có tương tác đặc biệt";
  }
  return result;
}

export function analyzeDayunDeep(dayunGan: string, dayunZhi: string, sizhu: any, yongshen: any) {
  const pillars = ["year", "month", "day", "hour"];
  const pillarNames = ["Niên", "Nguyệt", "Nhật", "Thời"];
  const riCan = sizhu.day.gan;

  const allInteractions: any[] = [];
  const impacts: Record<string, number> = { career: 0, wealth: 0, marriage: 0, health: 0, children: 0 };
  const notes: string[] = [];

  for (let idx = 0; idx < pillars.length; idx++) {
    const p = pillars[idx];
    const pGan = sizhu[p].gan;
    const pZhi = sizhu[p].zhi;
    const inter = analyzePillarInteractions(dayunGan, dayunZhi, pGan, pZhi, p, yongshen, riCan);
    for (const g of inter.gan_interactions) {
      allInteractions.push({ type: g.type, note: g.note, pillar: pillarNames[idx] });
    }
    for (const z of inter.zhi_interactions) {
      allInteractions.push({ type: z.type, note: z.note, pillar: pillarNames[idx] });
    }
  }

  const dominant = getDominantInteraction(allInteractions);

  if (dominant.type === "tamhop") {
    const wx = dominant.details?.hua_wx;
    const baseScore = wx ? getRelationshipScore("tamhop", wx, yongshen) : 3;
    for (const key of Object.keys(impacts)) impacts[key] += baseScore * 0.5;
    notes.push(`ĐẠI VẬN: Tam hợp ${wx ? WX_VI[wx] : '?'} cục → chi phối 10 năm`);
    notes.push(`   ${dominant.note}`);
  } else if (dominant.type === "xung") {
    const baseScore = -2;
    const pillar = dominant.details?.pillar || "";
    if (pillar === "Nhật") {
      impacts.marriage += baseScore * 0.8;
      impacts.health += baseScore * 0.5;
      notes.push("ĐẠI VẬN: Xung Nhật chi → biến động hôn nhân, sức khỏe");
    } else if (pillar === "Nguyệt") {
      impacts.career += baseScore * 0.5;
      notes.push("ĐẠI VẬN: Xung Nguyệt chi → biến động sự nghiệp");
    } else {
      impacts.wealth += baseScore * 0.3;
      notes.push(`ĐẠI VẬN: Xung ${pillar} chi → biến động tài lộc`);
    }
    notes.push(`   ${dominant.note}`);
  } else if (["hop", "hop_hoa"].includes(dominant.type)) {
    const baseScore = 2;
    const pillar = dominant.details?.pillar || "";
    if (pillar === "Nhật") {
      impacts.marriage += baseScore;
      notes.push("ĐẠI VẬN: Hợp Nhật chi → tình cảm tiến triển");
    } else {
      impacts.career += baseScore;
      notes.push(`ĐẠI VẬN: Hợp ${pillar} chi → thuận lợi`);
    }
    notes.push(`   ${dominant.note}`);
  } else {
    notes.push("ĐẠI VẬN: Không có hình thái đặc biệt");
    if (dayunGan) {
      const wx = GAN_WX[dayunGan];
      if (wx === yongshen.yongshen) {
        impacts.career += 0.5;
        notes.push("   Can vận là Dụng Thần → hỗ trợ");
      } else if (wx === yongshen.jishen) {
        impacts.career -= 0.5;
        notes.push("   Can vận là Kỵ Thần → cản trở");
      }
    }
  }

  const roundedImpacts: Record<string, number> = {};
  for (const k of Object.keys(impacts)) roundedImpacts[k] = +impacts[k].toFixed(1);
  const total = Object.values(impacts).reduce((a, b) => a + b, 0);

  return {
    impacts: roundedImpacts,
    total: +total.toFixed(1),
    notes: [...new Set(notes)].slice(0, 10),
    dominant_interaction: dominant,
    all_interactions: allInteractions
  };
}

// ── 24. HÀM TỔNG HỢP advancedAnalysis ────────────────────────
export function advancedAnalysis(sizhu: any, scores: Record<string, number>, strength: any, yongshen: any, gender = "male") {
  const riCan = sizhu.day.gan;

  const adjustedScores = adjustScoresForRelationships(sizhu, scores);
  const patterns = analyzeShishenPatterns(sizhu, riCan);
  const pillars = analyzePillars(sizhu, riCan, gender);
  const shensha = analyzeShensha(sizhu);
  const shenshaExt = analyzeShenshaExtended(sizhu);
  const relationships = analyzeRelationships(sizhu);
  const relAdvanced = analyzeRelationshipsAdvanced(sizhu);
  const yy = analyzeYinYang(sizhu);
  const yyAdvanced = yinYangAdvanced(sizhu);
  const specialGeju = strength
    ? detectSpecialGeju(sizhu, adjustedScores, strength)
    : { name: "Thông thường", description: "", note: "" };
  const storage = analyzeStorage(sizhu);
  const hiddenSs = analyzeHiddenShishen(sizhu, riCan);
  const health = yongshen ? healthForecast(adjustedScores, yongshen.jishen) : [];
  const tnCm = getThaiNguyenCungMenh(sizhu);

  return {
    adjusted_scores: adjustedScores,
    shishen_patterns: patterns,
    pillar_analysis: pillars,
    shensha,
    shensha_extended: shenshaExt,
    relationships,
    relationships_advanced: relAdvanced,
    yin_yang: yy,
    yin_yang_advanced: yyAdvanced,
    special_geju: specialGeju,
    storage,
    hidden_shishen: hiddenSs,
    health_forecast: health,
    thai_nguyen: tnCm.thai_nguyen,
    cung_menh: tnCm.cung_menh
  };
}
