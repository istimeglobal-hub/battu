// -*- coding: utf-8 -*-
import {
  GAN_VI, ZHI_VI, WX_VI, SHISHEN_VI, CS_VI,
  GAN_WX, GAN_YY, getChangsheng, getShishen, ZHI_CANG
} from './data.ts';
import { getNapAm } from './nap-am.ts';
import { analyzeKongwang, renderDayunTable } from './liunian-helper.ts';

const SEP  = "═".repeat(70);
const SEP2 = "─".repeat(70);
const SEP3 = "·".repeat(70);

const COL_W = 14;

const fmtHeader = (t: string) => `\n${SEP}\n  ${t}\n${SEP}`;
const fmtSub    = (t: string) => `\n${SEP2}\n  ${t}\n${SEP2}`;

const center = (s: any, w: number) => {
  s = String(s);
  if (s.length >= w) return s;
  const pad = w - s.length;
  const left = Math.floor(pad / 2);
  return " ".repeat(left) + s + " ".repeat(pad - left);
};

const printList = (lines: string[], items: string[], indent = "    ") => {
  (items || []).forEach(it => lines.push(`${indent}• ${it}`));
};

export function render(result: any) {
  const lines: string[] = [];
  const { sizhu, scores, strength, yongshen, geju, dimensions: dims, dayun, gender } = result;
  const riCan = strength.rizhu_can;
  const adv = result.advanced || {};
  const genderVi = gender === "male" ? "Nam mệnh" : "Nữ mệnh";

  lines.push(fmtHeader(`BÁO CÁO BÁT TỰ — ${genderVi}`));

  const pillars = ["year","month","day","hour"];
  const pillarNames: Record<string, string> = { year: "Năm", month: "Tháng", day: "Ngày", hour: "Giờ" };

  // ═══════════════════════════════════════════════════════════════
  // I. TỨ TRỤ
  // ═══════════════════════════════════════════════════════════════
  lines.push(fmtSub("I. TỨ TRỤ"));

  lines.push(`  ${"".padEnd(11)} ${center("Năm", COL_W)} ${center("Tháng", COL_W)} ${center("Ngày", COL_W)} ${center("Giờ", COL_W)}`);

  const rowOf = (label: string, fn: (p: string) => string) => {
    let row = `  ${label.padEnd(11)}`;
    for (const p of pillars) row += ` ${center(fn(p) || "", COL_W)}`;
    return row;
  };
  lines.push(rowOf("Thiên Can", p => GAN_VI[sizhu[p].gan]));
  lines.push(rowOf("Thập Thần", p => {
    if (p === "day") return "Nhật Chủ";
    const ss = getShishen(riCan, sizhu[p].gan);
    return SHISHEN_VI[ss] || ss;
  }));
  lines.push(rowOf("Địa Chi", p => ZHI_VI[sizhu[p].zhi]));
  lines.push(rowOf("Trường Sinh", p => {
    const cs = getChangsheng(riCan, sizhu[p].zhi);
    return CS_VI[cs] || cs;
  }));
  lines.push(rowOf("Nạp Âm", p => getNapAm(sizhu[p].gan, sizhu[p].zhi)[1]));

  if (adv.thai_nguyen && adv.cung_menh) {
    lines.push(`\n  Thai Nguyên: ${adv.thai_nguyen.gan_vi} ${adv.thai_nguyen.zhi_vi}`);
    lines.push(`  Cung Mệnh : ${adv.cung_menh.gan_vi} ${adv.cung_menh.zhi_vi}`);
  }

  // Không Vong
  const kw = analyzeKongwang(sizhu);
  const pvi: Record<string, string> = { year: "Niên", month: "Nguyệt", day: "Nhật", hour: "Thời" };
  lines.push("\nKhông Vong (空亡):");
  for (const p of pillars) {
    const info = kw[p];
    let s = `  ${pvi[p].padEnd(7)} ${GAN_VI[info.gan]}${ZHI_VI[info.zhi]} → KW: ${info.kw1_vi}, ${info.kw2_vi}`;
    if (info.hits.length) s += `   ⚠ (${info.hits.map((h: string) => pvi[h]).join(", ")} trụ bị KW)`;
    lines.push(s);
  }

  // Tàng Can
  lines.push("\nTàng Can (藏干) — Can ± Âm Dương Ngũ Hành (Thập Thần):");
  for (const p of pillars) {
    const z = sizhu[p].zhi;
    const parts = (ZHI_CANG[z] || []).map(([can]) => {
      const ss = getShishen(riCan, can);
      const wxVi = WX_VI[GAN_WX[can]] || "?";
      const yySign = GAN_YY[can] === 1 ? "+" : "-";
      return `${GAN_VI[can]} ${yySign}${wxVi} (${SHISHEN_VI[ss]||ss})`;
    });
    lines.push(`  ${pillarNames[p]} Chi ${ZHI_VI[z]}: ${parts.join(" | ")}`);
  }

  // ═══════════════════════════════════════════════════════════════
  // II. NGŨ HÀNH & CƯỜNG NHƯỢC
  // ═══════════════════════════════════════════════════════════════
  lines.push(fmtSub("II. NGŨ HÀNH & CƯỜNG NHƯỢC"));
  const totalScore = (Object.values(scores) as number[]).reduce((a: number, b: number) => a + b, 0) || 1;
  lines.push("  Điểm Ngũ Hành:");
  for (const [wx, sc] of Object.entries(scores).sort((a: any, b: any) => b[1] - a[1])) {
    const numSc = sc as number;
    const pct = (numSc / totalScore * 100).toFixed(1);
    lines.push(`    ${(WX_VI[wx]||"").padEnd(6)}: ${numSc.toFixed(2).padStart(5)} (${pct.padStart(5)}%) ${"█".repeat(Math.floor(numSc * 4))}`);
  }
  const s = strength;
  lines.push(`\n  Nguyệt Lệnh: ${ZHI_VI[s.yuezhi]} (${WX_VI[s.season_wx]} lệnh)`);
  lines.push(`  Nhật Chủ ${GAN_VI[s.rizhu_can]} (${WX_VI[s.rizhu_wx]}) trạng thái tháng: ${s.month_state}`);
  lines.push(`  Thông căn: ${s.has_gen ? "✓ CÓ căn" : "✗ KHÔNG có căn"} (điểm ${s.tong_gen_score})`);
  lines.push(`  Đồng đảng: ${s.tong_score} | Dị đảng: ${s.yi_score} | Tỉ lệ: ${(s.ratio*100).toFixed(1)}%`);

  const strengthVi: Record<string, string> = {
    "身强":"THÂN VƯỢNG","身弱":"THÂN NHƯỢC","均衡":"TRUNG BÌNH",
    "极弱-从格":"CỰC NHƯỢC → TÙNG CÁCH","极旺-专旺":"CỰC VƯỢNG → CHUYÊN VƯỢNG"
  };
  lines.push(`\n  ▶ KẾT LUẬN CƯỜNG NHƯỢC: ${strengthVi[s.strength] || s.strength}`);

  // ═══════════════════════════════════════════════════════════════
  // III. DỤNG THẦN
  // ═══════════════════════════════════════════════════════════════
  lines.push(fmtSub("III. DỤNG THẦN — HỈ KỴ"));
  lines.push(`  Phương pháp: ${yongshen.method} (${yongshen.fuyi_dir || ""})`);
  lines.push(`\n  ✅ DỤNG THẦN : ${yongshen.yongshen_vi}`);
  lines.push(`  ✅ HỈ  THẦN : ${yongshen.xishen_vi}`);
  lines.push(`  ❌ KỴ  THẦN : ${yongshen.jishen_vi}`);
  lines.push(`  ❌ CỪU THẦN : ${yongshen.choushen_vi}`);
  if (yongshen.tiaohou && yongshen.tiaohou.length) {
    const thVi = yongshen.tiaohou.map((g: string) => GAN_VI[g] || g).join(" → ");
    lines.push(`\n  Điều Hậu (Cùng Thông Bảo Giám): ${thVi}`);
  }
  lines.push("\n  Ghi chú phân tích:");
  printList(lines, yongshen.notes);

  // ═══════════════════════════════════════════════════════════════
  // IV. CÁCH CỤC
  // ═══════════════════════════════════════════════════════════════
  lines.push(fmtSub("IV. CÁCH CỤC"));
  const status = geju.cheng ? "✅ THÀNH CÁCH" : "⚠ PHÁ CÁCH";
  lines.push(`  ${geju.geju_vi} — ${status}`);
  if (geju.po_reason) lines.push(`  Chi tiết: ${geju.po_reason}`);

  // ═══════════════════════════════════════════════════════════════
  // V. 6 CHIỀU
  // ═══════════════════════════════════════════════════════════════
  lines.push(fmtSub("V. PHÂN TÍCH CHI TIẾT"));
  const sections: [string, string[]][] = [
    ["🧠 Tính cách", dims.character],
    ["💼 Sự nghiệp", dims.career],
    ["💰 Tài lộc", dims.wealth],
    ["💑 Hôn nhân", dims.marriage],
    ["🏥 Sức khỏe", dims.health],
    ["📚 Học vấn/Tài năng", dims.study]
  ];
  for (const [title, items] of sections) {
    lines.push(`\n  ${title}:`);
    printList(lines, items);
  }

  // ═══════════════════════════════════════════════════════════════
  // VI. ĐẠI VẬN + VI.B LƯU NIÊN
  // ═══════════════════════════════════════════════════════════════
  if (dayun && dayun.length) {
    lines.push(fmtSub("VI. ĐẠI VẬN"));
    for (const dy of dayun) {
      const ageStr = `${dy.age_start}–${dy.age_end} tuổi`;
      lines.push(`\n  [${ageStr.padEnd(14)}] ${dy.gan_vi} ${dy.zhi_vi}  →  ${dy.verdict}`);

      if (dy.zhi && ZHI_CANG[dy.zhi]) {
        const cangParts = ZHI_CANG[dy.zhi].map(([c]) => {
          const ss = getShishen(riCan, c);
          const ssVi = SHISHEN_VI[ss] || ss;
          const wxVi = WX_VI[GAN_WX[c]] || "?";
          const yySign = GAN_YY[c] === 1 ? "+" : "-";
          return `${GAN_VI[c]} ${yySign}${wxVi} (${ssVi})`;
        });
        lines.push(`    └ Tàng can: ${cangParts.join(" | ")}`);
      }

      const di = dy.dominant_interaction || {};
      const typeLabelMap: Record<string, string> = {
        tamhop: "Tam hợp cục", xung: "Xung", hop_hoa: "Hợp hóa",
        hop: "Hợp", hinh: "Hình", hai: "Hại", pha: "Phá"
      };
      const typeLabel = typeLabelMap[di.type];
      if (typeLabel) lines.push(`    └ Hình thái chính: ${typeLabel} - ${di.note || ""}`);

      printList(lines, dy.notes, "    └ ");
    }

    // VI.B BẢNG LƯU NIÊN
    const birthDate = result.birth_date;
    lines.push(`\n${SEP3}`);
    lines.push("  VI.B. BẢNG LƯU NIÊN THEO ĐẠI VẬN (10 năm / vận)");
    lines.push(SEP3);
    if (birthDate) {
      const birthYear = birthDate instanceof Date
        ? birthDate.getFullYear()
        : birthDate.year || birthDate;
      const nienChi = sizhu.year.zhi;
      lines.push(...renderDayunTable(dayun, riCan, birthYear, nienChi));
      lines.push("");
      lines.push(`  📖 Chú thích 12 Thần Sát lưu niên (theo Niên chi ${ZHI_VI[nienChi]}):`);
      lines.push("     ⭐ = CÁT TINH   ⚠ = HUNG TINH");
      lines.push("     Thái Tuế · Thái Dương · Tang Môn · Thái Âm · Quan Phù · Tử Phù");
      lines.push("     Tuế Phá · Long Đức · Bạch Hổ · Phúc Đức · Điếu Khách · Bệnh Phù");
    }
  }

  // ═══════════════════════════════════════════════════════════════
  // VII. PHÂN TÍCH NÂNG CAO
  // ═══════════════════════════════════════════════════════════════
  if (adv && Object.keys(adv).length) {
    lines.push(fmtSub("VII. PHÂN TÍCH NÂNG CAO"));

    if (adv.career_suggestions && adv.career_suggestions.length) {
      lines.push("\n  🎯 NGHỀ NGHIỆP GỢI Ý:");
      printList(lines, adv.career_suggestions);
    }

    if (adv.advice) {
      const a = adv.advice;
      lines.push("\n  💡 LỜI KHUYÊN:");
      if (a.color) lines.push(`    • Màu sắc hợp mệnh: ${a.color}`);
      if (a.direction) lines.push(`    • Hướng nhà hợp mệnh: ${a.direction}`);
      if (a.lucky_numbers && a.lucky_numbers.length)
        lines.push(`    • Số may mắn: ${a.lucky_numbers.join(", ")}`);
    }

    if (adv.marriage_advice && adv.marriage_advice.advice) {
      lines.push("\n  💑 TƯ VẤN HÔN NHÂN:");
      for (const line of adv.marriage_advice.advice.split("\n")) {
        lines.push(`    ${line}`);
      }
    }

    if (adv.health_forecast && adv.health_forecast.length) {
      lines.push("\n  🏥 DỰ BÁO SỨC KHỎE:");
      printList(lines, adv.health_forecast);
    }

    if (adv.yin_yang_advanced) {
      const yy = adv.yin_yang_advanced;
      lines.push(`\n  ☯ ÂM DƯƠNG: ${yy.balance} (tỉ lệ Dương: ${yy.ratio})`);
      if (yy.impact) {
        if (yy.impact.personality) lines.push(`    • Tính cách: ${yy.impact.personality}`);
        if (yy.impact.health) lines.push(`    • Sức khỏe: ${yy.impact.health}`);
      }
      if (yy.suggest) lines.push(`    • Gợi ý: ${yy.suggest}`);
    }

    if (adv.adjusted_scores) {
      lines.push("\n  📊 Điểm Ngũ Hành sau điều chỉnh:");
      for (const [wx, sc] of Object.entries(adv.adjusted_scores).sort((a: any, b: any) => b[1] - a[1])) {
        const numSc = sc as number;
        lines.push(`    ${WX_VI[wx]}: ${numSc.toFixed(2)}`);
      }
    }

    if (adv.shensha && adv.shensha.length) {
      lines.push("\n  🪬 THẦN SÁT CƠ BẢN:");
      printList(lines, adv.shensha);
    }

    if (adv.shensha_extended) {
      const se = adv.shensha_extended;
      lines.push(`\n  🪬 THẦN SÁT MỞ RỘNG (${se.total || 0} sao):`);
      if (se.cat && se.cat.length) lines.push(`    ⭐ CÁT TINH: ${se.cat.join(", ")}`);
      if (se.hung && se.hung.length) lines.push(`    ⚠ HUNG TINH: ${se.hung.join(", ")}`);
      if (se.details && se.details.length) {
        lines.push("    📍 Chi tiết:");
        se.details.forEach((d: string) => lines.push(`       - ${d}`));
      }
    }

    if (adv.relationships_advanced) {
      const rel = adv.relationships_advanced;
      const relTitles: Record<string, string> = {
        career: "🔄 Tác động Hợp-Xung lên Sự nghiệp",
        wealth: "🔄 Tác động Hợp-Xung lên Tài lộc",
        marriage: "🔄 Tác động Hợp-Xung lên Hôn nhân",
        health: "🔄 Tác động Hợp-Xung lên Sức khỏe"
      };
      for (const [key, title] of Object.entries(relTitles)) {
        if (rel[key] && rel[key].length) {
          lines.push(`\n  ${title}:`);
          printList(lines, rel[key]);
        }
      }
    }

    if (adv.relationships && adv.relationships.length) {
      lines.push("\n  🔗 Quan hệ Hợp-Xung-Hình-Hại (cơ bản):");
      printList(lines, adv.relationships);
    }

    if (adv.special_geju && adv.special_geju.name && adv.special_geju.name !== "Thông thường") {
      const sg = adv.special_geju;
      lines.push(`\n  🌟 Cách cục đặc biệt: ${sg.name}`);
      if (sg.description) lines.push(`    • ${sg.description}`);
      if (sg.note) lines.push(`    • ${sg.note}`);
    }

    if (adv.storage) {
      lines.push("\n  🗝️ PHÂN TÍCH KHỐ (MỞ/ĐÓNG):");
      for (const [key, info] of Object.entries(adv.storage)) {
        const item = info as any;
        const label = item.label || key;
        const note = item.note || "";
        lines.push(`    • ${label}: ${note}`);
      }
    }

    if (adv.shishen_patterns && adv.shishen_patterns.length) {
      lines.push("\n  🧩 TỔ HỢP THẬP THẦN:");
      printList(lines, adv.shishen_patterns);
    }
  }

  // ═══════════════════════════════════════════════════════════════
  // KẾT THÚC
  // ═══════════════════════════════════════════════════════════════
  lines.push(`\n${SEP}`);
  lines.push("  ⚠ Lưu ý: Đây là phân tích dựa trên lý thuyết Bát Tự, mang tính tham khảo.");
  lines.push("    Vận mệnh phụ thuộc nhiều vào nỗ lực và quyết định của bản thân.");
  lines.push("    Hãy sống tích cực và luôn giữ tinh thần lạc quan!");
  lines.push(SEP);

  return lines.join("\n");
}
