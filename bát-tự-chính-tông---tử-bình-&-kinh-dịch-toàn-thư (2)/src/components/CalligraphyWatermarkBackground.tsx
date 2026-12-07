import React from 'react';

/**
 * Hiệu ứng chữ Hán thư pháp cổ mờ chìm (Watermark Background)
 * Tạo vẻ đẹp hoàng gia, cổ phong sang trọng theo phong cách các website tử vi & mệnh lý cao cấp
 */
export const CalligraphyWatermarkBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Cột chữ Hán dọc biên trái (10 Thiên Can: Giáp Ất Bính Đinh...) */}
      <div className="hidden xl:flex flex-col items-center gap-6 absolute top-24 left-3 opacity-[0.05] text-[#78350F] font-serif font-black text-2xl tracking-widest">
        <span>甲</span>
        <span>乙</span>
        <span>丙</span>
        <span>丁</span>
        <span>戊</span>
        <span>己</span>
        <span>庚</span>
        <span>辛</span>
        <span>壬</span>
        <span>癸</span>
      </div>

      {/* Cột chữ Hán dọc biên phải (12 Địa Chi: Tý Sửu Dần Mão...) */}
      <div className="hidden xl:flex flex-col items-center gap-5 absolute top-20 right-3 opacity-[0.05] text-[#78350F] font-serif font-black text-2xl tracking-widest">
        <span>子</span>
        <span>丑</span>
        <span>寅</span>
        <span>卯</span>
        <span>辰</span>
        <span>巳</span>
        <span>午</span>
        <span>未</span>
        <span>申</span>
        <span>酉</span>
        <span>戌</span>
        <span>亥</span>
      </div>

      {/* Lớp nền chữ Hán đại tự rải rác mờ ảo khắp toàn màn hình */}
      <div className="absolute inset-0 opacity-[0.045] text-[#78350F] font-serif leading-none">
        
        {/* Đại tự góc trên trái: 八字 (Bát Tự) */}
        <div className="absolute top-[4%] left-[3%] text-8xl sm:text-9xl rotate-[-8deg] tracking-widest font-black">
          八字
        </div>

        {/* Càn Khôn góc trên phải: 乾坤 */}
        <div className="absolute top-[6%] right-[5%] text-8xl sm:text-9xl rotate-[6deg] tracking-widest font-black">
          乾坤
        </div>

        {/* Âm Dương Ngũ Hành: 陰陽五行 */}
        <div className="absolute top-[24%] left-[5%] text-6xl sm:text-8xl rotate-[3deg] font-bold">
          陰陽五行
        </div>

        {/* Tử Bình Chân Thuyên: 子平真詮 */}
        <div className="absolute top-[22%] right-[7%] text-6xl sm:text-8xl rotate-[-5deg] font-bold">
          子平真詮
        </div>

        {/* Địch Thiên Tủy: 滴天髓 */}
        <div className="absolute top-[44%] left-[4%] text-7xl sm:text-9xl rotate-[-4deg] font-black">
          滴天髓
        </div>

        {/* Thái Cực đồ mờ lớn ở trung tâm */}
        <div className="absolute top-[42%] left-[50%] -translate-x-1/2 text-[14rem] sm:text-[20rem] opacity-[0.035] font-light">
          ☯
        </div>

        {/* Chu Dịch: 周易 */}
        <div className="absolute top-[48%] right-[6%] text-7xl sm:text-9xl rotate-[7deg] font-black">
          周易
        </div>

        {/* Cùng Thông Bảo Giám: 窮通寶鑑 */}
        <div className="absolute top-[68%] left-[6%] text-6xl sm:text-8xl rotate-[4deg] font-bold">
          窮通寶鑑
        </div>

        {/* Thiên Can Địa Chi: 天干地支 */}
        <div className="absolute top-[70%] right-[5%] text-6xl sm:text-8xl rotate-[-6deg] font-bold">
          天干地支
        </div>

        {/* Mệnh Lý: 命理 */}
        <div className="absolute bottom-[5%] left-[5%] text-7xl sm:text-9xl rotate-[5deg] font-black">
          命理
        </div>

        {/* Đạo Đức: 道德 */}
        <div className="absolute bottom-[4%] right-[5%] text-7xl sm:text-9xl rotate-[-3deg] font-black">
          道德
        </div>

        {/* Trung Thiên: 元亨利貞 */}
        <div className="absolute top-[86%] left-[45%] -translate-x-1/2 text-5xl sm:text-7xl font-bold tracking-widest opacity-80">
          元亨利貞
        </div>
      </div>

      {/* Triện ấn đỏ cổ phong (Imperial Seal Stamps) chìm mờ ở các góc */}
      <div className="absolute top-16 left-8 sm:left-14 w-16 h-16 border-2 border-[#991B1B]/25 rounded-xs p-1 opacity-25 flex items-center justify-center rotate-[-12deg] shadow-2xs">
        <div className="border border-[#991B1B]/35 w-full h-full flex items-center justify-center text-[10px] font-serif font-bold text-[#991B1B] text-center leading-tight">
          子平<br />真訣
        </div>
      </div>

      <div className="absolute top-24 right-10 sm:right-20 w-14 h-14 border-2 border-[#991B1B]/25 rounded-xs p-1 opacity-25 flex items-center justify-center rotate-[15deg] shadow-2xs">
        <div className="border border-[#991B1B]/35 w-full h-full flex items-center justify-center text-[9px] font-serif font-bold text-[#991B1B] text-center leading-tight">
          文昌<br />貴人
        </div>
      </div>

      <div className="absolute bottom-28 left-12 sm:left-24 w-16 h-16 border-2 border-[#991B1B]/25 rounded-xs p-1 opacity-25 flex items-center justify-center rotate-[8deg] shadow-2xs">
        <div className="border border-[#991B1B]/35 w-full h-full flex items-center justify-center text-[10px] font-serif font-bold text-[#991B1B] text-center leading-tight">
          天乙<br />吉祥
        </div>
      </div>

      <div className="absolute bottom-20 right-12 sm:right-24 w-18 h-18 border-2 border-[#991B1B]/25 rounded-xs p-1 opacity-25 flex items-center justify-center rotate-[-6deg] shadow-2xs">
        <div className="border border-[#991B1B]/35 w-full h-full flex items-center justify-center text-[11px] font-serif font-bold text-[#991B1B] text-center leading-tight">
          八字<br />精華
        </div>
      </div>

      {/* Hoa văn mây lành cổ (Auspicious Cloud vector) mờ ảo */}
      <svg className="absolute top-[16%] right-[14%] w-36 h-22 opacity-[0.035] text-[#78350F]" viewBox="0 0 100 60" fill="currentColor">
        <path d="M20 40C12 40 5 33 5 25C5 18 10 12 17 11C20 4 27 0 35 0C42 0 48 3 52 8C55 5 59 3 64 3C73 3 80 10 80 19C80 20 80 21 80 22C86 23 90 28 90 34C90 41 84 46 77 46L20 46C15 46 20 40 20 40Z" />
      </svg>
      <svg className="absolute bottom-[28%] left-[10%] w-44 h-28 opacity-[0.035] text-[#78350F]" viewBox="0 0 100 60" fill="currentColor">
        <path d="M20 40C12 40 5 33 5 25C5 18 10 12 17 11C20 4 27 0 35 0C42 0 48 3 52 8C55 5 59 3 64 3C73 3 80 10 80 19C80 20 80 21 80 22C86 23 90 28 90 34C90 41 84 46 77 46L20 46C15 46 20 40 20 40Z" />
      </svg>
    </div>
  );
};
