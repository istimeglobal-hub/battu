import { z } from 'zod';

export const wealthVaultSchema = z.object({
  tai_kho_ban_menh: z.object({
    nhat_can: z.string().describe("Nhật Can của đương số, ví dụ 'Giáp Mộc', 'Canh Kim'"),
    ngu_hanh_tai: z.string().describe("Ngũ hành Tài Tinh, ví dụ 'Thổ là Tài', 'Mộc là Tài'"),
    chi_tai_kho: z.string().describe("Địa Chi Tài Khố định vị: Thìn, Tuất, Sửu, hoặc Mùi"),
    vi_tri_kho_trong_menh: z.string().describe("Phân tích xem trong 4 trụ Năm, Tháng, Ngày, Giờ đương số có mang Tài Khố (Tọa Khố) hay chưa, tọa ở trụ nào"),
    danh_gia_kho: z.string().describe("Đánh giá tình trạng kho: Kho còn đóng kín không, Thân vượng hay Thân nhược để gánh kho tài")
  }).describe("Thông tin nhận diện Tài Khố bản mệnh"),
  nam_mo_kho_noi_bat: z.array(z.object({
    nam_duong_lich: z.number().describe("Năm dương lịch, ví dụ: 2026, 2027, 2030..."),
    can_chi_nam: z.string().describe("Can Chi của năm, ví dụ: 'Bính Ngọ 2026', 'Đinh Mùi 2027'"),
    co_che_mo_kho: z.string().describe("Cơ chế: Xung mở kho (Thìn xung Tuất, Sửu xung Mùi), Hợp hóa, hay Can lộ Tài tinh"),
    muc_do_tai_loc: z.string().describe("Đánh giá: 'Đại Khai Khố - Tài Vận Bùng Nổ', 'Tiểu Khai Khố - Thu Hoạch Vừa Phải', 'Xung Khố Hao Tài (Cần Phòng Thủ)'"),
    luan_giai_chi_tiet: z.string().describe("Luận giải chi tiết biến động tài chính, dòng tiền và cơ hội"),
    chien_luoc_hanh_dong: z.string().describe("Gợi ý hành động: Mua đất đai, tích lũy, phòng ngừa hao tổn...")
  })).describe("Các năm mở kho tài trong chu kỳ"),
  nguyen_tac_giu_kho: z.string().describe("Nguyên tắc quản trị tiền bạc theo Tử Bình (chuyển hóa tiền thành tài sản, đất đai, kiểm soát dòng tiền)"),
  loi_khuyen_phong_thuy: z.string().describe("Vật phẩm, phương vị kích hoạt linh khí Tài Khố thuận thiên thời")
});

export type WealthVaultResult = z.infer<typeof wealthVaultSchema>;

export function buildWealthVaultPrompt(
  chartJson: string,
  yearsListJson: string,
  investField?: string,
  userQuestion?: string
): string {
  return `DỮ LIỆU ĐƯƠNG SỐ:
${chartJson}
Danh sách các năm Lưu niên tra cứu:
${yearsListJson}
${investField ? `Lĩnh vực quan tâm: ${investField}` : ''}
${userQuestion ? `Câu hỏi thêm của gia chủ: ${userQuestion}` : ''}

LÝ THUYẾT ĐỊNH VỊ TÀI KHỐ TRONG TỬ BÌNH (TỨ MỘ KHỐ: THÌN - TUẤT - SỬU - MÙI):
1. Định vị Tài Khố theo Nhật Can:
   - Giáp / Ất (Mộc khắc Thổ) -> Thổ là Tài -> Tài Khố là THÌN (Thủy Thổ khố) hoặc TUẤT (Hỏa Thổ khố). Chuẩn Thìn là kho tài chính.
   - Bính / Đinh (Hỏa khắc Kim) -> Kim là Tài -> Tài Khố là SỬU (Kim khố).
   - Mậu / Kỷ (Thổ khắc Thủy) -> Thủy là Tài -> Tài Khố là THÌN (Thủy khố).
   - Canh / Tân (Kim khắc Mộc) -> Mộc là Tài -> Tài Khố là MÙI (Mộc khố).
   - Nhâm / Quý (Thủy khắc Hỏa) -> Hỏa là Tài -> Tài Khố là TUẤT (Hỏa khố).

2. Kiểm tra trong Tứ Trụ (Năm, Tháng, Ngày, Giờ) của đương số xem có Địa Chi Tài Khố xuất hiện không (gọi là "Mệnh đới Tài Khố" hay "Tọa Khố").
3. Cơ chế Khai Khố (Mở kho tiền): "Mộ trung phùng xung tất phát":
   - Người Khố THÌN: gặp năm TUẤT (Thìn xung Tuất mở kho).
   - Người Khố TUẤT: gặp năm THÌN (Tuất xung Thìn mở kho).
   - Người Khố SỬU: gặp năm MÙI (Sửu xung Mùi mở kho).
   - Người Khố MÙI: gặp năm SỬU (Mùi xung Sửu mở kho).
4. Thân Vượng vs Thân Nhược:
   - Thân Vượng gánh nổi Tài: Khi mở kho -> ĐẠI PHÁT TÀI THU, mua đất đai nhà cửa.
   - Thân Nhược không gánh nổi Tài: Khi kho bị xung phá -> Cần cẩn thận "Tài đa thân nhược", bị hao tài, cần chiến lược giữ tiền, chuyển hóa thành bất động sản.

YÊU CẦU:
1. Xác định chính xác Tài Khố của đương số và tình trạng kho trong 4 trụ.
2. Quét qua danh sách các năm để chọn ra 3-5 năm nổi bật có hiện tượng mở kho hoặc ảnh hưởng tài chính lớn.
3. Luận giải chi tiết cơ chế kích hoạt, mở kho và đưa ra nguyên tắc giữ kho tiền bạc vững bền.

BẮT BUỘC TRẢ VỀ JSON HỢP LỆ THEO SCHEMA.`;
}
