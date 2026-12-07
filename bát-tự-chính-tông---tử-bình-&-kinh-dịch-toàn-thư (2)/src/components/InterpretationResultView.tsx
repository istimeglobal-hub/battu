import React, { useState } from 'react';
import {
  Printer, Copy, Check, AlertTriangle, Sparkles,
  Heart, TrendingUp, Building, Compass, Briefcase, Award, ShieldAlert,
  Clock, Users, ArrowRight, Share2, CheckCircle2, Zap
} from 'lucide-react';
import { HEXAGRAMS_64, getLineName } from '../utils/ichingData.ts';

interface InterpretationResultViewProps {
  feature: string;
  data: any;
  title: string;
  question?: string;
  tosses?: any[];
  primaryHex?: any;
  transformedHex?: any;
  onOpenConsult?: () => void;
}

export const InterpretationResultView: React.FC<InterpretationResultViewProps> = ({
  feature,
  data,
  title,
  question,
  tosses,
  primaryHex,
  transformedHex,
  onOpenConsult
}) => {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: `Luận giải ${title} từ Bát Tự Chính Tông`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  if (!data) return null;

  return (
    <div id="print-area" className="bg-[#FCFAF6] border border-[#E7DEC8] rounded-sm p-4 sm:p-7 shadow-sm text-[#1C1917] space-y-6">
      
      {/* Top Banner & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E7DEC8]">
        <div>
          <div className="text-[11px] sm:text-xs uppercase tracking-widest font-semibold text-[#78350F] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
            <span>KẾT QUẢ LUẬN GIẢI CHUYÊN SÂU</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1C1917] mt-1">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            onClick={handleCopyText}
            className="px-3 py-1.5 text-xs bg-white border border-[#D6CEBE] text-[#44403C] hover:text-[#1C1917] hover:border-[#B45309] rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
            title="Sao chép nội dung kết quả"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
          </button>

          <button
            onClick={handleShare}
            className="px-3 py-1.5 text-xs bg-white border border-[#D6CEBE] text-[#44403C] hover:text-[#1C1917] hover:border-[#B45309] rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
            title="Chia sẻ kết quả"
          >
            {shared ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{shared ? 'Đã chép link' : 'Chia sẻ'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-3.5 py-1.5 text-xs bg-[#991B1B] text-white rounded-sm hover:bg-[#7F1D1D] transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95 font-medium"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>In / Lưu PDF</span>
          </button>
        </div>
      </div>

      {/* Feature 1: Lifetime (Bát Tự Trọn Đời) */}
      {feature === 'lifetime' && (
        <div className="space-y-6">
          <div className="p-4 bg-white rounded-sm border border-[#E7DEC8]/80 leading-relaxed text-sm">
            <h4 className="font-serif font-bold text-[#991B1B] text-base mb-2">Tổng Quan Cục Diện Bản Mệnh</h4>
            <p className="text-[#292524] whitespace-pre-line leading-relaxed">{data.tong_quan}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-white rounded-sm border border-[#E7DEC8]/80 space-y-1.5">
              <span className="text-xs uppercase font-bold text-[#78350F]">Tính Cách & Khí Chất</span>
              <p className="text-[#292524] leading-relaxed">{data.tinh_cach}</p>
            </div>
            <div className="p-4 bg-white rounded-sm border border-[#E7DEC8]/80 space-y-1.5">
              <span className="text-xs uppercase font-bold text-[#78350F]">Công Danh & Sự Nghiệp</span>
              <p className="text-[#292524] leading-relaxed">{data.su_nghiep}</p>
            </div>
            <div className="p-4 bg-white rounded-sm border border-[#E7DEC8]/80 space-y-1.5">
              <span className="text-xs uppercase font-bold text-[#78350F]">Tài Lộc & Kho Tiền</span>
              <p className="text-[#292524] leading-relaxed">{data.tai_loc}</p>
            </div>
            <div className="p-4 bg-white rounded-sm border border-[#E7DEC8]/80 space-y-1.5">
              <span className="text-xs uppercase font-bold text-[#78350F]">Hôn Nhân & Gia Đạo</span>
              <p className="text-[#292524] leading-relaxed">{data.hon_nhan}</p>
            </div>
          </div>

          {data.suc_khoe && (
            <div className="p-4 bg-white rounded-sm border border-[#E7DEC8]/80 text-sm">
              <h4 className="font-serif font-bold text-[#991B1B] text-sm mb-1">Dưỡng Sinh & Ngũ Hành Tạng Phủ</h4>
              <p className="text-[#44403C] leading-relaxed">{data.suc_khoe}</p>
            </div>
          )}

          {/* Đại vận chi tiết */}
          {data.dai_van && data.dai_van.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-[#1C1917] flex items-center justify-between">
                <span>Diễn Tiến Từng Chu Kỳ Đại Vận 10 Năm</span>
                <span className="text-xs text-[#78350F] font-normal">Định hướng thiên thời</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {data.dai_van.map((dv: any, idx: number) => (
                  <div key={idx} className="p-3 bg-white border border-[#E7DEC8] rounded-sm text-xs space-y-1.5">
                    <div className="font-bold text-[#991B1B] font-serif text-sm">{dv.giai_doan}</div>
                    <div className="text-[#292524] leading-relaxed">{dv.nhan_dinh}</div>
                    <div className="text-[#78350F] italic pt-1">Gợi ý: {dv.loi_khuyen}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Điểm mạnh & Lưu ý */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-sm">
              <h5 className="font-bold text-[#166534] mb-2 uppercase tracking-wide">Điểm Mạnh Trời Phú:</h5>
              <ul className="list-disc list-inside space-y-1.5 text-[#14532D]">
                {data.diem_manh?.map((dm: string, i: number) => (
                  <li key={i}>{dm}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-sm">
              <h5 className="font-bold text-[#991B1B] mb-2 uppercase tracking-wide">Cần Thận Trọng / Tu Chỉnh:</h5>
              <ul className="list-disc list-inside space-y-1.5 text-[#7F1D1D]">
                {data.luu_y?.map((lu: string, i: number) => (
                  <li key={i}>{lu}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 bg-[#FDFBF7] border-l-4 border-[#B45309] rounded-r-sm text-sm">
            <span className="font-serif font-bold text-[#78350F] block mb-1">Lời Khuyên Đúc Kết:</span>
            <p className="text-[#292524] italic leading-relaxed">{data.loi_khuyen}</p>
          </div>
        </div>
      )}

      {/* Feature 2: Year Fortune (Xem Bát Tự Theo Năm / Lưu Niên) */}
      {feature === 'year_fortune' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between p-5 bg-white border border-[#E7DEC8] rounded-sm gap-4">
            <div>
              <div className="text-xs uppercase font-bold text-[#78716C]">Lưu Niên Vận Trình</div>
              <div className="text-2xl font-bold font-serif text-[#991B1B] mt-0.5">
                {data.nam_xem} ({data.can_chi_nam})
              </div>
            </div>
            <div className="text-center sm:text-right">
              <div className="text-xs uppercase font-bold text-[#78716C]">Chỉ Số Cát Hung Cả Năm</div>
              <div className="text-4xl font-extrabold font-serif text-[#B45309] mt-0.5">
                {data.diem_van_nam}<span className="text-lg font-normal text-[#78716C]">/100</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white rounded-sm border border-[#E7DEC8]/80 leading-relaxed text-sm">
            <h4 className="font-serif font-bold text-[#991B1B] text-base mb-2">Tổng Quan Cục Diện Lưu Niên</h4>
            <p className="text-[#292524] whitespace-pre-line leading-relaxed">{data.tong_quan_nam}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-2">
              <div className="flex items-center justify-between border-b border-[#E7DEC8]/60 pb-2">
                <span className="font-serif font-bold text-base text-[#059669] flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" />
                  <span>Tài Lộc & Tiền Bạc</span>
                </span>
                <span className="text-xs font-bold text-[#059669] px-2 py-0.5 bg-emerald-50 rounded-sm">
                  {data.tai_loc?.diem}/100
                </span>
              </div>
              <p className="text-xs text-[#292524] leading-relaxed">{data.tai_loc?.phan_tich}</p>
              {data.tai_loc?.co_hoi && data.tai_loc.co_hoi.length > 0 && (
                <div className="text-xs text-[#166534] pt-1">
                  <strong>Cơ hội:</strong> {data.tai_loc.co_hoi.join(' • ')}
                </div>
              )}
              {data.tai_loc?.luu_y && data.tai_loc.luu_y.length > 0 && (
                <div className="text-xs text-[#991B1B] pt-0.5">
                  <strong>Lưu ý:</strong> {data.tai_loc.luu_y.join(' • ')}
                </div>
              )}
            </div>

            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-2">
              <div className="flex items-center justify-between border-b border-[#E7DEC8]/60 pb-2">
                <span className="font-serif font-bold text-base text-[#B45309] flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" />
                  <span>Công Danh & Sự Nghiệp</span>
                </span>
                <span className="text-xs font-bold text-[#B45309] px-2 py-0.5 bg-amber-50 rounded-sm">
                  {data.cong_danh?.diem}/100
                </span>
              </div>
              <p className="text-xs text-[#292524] leading-relaxed">{data.cong_danh?.phan_tich}</p>
              {data.cong_danh?.thoi_co && (
                <div className="text-xs text-[#78350F] pt-1">
                  <strong>Thời cơ:</strong> {data.cong_danh.thoi_co}
                </div>
              )}
            </div>

            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-2">
              <div className="flex items-center justify-between border-b border-[#E7DEC8]/60 pb-2">
                <span className="font-serif font-bold text-base text-[#E11D48] flex items-center gap-1.5">
                  <Heart className="w-4 h-4" />
                  <span>Tình Duyên & Gia Đạo</span>
                </span>
                <span className="text-xs font-bold text-[#E11D48] px-2 py-0.5 bg-rose-50 rounded-sm">
                  {data.tinh_cam?.diem}/100
                </span>
              </div>
              <p className="text-xs text-[#292524] leading-relaxed">{data.tinh_cam?.phan_tich}</p>
            </div>

            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-2">
              <div className="flex items-center justify-between border-b border-[#E7DEC8]/60 pb-2">
                <span className="font-serif font-bold text-base text-[#44403C] flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  <span>Sức Khỏe & Thể Trạng</span>
                </span>
              </div>
              <p className="text-xs text-[#292524] leading-relaxed">{data.suc_khoe?.phan_tich}</p>
              {data.suc_khoe?.luu_y && data.suc_khoe.luu_y.length > 0 && (
                <div className="text-xs text-[#78716C] pt-0.5">
                  <strong>Chú ý:</strong> {data.suc_khoe.luu_y.join(' • ')}
                </div>
              )}
            </div>
          </div>

          {/* Diễn biến 12 tháng */}
          {data.dien_bien_12_thang && data.dien_bien_12_thang.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-[#1C1917] flex items-center justify-between">
                <span>Dự Đoán Diễn Biến 12 Tháng Âm Lịch</span>
                <span className="text-xs text-[#78350F] font-normal">Nắm bắt nhịp vận</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {data.dien_bien_12_thang.map((m: any, idx: number) => {
                  let badgeColor = 'bg-stone-100 text-stone-800 border-stone-200';
                  if (m.danh_gia === 'Đại Cát') badgeColor = 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold';
                  else if (m.danh_gia === 'Cát') badgeColor = 'bg-emerald-50 text-emerald-800 border-emerald-200';
                  else if (m.danh_gia === 'Thận Trọng') badgeColor = 'bg-amber-100 text-amber-900 border-amber-300 font-medium';
                  else if (m.danh_gia === 'Hung') badgeColor = 'bg-rose-100 text-rose-900 border-rose-300 font-bold';

                  return (
                    <div key={idx} className="p-3 bg-white border border-[#E7DEC8] rounded-sm text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-serif font-bold text-[#991B1B] text-sm">{m.thang}</span>
                        <span className={`px-2 py-0.5 rounded-xs border text-[10px] ${badgeColor}`}>{m.danh_gia}</span>
                      </div>
                      <p className="text-[#292524] leading-relaxed">{m.chi_tiet}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-1.5">
              <span className="font-bold text-[#78350F] uppercase">Quý Nhân Phù Trợ Trong Năm:</span>
              <p className="text-[#292524] leading-relaxed">{data.quy_nhan_tro_giup}</p>
            </div>
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-1.5">
              <span className="font-bold text-[#78350F] uppercase">Màu Sắc & Phương Vị May Mắn:</span>
              <p className="text-[#292524] leading-relaxed">{data.mau_sac_phuong_vi_may_man}</p>
            </div>
          </div>

          <div className="p-4 bg-[#FDFBF7] border-l-4 border-[#991B1B] rounded-r-sm text-sm space-y-1">
            <span className="font-serif font-bold text-[#991B1B] block">Lời Khuyên Chiến Lược Trong Năm:</span>
            <p className="text-[#292524] italic leading-relaxed">{data.loi_khuyen_hanh_dong}</p>
          </div>
        </div>
      )}

      {/* Feature 3: Couple (Vợ Chồng Hợp Khắc) */}
      {feature === 'couple' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-around gap-4 p-5 bg-white border border-[#E7DEC8] rounded-sm text-center">
            <div>
              <div className="text-xs uppercase font-bold text-[#78716C]">Hòa Hợp Tổng Thể</div>
              <div className="text-4xl font-extrabold font-serif text-[#991B1B] mt-1">
                {data.diem_tong}<span className="text-lg font-normal text-[#78716C]">/100</span>
              </div>
            </div>
            <div className="h-10 w-px bg-[#E7DEC8] hidden sm:block"></div>
            <div>
              <div className="text-xs uppercase font-bold text-[#78716C]">Gia Đạo & Tình Cảm</div>
              <div className="text-2xl font-bold font-serif text-[#B45309] mt-1">
                {data.tinh_cam?.diem}/100
              </div>
            </div>
            <div className="h-10 w-px bg-[#E7DEC8] hidden sm:block"></div>
            <div>
              <div className="text-xs uppercase font-bold text-[#78716C]">Tài Lộc & Làm Ăn Chung</div>
              <div className="text-2xl font-bold font-serif text-[#059669] mt-1">
                {data.lam_an?.diem}/100
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-2">
              <h4 className="font-serif font-bold text-[#991B1B] flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-[#E11D48]" />
                <span>Về Phương Diện Tình Cảm & Tâm Khí</span>
              </h4>
              <p className="text-[#292524] leading-relaxed">{data.tinh_cam?.phan_tich}</p>
            </div>
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-2">
              <h4 className="font-serif font-bold text-[#B45309] flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#D97706]" />
                <span>Về Phương Diện Tài Vận & Làm Ăn</span>
              </h4>
              <p className="text-[#292524] leading-relaxed">{data.lam_an?.phan_tich}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-sm space-y-2">
              <span className="font-bold text-[#166534] uppercase">Tương Sinh - Tương Hợp:</span>
              <ul className="list-disc list-inside space-y-1 text-[#14532D]">
                {data.diem_hop?.map((dh: string, i: number) => (
                  <li key={i}>{dh}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-sm space-y-2">
              <span className="font-bold text-[#92400E] uppercase">Điểm Khác Biệt & Xung Khắc:</span>
              <ul className="list-disc list-inside space-y-1 text-[#78350F]">
                {data.diem_xung?.map((dx: string, i: number) => (
                  <li key={i}>{dx}</li>
                ))}
              </ul>
            </div>
          </div>

          {data.cach_hoa_giai && data.cach_hoa_giai.length > 0 && (
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-sm space-y-2">
              <h4 className="font-serif font-bold text-[#1C1917]">Phương Pháp Hóa Giải & Nuôi Dưỡng Hạnh Phúc:</h4>
              <ul className="list-disc list-inside space-y-1.5 text-[#44403C]">
                {data.cach_hoa_giai.map((hg: string, i: number) => (
                  <li key={i}>{hg}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-4 bg-[#FDFBF7] border-l-4 border-[#991B1B] rounded-r-sm text-sm italic text-[#292524]">
            {data.ket_luan}
          </div>
        </div>
      )}

      {/* Feature 4: Child birth (Chọn Giờ Sinh Cho Con) */}
      {feature === 'child_birth' && (
        <div className="space-y-6">
          <div className="p-4 bg-rose-50 border-2 border-rose-300 rounded-sm text-rose-900 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <span className="font-bold block uppercase tracking-wide">Cảnh Báo Y Khoa Bắt Buộc:</span>
              <p className="mt-1 leading-relaxed">
                {data.canh_bao || "Chỉ mang tính tham khảo phong thủy học thuật. Việc sinh nở tuyệt đối phải tuân theo chỉ định của bác sĩ chuyên khoa và sự an toàn tính mạng của sản phụ cùng thai nhi, tuyệt đối không trì hoãn hay can thiệp phẫu thuật để ép giờ phong thủy."}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#1C1917]">Bảng Xếp Hạng Khung Giờ Sinh Cho Bé</h4>
            <div className="space-y-3">
              {data.xep_hang?.map((item: any, idx: number) => (
                <div key={idx} className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E7DEC8]/60 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#991B1B] text-white flex items-center justify-center font-bold text-xs">
                        #{idx + 1}
                      </span>
                      <span className="font-serif font-bold text-[#1C1917] text-base">{item.gio}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div>Tài lộc: <span className="font-bold text-[#059669]">{item.diem_tai_loc}/100</span></div>
                      <div>Quyền quý: <span className="font-bold text-[#B45309]">{item.diem_quyen_quy}/100</span></div>
                      <div>Học vấn: <span className="font-bold text-[#2563EB]">{item.diem_hoc_van}/100</span></div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#292524] leading-relaxed">
                    {item.phan_tich}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-sm space-y-1.5">
            <span className="font-serif font-bold text-[#78350F] block">Lời Khuyên Nuôi Dạy Con Trẻ:</span>
            <p className="text-[#44403C] leading-relaxed">{data.khuyen_nghi}</p>
          </div>
        </div>
      )}

      {/* Feature 5: Grand Opening Hour (Chọn Giờ Khai Trương) */}
      {feature === 'grand_opening_hour' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#059669] flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>Khung Giờ Tốt Đắc Khắc</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.gio_tot?.map((gt: any, idx: number) => (
                <div key={idx} className="p-3.5 bg-white border-l-4 border-[#059669] border-[#E7DEC8] rounded-r-sm text-xs space-y-1">
                  <div className="font-bold text-sm text-[#1C1917]">{gt.gio}</div>
                  <div className="text-[#44403C] leading-relaxed">{gt.ly_do}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#991B1B] flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>Giờ Phạm Xung Nên Kiêng Tránh</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.gio_nen_tranh?.map((gt: any, idx: number) => (
                <div key={idx} className="p-3.5 bg-white border-l-4 border-[#991B1B] border-[#E7DEC8] rounded-r-sm text-xs space-y-1">
                  <div className="font-bold text-sm text-[#1C1917]">{gt.gio}</div>
                  <div className="text-[#78716C] leading-relaxed">{gt.ly_do}</div>
                </div>
              ))}
            </div>
          </div>

          {data.luu_y_nghi_le && data.luu_y_nghi_le.length > 0 && (
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-xs sm:text-sm space-y-2">
              <span className="font-serif font-bold text-[#78350F] block">Nghi Thức Nghinh Đón Tài Thần & Khai Trương Cát Tường:</span>
              <ul className="list-disc list-inside space-y-1.5 text-[#44403C]">
                {data.luu_y_nghi_le.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Feature 6: Year Opening (Năm Nay Có Hợp Khai Trương) */}
      {feature === 'year_opening' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white border border-[#E7DEC8] rounded-sm gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-[#78716C]">Mức Độ Thuận Lợi Khởi Sự:</span>
              <div className="text-2xl font-bold font-serif text-[#991B1B] mt-0.5">{data.muc_do_hop}</div>
            </div>
            <div className="text-right">
              <span className="text-xs uppercase font-bold text-[#78716C]">Chỉ Số Thiên Thời:</span>
              <div className="text-3xl font-extrabold font-serif text-[#B45309] mt-0.5">{data.diem}/100</div>
            </div>
          </div>

          <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-sm">
            <h4 className="font-serif font-bold text-[#1C1917] mb-2">Phân Tích Tương Tác Lưu Niên & Bản Mệnh</h4>
            <p className="text-[#292524] leading-relaxed">{data.phan_tich}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-sm space-y-2">
              <span className="font-bold text-[#166534] uppercase">Các Tháng Khởi Sự Đẹp Nhất:</span>
              <ul className="list-disc list-inside space-y-1 text-[#14532D]">
                {data.thang_tot?.map((th: string, i: number) => (
                  <li key={i}>{th}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-sm space-y-2">
              <span className="font-bold text-[#92400E] uppercase">Tháng Xung Khắc Cần Cẩn Trọng:</span>
              <ul className="list-disc list-inside space-y-1 text-[#78350F]">
                {data.thang_nen_tranh?.map((th: string, i: number) => (
                  <li key={i}>{th}</li>
                ))}
              </ul>
            </div>
          </div>

          {data.neu_chua_hop && data.neu_chua_hop.length > 0 && (
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-xs sm:text-sm space-y-2">
              <span className="font-serif font-bold text-[#78350F] block">Phương Án Linh Hoạt Nếu Năm Chưa Thực Sự Thuận:</span>
              <ul className="list-disc list-inside space-y-1.5 text-[#44403C]">
                {data.neu_chua_hop.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Feature 7: Love Marriage (Năm Nào Gặp Người Thương) */}
      {feature === 'love_marriage' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#1C1917] flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-[#E11D48]" />
              <span>Các Năm Vượng Tình Duyên & Kết Hôn</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.nam_noi_bat?.map((item: any, idx: number) => (
                <div key={idx} className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold font-serif text-[#991B1B]">Năm {item.nam}</span>
                    <span className="px-2 py-0.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-sm font-medium">
                      {item.muc_do}
                    </span>
                  </div>
                  <div className="text-[#292524] leading-relaxed">{item.ly_do}</div>
                  <div className="text-[#78350F] italic">Gợi ý: {item.goi_y}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-sm space-y-1.5">
            <span className="font-serif font-bold text-[#78350F] block">Đặc Điểm Người Thương Tương Hợp:</span>
            <p className="text-[#292524] leading-relaxed">{data.dac_diem_nguoi_hop}</p>
          </div>

          <div className="p-4 bg-[#FDFBF7] border-l-4 border-[#B45309] rounded-r-sm text-sm italic text-[#292524]">
            {data.loi_khuyen}
          </div>
        </div>
      )}

      {/* Feature 8: House Direction (Hướng Nhà & Bát Trạch) */}
      {feature === 'house_direction' && (
        <div className="space-y-6">
          <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-[#78716C]">Điểm Hướng Nhà Đang Xem:</span>
              <div className="text-3xl font-extrabold font-serif text-[#991B1B] mt-0.5">
                {data.diem_huong_hien_tai}/100
              </div>
            </div>
            <div className="sm:max-w-md text-xs sm:text-sm text-[#44403C] leading-relaxed">
              {data.danh_gia}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-sm space-y-2">
              <span className="font-bold text-[#166534] uppercase">4 Hướng Cát Chiêu Tài:</span>
              <div className="space-y-1.5">
                {data.huong_tot?.map((h: any, i: number) => (
                  <div key={i} className="text-[#14532D]">
                    <span className="font-bold">{h.huong}:</span> {h.y_nghia}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-sm space-y-2">
              <span className="font-bold text-[#991B1B] uppercase">4 Hướng Cần Tránh Hoặc Hóa Giải:</span>
              <div className="space-y-1.5">
                {data.huong_xau?.map((h: any, i: number) => (
                  <div key={i} className="text-[#7F1D1D]">
                    <span className="font-bold">{h.huong}:</span> {h.y_nghia}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {data.bo_tri && (
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-3 text-xs sm:text-sm">
              <h4 className="font-serif font-bold text-[#1C1917]">Bố Trí Phong Thủy Cát Khí:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-2.5 bg-[#FAF7F2] rounded-sm">
                  <span className="font-bold text-[#78350F] block">Cửa Chính (Huyền Quan):</span>
                  <span className="text-[#44403C]">{data.bo_tri.cua}</span>
                </div>
                <div className="p-2.5 bg-[#FAF7F2] rounded-sm">
                  <span className="font-bold text-[#78350F] block">Bếp Nấu (Táo Quân):</span>
                  <span className="text-[#44403C]">{data.bo_tri.bep}</span>
                </div>
                <div className="p-2.5 bg-[#FAF7F2] rounded-sm">
                  <span className="font-bold text-[#78350F] block">Bàn Làm Việc / Két Tiền:</span>
                  <span className="text-[#44403C]">{data.bo_tri.ban_lam_viec}</span>
                </div>
                <div className="p-2.5 bg-[#FAF7F2] rounded-sm">
                  <span className="font-bold text-[#78350F] block">Phòng Ngủ & Giường:</span>
                  <span className="text-[#44403C]">{data.bo_tri.phong_ngu}</span>
                </div>
              </div>
            </div>
          )}

          {data.cach_hoa_giai && data.cach_hoa_giai.length > 0 && (
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-xs sm:text-sm space-y-2">
              <span className="font-serif font-bold text-[#78350F] block">Biện Pháp Hóa Giải Phong Thủy Thực Tế:</span>
              <ul className="list-disc list-inside space-y-1 text-[#44403C]">
                {data.cach_hoa_giai.map((hg: string, i: number) => (
                  <li key={i}>{hg}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Feature 9: Career Guidance (Định Hướng Nghề Nghiệp) */}
      {feature === 'career' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white border border-[#E7DEC8] rounded-sm gap-2">
            <span className="text-xs uppercase font-bold text-[#78716C]">Mô Hình Phát Triển Tối Ưu:</span>
            <span className="text-xl font-bold font-serif text-[#991B1B] px-3 py-1 bg-amber-50 border border-amber-200 rounded-sm">
              {data.mo_hinh}
            </span>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#1C1917]">Nhóm Ngành Nghề Tương Hợp Dụng Thần</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.nhom_nganh_hop?.map((ng: any, idx: number) => (
                <div key={idx} className="p-3.5 bg-white border border-[#E7DEC8] rounded-sm text-xs space-y-1">
                  <div className="font-bold text-sm text-[#059669]">{ng.nganh}</div>
                  <div className="text-[#44403C] leading-relaxed">{ng.ly_do}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-sm space-y-2">
              <span className="font-bold text-[#166534] uppercase">Tố Chất & Thế Mạnh Vượt Trội:</span>
              <ul className="list-disc list-inside space-y-1 text-[#14532D]">
                {data.the_manh?.map((tm: string, i: number) => (
                  <li key={i}>{tm}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-sm space-y-2">
              <span className="font-bold text-[#991B1B] uppercase">Lĩnh Vực Cần Hạn Chế:</span>
              <ul className="list-disc list-inside space-y-1 text-[#7F1D1D]">
                {data.nganh_nen_tranh?.map((nt: string, i: number) => (
                  <li key={i}>{nt}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 bg-[#FDFBF7] border-l-4 border-[#B45309] rounded-r-sm text-sm italic text-[#292524]">
            {data.loi_khuyen}
          </div>
        </div>
      )}

      {/* Feature 10: Boss & Staff (Nhân Viên Với Ông Chủ) */}
      {feature === 'boss_staff' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white border border-[#E7DEC8] rounded-sm gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-[#78716C]">Mức Độ Tương Trợ:</span>
              <div className="text-2xl font-bold font-serif text-[#991B1B] mt-0.5">{data.muc_do}</div>
            </div>
            <div className="text-right">
              <span className="text-xs uppercase font-bold text-[#78716C]">Điểm Hòa Hợp Quản Trị:</span>
              <div className="text-3xl font-extrabold font-serif text-[#B45309] mt-0.5">{data.diem_tong}/100</div>
            </div>
          </div>

          <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-sm">
            <h4 className="font-serif font-bold text-[#1C1917] mb-2">Phân Tích Cục Diện Tương Sinh Khắc Mệnh Lý</h4>
            <p className="text-[#292524] leading-relaxed">{data.phan_tich}</p>
          </div>

          <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-xs sm:text-sm space-y-2">
            <span className="font-serif font-bold text-[#059669] block">Vị Trí / Phòng Ban Phù Hợp:</span>
            <div className="flex flex-wrap gap-2">
              {data.vi_tri_phu_hop?.map((vt: string, i: number) => (
                <span key={i} className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-sm text-xs font-medium">
                  {vt}
                </span>
              ))}
            </div>
          </div>

          {data.luu_y_khi_quan_ly && data.luu_y_khi_quan_ly.length > 0 && (
            <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-xs sm:text-sm space-y-2">
              <span className="font-serif font-bold text-[#78350F] block">Nghệ Thuật Dụng Người & Điều Phối Tránh Hao Tài:</span>
              <ul className="list-disc list-inside space-y-1.5 text-[#44403C]">
                {data.luu_y_khi_quan_ly.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-4 bg-[#FDFBF7] border-l-4 border-[#991B1B] rounded-r-sm text-xs text-[#78716C] italic">
            {data.ket_luan}
          </div>
        </div>
      )}

      {/* Feature 11: Xem Nơi Giữ Tiền (Tài Khố) */}
      {feature === 'wealth_vault' && (
        <div className="space-y-6">
          <div className="p-5 bg-gradient-to-r from-amber-50/70 to-orange-50/50 border border-amber-200/80 rounded-sm space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-sm bg-[#991B1B] text-white flex items-center justify-center font-bold text-sm">
                庫
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#1C1917]">
                  Định Vị Tài Khố Bản Mệnh
                </h4>
                <p className="text-xs text-[#78350F]">
                  Nguyên lý Tứ Mộ Khố (Thìn - Tuất - Sửu - Mùi) theo Tử Bình
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white border border-[#E7DEC8] rounded-sm">
                <span className="text-[#78716C] block">Nhật Can & Tài Tinh:</span>
                <span className="font-bold text-[#1C1917] text-sm mt-0.5 block">
                  {data.tai_kho_ban_menh?.nhat_can} • {data.tai_kho_ban_menh?.ngu_hanh_tai}
                </span>
              </div>
              <div className="p-3 bg-white border border-amber-300 rounded-sm">
                <span className="text-[#78716C] block">Địa Chi Tài Khố Định Vị:</span>
                <span className="font-bold text-[#991B1B] text-base mt-0.5 block font-serif">
                  Chi {data.tai_kho_ban_menh?.chi_tai_kho}
                </span>
              </div>
              <div className="p-3 bg-white border border-[#E7DEC8] rounded-sm">
                <span className="text-[#78716C] block">Thực Trạng Trong Mệnh:</span>
                <span className="font-medium text-[#44403C] text-xs mt-0.5 block line-clamp-2">
                  {data.tai_kho_ban_menh?.vi_tri_kho_trong_menh}
                </span>
              </div>
            </div>

            {data.tai_kho_ban_menh?.danh_gia_kho && (
              <div className="p-3.5 bg-white/90 border border-amber-200 rounded-sm text-xs leading-relaxed text-[#332F2C]">
                <strong className="text-[#991B1B]">Đánh Giá Đặc Trưng Kho Tiền: </strong>
                {data.tai_kho_ban_menh.danh_gia_kho}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold tracking-wider text-[#78350F] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
                <span>CÁC NĂM LƯU NIÊN MỞ KHO PHÁT TÀI</span>
              </span>
              <span className="text-xs text-[#78716C]">
                (Mộ trung phùng xung tất phát)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {data.nam_mo_kho_noi_bat?.map((item: any, idx: number) => {
                const isGreat = item.muc_do_tai_loc?.toLowerCase().includes('đại') || item.muc_do_tai_loc?.toLowerCase().includes('bùng nổ');
                const isCaution = item.muc_do_tai_loc?.toLowerCase().includes('phòng thủ') || item.muc_do_tai_loc?.toLowerCase().includes('hao');
                
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-sm border transition-all ${
                      isGreat
                        ? 'bg-amber-50/40 border-amber-300 shadow-xs'
                        : isCaution
                        ? 'bg-rose-50/30 border-rose-200'
                        : 'bg-white border-[#E7DEC8]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#E7DEC8]/80">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold font-serif text-[#1C1917]">
                          Năm {item.nam_duong_lich}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-xs font-semibold bg-[#991B1B] text-white">
                          {item.can_chi_nam}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[#78350F] font-medium bg-amber-100/70 px-2 py-0.5 rounded-xs border border-amber-200">
                          {item.co_che_mo_kho}
                        </span>
                        <span className={`px-2 py-0.5 rounded-xs font-bold ${
                          isGreat
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : isCaution
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : 'bg-stone-100 text-stone-700'
                        }`}>
                          {item.muc_do_tai_loc}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2.5 space-y-2 text-xs sm:text-sm">
                      <p className="text-[#292524] leading-relaxed">
                        {item.luan_giai_chi_tiet}
                      </p>
                      {item.chien_luoc_hanh_dong && (
                        <div className="p-2.5 bg-white/80 border border-[#E7DEC8] rounded-sm text-xs text-[#57534E] flex items-start gap-1.5">
                          <strong className="text-[#991B1B] shrink-0">Hành động:</strong>
                          <span>{item.chien_luoc_hanh_dong}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            {data.nguyen_tac_giu_kho && (
              <div className="p-4 bg-white rounded-sm border border-[#E7DEC8] space-y-2">
                <span className="text-xs uppercase font-bold text-[#78350F] block">
                  Nguyên Tắc Giữ Tiền & Quản Trị Kho Bạc
                </span>
                <p className="text-[#332F2C] leading-relaxed text-xs">
                  {data.nguyen_tac_giu_kho}
                </p>
              </div>
            )}
            {data.loi_khuyen_phong_thuy && (
              <div className="p-4 bg-white rounded-sm border border-[#E7DEC8] space-y-2">
                <span className="text-xs uppercase font-bold text-[#991B1B] block">
                  Phương Vị & Kích Hoạt Linh Khí Tài Khố
                </span>
                <p className="text-[#332F2C] leading-relaxed text-xs">
                  {data.loi_khuyen_phong_thuy}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Feature: I Ching result */}
      {feature === 'iching' && (() => {
        const hexMeta = primaryHex || HEXAGRAMS_64.find(h => h.number === data.so_que_chu || h.name === data.ten_que_chu) || HEXAGRAMS_64[0];
        const transMeta = transformedHex || (data.so_que_bien ? HEXAGRAMS_64.find(h => h.number === data.so_que_bien || h.name === data.ten_que_bien) : null);
        const linesArray = hexMeta?.lines || [1, 0, 1, 1, 0, 1]; // lines from 1 (bottom) to 6 (top)
        
        // Find moving lines
        const movingIndices = (tosses || [])
          .filter(t => t.isMoving || t.sum === 6 || t.sum === 9)
          .map(t => t.round);
        const isQueDong = movingIndices.length > 0 || (data.hao_dong && data.hao_dong.length > 0) || !!data.ten_que_bien;

        // Build or use 6 lines list
        const linesList = (data.tang_2_cac_hao && data.tang_2_cac_hao.length > 0)
          ? data.tang_2_cac_hao
          : [1, 2, 3, 4, 5, 6].map(pos => {
              const isYang = linesArray[pos - 1] === 1;
              const isMoving = movingIndices.includes(pos);
              const hdMatch = data.hao_dong?.find((h: any) => h.vi_tri === pos);
              return {
                vi_tri: pos,
                ten_hao: getLineName(pos, isYang),
                loi_hao: hdMatch?.loi_hao || `Hào từ Chu Dịch cho hào ${pos}`,
                is_dong: isMoving,
                y_nghia_hao: hdMatch?.y_nghia || `Vị trí hào ${pos} biểu trưng cho bước phát triển của sự việc, giữ lòng chính trực thì chuyển biến an lành.`
              };
            });

        return (
          <div className="bg-[#140F0A] text-[#F4EFE6] border border-[#3A2B1D] rounded-sm p-4 sm:p-7 shadow-2xl space-y-8">
            
            {/* Main Header / Question */}
            <div className="text-center space-y-1.5 pb-4 border-b border-[#2E2014]">
              <div className="text-[11px] sm:text-xs uppercase tracking-widest font-semibold text-[#D4AF37]">
                KẾT QUẢ GIEO QUẺ CHU DỊCH
              </div>
              <h3 className="text-base sm:text-lg font-serif italic text-[#FDF9EE] font-medium">
                "{question || title.replace('Chu Dịch Luận Giải: ', '') || 'Dự đoán thời vận sự việc'}"
              </h3>
            </div>

            {/* Two-Column Grid: Visual Hexagram on Left & Structured Analysis on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* LEFT COLUMN: Hanzi, Symbol, 6 Bars, Name, Chi Tiết Gieo */}
              <div className="lg:col-span-5 flex flex-col items-center p-5 rounded-xs bg-[#1C1610] border border-[#352618] text-center space-y-4">
                
                {/* 1. Giant Golden Hanzi Character */}
                <div className="text-7xl sm:text-8xl font-serif text-[#D4AF37] font-bold drop-shadow-md select-none tracking-normal leading-none pt-2">
                  {hexMeta.hanzi || data.chu_han_chu || '易'}
                </div>

                {/* 2. Unicode Hexagram Symbol */}
                <div className="text-4xl sm:text-5xl text-amber-200/90 font-serif select-none my-1 tracking-widest leading-none">
                  {hexMeta.symbol || data.bieu_tuong_chu || '䷝'}
                </div>

                {/* 3. The 6 Hexagram Lines with numbers 6 down to 1 */}
                <div className="w-full max-w-[210px] space-y-2 py-2">
                  {[6, 5, 4, 3, 2, 1].map((pos) => {
                    const isYang = linesArray[pos - 1] === 1;
                    const isMoving = movingIndices.includes(pos);
                    return (
                      <div key={pos} className="flex items-center gap-2.5 w-full">
                        <span className="text-[11px] font-mono text-[#9C8B76] w-3 text-right select-none font-semibold">
                          {pos}
                        </span>
                        {isYang ? (
                          <div
                            className={`h-3 flex-1 rounded-xs transition-all shadow-2xs ${
                              isMoving
                                ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 ring-2 ring-amber-300'
                                : 'bg-[#D4AF37]'
                            }`}
                          />
                        ) : (
                          <div className="flex items-center gap-2 flex-1 justify-between">
                            <div
                              className={`h-3 w-[46%] rounded-xs transition-all shadow-2xs ${
                                isMoving
                                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 ring-2 ring-amber-300'
                                  : 'bg-[#D4AF37]'
                              }`}
                            />
                            <div
                              className={`h-3 w-[46%] rounded-xs transition-all shadow-2xs ${
                                isMoving
                                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 ring-2 ring-amber-300'
                                  : 'bg-[#D4AF37]'
                              }`}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* 4. Hexagram Name & Nature */}
                <div className="space-y-1 pt-1">
                  <h4 className="text-2xl font-serif font-bold text-[#F9F5EC] tracking-wide">
                    {hexMeta.name || data.ten_que_chu}
                  </h4>
                  <div className="text-xs text-[#B5A48F] font-mono">
                    Quẻ số {hexMeta.number || data.so_que_chu} • {hexMeta.element || 'Hành Thổ'}
                  </div>
                  <div className="text-xs font-semibold text-amber-400 pt-0.5">
                    {hexMeta.nature || data.y_nghia_tuong || 'Hình tượng Chu Dịch'}
                  </div>
                </div>

                {/* 5. Chi Tiết Gieo 6 Hào */}
                <div className="w-full pt-3 border-t border-[#2F2115] space-y-2">
                  <div className="text-[10px] uppercase tracking-widest text-[#9C8B76] font-semibold">
                    CHI TIẾT GIEO
                  </div>
                  <div className="grid grid-cols-6 gap-1 bg-[#15100B] p-2 rounded-xs border border-[#2B1D12]">
                    {[1, 2, 3, 4, 5, 6].map((roundNum) => {
                      const t = (tosses || []).find(item => item.round === roundNum);
                      const sum = t ? t.sum : (linesArray[roundNum - 1] === 1 ? 7 : 8);
                      const isMov = t ? t.isMoving : (sum === 6 || sum === 9);
                      const coins = t?.coins || (sum === 7 ? [3, 2, 2] : sum === 8 ? [2, 3, 3] : sum === 9 ? [3, 3, 3] : [2, 2, 2]);

                      return (
                        <div key={roundNum} className="flex flex-col items-center gap-1">
                          <span className="text-[9px] text-[#857461]">Hào {roundNum}</span>
                          <div className="flex gap-0.5" title={`Hào ${roundNum}: ${sum} điểm`}>
                            {coins.map((c: number, ci: number) => (
                              <span
                                key={ci}
                                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-bold ${
                                  c === 3 ? 'bg-amber-600 text-white' : 'bg-stone-700 text-stone-300'
                                }`}
                              >
                                {c === 3 ? '正' : '反'}
                              </span>
                            ))}
                          </div>
                          <span className={`text-[11px] font-mono font-bold ${isMov ? 'text-amber-400 underline' : 'text-[#D4AF37]'}`}>
                            {sum}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Status Indicator */}
                  <div className="pt-1 text-xs font-semibold">
                    {isQueDong ? (
                      <span className="px-2.5 py-1 bg-amber-950/70 border border-amber-600/50 text-amber-300 rounded-xs inline-flex items-center gap-1">
                        <Zap className="w-3 h-3 text-amber-400" />
                        <span>Quẻ Động ({movingIndices.length || data.hao_dong?.length || 1} Hào Biến)</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-emerald-950/70 border border-emerald-600/50 text-emerald-300 rounded-xs inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Quẻ Tĩnh (Không Có Hào Động)</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Quẻ Biến Preview (If Transformed) */}
                {transMeta && (
                  <div className="w-full p-3 rounded-xs bg-[#241A12] border border-amber-900/50 space-y-1 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-amber-400 font-bold">
                      QUẺ BIẾN HƯỚNG TỚI:
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xl font-serif font-bold text-[#F9F5EC]">{transMeta.name}</span>
                      <span className="text-lg text-amber-300 font-serif">{transMeta.symbol}</span>
                      <span className="text-xl text-[#D4AF37] font-serif font-bold">{transMeta.hanzi}</span>
                    </div>
                    <p className="text-[11px] text-[#A69580] italic leading-tight">{transMeta.nature}</p>
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN: Quái Từ, Tượng, and Structured 4 Layers */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. QUÁI TỪ */}
                <div className="p-4 rounded-xs bg-[#1C1610] border-l-4 border-amber-500 space-y-1.5 shadow-sm">
                  <div className="text-xs uppercase font-serif font-bold text-[#D4AF37] tracking-wider flex items-center justify-between">
                    <span>QUÁI TỪ (THOÁN TỪ GỐC)</span>
                    <span className="text-[11px] font-normal text-[#9C8B76]">{hexMeta.name}</span>
                  </div>
                  <p className="text-sm font-serif font-semibold text-[#FAF7F2] leading-relaxed">
                    "{data.quai_tu || data.thoan_tu_chu || hexMeta.quaiTu}"
                  </p>
                </div>

                {/* 2. TƯỢNG */}
                <div className="p-4 rounded-xs bg-[#1C1610] border-l-4 border-amber-600/70 space-y-1.5 shadow-sm">
                  <div className="text-xs uppercase font-serif font-bold text-[#D4AF37] tracking-wider">
                    TƯỢNG (ĐẠI TƯỢNG TRUYỆN)
                  </div>
                  <p className="text-sm text-[#E2D8C3] leading-relaxed italic">
                    "{data.tuong_truyen || data.dai_tuong_chu || hexMeta.tuongTruyen}"
                  </p>
                </div>

                {/* 3. CÁC TẦNG LUẬN GIẢI CHU DỊCH */}
                <div className="space-y-4 pt-2">
                  <div className="text-xs uppercase font-serif font-bold text-[#D4AF37] tracking-widest pb-1 border-b border-[#2E2014] flex items-center justify-between">
                    <span>GIẢI QUẺ CHU DỊCH THEO TẦNG</span>
                    <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {data.diem_cat_hung || 'Cát'}
                    </span>
                  </div>

                  {/* TẦNG 1: Quẻ Chính */}
                  <div className="p-4 rounded-xs bg-[#1F1710] border border-[#382718] space-y-2">
                    <div className="text-sm font-serif font-bold text-amber-400 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span>Tầng 1 — Quẻ Chính (Quẻ Chủ)</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#E6DECB] leading-relaxed whitespace-pre-line">
                      {data.tang_1_que_chinh || data.luan_giai_chi_tiet}
                    </p>
                  </div>

                  {/* TẦNG 2: 6 Hào tuần tự từ Hào 1 đến Hào 6 */}
                  <div className="space-y-2.5">
                    <div className="text-sm font-serif font-bold text-amber-400 flex items-center gap-2 pt-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span>Tầng 2 — Luận Giải 6 Hào (Từ Hào 1 Đến Hào 6)</span>
                    </div>
                    <div className="space-y-2.5">
                      {linesList.map((hao: any, idx: number) => {
                        const isDongHao = Boolean(hao.is_dong);
                        return (
                          <div
                            key={idx}
                            className={`p-3.5 rounded-xs border text-xs sm:text-sm transition-all ${
                              isDongHao
                                ? 'bg-[#2E1F10] border-amber-500/90 shadow-md ring-1 ring-amber-500/30'
                                : 'bg-[#1A130D] border-[#302114]'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#3A291A]/60">
                              <div className="flex items-center gap-2">
                                <span className="font-serif font-bold text-amber-300 text-sm">
                                  Hào {hao.vi_tri}: {hao.ten_hao}
                                </span>
                                {isDongHao ? (
                                  <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold bg-amber-500 text-stone-950 uppercase tracking-wide flex items-center gap-1 shadow-2xs">
                                    <Zap className="w-2.5 h-2.5" />
                                    <span>Hào Động Biến Chuyển</span>
                                  </span>
                                ) : (
                                  <span className="px-1.5 py-0.2 rounded-xs text-[10px] text-[#8C7B68] bg-[#241A12]">
                                    Hào Tĩnh
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            {hao.loi_hao && (
                              <div className="text-xs italic text-[#E5D7B7] my-1.5 pl-2.5 border-l-2 border-amber-600/70 leading-relaxed font-serif">
                                "{hao.loi_hao}"
                              </div>
                            )}

                            <p className="text-xs sm:text-sm text-[#DDD2BD] leading-relaxed mt-1">
                              {hao.y_nghia_hao || hao.y_nghia || 'Ý nghĩa hào ứng chiếu với thời vận.'}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* TẦNG 3: Quẻ Biến (Khi có hào động) */}
                  {transMeta && (
                    <div className="p-4 rounded-xs bg-[#241A12] border border-amber-800/60 space-y-2">
                      <div className="text-sm font-serif font-bold text-amber-400 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                          <span>Tầng 3 — Quẻ Biến: {transMeta.name} (Số {transMeta.number})</span>
                        </div>
                        <div className="flex items-center gap-2 text-base">
                          <span className="font-serif font-bold text-[#D4AF37]">{transMeta.hanzi}</span>
                          <span className="text-amber-200">{transMeta.symbol}</span>
                        </div>
                      </div>
                      {transMeta.quaiTu && (
                        <p className="text-xs italic text-[#E5D7B7] font-serif">
                          Quái từ quẻ biến: "{transMeta.quaiTu}"
                        </p>
                      )}
                      <p className="text-xs sm:text-sm text-[#E6DECB] leading-relaxed whitespace-pre-line">
                        {data.tang_3_que_bien || `Khi hào động chuyển hóa, quẻ chủ biến hóa sang quẻ ${transMeta.name}, đại biểu cho kết quả và xu thế diễn tiến về sau của sự việc.`}
                      </p>
                    </div>
                  )}

                  {/* TẦNG 4: Định Hướng & Lời Khuyên Hành Động */}
                  <div className="p-4 rounded-xs bg-emerald-950/40 border border-emerald-700/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-serif font-bold text-emerald-400 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span>Tầng 4 — Định Hướng & Lời Khuyên Hành Động</span>
                      </div>
                      <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-xs text-xs font-bold uppercase">
                        {data.diem_cat_hung || 'Cát'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed whitespace-pre-line">
                      {data.tang_4_loi_khuyen || data.loi_khuyen_hanh_dong}
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>
        );
      })()}

      {/* Feature: Calendar advice */}
      {feature === 'calendar' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white border border-[#E7DEC8] rounded-sm gap-4">
            <div>
              <div className="text-xs uppercase font-bold text-[#78716C]">Ngày Được Chọn:</div>
              <div className="text-lg font-bold font-serif text-[#1C1917]">{data.ngay_duoc_chon}</div>
              <div className="text-xs text-[#78350F] mt-0.5">Mục đích: {data.muc_dich_xem}</div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase font-bold text-[#78716C]">Đánh Giá:</div>
              <div className="text-xl font-bold font-serif text-[#059669]">{data.danh_gia_chung}</div>
              <div className="text-xs text-[#78716C]">{data.diem_danh_gia}/100</div>
            </div>
          </div>

          <div className="p-4 bg-white border border-[#E7DEC8] rounded-sm text-xs sm:text-sm space-y-2">
            <span className="font-bold text-[#1C1917]">Giờ Hoàng Đạo Khởi Sự Đẹp Nhất:</span>
            <div className="flex flex-wrap gap-2">
              {data.gio_hoang_dao?.map((g: string, i: number) => (
                <span key={i} className="px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-900 rounded-sm font-medium">
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-sm space-y-2">
              <span className="font-bold text-[#166534] uppercase">Việc Nên Làm:</span>
              <ul className="list-disc list-inside space-y-1 text-[#14532D]">
                {data.viec_nen_lam?.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-sm space-y-2">
              <span className="font-bold text-[#991B1B] uppercase">Việc Nên Kiêng Cữ:</span>
              <ul className="list-disc list-inside space-y-1 text-[#7F1D1D]">
                {data.viec_nen_kieng?.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {data.luu_y_hoa_giai && (
            <div className="p-4 bg-[#FDFBF7] border-l-4 border-[#B45309] rounded-r-sm text-xs sm:text-sm text-[#44403C]">
              <span className="font-bold text-[#78350F] block mb-1">Phương Hướng Xuất Hành & Nghinh Đón Thần Tài:</span>
              {data.luu_y_hoa_giai}
            </div>
          )}
        </div>
      )}

      {/* Call to Action: Tham vấn chuyên sâu */}
      {onOpenConsult && (
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#FAF7F2] to-[#F5EFE6] border border-[#E7DEC8] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left print:hidden">
          <div>
            <h4 className="font-serif font-bold text-base text-[#1C1917]">Cần Tham Vấn Mệnh Lý Trực Tiếp Với Chuyên Gia?</h4>
            <p className="text-xs text-[#57534E] mt-0.5">Đặt câu hỏi chuyên biệt về thời điểm kinh doanh, nhà đất hoặc giải mã tứ trụ chi tiết.</p>
          </div>
          <button
            onClick={onOpenConsult}
            className="px-5 py-2.5 bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-semibold rounded-sm shadow-sm transition-all cursor-pointer whitespace-nowrap active:scale-95"
          >
            Gửi Yêu Cầu Tham Vấn
          </button>
        </div>
      )}

      {/* Universal Mandatory Legal & Cultural Disclaimer */}
      <div className="pt-4 border-t border-[#E7DEC8] text-center text-xs text-[#78716C] italic leading-relaxed">
        Nội dung mang tính tham khảo phong thủy học thuật phương Đông, không thay thế lời khuyên y tế hay pháp lý chuyên ngành.
      </div>
    </div>
  );
};
