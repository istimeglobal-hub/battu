import React, { useState } from 'react';
import { Compass, Sparkles, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

export const IntroBanner: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      return false;
    }
    return true;
  });

  return (
    <section className="bg-gradient-to-b from-[#FAF7F2] to-[#F5EFE6] border border-[#E7DEC8] rounded-sm p-3.5 sm:p-7 shadow-xs relative overflow-hidden">
      {/* Decorative seal watermark in top-right */}
      <div className="absolute top-2 right-3 sm:right-6 pointer-events-none select-none opacity-[0.06] text-6xl sm:text-9xl font-serif text-[#991B1B]">
        通
      </div>

      <div className="max-w-4xl space-y-3 sm:space-y-4 relative z-10">
        
        {/* Editorial Subtitle / Kicker */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-semibold text-[#78350F]">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#991B1B]"></span>
          <span>Bát Tự Chính Tông • Di Sản Mệnh Lý Hơn 1.000 Năm</span>
          <span aria-hidden="true" className="text-[#D6CEBE] hidden sm:inline">/</span>
          <span className="text-[#57534E] font-normal normal-case tracking-normal hidden sm:inline">Học thuật Tử Bình tinh hoa</span>
        </div>

        {/* Main Title */}
        <h1 className="text-xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1C1917] tracking-tight leading-snug">
          Bát Tự Chính Tông
          <span className="block text-xs sm:text-lg font-normal text-[#78350F] font-sans mt-0.5 sm:mt-1">
            Hệ thống luận giải Tử Bình chuyên sâu & Chu Dịch toàn diện
          </span>
        </h1>

        {/* Editorial Narrative */}
        <div className={`text-xs sm:text-sm text-[#292524] leading-relaxed space-y-3 font-sans ${isExpanded ? '' : 'line-clamp-3'}`}>
          <p className="text-xs sm:text-sm text-[#292524] leading-relaxed">
            <strong className="font-bold text-[#991B1B]">Bát Tự Tử Bình</strong> là hệ thống mệnh lý học phương Đông với lịch sử phát triển hơn một thiên niên kỷ, từ thời Đường - Tống qua các trước tác kinh điển như <em>Uyên Hải Tử Bình</em>, <em>Tử Bình Chân Thuyên</em>, <em>Cùng Thông Bảo Giám</em> và <em>Điệp Thiên Tủy</em>. Phương pháp này đã được các học giả, chính khách và giới doanh nhân qua nhiều thế hệ tin dùng để thấu triệt thiên bẩm, chọn người hợp tác, định hướng nghề nghiệp, giải mã gia đạo và kiến tạo tương lai.
          </p>

          {isExpanded && (
            <>
              <p className="font-sans text-xs sm:text-sm text-[#44403C]">
                Khác biệt hoàn toàn với các cách đoán định phiến diện theo một con giáp duy nhất, Bát Tự Tử Bình chính tông vận hành chặt chẽ theo hai cột mốc cốt lõi:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-1 font-sans text-xs">
                <div className="p-3 bg-white/80 border border-[#E7DEC8] rounded-sm space-y-1">
                  <div className="font-bold text-[#991B1B] uppercase tracking-wide">
                    1. Lấy Nhật Can Làm Chủ
                  </div>
                  <div className="text-[#57534E] leading-normal">
                    Xác định thể trạng nguyên khí, cốt cách nội tâm, trí tuệ bản năng và tinh thần tự chủ của người xem.
                  </div>
                </div>

                <div className="p-3 bg-white/80 border border-[#E7DEC8] rounded-sm space-y-1">
                  <div className="font-bold text-[#B45309] uppercase tracking-wide">
                    2. Nguyệt Lệnh (Tháng Sinh) Định Cục
                  </div>
                  <div className="text-[#57534E] leading-normal">
                    Làm trọng tâm cân bằng khí tiết thời lệnh, định lượng Thân vượng hay Thân nhược để dụng Thần chuẩn xác.
                  </div>
                </div>
              </div>

              <p className="font-sans text-xs sm:text-sm text-[#44403C]">
                Hệ thống tích hợp 11 chuyên đề thực tiễn (từ Đại Vận 10 năm, Lưu niên từng năm, Hôn nhân, Giờ sinh cho con, Giờ khai trương, Định hướng nghề nghiệp, Hướng nhà Bát Trạch đến Mở kho tiền Tài Khố), hỗ trợ gieo quẻ Chu Dịch và tra cứu lịch vạn niên hoàng đạo.
              </p>
            </>
          )}
        </div>

        {/* Read More / Toggle button */}
        <div className="pt-1 flex items-center justify-between border-t border-[#E7DEC8]/80 text-xs">
          <div className="flex items-center gap-4 text-[#78350F] font-medium font-sans">
            <span>✓ Chuẩn Thuật Toán Thiên Văn</span>
            <span aria-hidden="true" className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">✓ Luận Giải Thực Tiễn & Nhân Văn</span>
            <span aria-hidden="true" className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">✓ Bảo Mật Tuyệt Đối</span>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-[#991B1B] hover:text-[#7F1D1D] font-semibold flex items-center gap-1 cursor-pointer font-sans"
          >
            <span>{isExpanded ? 'Thu gọn' : 'Đọc thêm'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </section>
  );
};
