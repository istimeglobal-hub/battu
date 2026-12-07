// -*- coding: utf-8 -*-
import {
  GAN_WX, GAN_VI, ZHI_WX, ZHI_CANG, ZHI_VI, WX_VI, WX_KE, WX_SHENG,
  SEASON_STATE, WX_SCORE_BASE, TIAOHOU, SHISHEN_VI, getShishen, getChangsheng
} from './data.ts';
import {
  adjustScoresForRelationships, advancedAnalysis, analyzeDayunDeep,
  careerSuggestions, adviceGenerator, marriagePartnerAdvice
} from './advanced-analysis.ts';

// ── BƯỚC 1 — ĐIỂM NGŨ HÀNH ────────────────────────────────────
export function calcWuxingScores(sizhu: any) {
  const yuezhi = sizhu.month.zhi;
  const seasonWx = ZHI_WX[yuezhi];
  const scores: Record<string, number> = {"木":0,"火":0,"土":0,"金":0,"水":0};

  const scoreOf = (wx: string) => {
    const state = (SEASON_STATE[seasonWx] || {})[wx] || "休";
    return WX_SCORE_BASE[state] || 0.4;
  };

  for (const p of ["year","month","day","hour"]) {
    const g = sizhu[p].gan;
    const wx = GAN_WX[g];
    scores[wx] += scoreOf(wx) * 1.0;
  }
  for (const p of ["year","month","day","hour"]) {
    const z = sizhu[p].zhi;
    const cangs = ZHI_CANG[z] || [];
    const totalW = cangs.reduce((a,[,w])=>a+w,0) || 1;
    const mult = p === "month" ? 1.5 : 1.0;
    for (const [can, weight] of cangs) {
      const wx = GAN_WX[can];
      scores[wx] += scoreOf(wx) * (weight / totalW) * mult;
    }
  }
  return scores;
}

// ── BƯỚC 2 — CƯỜNG NHƯỢC ──────────────────────────────────────
export function calcStrength(sizhu: any, scores: Record<string, number>) {
  const rizhuCan = sizhu.day.gan;
  const rizhuWx = GAN_WX[rizhuCan];
  const yuezhi = sizhu.month.zhi;
  const seasonWx = ZHI_WX[yuezhi];
  const monthState = (SEASON_STATE[seasonWx] || {})[rizhuWx] || "休";
  const yueLingStrong = ["旺","相"].includes(monthState);

  let tongGenScore = 0;
  const mults: Record<string, number> = {year:1.0, month:1.5, day:2.0, hour:1.0};
  for (const p of ["year","month","day","hour"]) {
    const z = sizhu[p].zhi;
    for (const [can] of (ZHI_CANG[z] || [])) {
      if (GAN_WX[can] === rizhuWx) {
        const cs = getChangsheng(rizhuCan, z);
        const m = mults[p];
        if (["临官","帝旺"].includes(cs)) tongGenScore += 3 * m;
        else if (["长生","冠带"].includes(cs)) tongGenScore += 2 * m;
        else if (["墓","养","沐浴"].includes(cs)) tongGenScore += 0.5 * m;
      }
    }
  }
  const hasGen = tongGenScore >= 2;

  const adjustedScores = { ...scores };
  adjustedScores[rizhuWx] = (adjustedScores[rizhuWx] || 0) + tongGenScore * 0.5;

  const tongDang: string[] = [], yiDang: string[] = [];
  const shengWo = Object.keys(WX_SHENG).filter(k => WX_SHENG[k] === rizhuWx);
  for (const wx of ["木","火","土","金","水"]) {
    if (wx === rizhuWx || shengWo.includes(wx)) tongDang.push(wx);
    else yiDang.push(wx);
  }
  const tongScore = tongDang.reduce((a,wx)=>a+(adjustedScores[wx]||0), 0) - (adjustedScores[rizhuWx]||0);
  const yiScore = yiDang.reduce((a,wx)=>a+(adjustedScores[wx]||0), 0);
  const rizhuScore = adjustedScores[rizhuWx] || 0;
  const totalTong = tongScore + rizhuScore;
  const ratio = totalTong / (totalTong + yiScore + 0.001);

  const isCong = (!hasGen) && (!yueLingStrong) && ratio < 0.2;
  const isZhuanWang = yueLingStrong && ratio > 0.85 && !hasGen;

  let strength: string;
  if (isCong) strength = "极弱-从格";
  else if (isZhuanWang) strength = "极旺-专旺";
  else if (ratio >= 0.55 || (yueLingStrong && ratio >= 0.48)) strength = "身强";
  else if (ratio <= 0.42 && !yueLingStrong) strength = "身弱";
  else strength = "均衡";

  return {
    rizhu_can: rizhuCan, rizhu_wx: rizhuWx, yuezhi, season_wx: seasonWx,
    yue_ling_strong: yueLingStrong, month_state: monthState, has_gen: hasGen,
    tong_gen_score: +tongGenScore.toFixed(2),
    tong_score: +totalTong.toFixed(2), yi_score: +yiScore.toFixed(2),
    ratio: +ratio.toFixed(3), strength, is_cong: isCong, is_zhuan_wang: isZhuanWang
  };
}

// ── BƯỚC 3 — DỤNG THẦN ────────────────────────────────────────
export function getYongshen(sizhu: any, scores: Record<string, number>, strength: any, gender = "male") {
  const riCan = strength.rizhu_can, riWx = strength.rizhu_wx;
  const yuezhi = strength.yuezhi, qiang = strength.strength;
  const isCong = strength.is_cong, isZhuan = strength.is_zhuan_wang;
  const notes: string[] = [];

  if (isCong || isZhuan) {
    let yong: string, xi: string, ji: string, method: string;
    if (isZhuan) {
      const wangWx = riWx;
      const shengWx = Object.keys(WX_SHENG).find(k => WX_SHENG[k] === wangWx) || "木";
      yong = wangWx; xi = shengWx; ji = WX_KE[wangWx] || "?";
      notes.push(`Chuyên Vượng Cách: dụng ${WX_VI[yong]}, hỉ ${WX_VI[xi]}, kỵ ${WX_VI[ji]}`);
      method = "专旺";
    } else {
      const yiWxs = ["木","火","土","金","水"].filter(wx => wx !== riWx);
      const dominant = yiWxs.reduce((a,b) => (scores[a]||0) > (scores[b]||0) ? a : b);
      const shengOfDom = Object.keys(WX_SHENG).find(k => WX_SHENG[k] === dominant) || "木";
      yong = dominant; xi = shengOfDom; ji = riWx;
      notes.push(`Tùng Cách (${WX_VI[dominant]}): dụng ${WX_VI[yong]}, hỉ ${WX_VI[xi]}, kỵ ${WX_VI[ji]}`);
      method = "从格";
    }
    return {
      yongshen: yong, yongshen_vi: WX_VI[yong] || yong,
      xishen: xi, xishen_vi: WX_VI[xi] || xi,
      jishen: ji, jishen_vi: WX_VI[ji] || ji,
      choushen: WX_KE[ji] || "?", choushen_vi: WX_VI[WX_KE[ji] || "?"] || "?",
      method, notes
    };
  }

  const tiaohouKey = riCan + yuezhi;
  const tiaohouList = TIAOHOU[tiaohouKey] || [];
  const isSummer = ["巳","午","未"].includes(yuezhi);
  const isWinter = ["亥","子","丑"].includes(yuezhi);
  const hasShui = (scores["水"]||0) > 0.5;
  const hasHuo = (scores["火"]||0) > 0.5;
  const tiaohouUrgent = (isSummer && !hasShui) || (isWinter && !hasHuo);
  const tiaohouWx = tiaohouList.length ? GAN_WX[tiaohouList[0]] : null;

  let fuyiDir = "";
  let goodWxs: string[] = [];
  let badWxs: string[] = [];
  if (qiang === "身强") {
    fuyiDir = "克泄耗";
    const keWo = Object.keys(WX_KE).filter(k => WX_KE[k] === riWx);
    const woSheng = WX_SHENG[riWx];
    const woKe = WX_KE[riWx];
    goodWxs = [...new Set([...keWo, woSheng, woKe])];
    const shengMe = Object.keys(WX_SHENG).find(k => WX_SHENG[k] === riWx);
    badWxs = [riWx, shengMe || ""].filter(Boolean);
  } else if (qiang === "身弱") {
    fuyiDir = "生扶";
    const shengWo = Object.keys(WX_SHENG).find(k => WX_SHENG[k] === riWx);
    goodWxs = [shengWo || "", riWx].filter(Boolean);
    badWxs = Object.keys(WX_KE).filter(k => WX_KE[k] === riWx)
      .concat([WX_SHENG[riWx] || "", WX_KE[riWx] || ""])
      .filter(x => x && !goodWxs.includes(x));
  } else {
    fuyiDir = "调候/通关";
    goodWxs = tiaohouWx ? [tiaohouWx] : [];
    badWxs = [];
  }

  let yongWx: string;
  let xiWx: string;
  let method: string;
  if (tiaohouUrgent && tiaohouWx && !goodWxs.includes(tiaohouWx)) {
    yongWx = tiaohouWx;
    xiWx = goodWxs[0] || tiaohouWx;
    method = "调候优先";
    notes.push(`Điều Hậu cấp bách ${isSummer ? "夏月缺水" : "冬月缺火"}: Dụng Thần = ${WX_VI[yongWx]||yongWx}`);
  } else if (tiaohouUrgent && tiaohouWx && goodWxs.includes(tiaohouWx)) {
    yongWx = tiaohouWx;
    xiWx = goodWxs[1] || tiaohouWx;
    method = "调候扶抑同向";
    notes.push(`Điều Hậu + Phù Ức đồng hướng: Dụng Thần = ${WX_VI[yongWx]||yongWx} (lý tưởng)`);
  } else if (goodWxs.length) {
    yongWx = goodWxs[0];
    xiWx = goodWxs[1] || goodWxs[0];
    method = "扶抑";
    notes.push(`Phù Ức (${fuyiDir}): Dụng Thần = ${WX_VI[yongWx]||yongWx}`);
  } else {
    yongWx = tiaohouWx || riWx;
    xiWx = yongWx;
    method = "调候";
    notes.push("Không rõ cường nhược — lấy Điều Hậu làm Dụng Thần tạm");
  }

  const jiWx = badWxs[0] || WX_KE[yongWx] || "?";
  const chouWx = jiWx !== "?" ? (WX_SHENG[jiWx] || jiWx) : "?";

  if (tiaohouList.length) {
    const thVi = tiaohouList.slice(0,3).map(g => GAN_VI[g]||g).join("→");
    notes.push(`Điều Hậu (Cùng Thông Bảo Giám): ưu tiên ${thVi}`);
  }

  return {
    yongshen: yongWx, yongshen_vi: WX_VI[yongWx] || yongWx,
    xishen: xiWx, xishen_vi: WX_VI[xiWx] || xiWx,
    jishen: jiWx, jishen_vi: jiWx !== "?" ? WX_VI[jiWx] : "?",
    choushen: chouWx, choushen_vi: chouWx !== "?" ? WX_VI[chouWx] : "?",
    tiaohou: tiaohouList.slice(0,3), method, fuyi_dir: fuyiDir, notes
  };
}

// ── BƯỚC 4 — CÁCH CỤC ─────────────────────────────────────────
export function getGeju(sizhu: any, yongshen: any) {
  const riCan = sizhu.day.gan, yuezhi = sizhu.month.zhi;
  const allGans = ["year","month","day","hour"].map(p => sizhu[p].gan);
  const bens = ZHI_CANG[yuezhi] || [["癸", 10]];
  const benCan = bens[0][0];
  const benSs = getShishen(riCan, benCan);

  let geCan: string | null = null;
  if (allGans.includes(benCan)) geCan = benCan;
  else {
    for (const [c] of bens.slice(1)) {
      if (allGans.includes(c)) { geCan = c; break; }
    }
  }
  let geSs: string;
  if (geCan) geSs = getShishen(riCan, geCan);
  else { geCan = benCan; geSs = benSs; }

  const GEJU_NAME: Record<string, string> = {
    "正官":"Chính Quan Cách","七杀":"Thất Sát Cách",
    "正财":"Chính Tài Cách","偏财":"Thiên Tài Cách",
    "正印":"Chính Ấn Cách","偏印":"Thiên Ấn Cách",
    "食神":"Thực Thần Cách","伤官":"Thương Quan Cách",
    "比肩":"Kiến Lộc Cách","劫财":"Dương Nhẫn Cách"
  };
  const geName = GEJU_NAME[geSs] || `Cách ${SHISHEN_VI[geSs]||geSs}`;

  const jiWx = yongshen.jishen;
  let chengGe = true, poReason = "";
  const allWxs: string[] = [];
  for (const p of ["year","month","day","hour"]) {
    allWxs.push(GAN_WX[sizhu[p].gan]);
    for (const [c] of (ZHI_CANG[sizhu[p].zhi] || [])) allWxs.push(GAN_WX[c]);
  }
  if (allWxs.includes(jiWx)) {
    chengGe = false;
    poReason = `Kỵ Thần ${WX_VI[jiWx]||jiWx} có trong tứ trụ`;
    const keJi = Object.keys(WX_KE).filter(k => WX_KE[k] === jiWx);
    for (const wx of keJi) {
      if (allWxs.includes(wx)) {
        chengGe = true;
        poReason += ` — nhưng ${WX_VI[wx]||wx} cứu ứng (phá cách phục thành)`;
        break;
      }
    }
  }

  return { geju: geName, geju_ss: geSs, ge_can: geCan, cheng: chengGe, po_reason: poReason, geju_vi: geName };
}

// ── BƯỚC 5 — ĐẠI VẬN ──────────────────────────────────────────
export function analyzeDayun(dayunList: any[], sizhu: any, yongshen: any, strength: any) {
  const results: any[] = [];
  for (const dy of dayunList) {
    const deep = analyzeDayunDeep(dy.gan, dy.zhi, sizhu, yongshen);
    const total = deep.total || 0;
    let verdict: string;
    if (total >= 4) verdict = "⭐⭐⭐ Đại Cát — Dụng Hỉ đều đến";
    else if (total >= 2) verdict = "⭐⭐ Tốt — Phần lớn thuận lợi";
    else if (total >= 0) verdict = "⭐ Bình — Nửa tốt nửa xấu";
    else if (total >= -2) verdict = "⚠ Xấu — Kỵ Thần ảnh hưởng";
    else verdict = "❌ Đại Hung — Kỵ Cừu cùng đến";

    results.push({
      gan: dy.gan, zhi: dy.zhi,
      gan_vi: GAN_VI[dy.gan] || dy.gan,
      zhi_vi: ZHI_VI[dy.zhi] || dy.zhi,
      age_start: dy.age_start || 0,
      age_end: dy.age_end !== undefined ? dy.age_end : 9,
      total: +total.toFixed(1),
      verdict, notes: deep.notes || [],
      dominant_interaction: deep.dominant_interaction || {}
    });
  }
  return results;
}

// ── BƯỚC 6 — 6 CHIỀU ──────────────────────────────────────────
export function analyzeDimensions(sizhu: any, scores: Record<string, number>, strength: any, yongshen: any, geju: any, gender="male") {
  const riCan = strength.rizhu_can, riWx = strength.rizhu_wx;
  const qiang = strength.strength;
  const yongWx = yongshen.yongshen, jiWx = yongshen.jishen, xiWx = yongshen.xishen;
  const geSs = geju.geju_ss;

  const prominent: Record<string, number> = {};
  for (const p of ["year","month","day","hour"]) {
    const g = sizhu[p].gan;
    if (g !== sizhu.day.gan) {
      const ss = getShishen(riCan, g);
      prominent[ss] = (prominent[ss]||0) + 1;
    }
    const z = sizhu[p].zhi;
    const benCan = (ZHI_CANG[z] || [["癸", 10]])[0][0];
    if (benCan !== riCan) {
      const ss = getShishen(riCan, benCan);
      prominent[ss] = (prominent[ss]||0) + 0.5;
    }
  }
  const hasSs = (...names: string[]) => names.some(n => (prominent[n]||0) > 0);

  // TÍNH CÁCH
  const char: string[] = [];
  const wxChar: Record<string, string> = {"木":"nhân từ, hướng thượng, có lý tưởng","火":"nhiệt tình, lễ nghĩa, nhanh nhẹn","土":"trung tín, thực tế, kiên nhẫn","金":"nghĩa khí, cương nghị, quyết đoán","水":"trí tuệ, linh hoạt, nhạy bén"};
  char.push(`Bản chất ${WX_VI[riWx]}: ${wxChar[riWx]||""}`);
  if (qiang === "身强") char.push("Thân Vượng: tự tin, ý chí mạnh, dễ chủ quan");
  else if (qiang === "身弱") char.push("Thân Nhược: khiêm tốn, cần hỗ trợ, đa cảm");
  if (hasSs("食神")) char.push("Thực Thần nổi: ôn hòa, hưởng thụ, có khiếu nghệ thuật");
  if (hasSs("伤官")) char.push("Thương Quan nổi: thông minh, phá cách, dễ xung đột");
  if (hasSs("七杀")) char.push("Thất Sát nổi: quyết đoán, liều lĩnh, áp lực cao");
  if (hasSs("正官")) char.push("Chính Quan nổi: tự kỷ, nguyên tắc, có trách nhiệm");
  if (hasSs("偏印")) char.push("Thiên Ấn nổi: độc lập, suy nghĩ khác người, hơi cô độc");
  if (hasSs("劫财")) char.push("Kiếp Tài nổi: cạnh tranh cao, hành động mạnh, dễ tán tài");

  // SỰ NGHIỆP
  const career: string[] = [];
  const wxCareer: Record<string, string> = {"木":"Giáo dục, văn hóa, nông nghiệp, y học, phương Đông","火":"Truyền thông, điện tử, ẩm thực, nghệ thuật, phương Nam","土":"Bất động sản, xây dựng, nông nghiệp, trung gian, trung tâm","金":"Tài chính, luật pháp, kỹ thuật, kim loại, phương Tây","水":"Thương mại, logistics, truyền thông, du lịch, phương Bắc"};
  career.push(`Ngành phù hợp theo Dụng Thần ${WX_VI[yongWx]}: ${wxCareer[yongWx]||""}`);
  if (["正官","七杀"].includes(geSs)) career.push("Cách Quan Sát: phù hợp công chức, quản lý, quân đội, luật pháp");
  else if (["食神","伤官"].includes(geSs)) career.push("Cách Thực Thương: phù hợp kỹ thuật, sáng tạo, nghệ thuật, tự do");
  else if (["正印","偏印"].includes(geSs)) career.push("Cách Ấn: phù hợp học thuật, nghiên cứu, tư vấn, văn hóa");
  else if (["正财","偏财"].includes(geSs)) career.push("Cách Tài: phù hợp kinh doanh, thương mại, tài chính");
  if (hasSs("七杀") && yongWx === riWx) career.push("⚠ Thất Sát nhiều + thân nhược: áp lực công việc cao");

  // TÀI LỘC
  const wealth: string[] = [];
  const caiWx = WX_KE[riWx] || "";
  const caiScore = scores[caiWx] || 0;
  if (["身强","极旺-专旺"].includes(qiang) && caiScore > 0.8)
    wealth.push("Thân Vượng có Tài: có khả năng tích lũy tài sản tốt");
  else if (qiang === "身弱" && caiScore > 1.0)
    wealth.push("Thân Nhược Tài Vượng: 财多身弱 — có tiền nhưng khó giữ, cần vận Ấn Tỷ hỗ trợ");
  if (hasSs("偏财")) wealth.push("Thiên Tài nổi: hợp kinh doanh, cơ hội bất ngờ, nhưng tài đến tài đi");
  if (hasSs("食神") && yongWx === caiWx) wealth.push("Thực Thần sinh Tài: tự tay gây dựng, giàu có bền vững");
  if (hasSs("劫财","比肩") && caiWx !== yongWx)
    wealth.push("Tỷ Kiếp nhiều + Tài không phải Dụng: cẩn thận chia sẻ tài sản, hao tán qua người thân");

  // HÔN NHÂN
  const marriage: string[] = [];
  let voWx: string | undefined;
  let partnerLabel: string;
  if (gender === "male") { voWx = WX_KE[riWx]; partnerLabel = "vợ"; }
  else {
    voWx = Object.keys(WX_KE).find(k => WX_KE[k] === riWx);
    partnerLabel = "chồng";
  }
  if (voWx)
    marriage.push(`Hành của ${partnerLabel}: ${WX_VI[voWx]} → nên tìm người có hành ${WX_VI[yongWx]} (Dụng Thần) hoặc ${WX_VI[xiWx]} (Hỉ Thần) để hôn nhân hài hòa.`);
  else
    marriage.push(`Không xác định rõ hành của ${partnerLabel}, nên ưu tiên người có hành ${WX_VI[yongWx]} (Dụng Thần) để bổ trợ.`);

  const phuQiSs = gender === "male" ? ["正财","偏财"] : ["正官","七杀"];
  const hasPq = phuQiSs.some(ss => (prominent[ss]||0) > 0);
  if (hasPq && voWx === yongWx)
    marriage.push("✅ Phối ngẫu tinh là Dụng Thần: hôn nhân thuận lợi, vợ/chồng giúp ích sự nghiệp.");
  else if (hasPq && voWx === jiWx)
    marriage.push("⚠️ Phối ngẫu tinh là Kỵ Thần: hôn nhân dễ có mâu thuẫn, cần chọn lọc kỹ.");
  else if (hasPq && voWx === xiWx)
    marriage.push("Phối ngẫu tinh là Hỉ Thần: hôn nhân tốt, vợ/chồng hỗ trợ vừa phải.");

  if (gender === "female" && hasSs("伤官"))
    marriage.push("⚠️ Thương Quan nhiều (nữ): dễ xung khắc chồng, cần kiềm chế tính nóng nảy.");
  if (gender === "male" && (prominent["比肩"]||0)+(prominent["劫财"]||0) >= 2)
    marriage.push("⚠️ Tỷ Kiếp nhiều (nam): dễ có cạnh tranh trong tình cảm, cẩn thận người thứ ba.");

  // SỨC KHỎE
  const health: string[] = [];
  const wxHealth: Record<string, string> = {"木":"Gan Mật, Gân cơ, Mắt","火":"Tim, Tiểu tràng, Huyết áp, Thần kinh","土":"Tỳ Vị, Dạ dày, Cơ bắp","金":"Phổi, Đại tràng, Da, Hô hấp","水":"Thận, Bàng quang, Xương, Sinh dục"};
  const sorted = Object.entries(scores).sort((a,b) => a[1]-b[1]);
  for (const [wx, sc] of sorted) {
    if (sc < 0.3) health.push(`Hành ${WX_VI[wx]} yếu (${sc.toFixed(1)}): chú ý ${wxHealth[wx]||""}`);
  }
  if (jiWx && (scores[jiWx]||0) > 1.5)
    health.push(`Kỵ Thần ${WX_VI[jiWx]} vượng quá: ${wxHealth[jiWx]||""} dễ có vấn đề`);
  if (!health.length) health.push("Ngũ hành tương đối cân bằng, sức khỏe ổn định");

  // HỌC VẤN
  const study: string[] = [];
  if (hasSs("正印")) study.push("Chính Ấn: trí nhớ tốt, học hành bài bản, bằng cấp cao");
  if (hasSs("食神")) study.push("Thực Thần: năng khiếu nghệ thuật, diễn đạt tốt, học sáng tạo");
  if (hasSs("伤官")) study.push("Thương Quan: thông minh xuất chúng, sáng tạo đột phá, hơi lệch chương trình");
  if (hasSs("偏印")) study.push("Thiên Ấn: nghiên cứu chuyên sâu, huyền học, kỹ thuật đặc thù");
  if (!study.length) study.push("Học vấn ổn định theo hành của Ấn tinh");

  return { character: char, career, wealth, marriage, health, study };
}

// ── HÀM TỔNG HỢP ──────────────────────────────────────────────
export function fullAnalysis(sizhu: any, dayunList: any[] | null = null, gender = "male", birthDate: any = null) {
  const scores = calcWuxingScores(sizhu);
  const adjustedScores = adjustScoresForRelationships(sizhu, scores);

  const strength = calcStrength(sizhu, adjustedScores);
  const yongshen = getYongshen(sizhu, adjustedScores, strength, gender);
  const geju = getGeju(sizhu, yongshen);
  const dims = analyzeDimensions(sizhu, adjustedScores, strength, yongshen, geju, gender);

  const adv = advancedAnalysis(sizhu, scores, strength, yongshen, gender);
  (adv as any).career_suggestions = careerSuggestions(sizhu, yongshen, strength, geju);
  (adv as any).advice = adviceGenerator(sizhu, yongshen, strength);
  (adv as any).marriage_advice = marriagePartnerAdvice(sizhu, yongshen, strength, gender);

  const dayunAnalysis = dayunList ? analyzeDayun(dayunList, sizhu, yongshen, strength) : [];

  return {
    sizhu, gender,
    scores, adjusted_scores: adjustedScores,
    strength, yongshen, geju,
    dimensions: dims,
    dayun: dayunAnalysis,
    advanced: adv,
    birth_date: birthDate
  };
}
