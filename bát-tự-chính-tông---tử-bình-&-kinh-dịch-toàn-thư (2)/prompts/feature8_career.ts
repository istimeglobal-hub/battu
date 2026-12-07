import { z } from 'zod';

export const careerSchema = z.object({
  nhom_nganh_hop: z.array(z.object({
    nganh: z.string().describe("Tên lĩnh vực / ngành nghề"),
    ly_do: z.string().describe("Giải thích cơ chế của ngành bổ trợ Dụng thần và Thập thần chủ đạo")
  })).describe("Các nhóm ngành nghề tương hợp nhất"),
  nganh_nen_tranh: z.array(z.string()).describe("Các ngành nghề kém thuận hoặc làm tiêu hao nguyên khí"),
  mo_hinh: z.enum(["Làm thuê", "Quản lý", "Tự kinh doanh", "Hợp tác"]).describe("Mô hình làm việc phát huy năng lực cao nhất"),
  the_manh: z.array(z.string()).describe("Các tố chất nghề nghiệp vượt trội"),
  loi_khuyen: z.string().describe("Chiến lược phát triển sự nghiệp trong dài hạn")
});

export type CareerResult = z.infer<typeof careerSchema>;

export function buildCareerPrompt(chartJson: string, currentIndustry?: string, ambition?: string): string {
  return `DỮ LIỆU ĐƯƠNG SỐ:
${chartJson}
${currentIndustry ? `Công việc / Ngành nghề hiện tại: ${currentIndustry}` : ''}
${ambition ? `Mong muốn / Dự định phát triển: ${ambition}` : ''}

Dựa vào Nhật chủ, Dụng thần / Hỷ thần và Thập thần chủ đạo (Quan Sát, Ấn Tinh, Tài Tinh, Thực Thương, Tỷ Kiếp):
1. Đưa ra 3-5 nhóm ngành nghề tương thích nhất, giúp phát huy tối đa tiềm năng kiếm tiền và thăng tiến.
2. Cảnh báo các ngành nghề xung kỵ, hao tổn nguyên khí.
3. Xác định mô hình phát triển tối ưu: "Làm thuê", "Quản lý", "Tự kinh doanh" hay "Hợp tác".
4. Điểm mạnh cốt lõi và chiến lược phát triển sự nghiệp.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
