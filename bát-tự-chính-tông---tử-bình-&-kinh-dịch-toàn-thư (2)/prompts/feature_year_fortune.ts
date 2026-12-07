import { z } from 'zod';

export const yearFortuneSchema = z.object({
  nam_xem: z.string().describe("Năm xem xét, ví dụ: 'Năm 2026 - Bính Ngọ'"),
  can_chi_nam: z.string().describe("Can Chi của năm xem"),
  diem_van_nam: z.number().min(0).max(100).describe("Vận trình tổng quan năm trên thang 100"),
  tong_quan_nam: z.string().describe("Tổng quan cát hung, cục diện toàn năm"),
  tai_loc: z.object({
    diem: z.number().min(0).max(100),
    phan_tich: z.string().describe("Tài vận, nguồn thu Chính Tài/Thiên Tài, khả năng sinh lời hay nguy cơ hao tổn"),
    co_hoi: z.array(z.string()).describe("Cơ hội kiếm tiền hoặc đầu tư trong năm"),
    luu_y: z.array(z.string()).describe("Điểm cần phòng tránh hao tài")
  }),
  cong_danh: z.object({
    diem: z.number().min(0).max(100),
    phan_tich: z.string().describe("Sự nghiệp, cơ hội thăng tiến, chuyển việc, mở rộng quy mô"),
    thoi_co: z.string().describe("Giai đoạn bứt phá công danh trong năm")
  }),
  tinh_cam: z.object({
    diem: z.number().min(0).max(100),
    phan_tich: z.string().describe("Gia đạo, tình duyên, hòa khí gia đình hoặc nhân duyên mới")
  }),
  suc_khoe: z.object({
    phan_tich: z.string().describe("Tạng phủ cần chú ý theo ngũ hành thiên lệch"),
    luu_y: z.array(z.string()).describe("Lưu ý an toàn đi lại hoặc thói quen sinh hoạt")
  }),
  dien_bien_12_thang: z.array(z.object({
    thang: z.string().describe("Ví dụ: 'Tháng 1 ÂL (Canh Dần)'"),
    danh_gia: z.enum(["Đại Cát", "Cát", "Bình", "Thận Trọng", "Hung"]),
    chi_tiet: z.string().describe("Sự kiện then chốt hoặc lưu ý trong tháng")
  })).describe("Dự đoán diễn biến chi tiết 12 tháng âm lịch trong năm"),
  quy_nhan_tro_giup: z.string().describe("Người tuổi nào hoặc phương vị nào trợ mệnh làm quý nhân"),
  mau_sac_phuong_vi_may_man: z.string().describe("Màu sắc trang phục phong thủy, con số và hướng xuất hành may mắn"),
  loi_khuyen_hanh_dong: z.string().describe("Lời khuyên hành động chiến lược xuyên suốt năm")
});

export type YearFortuneResult = z.infer<typeof yearFortuneSchema>;

export function buildYearFortunePrompt(
  chartJson: string,
  targetYear: number,
  targetYearStemBranch: string,
  userQuestion?: string
): string {
  return `DỮ LIỆU LÁ SỐ GIA CHỦ:
${chartJson}
NĂM XEM VẬN (LƯU NIÊN):
Năm dương lịch: ${targetYear}
Can Chi Lưu niên: ${targetYearStemBranch}
${userQuestion ? `Mối bận tâm của gia chủ trong năm này: ${userQuestion}` : ''}

Hãy luận giải chi tiết toàn diện vận trình Lưu niên trong năm ${targetYear} (${targetYearStemBranch}) theo nguyên lý Bát Tự Tử Bình chính tông:
1. Đối chiếu Can Chi Lưu niên với Nhật chủ và Đại vận hiện tại (xét sinh, khắc, hợp, xung, hình, hại, phá, tuyệt).
2. Đánh giá 4 trụ cột cuộc sống trong năm: Tài lộc, Sự nghiệp/Công danh, Tình cảm/Gia đạo, Sức khỏe.
3. Dự đoán tuần tự diễn biến 12 tháng âm lịch trong năm (từ Tháng 1 đến Tháng 12 ÂL) để đương số chủ động thiên thời.
4. Chỉ ra quý nhân phù trợ, phương vị cát tường và lời khuyên hành động cụ thể.

BẮT BUỘC TRẢ VỀ JSON hợp lệ theo schema.`;
}
