import { z } from 'zod';

export const calendarAdviceSchema = z.object({
  ngay_duoc_chon: z.string().describe("Ngày dương lịch và âm lịch"),
  danh_gia_chung: z.enum(["Đại Cát", "Hoàng Đạo", "Bình Thường", "Hắc Đạo", "Hung"]),
  muc_dich_xem: z.string().describe("Mục đích xem (Khai trương, Cưới hỏi, Xuất hành, v.v.)"),
  phu_hop_voi_tuoi: z.boolean().describe("Có hợp với tuổi người xem không"),
  diem_danh_gia: z.number().min(0).max(100),
  gio_hoang_dao: z.array(z.string()).describe("Các giờ tốt nhất trong ngày"),
  viec_nen_lam: z.array(z.string()).describe("Các việc nên làm"),
  viec_nen_kieng: z.array(z.string()).describe("Các việc hung kỵ không nên khởi sự"),
  luu_y_hoa_giai: z.string().describe("Lưu ý hướng xuất hành, nghinh đón thần tài")
});

export type CalendarAdviceResult = z.infer<typeof calendarAdviceSchema>;

export function buildCalendarAdvicePrompt(
  dateInfo: {
    solarDate: string;
    lunarDate: string;
    canChiDay: string;
    canChiMonth: string;
    canChiYear: string;
    currentJieQi?: string;
    truc: string;
    sao: string;
    isHoangDao: boolean;
    tier?: string;
    badDayBadges?: string[];
    hyThan?: string;
    taiThan?: string;
    chongTuoi?: string;
    hoangDaoHours?: string[];
    suitableFor?: string[];
    tabooFor?: string[];
  },
  userAgeYearCanChi?: string,
  purpose?: string,
  lang?: string
): string {
  const langInstructionMap: Record<string, string> = {
    'en': 'IMPORTANT: The user has selected ENGLISH language. Write all evaluations, analyses, and advice entirely in natural, fluent English.',
    'zh': 'IMPORTANT: The user has selected SIMPLIFIED CHINESE (简体中文). Write all evaluations, analyses, and advice entirely in elegant Simplified Chinese (黄道吉日、择吉通书).',
    'zh-SG': 'IMPORTANT: The user has selected SIMPLIFIED CHINESE for SINGAPORE (新加坡华文). Write all evaluations in refined Simplified Chinese.',
    'zh-HK': 'IMPORTANT: The user has selected TRADITIONAL CHINESE for HONG KONG (香港繁體中文). Write all evaluations in Traditional Chinese (通勝擇日).',
    'ko': 'IMPORTANT: The user has selected KOREAN (한국어). Write all evaluations and advice entirely in Korean (택일 길일 길시).',
    'ja': 'IMPORTANT: The user has selected JAPANESE (日本語). Write all evaluations and advice entirely in Japanese (吉日撰日、六曜星宿).',
    'vi': 'LƯU Ý: Viết toàn bộ bài luận giải bằng Tiếng Việt phong thủy học thuật chính tông, khúc chiết, thực tiễn.'
  };

  const langNote = lang && langInstructionMap[lang] ? langInstructionMap[lang] : langInstructionMap['vi'];

  return `DỮ LIỆU NGÀY XEM THEO NGỌC HẠP THÔNG THƯ & TIẾT KHÍ:
Dương lịch: ${dateInfo.solarDate}
Âm lịch: ${dateInfo.lunarDate} (Ngày ${dateInfo.canChiDay}, tháng ${dateInfo.canChiMonth}, năm ${dateInfo.canChiYear})
Tiết khí: ${dateInfo.currentJieQi || 'Chính Khí'}
Trực: ${dateInfo.truc}
Sao (Nhị thập bát tú): ${dateInfo.sao}
Trạng thái: ${dateInfo.isHoangDao ? 'Ngày Hoàng Đạo' : 'Ngày Hắc Đạo'} (${dateInfo.tier || 'Bình Hòa'})
${dateInfo.badDayBadges && dateInfo.badDayBadges.length > 0 ? `Cảnh báo ngày kỵ: ${dateInfo.badDayBadges.join(', ')}` : 'Không phạm ngày đại kỵ'}
${dateInfo.hyThan ? `Hướng Hỷ Thần: ${dateInfo.hyThan}` : ''}
${dateInfo.taiThan ? `Hướng Tài Thần: ${dateInfo.taiThan}` : ''}
${dateInfo.chongTuoi ? `Tuổi xung trực tiếp: ${dateInfo.chongTuoi}` : ''}
${userAgeYearCanChi ? `Tuổi bản mệnh gia chủ: ${userAgeYearCanChi}` : ''}
${purpose ? `Mục đích khởi sự: ${purpose}` : 'Xem ngày khởi sự tổng quát'}
Ngôn ngữ yêu cầu: ${lang || 'vi'}

${langNote}

Hãy đánh giá cát hung của ngày đối với việc "${purpose || 'Khởi sự'}":
1. Đối chiếu Can Chi ngày và Nạp Âm với tuổi gia chủ (${userAgeYearCanChi || 'Không rõ'}): xem có phạm Lục Xung, Tứ Hành Xung, Hình Hại hay tương khắc ngũ hành không.
2. Đánh giá Trực, Nhị thập bát tú và các ngày đại kỵ (Tam Nương, Nguyệt Kỵ) có phù hợp với mục đích ${purpose || 'khởi sự'} không.
3. Liệt kê khung giờ hoàng đạo đắc tài đắc lộc nhất để tiến hành công việc.
4. Hướng dẫn xuất hành (hướng Hỷ Thần, Tài Thần) và giải pháp hóa giải nếu ngày có điểm bất lợi.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo đúng cấu trúc sau (nội dung bằng ngôn ngữ được chỉ định ở trên):
{
  "ngay_duoc_chon": "${dateInfo.solarDate} (Âm lịch: ${dateInfo.lunarDate})",
  "danh_gia_chung": "${dateInfo.isHoangDao ? 'Hoàng Đạo' : 'Hắc Đạo'}",
  "muc_dich_xem": "${purpose || 'Khởi sự cát khánh'}",
  "phu_hop_voi_tuoi": true,
  "diem_danh_gia": 85,
  "gio_hoang_dao": ["Tý (23h-01h)", "Dần (03h-05h)", "Mão (05h-07h)"],
  "viec_nen_lam": ["Khai trương, mở tiệm", "Cúng tế, cầu an", "Giao dịch, ký kết"],
  "viec_nen_kieng": ["Động thổ, xây cất", "Kiện tụng, tranh chấp"],
  "luu_y_hoa_giai": "Nên chọn giờ Hoàng Đạo xuất hành hướng Hỷ Thần (${dateInfo.hyThan || 'Đông Nam'}) hoặc Tài Thần (${dateInfo.taiThan || 'Chính Nam'}) để nghênh đón cát khí."
}
Lưu ý: danh_gia_chung BẮT BUỘC chỉ được chọn một trong các giá trị: "Đại Cát", "Hoàng Đạo", "Bình Thường", "Hắc Đạo", "Hung".`;
}
