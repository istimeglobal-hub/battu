import React from 'react';
import { Globe, Clock, Calendar, MapPin } from 'lucide-react';
import { COUNTRIES_TIMEZONES, GMT_OPTIONS } from '../utils/countryTimezones.ts';

export interface BirthTimeData {
  day: number;
  month: number;
  year: number;
  hour: number;
  minute: number;
  country: string;
  gmtOffset: number;
  city: string;
}

interface BirthTimePickerProps {
  label?: string;
  data: BirthTimeData;
  onChange: (newData: BirthTimeData) => void;
  accentColor?: string;
}

// 12 Can Chi Giờ trong ngày kèm Con Giáp biểu tượng
const HOURS_CHI = [
  { hour: 0, chi: 'Tý (Canh 3)', animal: 'Chuột', icon: '🐭', timeRange: '23:00 - 00:59' },
  { hour: 1, chi: 'Sửu (Canh 4)', animal: 'Trâu', icon: '🐂', timeRange: '01:00 - 02:59' },
  { hour: 2, chi: 'Sửu', animal: 'Trâu', icon: '🐂', timeRange: '01:00 - 02:59' },
  { hour: 3, chi: 'Dần (Canh 5)', animal: 'Hổ', icon: '🐯', timeRange: '03:00 - 04:59' },
  { hour: 4, chi: 'Dần', animal: 'Hổ', icon: '🐯', timeRange: '03:00 - 04:59' },
  { hour: 5, chi: 'Mão', animal: 'Mèo', icon: '🐱', timeRange: '05:00 - 06:59' },
  { hour: 6, chi: 'Mão', animal: 'Mèo', icon: '🐱', timeRange: '05:00 - 06:59' },
  { hour: 7, chi: 'Thìn', animal: 'Rồng', icon: '🐲', timeRange: '07:00 - 08:59' },
  { hour: 8, chi: 'Thìn', animal: 'Rồng', icon: '🐲', timeRange: '07:00 - 08:59' },
  { hour: 9, chi: 'Tỵ', animal: 'Rắn', icon: '🐍', timeRange: '09:00 - 10:59' },
  { hour: 10, chi: 'Tỵ', animal: 'Rắn', icon: '🐍', timeRange: '09:00 - 10:59' },
  { hour: 11, chi: 'Ngọ', animal: 'Ngựa', icon: '🐴', timeRange: '11:00 - 12:59' },
  { hour: 12, chi: 'Ngọ', animal: 'Ngựa', icon: '🐴', timeRange: '11:00 - 12:59' },
  { hour: 13, chi: 'Mùi', animal: 'Dê', icon: '🐐', timeRange: '13:00 - 14:59' },
  { hour: 14, chi: 'Mùi', animal: 'Dê', icon: '🐐', timeRange: '13:00 - 14:59' },
  { hour: 15, chi: 'Thân', animal: 'Khỉ', icon: '🐵', timeRange: '15:00 - 16:59' },
  { hour: 16, chi: 'Thân', animal: 'Khỉ', icon: '🐵', timeRange: '15:00 - 16:59' },
  { hour: 17, chi: 'Dậu', animal: 'Gà', icon: '🐓', timeRange: '17:00 - 18:59' },
  { hour: 18, chi: 'Dậu', animal: 'Gà', icon: '🐓', timeRange: '17:00 - 18:59' },
  { hour: 19, chi: 'Tuất (Canh 1)', animal: 'Chó', icon: '🐶', timeRange: '19:00 - 20:59' },
  { hour: 20, chi: 'Tuất', animal: 'Chó', icon: '🐶', timeRange: '19:00 - 20:59' },
  { hour: 21, chi: 'Hợi (Canh 2)', animal: 'Lợn', icon: '🐷', timeRange: '21:00 - 22:59' },
  { hour: 22, chi: 'Hợi', animal: 'Lợn', icon: '🐷', timeRange: '21:00 - 22:59' },
  { hour: 23, chi: 'Tý (Canh 3)', animal: 'Chuột', icon: '🐭', timeRange: '23:00 - 00:59' }
];

export const BirthTimePicker: React.FC<BirthTimePickerProps> = ({
  label,
  data,
  onChange,
  accentColor = '#991B1B'
}) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 115 }, (_, i) => currentYear - i); // From currentYear down to 1912
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  // Khi người dùng chọn quốc gia, tự động cập nhật múi giờ mặc định và tỉnh thành gợi ý
  const handleCountryChange = (cName: string) => {
    const found = COUNTRIES_TIMEZONES.find(c => c.country === cName);
    if (found) {
      onChange({
        ...data,
        country: found.country,
        gmtOffset: found.gmtOffset,
        city: found.defaultCity
      });
    } else {
      onChange({ ...data, country: cName });
    }
  };

  const currentHourMeta = HOURS_CHI.find(h => h.hour === data.hour) || HOURS_CHI[12];
  const gmtText = `GMT${data.gmtOffset >= 0 ? `+${data.gmtOffset}` : data.gmtOffset}`;

  return (
    <div className="space-y-4">
      {label && (
        <div className="text-xs font-bold text-[#78350F] uppercase tracking-wider flex items-center gap-1.5 pb-1 border-b border-[#E7DEC8]/60">
          <Calendar className="w-3.5 h-3.5 text-[#991B1B]" />
          <span>{label}</span>
        </div>
      )}

      {/* Row 1: NGÀY / THÁNG / NĂM (Đúng thứ tự chuẩn Ngày - Tháng - Năm của Việt Nam) */}
      <div className="p-3 bg-[#FFFBF5] border border-[#E7DEC8] rounded-sm space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-[#78350F] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#991B1B]" />
            <span>NGÀY / THÁNG / NĂM SINH (Dương Lịch):</span>
          </label>
          <span className="text-[10px] px-2 py-0.5 rounded-xs bg-[#FEF3C7] text-[#92400E] font-semibold">
            Định dạng: Ngày / Tháng / Năm
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {/* Cột 1: NGÀY */}
          <div>
            <span className="text-[11px] font-semibold text-[#57534E] block mb-1">
              1. Ngày (1 - 31):
            </span>
            <select
              value={data.day}
              onChange={(e) => onChange({ ...data, day: parseInt(e.target.value, 10) })}
              className="w-full px-2.5 py-2 text-sm font-semibold border border-[#D6CEBE] rounded-sm bg-white text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
            >
              {days.map(d => (
                <option key={d} value={d}>
                  Ngày {d < 10 ? `0${d}` : d}
                </option>
              ))}
            </select>
          </div>

          {/* Cột 2: THÁNG */}
          <div>
            <span className="text-[11px] font-semibold text-[#57534E] block mb-1">
              2. Tháng (1 - 12):
            </span>
            <select
              value={data.month}
              onChange={(e) => onChange({ ...data, month: parseInt(e.target.value, 10) })}
              className="w-full px-2.5 py-2 text-sm font-semibold border border-[#D6CEBE] rounded-sm bg-white text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
            >
              {months.map(m => (
                <option key={m} value={m}>
                  Tháng {m < 10 ? `0${m}` : m}
                </option>
              ))}
            </select>
          </div>

          {/* Cột 3: NĂM */}
          <div>
            <span className="text-[11px] font-semibold text-[#57534E] block mb-1">
              3. Năm sinh:
            </span>
            <select
              value={data.year}
              onChange={(e) => onChange({ ...data, year: parseInt(e.target.value, 10) })}
              className="w-full px-2.5 py-2 text-sm font-bold border border-[#D6CEBE] rounded-sm bg-white text-[#991B1B] focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
            >
              {years.map(y => (
                <option key={y} value={y}>
                  Năm {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Row 2: GIỜ SINH & PHÚT SINH (Kèm Can Chi Giờ) */}
      <div className="p-3 bg-[#FFFBF5] border border-[#E7DEC8] rounded-sm space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-[#78350F] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#B45309]" />
            <span>GIỜ SINH & PHÚT SINH (00:00 - 23:59):</span>
          </label>
          <span className="text-[10px] font-bold text-[#991B1B] bg-white px-2 py-0.5 border border-[#E7DEC8] rounded-xs flex items-center gap-1">
            <span>{currentHourMeta.icon}</span>
            <span>Giờ {currentHourMeta.chi} ({currentHourMeta.animal})</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <span className="text-[11px] font-semibold text-[#57534E] block mb-1">
              Giờ sinh (00h - 23h):
            </span>
            <select
              value={data.hour}
              onChange={(e) => onChange({ ...data, hour: parseInt(e.target.value, 10) })}
              className="w-full px-2.5 py-2 text-sm font-medium border border-[#D6CEBE] rounded-sm bg-white text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
            >
              {HOURS_CHI.map(h => (
                <option key={h.hour} value={h.hour}>
                  {h.icon} {h.hour < 10 ? `0${h.hour}` : h.hour}:00 — Giờ {h.chi} ({h.animal} • {h.timeRange})
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="text-[11px] font-semibold text-[#57534E] block mb-1">
              Phút sinh (00 - 59 phút):
            </span>
            <select
              value={data.minute}
              onChange={(e) => onChange({ ...data, minute: parseInt(e.target.value, 10) })}
              className="w-full px-2.5 py-2 text-sm font-medium border border-[#D6CEBE] rounded-sm bg-white text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
            >
              {minutes.map(m => (
                <option key={m} value={m}>
                  {m < 10 ? `0${m}` : m} phút
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Row 3: NƠI SINH / QUỐC GIA & MÚI GIỜ GMT / UTC QUỐC TẾ */}
      <div className="p-3 bg-white border border-[#E7DEC8] rounded-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-[#78350F] flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#059669]" />
            <span>NƠI SINH & MÚI GIỜ GMT / UTC:</span>
          </label>
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 border border-emerald-200 rounded-xs">
            {gmtText} (UTC{data.gmtOffset >= 0 ? `+${data.gmtOffset}` : data.gmtOffset})
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Quốc gia sinh */}
          <div>
            <span className="text-[11px] font-semibold text-[#57534E] block mb-1">
              Quốc gia nơi sinh:
            </span>
            <select
              value={data.country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full px-2.5 py-2 text-xs sm:text-sm border border-[#D6CEBE] rounded-sm bg-white font-medium text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
            >
              {COUNTRIES_TIMEZONES.map(c => (
                <option key={c.country} value={c.country}>
                  {c.flag} {c.label}
                </option>
              ))}
            </select>
            <div className="text-[10px] text-[#78716C] mt-1">
              * Tự động điều chỉnh múi giờ GMT chuẩn khi chọn quốc gia.
            </div>
          </div>

          {/* Múi giờ GMT / UTC */}
          <div>
            <span className="text-[11px] font-semibold text-[#57534E] block mb-1 flex items-center justify-between">
              <span>Múi Giờ GMT / UTC:</span>
              <span className="text-[#059669] font-bold text-[10px]">Tùy chọn tự do</span>
            </span>
            <select
              value={data.gmtOffset}
              onChange={(e) => onChange({ ...data, gmtOffset: parseFloat(e.target.value) })}
              className="w-full px-2.5 py-2 text-xs sm:text-sm border border-[#D6CEBE] rounded-sm bg-white font-medium text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
            >
              {GMT_OPTIONS.map(g => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
            <div className="text-[10px] text-[#78716C] mt-1">
              * Giúp xem chính xác cho Việt kiều và người sinh tại nước ngoài.
            </div>
          </div>
        </div>

        {/* Thành phố / Tỉnh thành cụ thể */}
        <div className="pt-2 border-t border-[#E7DEC8]/60">
          <span className="text-[11px] font-semibold text-[#57534E] block mb-1 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#78716C]" />
            <span>Tỉnh / Thành phố cụ thể (Tùy chọn ghi chú):</span>
          </span>
          <input
            type="text"
            value={data.city}
            onChange={(e) => onChange({ ...data, city: e.target.value })}
            placeholder="Ví dụ: Hà Nội, TP.HCM, Tokyo, California, Sydney, Paris, London..."
            className="w-full px-3 py-1.5 text-xs border border-[#D6CEBE] rounded-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
          />
        </div>
      </div>

      {/* Tóm tắt thời gian & địa điểm đã chọn */}
      <div className="p-2.5 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm text-xs text-[#44403C] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-[#991B1B]">Đã chọn:</span>
          <span>
            Ngày <strong>{data.day < 10 ? `0${data.day}` : data.day}/{data.month < 10 ? `0${data.month}` : data.month}/{data.year}</strong> lúc <strong>{data.hour < 10 ? `0${data.hour}` : data.hour}:{data.minute < 10 ? `0${data.minute}` : data.minute}</strong> (Giờ {currentHourMeta.chi})
          </span>
        </div>
        <div className="text-[#059669] font-medium text-[11px]">
          📍 {data.country} ({gmtText})
        </div>
      </div>
    </div>
  );
};
