import { z } from 'zod';

export const coupleSchema = z.object({
  diem_tong: z.number().min(0).max(100).describe("Điểm hòa hợp tổng thể trên thang 100"),
  tinh_cam: z.object({
    diem: z.number().min(0).max(100),
    phan_tich: z.string().describe("Phân tích tình cảm, sự thấu hiểu, cung phu thê")
  }),
  lam_an: z.object({
    diem: z.number().min(0).max(100),
    phan_tich: z.string().describe("Hỗ trợ hay cản trở chuyện làm ăn, kinh doanh chung")
  }),
  diem_hop: z.array(z.string()).describe("Các điểm tương sinh, tương hợp giữa 2 lá số"),
  diem_xung: z.array(z.string()).describe("Các điểm tương xung, tương khắc, hình hại cần biết"),
  cach_hoa_giai: z.array(z.string()).describe("Giải pháp hóa giải thiết thực (phong thủy, con cái, cách cư xử)"),
  ket_luan: z.string().describe("Lời đúc kết chính cho đôi bên")
});

export type CoupleResult = z.infer<typeof coupleSchema>;

export function buildCouplePrompt(chartAJson: string, chartBJson: string, userQuestion?: string): string {
  return `DỮ LIỆU LÁ SỐ 1 (Chồng hoặc Người thứ nhất):
${chartAJson}

DỮ LIỆU LÁ SỐ 2 (Vợ hoặc Người thứ hai):
${chartBJson}
${userQuestion ? `CÂU HỎI THÊM: ${userQuestion}` : ''}

So sánh hai lá số Bát Tự chi tiết:
- Nhật chủ 2 bên tương sinh hay tương khắc.
- Nhật chi (Cung phối ngẫu) hợp, xung, hình, hại thế nào.
- Dụng thần có bổ trợ cho nhau không (người này bù đắp ngũ hành người kia thiếu).
- Đánh giá mặt tình cảm gia đạo và mặt làm ăn kinh doanh chung.
- Cho điểm số rõ ràng (0-100) và đưa ra các giải pháp hóa giải thiết thực nếu có xung khắc.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
