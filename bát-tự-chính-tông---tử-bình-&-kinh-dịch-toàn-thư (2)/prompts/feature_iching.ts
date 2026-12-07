import { z } from 'zod';

export const ichingHaoSchema = z.object({
  vi_tri: z.number().describe("Hào số mấy từ 1 đến 6"),
  ten_hao: z.string().describe("Tên hào: Sơ Cửu/Sơ Lục, Cửu Nhị/Lục Nhị..."),
  loi_hao: z.string().describe("Lời hào từ Chu Dịch"),
  is_dong: z.boolean().describe("Hào có động hay không"),
  y_nghia_hao: z.string().describe("Ý nghĩa tầng hào này đối với hoàn cảnh và câu hỏi của gia chủ")
});

export const ichingSchema = z.object({
  ten_que_chu: z.string().describe("Tên quẻ chủ (ví dụ: Thuần Ly, Thuần Càn)"),
  so_que_chu: z.number().describe("Số thứ tự trong 64 quẻ"),
  chu_han_chu: z.string().optional().describe("Chữ Hán của quẻ chủ (ví dụ: 離, 乾, 坤)"),
  bieu_tuong_chu: z.string().optional().describe("Ký tự Unicode biểu tượng quẻ (ví dụ: ䷝, ䷀)"),
  y_nghia_tuong: z.string().optional().describe("Ý nghĩa tự nhiên (ví dụ: Lửa — Sáng sủa, bám víu)"),
  quai_tu: z.string().describe("Quái từ (Thoán từ gốc)"),
  tuong_truyen: z.string().describe("Tượng truyện (Đại tượng)"),

  // TẦNG 1: Quẻ Chính
  tang_1_que_chinh: z.string().describe("Tầng 1 — Quẻ Chính: Luận giải thời thế tổng thể gắn liền với câu hỏi của gia chủ"),

  // TẦNG 2: 6 Hào từ hào 1 đến hào 6
  tang_2_cac_hao: z.array(ichingHaoSchema).describe("Tầng 2 — Luận giải chi tiết tuần tự từng hào từ Hào 1 đến Hào 6"),

  // TẦNG 3: Quẻ Biến (nếu có hào động)
  ten_que_bien: z.string().optional().describe("Tên quẻ biến"),
  so_que_bien: z.number().optional().describe("Số thứ tự quẻ biến"),
  chu_han_bien: z.string().optional().describe("Chữ Hán quẻ biến"),
  bieu_tuong_bien: z.string().optional().describe("Biểu tượng Unicode quẻ biến"),
  quai_tu_bien: z.string().optional().describe("Quái từ quẻ biến"),
  tuong_truyen_bien: z.string().optional().describe("Tượng quẻ biến"),
  tang_3_que_bien: z.string().optional().describe("Tầng 3 — Quẻ Biến: Luận giải xu thế kết cuộc về sau"),

  // TẦNG 4: Lời khuyên hành động
  tang_4_loi_khuyen: z.string().describe("Tầng 4 — Lời khuyên hành động thực tiễn: định hướng nên tiến, thủ hay chờ thời"),
  diem_cat_hung: z.enum(["Đại Cát", "Cát", "Bình Hòa", "Tiểu Hung", "Hung"]).describe("Đánh giá cát hung tổng thể"),

  // Fallback compatibility keys
  thoan_tu_chu: z.string().optional(),
  dai_tuong_chu: z.string().optional(),
  luan_giai_chi_tiet: z.string().optional(),
  loi_khuyen_hanh_dong: z.string().optional(),
  hao_dong: z.array(z.any()).optional()
});

export type IChingResult = z.infer<typeof ichingSchema>;

export function buildIChingPrompt(
  question: string,
  queChu: { name: string; number: number; trigrams: string; lines: number[]; hanzi?: string; symbol?: string; nature?: string; quaiTu?: string; tuongTruyen?: string },
  queBien?: { name: string; number: number; trigrams: string; lines: number[]; hanzi?: string; symbol?: string; nature?: string; quaiTu?: string; tuongTruyen?: string },
  movingLines?: number[],
  najiaData?: {
    palace?: string;
    dayGanChi?: string;
    monthGanChi?: string;
    meihua?: { tiTrigram: string; yongTrigram: string; relation: string; evaluation: string };
    linesSummary?: string;
  },
  lang?: string
): string {
  const movingSet = new Set(movingLines || []);

  const langInstructionMap: Record<string, string> = {
    'en': 'IMPORTANT: The user has selected ENGLISH language. Write all interpretations, line analyses, body-function commentary, and strategic advice entirely in fluent, professional English (using Wilhelm-Baynes I Ching standard conventions).',
    'zh': 'IMPORTANT: The user has selected SIMPLIFIED CHINESE (简体中文). Write all interpretations, line analyses, body-function commentary, and strategic advice entirely in elegant Simplified Chinese (周易卦象、六爻纳甲、体用生克).',
    'zh-SG': 'IMPORTANT: The user has selected SIMPLIFIED CHINESE for SINGAPORE (新加坡华文). Write all interpretations and advice in refined Simplified Chinese.',
    'zh-HK': 'IMPORTANT: The user has selected TRADITIONAL CHINESE for HONG KONG (香港繁體中文). Write all interpretations, line analyses, and strategic advice entirely in Traditional Chinese (正體中文 / 繁體字).',
    'ko': 'IMPORTANT: The user has selected KOREAN (한국어). Write all interpretations, line analyses, and strategic advice entirely in natural, polished Korean (주역 64괘, 육효, 체용 해석).',
    'ja': 'IMPORTANT: The user has selected JAPANESE (日本語). Write all interpretations, line analyses, and strategic advice entirely in elegant Japanese (周易六爻占断、体用生剋、行事助言).',
    'vi': 'LƯU Ý: Viết toàn bộ bài luận giải bằng Tiếng Việt văn phong học thuật Chu Dịch và Lục Hào truyền thống, súc tích, sâu sắc.'
  };

  const langNote = lang && langInstructionMap[lang] ? langInstructionMap[lang] : langInstructionMap['vi'];

  return `DỮ LIỆU GIEO QUẺ KINH DỊCH & LỤC HÀO NẠP GIÁP:
Câu hỏi của gia chủ: "${question}"
Ngôn ngữ hiển thị yêu cầu: ${lang || 'vi'}

${langNote}

QUẺ CHỦ: Số ${queChu.number} - Quẻ ${queChu.name} (Chữ Hán: ${queChu.hanzi || ''}, Biểu tượng: ${queChu.symbol || ''}, ${queChu.trigrams})
Hình tượng: ${queChu.nature || ''}
Quái từ gốc: ${queChu.quaiTu || ''}
Tượng truyện: ${queChu.tuongTruyen || ''}
Các hào (từ hào 1 dưới cùng lên hào 6 trên cùng, 1 là Dương, 0 là Âm): [${queChu.lines.join(', ')}]
${queBien ? `QUẺ BIẾN: Số ${queBien.number} - Quẻ ${queBien.name} (Chữ Hán: ${queBien.hanzi || ''}, Biểu tượng: ${queBien.symbol || ''}, ${queBien.trigrams})
Quái từ quẻ biến: ${queBien.quaiTu || ''}
Tượng quẻ biến: ${queBien.tuongTruyen || ''}` : 'Không có hào động (Quẻ Tĩnh)'}
${movingLines && movingLines.length > 0 ? `Các hào động: Hào ${movingLines.join(', hào ')}` : 'Quẻ tĩnh không có hào động'}

${najiaData ? `THÔNG TIN LỤC HÀO NẠP GIÁP & THỂ DỤNG:
- Bát Cung: ${najiaData.palace || ''}
- Thời điểm gieo: Ngày ${najiaData.dayGanChi || ''}, Tháng ${najiaData.monthGanChi || ''}
${najiaData.meihua ? `- Mai Hoa Thể Dụng: Quẻ Thể [${najiaData.meihua.tiTrigram}] vs Quẻ Dụng [${najiaData.meihua.yongTrigram}] ➜ ${najiaData.meihua.relation} (${najiaData.meihua.evaluation})` : ''}
${najiaData.linesSummary ? `- Bảng Hào: \n${najiaData.linesSummary}` : ''}` : ''}

Hãy hoàn thành bài luận giải Kinh Dịch CHUẨN XÁC gồm ĐỦ CÁC TẦNG LUẬN GIẢI:
- Quái từ & Tượng truyện giải nghĩa.
- Tầng 1 — Quẻ Chính: Bối cảnh, thời vận tổng thể trả lời trực tiếp cho câu hỏi "${question}".
- Tầng 2 — Luận giải từng Hào từ Hào 1 đến Hào 6:
  Cung cấp đủ 6 hào theo thứ tự từ Hào 1 đến Hào 6 (Hào 1: Sơ Cửu/Sơ Lục, Hào 2: Cửu Nhị/Lục Nhị, Hào 3, Hào 4, Hào 5, Hào 6: Thượng Cửu/Thượng Lục).
  Với mỗi hào, cung cấp lời hào gốc và phân tích ý nghĩa theo câu hỏi. Nếu hào đó là hào động (${movingLines && movingLines.length > 0 ? movingLines.join(', ') : 'không có'}), đặt is_dong=true và phân tích bước ngoặt chuyển hóa thời vận!
- Tầng 3 — Quẻ Biến (nếu có): Diễn biến tương lai và kết cuộc sau khi hào động biến đổi.
- Tầng 4 — Tổng kết & Lời khuyên hành động chiến lược: Lời khuyên thiết thực giúp đương số nắm bắt thiên thời, giữ vững tâm thế.

BẮT BUỘC TRẢ VỀ JSON HỢP LỆ theo đúng mẫu (nội dung chữ trong JSON bằng ngôn ngữ được chỉ định ở trên):
{
  "ten_que_chu": "${queChu.name}",
  "so_que_chu": ${queChu.number},
  "chu_han_chu": "${queChu.hanzi || ''}",
  "bieu_tuong_chu": "${queChu.symbol || ''}",
  "y_nghia_tuong": "${queChu.nature || ''}",
  "quai_tu": "${queChu.quaiTu || 'Thoán từ gốc quẻ chủ'}",
  "tuong_truyen": "${queChu.tuongTruyen || 'Đại tượng truyện quẻ chủ'}",
  "tang_1_que_chinh": "Bài luận giải chi tiết Tầng 1 về thời thế quẻ chính...",
  "tang_2_cac_hao": [
    {
      "vi_tri": 1,
      "ten_hao": "${queChu.lines[0] === 1 ? 'Sơ Cửu' : 'Sơ Lục'}",
      "loi_hao": "Lời hào 1",
      "is_dong": ${movingSet.has(1)},
      "y_nghia_hao": "Luận giải ý nghĩa hào 1 đối với câu hỏi..."
    },
    {
      "vi_tri": 2,
      "ten_hao": "${queChu.lines[1] === 1 ? 'Cửu Nhị' : 'Lục Nhị'}",
      "loi_hao": "Lời hào 2",
      "is_dong": ${movingSet.has(2)},
      "y_nghia_hao": "Luận giải ý nghĩa hào 2 đối với câu hỏi..."
    },
    {
      "vi_tri": 3,
      "ten_hao": "${queChu.lines[2] === 1 ? 'Cửu Tam' : 'Lục Tam'}",
      "loi_hao": "Lời hào 3",
      "is_dong": ${movingSet.has(3)},
      "y_nghia_hao": "Luận giải ý nghĩa hào 3 đối với câu hỏi..."
    },
    {
      "vi_tri": 4,
      "ten_hao": "${queChu.lines[3] === 1 ? 'Cửu Tứ' : 'Lục Tứ'}",
      "loi_hao": "Lời hào 4",
      "is_dong": ${movingSet.has(4)},
      "y_nghia_hao": "Luận giải ý nghĩa hào 4 đối với câu hỏi..."
    },
    {
      "vi_tri": 5,
      "ten_hao": "${queChu.lines[4] === 1 ? 'Cửu Ngũ' : 'Lục Ngũ'}",
      "loi_hao": "Lời hào 5",
      "is_dong": ${movingSet.has(5)},
      "y_nghia_hao": "Luận giải ý nghĩa hào 5 đối với câu hỏi..."
    },
    {
      "vi_tri": 6,
      "ten_hao": "${queChu.lines[5] === 1 ? 'Thượng Cửu' : 'Thượng Lục'}",
      "loi_hao": "Lời hào 6",
      "is_dong": ${movingSet.has(6)},
      "y_nghia_hao": "Luận giải ý nghĩa hào 6 đối với câu hỏi..."
    }
  ],
  "ten_que_bien": "${queBien ? queBien.name : ''}",
  "so_que_bien": ${queBien ? queBien.number : 0},
  "chu_han_bien": "${queBien?.hanzi || ''}",
  "bieu_tuong_bien": "${queBien?.symbol || ''}",
  "quai_tu_bien": "${queBien?.quaiTu || ''}",
  "tuong_truyen_bien": "${queBien?.tuongTruyen || ''}",
  "tang_3_que_bien": "${queBien ? 'Luận giải Tầng 3 về diễn biến quẻ biến tương lai...' : ''}",
  "tang_4_loi_khuyen": "Lời khuyên hành động chiến lược Tầng 4...",
  "diem_cat_hung": "Cát"
}
Lưu ý: diem_cat_hung BẮT BUỘC chỉ chọn một trong: "Đại Cát", "Cát", "Bình Hòa", "Tiểu Hung", "Hung".`;
}
