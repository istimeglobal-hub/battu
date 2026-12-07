import { z } from 'zod';

export const loveMarriageSchema = z.object({
  nam_noi_bat: z.array(z.object({
    nam: z.number().describe("Năm dương lịch, ví dụ: 2026"),
    muc_do: z.string().describe("Ví dụ: 'Rất vượng duyên', 'Thuận lợi', 'Duyên bất ngờ'"),
    ly_do: z.string().describe("Lý do theo sao Đào Hoa, Hồng Loan, Thiên Hỷ, Chính Quan/Chính Tài, hoặc hợp Nhật chi"),
    goi_y: z.string().describe("Gợi ý hành động để đón nhận nhân duyên")
  })).describe("Các năm nhân duyên sáng nhất"),
  dac_diem_nguoi_hop: z.string().describe("Đặc điểm người thương phù hợp (tính cách, diện mạo, phương vị, nghề nghiệp)"),
  loi_khuyen: z.string().describe("Lời khuyên nuôi dưỡng tình cảm và gia đình hạnh phúc")
});

export type LoveMarriageResult = z.infer<typeof loveMarriageSchema>;

export function buildLoveMarriagePrompt(chartJson: string, gender: string, yearsListJson: string, currentStatus?: string): string {
  return `DỮ LIỆU ĐƯƠNG SỐ:
${chartJson}
Giới tính: ${gender}
${currentStatus ? `Tình trạng hiện tại: ${currentStatus}` : ''}
Danh sách các năm Lưu niên 10 năm tới:
${yearsListJson}

Hãy quét từng năm trong chu kỳ để tìm ra những năm vượng đào hoa, dễ gặp người yêu thương hoặc tính chuyện hôn nhân:
- Đối với Nam mệnh: sao Chính Tài / Thiên Tài xuất hiện, hoặc hợp cung thê (Nhật chi).
- Đối với Nữ mệnh: sao Chính Quan / Thất Sát xuất hiện, hoặc hợp cung phu (Nhật chi).
- Sự hội tụ của các cát tinh tình duyên: Hồng Loan, Thiên Hỷ, Đào Hoa, Thiên Ất quý nhân.
- Chọn ra 3-4 năm nổi bật nhất, phân tích đặc điểm người phối ngẫu phù hợp và lời khuyên chân thành.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
