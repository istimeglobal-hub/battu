import { z } from 'zod';

export const bossStaffSchema = z.object({
  diem_tong: z.number().min(0).max(100).describe("Điểm hòa hợp tổng thể"),
  muc_do: z.enum(["Giúp ích nhiều", "Trung bình", "Cần cân nhắc"]).describe("Mức độ tương tác"),
  phan_tich: z.string().describe("Phân tích Nhật chủ, Dụng thần của nhân viên trợ mệnh hay xung khắc với sếp"),
  vi_tri_phu_hop: z.array(z.string()).describe("Vị trí, phòng ban nhân viên phát huy tốt nhất (Kinh doanh, Kế toán, Kỹ thuật, Trợ lý)"),
  luu_y_khi_quan_ly: z.array(z.string()).describe("Phương pháp giao quyền, quản lý tránh hao tài"),
  ket_luan: z.string().describe("Chỉ mang tính tham khảo nhân sự, không nên dùng làm căn cứ duy nhất để tuyển dụng hay sa thải.")
});

export type BossStaffResult = z.infer<typeof bossStaffSchema>;

export function buildBossStaffPrompt(chartBossJson: string, chartStaffJson: string, currentRole?: string): string {
  return `DỮ LIỆU ÔNG CHỦ / NGƯỜI LÃNH ĐẠO:
${chartBossJson}

DỮ LIỆU NHÂN VIÊN / CỘNG SỰ:
${chartStaffJson}
${currentRole ? `Vị trí dự kiến hoặc hiện tại: ${currentRole}` : ''}

Xét mối quan hệ giữa Chủ và Nhân viên:
- Nhật chủ và ngũ hành hai bên tương sinh hay tương khắc.
- Nhân viên có mang ngũ hành Dụng thần mà ông chủ đang thiếu không?
- Địa chi có các quan hệ xung, tam hình, tương hại không?
- Đánh giá khả năng hợp tác, năng lực trợ mệnh trong công việc kinh doanh hay tiềm ẩn nguy cơ bất đồng, hao tổn chi phí.
- Gợi ý vị trí phân công việc phù hợp nhất.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
