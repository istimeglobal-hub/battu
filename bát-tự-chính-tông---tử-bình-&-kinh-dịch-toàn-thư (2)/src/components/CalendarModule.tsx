import React, { useState } from 'react';
import { CalendarDays, Sparkles, Clock, Compass } from 'lucide-react';
import { computeDayDetails, DayInfo } from '../utils/lunarData.ts';
import { InterpretationResultView } from './InterpretationResultView.tsx';
import { LunarSolarMonthCalendar } from './LunarSolarMonthCalendar.tsx';
import { SupportedLang } from '../utils/i18n.ts';

interface CalendarModuleProps {
  userBirthYearStemBranch?: string;
  onOpenConsult?: () => void;
  currentLang?: SupportedLang;
}

export const CalendarModule: React.FC<CalendarModuleProps> = ({
  userBirthYearStemBranch = 'Canh Ngọ 1990',
  onOpenConsult,
  currentLang = 'vi'
}) => {
  const [selectedDateStr, setSelectedDateStr] = useState<string>(() => {
    const today = new Date();
    const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
    return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  });

  const [purposeFilter, setPurposeFilter] = useState<string>('Tất cả');
  const [userTuoi, setUserTuoi] = useState(userBirthYearStemBranch);
  const [interpretation, setInterpretation] = useState<any>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Vị trí hiển thị Lịch (Trái vs Phải) - Mặc định 'left' tối ưu UX
  const [layoutSide, setLayoutSide] = useState<'left' | 'right'>(() => {
    try {
      const saved = localStorage.getItem('bazi_calendar_layout_side');
      if (saved === 'left' || saved === 'right') return saved;
    } catch {}
    return 'left';
  });

  const handleToggleLayout = (side: 'left' | 'right') => {
    setLayoutSide(side);
    try {
      localStorage.setItem('bazi_calendar_layout_side', side);
    } catch {}
  };

  const selectedDate = new Date(selectedDateStr + 'T12:00:00');
  const dayInfo = computeDayDetails(selectedDate);

  // Generate 7 upcoming days for quick selector
  const upcomingDays: DayInfo[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    upcomingDays.push(computeDayDetails(d));
  }

  const handleInterpretCalendar = async () => {
    setIsLoadingAi(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feature: 'calendar',
          charts: {},
          params: {
            dateInfo: {
              solarDate: dayInfo.dateStr,
              lunarDate: dayInfo.lunarStr,
              canChiDay: dayInfo.canChiDay,
              canChiMonth: dayInfo.canChiMonth,
              canChiYear: dayInfo.canChiYear,
              truc: `${dayInfo.truc.name} (${dayInfo.truc.status})`,
              sao: `${dayInfo.sao.name} (${dayInfo.sao.nature})`,
              isHoangDao: dayInfo.isHoangDao
            },
            userAgeYearCanChi: userTuoi,
            purpose: purposeFilter !== 'Tất cả' ? purposeFilter : 'Khởi sự cát khánh',
            lang: currentLang
          }
        })
      });

      const text = await response.text();
      let resData: any = {};
      try {
        resData = JSON.parse(text);
      } catch (parseErr) {
        throw new Error(`Máy chủ phản hồi không đúng định dạng (${response.status})`);
      }
      if (!response.ok) {
        throw new Error(resData?.error || 'Lỗi khi luận giải ngày');
      }
      setInterpretation(resData.data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Không thể gọi AI phân tích ngày');
    } finally {
      setIsLoadingAi(false);
    }
  };

  const purposes = [
    'Tất cả',
    'Khai trương',
    'Cưới hỏi',
    'Động thổ',
    'Cầu tài mở kho',
    'Xuất hành xa'
  ];

  return (
    <div className="space-y-5 max-w-[1440px] w-full mx-auto font-sans">
      
      {/* 2-COLUMN SIDE-BY-SIDE LAYOUT (GIỐNG HÌNH ẢNH MẪU 100%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
        
        {/* ========================================================= */}
        {/* CỘT BÊN TRÁI: ĐIỀU KHIỂN & CHI TIẾT NGÀY TỐT XẤU         */}
        {/* ========================================================= */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* 1. Hàng 3 ô nhập: Chọn Ngày, Mục Đích, Tuổi Gia Chủ */}
          <div className="bg-white border border-[#D6CEBE] rounded-sm p-3.5 sm:p-4 shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] uppercase font-bold text-[#78350F] block mb-1">
                  CHỌN NGÀY DƯƠNG LỊCH:
                </label>
                <input
                  type="date"
                  value={selectedDateStr}
                  onChange={(e) => {
                    setSelectedDateStr(e.target.value);
                    setInterpretation(null);
                  }}
                  className="w-full px-2.5 py-1.5 text-xs sm:text-sm border border-[#D6CEBE] rounded-xs focus:outline-none focus:ring-1 focus:ring-emerald-600 bg-[#FAF7F2]"
                />
              </div>

              <div>
                <label className="text-[11px] uppercase font-bold text-[#78350F] block mb-1">
                  MỤC ĐÍCH KHỞI SỰ:
                </label>
                <select
                  value={purposeFilter}
                  onChange={(e) => setPurposeFilter(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs sm:text-sm border border-[#D6CEBE] rounded-xs focus:outline-none focus:ring-1 focus:ring-emerald-600 bg-[#FAF7F2]"
                >
                  {purposes.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] uppercase font-bold text-[#78350F] block mb-1">
                  TUỔI / BẢN MỆNH GIA CHỦ:
                </label>
                <input
                  type="text"
                  value={userTuoi}
                  onChange={(e) => setUserTuoi(e.target.value)}
                  placeholder="Ví dụ: Canh Ngọ 1990..."
                  className="w-full px-2.5 py-1.5 text-xs sm:text-sm border border-[#D6CEBE] rounded-xs focus:outline-none focus:ring-1 focus:ring-emerald-600 bg-[#FAF7F2]"
                />
              </div>
            </div>

            {/* 2. CHỌN NHANH 7 NGÀY TỚI */}
            <div className="pt-3 mt-3 border-t border-[#E7DEC8]/70">
              <div className="text-[10px] uppercase tracking-wider font-bold text-[#78716C] mb-1.5">
                CHỌN NHANH 7 NGÀY TỚI:
              </div>
              <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                {upcomingDays.map((ud) => (
                  <button
                    key={ud.dateStr}
                    type="button"
                    onClick={() => {
                      setSelectedDateStr(ud.dateStr);
                      setInterpretation(null);
                    }}
                    className={`p-1 sm:p-1.5 text-center rounded-xs border transition-all cursor-pointer ${
                      selectedDateStr === ud.dateStr
                        ? 'border-emerald-600 bg-emerald-50/90 ring-1 ring-emerald-600 font-bold shadow-2xs'
                        : 'border-[#E7DEC8] bg-white hover:border-[#B45309]'
                    }`}
                  >
                    <div className="text-[9px] sm:text-[10px] text-[#78716C] leading-tight">
                      {ud.dateStr.slice(5)}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-bold font-serif text-[#1C1917] my-0.5 truncate leading-tight">
                      {ud.canChiDay}
                    </div>
                    <div className={`text-[8px] sm:text-[9px] font-semibold leading-tight ${ud.isHoangDao ? 'text-[#059669]' : 'text-[#78716C]'}`}>
                      {ud.isHoangDao ? 'Hoàng Đạo' : 'Hắc Đạo'}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. CARD CHI TIẾT NGÀY ĐANG ĐƯỢC CHỌN (GIỮ NGUYÊN 100% CÁC THÔNG TIN) */}
          <div className="bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm p-4 sm:p-5 shadow-xs space-y-4">
            
            {/* Tiêu đề & Nút AI */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E7DEC8]">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 text-[10px] sm:text-xs font-bold rounded-xs border ${
                    dayInfo.isHoangDao
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                      : 'bg-stone-200 text-stone-800 border-stone-300'
                  }`}>
                    {dayInfo.isHoangDao ? 'NGÀY HOÀNG ĐẠO (CÁT)' : 'NGÀY HẮC ĐẠO (CẨN TRỌNG)'}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#78350F] font-semibold">
                    Đánh giá: {dayInfo.tier}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-serif text-[#1C1917] mt-1">
                  Ngày {dayInfo.canChiDay} • Dương lịch: {dayInfo.dateStr}
                </h3>
                <div className="text-xs text-[#57534E] mt-0.5">
                  {dayInfo.lunarStr} (Tháng {dayInfo.canChiMonth}, Năm {dayInfo.canChiYear})
                </div>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={handleInterpretCalendar}
                  disabled={isLoadingAi}
                  className="w-full sm:w-auto px-3.5 py-2 text-xs font-semibold bg-[#991B1B] hover:bg-[#7F1D1D] text-white rounded-xs shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                  <span>{isLoadingAi ? 'Đang phân tích...' : 'Luận Giải Hợp Khắc Tuổi'}</span>
                </button>
              </div>
            </div>

            {/* Trực & Nhị thập bát tú (2 Cards song song) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white border border-[#E7DEC8] rounded-sm space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#78350F]">Trực: {dayInfo.truc.name}</span>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-xs ${
                    dayInfo.truc.status === 'Đại Cát'
                      ? 'bg-emerald-100 text-emerald-900'
                      : (dayInfo.truc.status === 'Hung' ? 'bg-rose-100 text-rose-900' : 'bg-stone-100 text-stone-700')
                  }`}>
                    {dayInfo.truc.status}
                  </span>
                </div>
                <div className="text-[#14532D]"><strong>Nên làm:</strong> {dayInfo.truc.goodFor}</div>
                <div className="text-[#7F1D1D]"><strong>Kiêng cữ:</strong> {dayInfo.truc.badFor}</div>
              </div>

              <div className="p-3 bg-white border border-[#E7DEC8] rounded-sm space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#78350F]">Sao: {dayInfo.sao.name} ({dayInfo.sao.animal})</span>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-xs ${
                    dayInfo.sao.nature === 'Đại Cát' ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
                  }`}>
                    {dayInfo.sao.nature}
                  </span>
                </div>
                <div className="text-[#44403C]">{dayInfo.sao.goodFor}</div>
              </div>
            </div>

            {/* Khung Giờ Hoàng Đạo */}
            <div className="p-3 bg-white border border-[#E7DEC8] rounded-sm space-y-1.5 text-xs">
              <span className="font-bold text-[#1C1917] flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>KHUNG GIỜ HOÀNG ĐẠO ĐẮC KHẮC:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {dayInfo.hoangDaoHours.map((h, i) => (
                  <span key={i} className="px-2 py-0.5 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xs text-[11px] font-medium">
                    {h.name} ({h.timeRange})
                  </span>
                ))}
              </div>
            </div>

            {/* Việc phù hợp */}
            <div className="p-3 bg-white border border-[#E7DEC8] rounded-sm space-y-1 text-xs">
              <span className="font-bold text-[#1C1917] uppercase tracking-wide text-[11px]">
                VIỆC KHỞI SỰ THUẬN LỢI NHẤT:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {dayInfo.suitableFor.map((sf, i) => (
                  <span key={i} className="px-2 py-0.5 bg-[#FAF7F2] text-[#44403C] border border-[#E7DEC8] rounded-xs text-[11px]">
                    ✓ {sf}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3.5 bg-rose-50 border border-rose-300 rounded-sm text-xs text-rose-800">
              {errorMsg}
            </div>
          )}
        </div>

        {/* ========================================================= */}
        {/* CỘT BÊN PHẢI: BẢNG LỊCH ÂM DƯƠNG THÁNG (DESIGN NHƯ ẢNH)    */}
        {/* ========================================================= */}
        <div className="lg:col-span-6 space-y-4">
          <LunarSolarMonthCalendar
            selectedDateStr={selectedDateStr}
            onSelectDate={(newDateStr) => {
              setSelectedDateStr(newDateStr);
              setInterpretation(null);
            }}
            currentLang={currentLang}
          />
        </div>
      </div>

      {/* AI Interpretation Result (hiển thị khi bấm Luận Giải Hợp Khắc Tuổi) */}
      {interpretation && (
        <div className="max-w-4xl mx-auto mt-6">
          <InterpretationResultView
            feature="calendar"
            data={interpretation}
            title={`Luận Giải Ngày ${dayInfo.canChiDay} Với Tuổi ${userTuoi}`}
            onOpenConsult={onOpenConsult}
          />
        </div>
      )}
    </div>
  );
};
