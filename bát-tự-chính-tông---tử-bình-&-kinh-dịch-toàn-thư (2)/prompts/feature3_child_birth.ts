import { z } from 'zod';

export const childBirthSchema = z.object({
  xep_hang: z.array(z.object({
    gio: z.string().describe("Tên giờ sinh, ví dụ: 'Giờ Thìn (07:00 - 08:59) - Mậu Thìn'"),
    diem_tai_loc: z.number().min(0).max(100),
    diem_quyen_quy: z.number().min(0).max(100),
    diem_hoc_van: z.number().min(0).max(100),
    phan_tich: z.string().describe("Luận giải cục diện khi sinh vào giờ này, sự cân bằng ngũ hành")
  })).describe("Xếp hạng các khung giờ tốt nhất trong ngày dự sinh"),
  khuyen_nghi: z.string().describe("Khuyến nghị dưỡng dục, bồi đắp giá trị đạo đức"),
  canh_bao: z.string().describe("Cảnh báo y tế bắt buộc về sức khỏe sinh nở")
});

export type ChildBirthResult = z.infer<typeof childBirthSchema>;

export function buildChildBirthPrompt(expectedDate: string, chartsByHourJson: string, parentChartsJson?: string): string {
  return `DỮ LIỆU NGÀY DỰ SINH: ${expectedDate}
Các khung giờ trong ngày:
${chartsByHourJson}
${parentChartsJson ? `Lá số Cha/Mẹ (nếu có): ${parentChartsJson}` : ''}

Đánh giá các khung giờ theo 3 phương diện:
1. Tài lộc (sự phong túc, khả năng tự lập kinh tế).
2. Quyền quý / Công danh (năng lực lãnh đạo, uy tín xã hội).
3. Học vấn / Trí tuệ (khả năng học tập, tư duy sáng tạo).

Xếp hạng top các giờ tốt nhất trong ngày, phân tích rõ ràng vì sao giờ đó làm cho tứ trụ cân bằng ngũ hành.
CẢNH BÁO: Bắt buộc kèm lời cảnh báo sức khỏe y tế: Ưu tiên sức khỏe của mẹ và bé, tuyệt đối tuân theo chỉ định của bác sĩ sản khoa.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
