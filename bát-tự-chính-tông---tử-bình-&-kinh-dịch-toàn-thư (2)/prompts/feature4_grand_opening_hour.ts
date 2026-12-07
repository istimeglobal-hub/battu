import { z } from 'zod';

export const grandOpeningHourSchema = z.object({
  gio_tot: z.array(z.object({
    gio: z.string().describe("Tên giờ, khoảng thời gian và Can Chi giờ"),
    ly_do: z.string().describe("Lý do giờ tương sinh, trợ mệnh Dụng thần cho gia chủ")
  })).describe("Các giờ tốt khai trương"),
  gio_nen_tranh: z.array(z.object({
    gio: z.string().describe("Giờ xấu, xung khắc"),
    ly_do: z.string().describe("Lý do vì sao không nên tổ chức")
  })).describe("Các giờ hung nên tránh"),
  luu_y_nghi_le: z.array(z.string()).describe("Nghi thức, hướng xuất hành, màu sắc trang phục hợp mệnh")
});

export type GrandOpeningHourResult = z.infer<typeof grandOpeningHourSchema>;

export function buildGrandOpeningHourPrompt(chartJson: string, targetDate: string, hoursWithStemsJson: string, businessType?: string): string {
  return `DỮ LIỆU LÁ SỐ CHỦ DOANH NGHIỆP:
${chartJson}
Ngày dự định khai trương: ${targetDate}
${businessType ? `Ngành nghề / Mảng kinh doanh: ${businessType}` : ''}
Các giờ trong ngày kèm Can Chi: ${hoursWithStemsJson}

Hãy chọn ra 2-3 giờ khai trương hợp nhất với Dụng thần của chủ doanh nghiệp, tránh giờ xung phá (lục xung, tương hình, tương hại, kỵ thần).
Đồng thời hướng dẫn nghi lễ khai trương và hướng đón hỷ thần/tài thần.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
