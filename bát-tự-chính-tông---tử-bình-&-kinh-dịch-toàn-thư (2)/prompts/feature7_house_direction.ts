import { z } from 'zod';

export const houseDirectionSchema = z.object({
  diem_huong_hien_tai: z.number().min(0).max(100).describe("Điểm số của hướng nhà đang xem"),
  danh_gia: z.string().describe("Đánh giá toàn diện sự tương tác giữa hướng nhà với mệnh quái Bát Trạch và Dụng thần"),
  huong_tot: z.array(z.object({
    huong: z.string().describe("Tên hướng (ví dụ: Đông Nam, Nam, Đông, Bắc)"),
    y_nghia: z.string().describe("Ý nghĩa cung phong thủy (Sinh Khí, Thiên Y, Diên Niên, Phục Vị) và cách trợ mệnh")
  })).describe("4 hướng cát theo Mệnh Cung và Dụng Thần"),
  huong_xau: z.array(z.object({
    huong: z.string().describe("Tên hướng xấu"),
    y_nghia: z.string().describe("Ý nghĩa cung hung (Tuyệt Mệnh, Ngũ Quỷ, Lục Sát, Họa Hại) hoặc xung khắc ngũ hành")
  })).describe("4 hướng hung cần tránh hoặc hóa giải"),
  bo_tri: z.object({
    cua: z.string().describe("Gợi ý mở cửa chính và huyền quan chiêu tài"),
    bep: z.string().describe("Tọa hung hướng cát cho bếp nấu"),
    ban_lam_viec: z.string().describe("Vị trí và hướng ngồi làm việc chiêu tài, thăng tiến"),
    phong_ngu: z.string().describe("Hướng đầu giường ngủ dưỡng thần và vượng khí")
  }).describe("Gợi ý phong thủy nội thất"),
  cach_hoa_giai: z.array(z.string()).describe("Biện pháp hóa giải thực tế nếu hướng nhà chưa hợp (gương bát quái, bình phong, màu sơn, cây cảnh, hồ nước)")
});

export type HouseDirectionResult = z.infer<typeof houseDirectionSchema>;

export function buildHouseDirectionPrompt(chartJson: string, menhQuai: string, houseDirection: string, additionalNotes?: string): string {
  return `DỮ LIỆU LÁ SỐ GIA CHỦ:
${chartJson}
Mệnh quái (Bát Trạch): ${menhQuai}
Hướng nhà hiện tại hoặc dự định: ${houseDirection}
${additionalNotes ? `Ghi chú thêm về nhà ở / kinh doanh: ${additionalNotes}` : ''}

Kết hợp phong thủy Bát Trạch và Dụng Thần Bát Tự:
1. Chấm điểm hướng nhà đang xem (thang 0-100).
2. Phân tích chi tiết mức độ hợp/khắc với bản mệnh và tài lộc gia chủ.
3. Liệt kê 4 hướng tốt và 4 hướng xấu.
4. Hướng dẫn bố trí phong thủy nội thất: Cửa chính, Bếp nấu, Bàn làm việc, Phòng ngủ.
5. Cung cấp các biện pháp hóa giải cụ thể nếu hướng nhà chưa đắc cách.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
