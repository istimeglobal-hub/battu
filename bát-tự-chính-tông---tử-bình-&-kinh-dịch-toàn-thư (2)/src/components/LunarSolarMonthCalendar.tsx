import React, { useMemo } from 'react';
import { Solar, Lunar } from 'lunar-javascript';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { SupportedLang } from '../utils/i18n.ts';

interface LunarSolarMonthCalendarProps {
  selectedDateStr: string; // YYYY-MM-DD
  onSelectDate: (dateStr: string) => void;
  currentLang?: SupportedLang;
}

const GAN_VI: Record<string, string> = {
  '甲': 'Giáp', '乙': 'Ất', '丙': 'Bính', '丁': 'Đinh', '戊': 'Mậu',
  '己': 'Kỷ', '庚': 'Canh', '辛': 'Tân', '壬': 'Nhâm', '癸': 'Quý'
};

const ZHI_VI: Record<string, string> = {
  '子': 'Tý', '丑': 'Sửu', '寅': 'Dần', '卯': 'Mão', '辰': 'Thìn', '巳': 'Tỵ',
  '午': 'Ngọ', '未': 'Mùi', '申': 'Thân', '酉': 'Dậu', '戌': 'Tuất', '亥': 'Hợi'
};

interface DayCellData {
  solarDay: number;
  solarMonth: number;
  solarYear: number;
  dateStr: string;
  isCurrentMonth: boolean;
  lunarDay: number;
  lunarMonth: number;
  lunarDayText: string;
  canChiDay: string;
  isHoangDao: boolean; // Type: 黄道
  isHacDao: boolean;   // Type: 黑道
  isSaturday: boolean;
  isSunday: boolean;
  isToday: boolean;
  isSelected: boolean;
}

export const LunarSolarMonthCalendar: React.FC<LunarSolarMonthCalendarProps> = ({
  selectedDateStr,
  onSelectDate,
  currentLang = 'vi'
}) => {
  // Parse current selected date
  const selectedDate = useMemo(() => {
    const parts = selectedDateStr.split('-').map(Number);
    if (parts.length === 3 && !isNaN(parts[0]) && !isNaN(parts[1]) && !isNaN(parts[2])) {
      return new Date(parts[0], parts[1] - 1, parts[2]);
    }
    return new Date();
  }, [selectedDateStr]);

  const [viewYear, setViewYear] = React.useState<number>(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = React.useState<number>(selectedDate.getMonth() + 1); // 1-12

  // Sync view year/month when selectedDate changes outside
  React.useEffect(() => {
    setViewYear(selectedDate.getFullYear());
    setViewMonth(selectedDate.getMonth() + 1);
  }, [selectedDate]);

  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  const handlePrevMonth = () => {
    if (viewMonth === 1) {
      setViewYear(y => y - 1);
      setViewMonth(12);
    } else {
      setViewMonth(m => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 12) {
      setViewYear(y => y + 1);
      setViewMonth(1);
    } else {
      setViewMonth(m => m + 1);
    }
  };

  const handleGoToday = () => {
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth() + 1);
    onSelectDate(todayStr);
  };

  // Generate 7-column calendar matrix starting from Monday (Thứ 2) to Sunday (Chủ Nhật)
  const calendarCells = useMemo(() => {
    const today = new Date();
    const todayDateStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

    // First day of current view month
    const firstDay = new Date(viewYear, viewMonth - 1, 1);
    const daysInMonth = new Date(viewYear, viewMonth, 0).getDate();

    // In JS: getDay() 0=Sun, 1=Mon, ..., 6=Sat
    // We want Monday (1) as column 0, Sunday (0) as column 6
    const startDayOfWeek = firstDay.getDay();
    const mondayOffset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1; // 0 if Mon, 6 if Sun

    const cells: DayCellData[] = [];

    // 1. Previous month trailing days
    const prevMonthDays = new Date(viewYear, viewMonth - 1, 0).getDate();
    const prevYear = viewMonth === 1 ? viewYear - 1 : viewYear;
    const prevMonth = viewMonth === 1 ? 12 : viewMonth - 1;

    for (let i = mondayOffset - 1; i >= 0; i--) {
      const pDay = prevMonthDays - i;
      const dStr = `${prevYear}-${pad(prevMonth)}-${pad(pDay)}`;
      const solar = Solar.fromYmd(prevYear, prevMonth, pDay);
      const lunar = solar.getLunar();
      const dayZhi = lunar.getDayZhi();
      const dayGan = lunar.getDayGan();
      const canChi = `${GAN_VI[dayGan] || ''} ${ZHI_VI[dayZhi] || ''}`.trim();
      const tianShenType = lunar.getDayTianShenType();

      // Day of week
      const dow = new Date(prevYear, prevMonth - 1, pDay).getDay();

      cells.push({
        solarDay: pDay,
        solarMonth: prevMonth,
        solarYear: prevYear,
        dateStr: dStr,
        isCurrentMonth: false,
        lunarDay: lunar.getDay(),
        lunarMonth: lunar.getMonth(),
        lunarDayText: lunar.getDay() === 1 ? `1/${lunar.getMonth()}` : `${lunar.getDay()}`,
        canChiDay: canChi,
        isHoangDao: tianShenType === '黄道',
        isHacDao: tianShenType === '黑道',
        isSaturday: dow === 6,
        isSunday: dow === 0,
        isToday: dStr === todayDateStr,
        isSelected: dStr === selectedDateStr
      });
    }

    // 2. Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const dStr = `${viewYear}-${pad(viewMonth)}-${pad(day)}`;
      const solar = Solar.fromYmd(viewYear, viewMonth, day);
      const lunar = solar.getLunar();
      const dayZhi = lunar.getDayZhi();
      const dayGan = lunar.getDayGan();
      const canChi = `${GAN_VI[dayGan] || ''} ${ZHI_VI[dayZhi] || ''}`.trim();
      const tianShenType = lunar.getDayTianShenType();

      const dow = new Date(viewYear, viewMonth - 1, day).getDay();

      cells.push({
        solarDay: day,
        solarMonth: viewMonth,
        solarYear: viewYear,
        dateStr: dStr,
        isCurrentMonth: true,
        lunarDay: lunar.getDay(),
        lunarMonth: lunar.getMonth(),
        lunarDayText: lunar.getDay() === 1 ? `1/${lunar.getMonth()}` : `${lunar.getDay()}`,
        canChiDay: canChi,
        isHoangDao: tianShenType === '黄道',
        isHacDao: tianShenType === '黑道',
        isSaturday: dow === 6,
        isSunday: dow === 0,
        isToday: dStr === todayDateStr,
        isSelected: dStr === selectedDateStr
      });
    }

    // 3. Next month leading days to complete grid rows
    const totalCells = Math.ceil(cells.length / 7) * 7;
    const nextYear = viewMonth === 12 ? viewYear + 1 : viewYear;
    const nextMonth = viewMonth === 12 ? 1 : viewMonth + 1;
    let nDay = 1;

    while (cells.length < totalCells) {
      const dStr = `${nextYear}-${pad(nextMonth)}-${pad(nDay)}`;
      const solar = Solar.fromYmd(nextYear, nextMonth, nDay);
      const lunar = solar.getLunar();
      const dayZhi = lunar.getDayZhi();
      const dayGan = lunar.getDayGan();
      const canChi = `${GAN_VI[dayGan] || ''} ${ZHI_VI[dayZhi] || ''}`.trim();
      const tianShenType = lunar.getDayTianShenType();

      const dow = new Date(nextYear, nextMonth - 1, nDay).getDay();

      cells.push({
        solarDay: nDay,
        solarMonth: nextMonth,
        solarYear: nextYear,
        dateStr: dStr,
        isCurrentMonth: false,
        lunarDay: lunar.getDay(),
        lunarMonth: lunar.getMonth(),
        lunarDayText: lunar.getDay() === 1 ? `1/${lunar.getMonth()}` : `${lunar.getDay()}`,
        canChiDay: canChi,
        isHoangDao: tianShenType === '黄道',
        isHacDao: tianShenType === '黑道',
        isSaturday: dow === 6,
        isSunday: dow === 0,
        isToday: dStr === todayDateStr,
        isSelected: dStr === selectedDateStr
      });
      nDay++;
    }

    return cells;
  }, [viewYear, viewMonth, selectedDateStr]);

  // Can Chi info of the month
  const monthLunarInfo = useMemo(() => {
    try {
      const solar = Solar.fromYmd(viewYear, viewMonth, 15);
      const lunar = solar.getLunar();
      return {
        lunarMonth: lunar.getMonth(),
        yearGanZhi: `${GAN_VI[lunar.getYearGan()] || ''} ${ZHI_VI[lunar.getYearZhi()] || ''}`.trim(),
        monthGanZhi: `${GAN_VI[lunar.getMonthGan()] || ''} ${ZHI_VI[lunar.getMonthZhi()] || ''}`.trim()
      };
    } catch {
      return { lunarMonth: viewMonth, yearGanZhi: '', monthGanZhi: '' };
    }
  }, [viewYear, viewMonth]);

  return (
    <div className="bg-white border-2 border-emerald-600 rounded-sm p-3 sm:p-5 shadow-xs space-y-3 font-sans">
      
      {/* Month & Year Navigation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-emerald-600/40 gap-3">
        
        {/* Title & Lunar Info */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-sm bg-emerald-700 text-white flex items-center justify-center font-bold text-sm shadow-xs border border-emerald-800 shrink-0">
            历
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold font-serif text-[#1C1917] flex items-center gap-2">
              <span>BẢNG LỊCH ÂM DƯƠNG</span>
              <span className="text-emerald-700 font-sans text-sm sm:text-base font-semibold">
                Tháng {viewMonth} / {viewYear}
              </span>
            </h3>
            <div className="text-[11px] text-[#78350F] flex items-center gap-2 font-medium">
              <span>Năm {monthLunarInfo.yearGanZhi}</span>
              <span>•</span>
              <span>Tháng {monthLunarInfo.monthGanZhi} (Tháng {monthLunarInfo.lunarMonth} Âm lịch)</span>
            </div>
          </div>
        </div>

        {/* Month Selector Controls */}
        <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
          <button
            type="button"
            onClick={handleGoToday}
            className="px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300 rounded-xs cursor-pointer transition-colors"
          >
            Hôm nay
          </button>

          <button
            type="button"
            onClick={handlePrevMonth}
            className="w-7 h-7 flex items-center justify-center rounded-xs bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 cursor-pointer transition-colors"
            title="Tháng trước"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <select
            value={viewMonth}
            onChange={(e) => setViewMonth(parseInt(e.target.value, 10))}
            className="px-2 py-1 text-xs border border-emerald-600/60 rounded-xs bg-white text-stone-900 font-semibold cursor-pointer"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <option key={m} value={m}>Tháng {m}</option>
            ))}
          </select>

          <select
            value={viewYear}
            onChange={(e) => setViewYear(parseInt(e.target.value, 10))}
            className="px-2 py-1 text-xs border border-emerald-600/60 rounded-xs bg-white text-stone-900 font-semibold cursor-pointer"
          >
            {Array.from({ length: 25 }, (_, i) => 2020 + i).map((y) => (
              <option key={y} value={y}>Năm {y}</option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleNextMonth}
            className="w-7 h-7 flex items-center justify-center rounded-xs bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 cursor-pointer transition-colors"
            title="Tháng sau"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Legend Guide Bar */}
      <div className="flex flex-wrap items-center justify-between text-[11px] text-[#57534E] py-1 border-b border-emerald-600/30 gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block shadow-2xs" />
            <span className="font-semibold text-red-700">Ngày Hoàng Đạo (Cát)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600 inline-block shadow-2xs" />
            <span className="font-semibold text-purple-700">Ngày Hắc Đạo (Cẩn trọng)</span>
          </span>
        </div>
        <div className="text-[10px] text-[#78350F] italic">
          Bấm vào từng ô để xem chi tiết Trực, Sao, Giờ Hoàng Đạo & Hợp khắc
        </div>
      </div>

      {/* The 7-Column Monthly Calendar Grid (Thứ 2 -> Chủ Nhật) */}
      <div className="overflow-x-auto">
        <div className="min-w-[620px] border border-emerald-600 rounded-sm overflow-hidden bg-white">
          
          {/* Header Row: Days of Week */}
          <div className="grid grid-cols-7 border-b border-emerald-600 bg-emerald-50/70 text-center text-xs font-bold font-serif divide-x divide-emerald-600">
            <div className="py-2 text-[#1C1917]">Thứ 2</div>
            <div className="py-2 text-[#1C1917]">Thứ 3</div>
            <div className="py-2 text-[#1C1917]">Thứ 4</div>
            <div className="py-2 text-[#1C1917]">Thứ 5</div>
            <div className="py-2 text-[#1C1917]">Thứ 6</div>
            <div className="py-2 text-[#16a34a]">Thứ 7</div>
            <div className="py-2 text-[#ea580c]">Chủ Nhật</div>
          </div>

          {/* Calendar Body Rows */}
          <div className="grid grid-cols-7 divide-x divide-emerald-600 divide-y divide-emerald-600">
            {calendarCells.map((cell) => {
              const isSelected = cell.isSelected;
              const isToday = cell.isToday;
              const isCurrentMonth = cell.isCurrentMonth;

              // Color of the solar day number
              let solarDayColor = 'text-[#1C1917]';
              if (!isCurrentMonth) {
                solarDayColor = 'text-stone-300';
              } else if (cell.isSaturday) {
                solarDayColor = 'text-[#16a34a] font-bold';
              } else if (cell.isSunday) {
                solarDayColor = 'text-[#ea580c] font-bold';
              }

              // Selected style
              const selectedBg = isSelected 
                ? 'bg-emerald-100/90 border-2 border-emerald-600 z-10 font-bold shadow-xs' 
                : (isToday ? 'bg-amber-50/50' : 'bg-white');

              // Trailing empty cell styling like in image
              if (!isCurrentMonth && cell.solarDay === 1 && cell.isSunday) {
                return (
                  <div
                    key={cell.dateStr}
                    onClick={() => onSelectDate(cell.dateStr)}
                    className="min-h-[82px] sm:min-h-[96px] bg-[#48bb78] border border-emerald-600 transition-all cursor-pointer hover:opacity-90"
                    title={`Tháng sau: ${cell.dateStr}`}
                  />
                );
              }

              return (
                <div
                  key={cell.dateStr}
                  onClick={() => onSelectDate(cell.dateStr)}
                  className={`min-h-[82px] sm:min-h-[96px] p-1.5 sm:p-2.5 flex flex-col justify-between transition-all cursor-pointer hover:bg-emerald-50/40 relative select-none ${selectedBg} ${
                    !isCurrentMonth ? 'opacity-40 hover:opacity-80' : ''
                  }`}
                  title={`Dương lịch: ${cell.dateStr} | Âm lịch: ngày ${cell.lunarDay}/${cell.lunarMonth} (${cell.canChiDay})`}
                >
                  {/* Top Row: Solar Day Number (Left) & Hoàng Đạo/Hắc Đạo Dot (Right) */}
                  <div className="flex items-start justify-between w-full">
                    <span className={`text-base sm:text-lg font-bold leading-none ${solarDayColor}`}>
                      {cell.solarDay}
                    </span>

                    {/* Dot Indicator */}
                    <div className="pt-0.5">
                      {cell.isHoangDao && (
                        <span
                          className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-500 inline-block shadow-2xs"
                          title="Hoàng Đạo (Cát)"
                        />
                      )}
                      {cell.isHacDao && (
                        <span
                          className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-purple-600 inline-block shadow-2xs"
                          title="Hắc Đạo (Cẩn trọng)"
                        />
                      )}
                    </div>
                  </div>

                  {/* Center Row: Lunar Day */}
                  <div className="text-center my-1">
                    <span className={`text-xs sm:text-sm font-semibold block leading-tight ${
                      cell.lunarDay === 1
                        ? 'text-red-700 font-bold underline decoration-red-400'
                        : (cell.lunarDay === 15 ? 'text-amber-800 font-bold' : 'text-stone-700')
                    }`}>
                      {cell.lunarDayText}
                    </span>
                  </div>

                  {/* Bottom Row: Day Can Chi */}
                  <div className="text-center">
                    <span className="text-[10px] sm:text-[11px] text-stone-800 font-medium block truncate leading-tight">
                      {cell.canChiDay}
                    </span>
                  </div>

                  {/* Selected Indicator Badge on Today */}
                  {isToday && (
                    <div className="absolute bottom-1 right-1 pointer-events-none select-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
