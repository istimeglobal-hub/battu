import { z } from 'zod';

export const yearOpeningSchema = z.object({
  muc_do_hop: z.enum(["Rất Hợp", "Hợp", "Trung bình", "Kém"]).describe("Mức độ thuận lợi khởi nghiệp trong năm"),
  diem: z.number().min(0).max(100).describe("Điểm số tương hợp thiên thời"),
  phan_tich: z.string().describe("Phân tích Lưu niên Can Chi tương tác với lá số (Thực Thương, Tài tinh, Tỷ Kiếp)"),
  thang_tot: z.array(z.string()).describe("Các tháng tốt trong năm để mở rộng / khai trương"),
  thang_nen_tranh: z.array(z.string()).describe("Các tháng phạm xung, hao tài cần cẩn trọng"),
  neu_chua_hop: z.array(z.string()).describe("Phương án điều chỉnh nếu năm chưa thuận (mượn tuổi, hợp tác, tích lũy nội lực)")
});

export type YearOpeningResult = z.infer<typeof yearOpeningSchema>;

export function buildYearOpeningPrompt(chartJson: string, yearPillar: string, currentLuck: string, businessPlan?: string): string {
  return `DỮ LIỆU LÁ SỐ:
${chartJson}
Lưu niên (Năm xem xét): ${yearPillar}
Đại vận hiện tại: ${currentLuck}
${businessPlan ? `Kế hoạch kinh doanh dự kiến: ${businessPlan}` : ''}

Hãy đánh giá xem năm nay có hợp để khai trương, mở rộng quy mô kinh doanh hoặc khởi nghiệp không:
- So sánh Can Chi Lưu niên với Dụng thần / Hỷ thần / Kỵ thần của gia chủ.
- Xem năm nay có lâm đất Tài tinh hay Thực Thương sinh Tài không.
- Chỉ ra các tháng đẹp nhất trong năm và các tháng xung sát cần tránh.
- Gợi ý giải pháp nếu năm nay chưa thực sự thuận lợi.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
