import { z } from 'zod';

export const lifetimeSchema = z.object({
  tong_quan: z.string().describe("Tổng quan mệnh cách, vượng nhược, dụng thần và cục diện"),
  tinh_cach: z.string().describe("Đặc tính, ưu khuyết điểm theo Nhật chủ và Thập thần"),
  su_nghiep: z.string().describe("Đường công danh, hướng phát triển, phong cách làm việc"),
  tai_loc: z.string().describe("Tài vận, nguồn tiền (Chính Tài hay Thiên Tài), cách tích lũy"),
  hon_nhan: z.string().describe("Gia đạo, tình cảm phu thê, điều hòa cung phối ngẫu"),
  suc_khoe: z.string().describe("Lưu ý tạng phủ theo ngũ hành thái quá hoặc bất cập"),
  dai_van: z.array(z.object({
    giai_doan: z.string().describe("Độ tuổi hoặc Can Chi đại vận, ví dụ: '24 - 33 tuổi (Canh Dần)'"),
    nhan_dinh: z.string().describe("Đánh giá cát hung và cơ hội của giai đoạn"),
    loi_khuyen: z.string().describe("Chiến lược và lưu ý cụ thể")
  })).describe("Các chu kỳ đại vận 10 năm"),
  diem_manh: z.array(z.string()).describe("3-5 điểm mạnh nhân sinh"),
  luu_y: z.array(z.string()).describe("3-4 điều cần thận trọng"),
  loi_khuyen: z.string().describe("Lời khuyên tổng kết tu tâm, dưỡng tính, nắm bắt thời thế")
});

export type LifetimeResult = z.infer<typeof lifetimeSchema>;

export function buildLifetimePrompt(chartJson: string, userQuestion?: string): string {
  return `DỮ LIỆU LÁ SỐ BÁT TỰ:
${chartJson}
${userQuestion ? `CÂU HỎI THÊM CỦA GIA CHỦ: ${userQuestion}` : ''}

Hãy luận giải trọn đời đương số dựa trên lá số trên:
1. Tổng quan cục diện (Thân vượng/nhược, Dụng thần, Hỷ thần, Kỵ thần).
2. Tính cách & nội tâm.
3. Sự nghiệp & công danh.
4. Tài lộc & tích lũy.
5. Hôn nhân & gia đạo.
6. Dưỡng sinh sức khỏe (ngũ hành tạng phủ).
7. Diễn biến các chu kỳ đại vận 10 năm then chốt.
8. Điểm mạnh, điểm cần lưu ý và lời khuyên tổng kết.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema đã quy định.`;
}
