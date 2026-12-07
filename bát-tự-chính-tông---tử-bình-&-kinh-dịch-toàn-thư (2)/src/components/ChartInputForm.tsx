import React, { useState } from 'react';
import { Profile } from '../types/bazi.ts';
import { BirthTimePicker, BirthTimeData } from './BirthTimePicker.tsx';
import { Sparkles, Calendar, Clock, User, Compass, HelpCircle, Users } from 'lucide-react';

export interface FormSubmitPayload {
  feature: string;
  chartAData: {
    fullName: string;
    gender: 'Nam' | 'Nữ';
    birthDate: string;
    birthHour: number;
    birthMinute: number;
    placeOfBirth: string;
    country: string;
    gmtOffset: number;
    city?: string;
  };
  chartBData?: {
    fullName: string;
    gender: 'Nam' | 'Nữ';
    birthDate: string;
    birthHour: number;
    birthMinute: number;
    placeOfBirth: string;
    country: string;
    gmtOffset: number;
    city?: string;
  };
  extraParams: Record<string, any>;
}

interface ChartInputFormProps {
  feature: string;
  profiles: Profile[];
  selectedProfileA: Profile | null;
  selectedProfileB: Profile | null;
  onSelectProfileA: (p: Profile) => void;
  onSelectProfileB: (p: Profile) => void;
  onSubmit: (payload: FormSubmitPayload) => void;
  isLoading: boolean;
}

export const ChartInputForm: React.FC<ChartInputFormProps> = ({
  feature,
  profiles,
  selectedProfileA,
  selectedProfileB,
  onSelectProfileA,
  onSelectProfileB,
  onSubmit,
  isLoading
}) => {
  // Parse initial date A
  const initialDatePartsA = (selectedProfileA?.birthDate || '1990-05-15').split('-').map(Number);

  // Person A
  const [nameA, setNameA] = useState(selectedProfileA?.name || 'Nguyễn Văn An');
  const [genderA, setGenderA] = useState<'Nam' | 'Nữ'>(selectedProfileA?.gender || 'Nam');
  const [birthTimeA, setBirthTimeA] = useState<BirthTimeData>({
    year: initialDatePartsA[0] || 1990,
    month: initialDatePartsA[1] || 5,
    day: initialDatePartsA[2] || 15,
    hour: selectedProfileA?.birthHour ?? 9,
    minute: selectedProfileA?.birthMinute ?? 30,
    country: selectedProfileA?.country || 'Việt Nam',
    gmtOffset: selectedProfileA?.gmtOffset ?? 7,
    city: selectedProfileA?.birthPlace || 'Hà Nội'
  });

  // Parse initial date B
  const initialDatePartsB = (selectedProfileB?.birthDate || '1993-08-20').split('-').map(Number);

  // Person B (for couple or boss/staff)
  const [nameB, setNameB] = useState(selectedProfileB?.name || 'Trần Thị Mai');
  const [genderB, setGenderB] = useState<'Nam' | 'Nữ'>(selectedProfileB?.gender || 'Nữ');
  const [birthTimeB, setBirthTimeB] = useState<BirthTimeData>({
    year: initialDatePartsB[0] || 1993,
    month: initialDatePartsB[1] || 8,
    day: initialDatePartsB[2] || 20,
    hour: selectedProfileB?.birthHour ?? 14,
    minute: selectedProfileB?.birthMinute ?? 15,
    country: selectedProfileB?.country || 'Việt Nam',
    gmtOffset: selectedProfileB?.gmtOffset ?? 7,
    city: selectedProfileB?.birthPlace || 'TP. Hồ Chí Minh'
  });

  // Specific extra params
  const [targetDate, setTargetDate] = useState('2026-10-15');
  const [targetYear, setTargetYear] = useState<number>(2026);
  const [businessType, setBusinessType] = useState('Kinh doanh ẩm thực, quán cà phê');
  const [houseDirection, setHouseDirection] = useState('Đông Nam');
  const [userQuestion, setUserQuestion] = useState('');
  const [currentIndustry, setCurrentIndustry] = useState('Công nghệ thông tin');
  const [roleTitle, setRoleTitle] = useState('Trưởng nhóm kinh doanh');

  const needsTwoCharts = feature === 'couple' || feature === 'boss_staff';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const dateAStr = `${birthTimeA.year}-${String(birthTimeA.month).padStart(2, '0')}-${String(birthTimeA.day).padStart(2, '0')}`;
    const placeAStr = `${birthTimeA.city || birthTimeA.country} (${birthTimeA.country}, GMT${birthTimeA.gmtOffset >= 0 ? '+' : ''}${birthTimeA.gmtOffset})`;

    let dateBStr = '';
    let placeBStr = '';
    if (needsTwoCharts) {
      dateBStr = `${birthTimeB.year}-${String(birthTimeB.month).padStart(2, '0')}-${String(birthTimeB.day).padStart(2, '0')}`;
      placeBStr = `${birthTimeB.city || birthTimeB.country} (${birthTimeB.country}, GMT${birthTimeB.gmtOffset >= 0 ? '+' : ''}${birthTimeB.gmtOffset})`;
    }

    const payload: FormSubmitPayload = {
      feature,
      chartAData: {
        fullName: nameA.trim() || 'Đương số',
        gender: genderA,
        birthDate: dateAStr,
        birthHour: birthTimeA.hour,
        birthMinute: birthTimeA.minute,
        placeOfBirth: placeAStr,
        country: birthTimeA.country,
        gmtOffset: birthTimeA.gmtOffset,
        city: birthTimeA.city
      },
      chartBData: needsTwoCharts ? {
        fullName: nameB.trim() || 'Người phối ngẫu / Cộng sự',
        gender: genderB,
        birthDate: dateBStr,
        birthHour: birthTimeB.hour,
        birthMinute: birthTimeB.minute,
        placeOfBirth: placeBStr,
        country: birthTimeB.country,
        gmtOffset: birthTimeB.gmtOffset,
        city: birthTimeB.city
      } : undefined,
      extraParams: {
        targetDate,
        targetYear,
        businessType,
        houseDirection,
        userQuestion,
        currentIndustry,
        currentRole: roleTitle,
        expectedDate: targetDate,
        yearPillar: 'Bính Ngọ 2026',
        currentLuck: 'Đại vận Can Chi hiện tại'
      }
    };
    onSubmit(payload);
  };

  const handleApplyProfileA = (profileId: string) => {
    const p = profiles.find(x => x.id === profileId);
    if (p) {
      onSelectProfileA(p);
      setNameA(p.name);
      setGenderA(p.gender);
      const parts = p.birthDate.split('-').map(Number);
      setBirthTimeA({
        year: parts[0] || 1990,
        month: parts[1] || 1,
        day: parts[2] || 1,
        hour: p.birthHour,
        minute: p.birthMinute,
        country: p.country || 'Việt Nam',
        gmtOffset: p.gmtOffset ?? 7,
        city: p.birthPlace
      });
    }
  };

  const handleApplyProfileB = (profileId: string) => {
    const p = profiles.find(x => x.id === profileId);
    if (p) {
      onSelectProfileB(p);
      setNameB(p.name);
      setGenderB(p.gender);
      const parts = p.birthDate.split('-').map(Number);
      setBirthTimeB({
        year: parts[0] || 1993,
        month: parts[1] || 1,
        day: parts[2] || 1,
        hour: p.birthHour,
        minute: p.birthMinute,
        country: p.country || 'Việt Nam',
        gmtOffset: p.gmtOffset ?? 7,
        city: p.birthPlace
      });
    }
  };

  const houseDirections = [
    'Đông Nam', 'Nam', 'Đông', 'Bắc',
    'Tây Nam', 'Tây Bắc', 'Tây', 'Đông Bắc'
  ];

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#E7DEC8] rounded-sm p-4 sm:p-6 shadow-sm space-y-5">
      
      {/* Profile Quick Select Bar */}
      {profiles.length > 0 && (
        <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-[#78350F]">
            <Users className="w-4 h-4" />
            <span>Chọn Nhanh Từ Hồ Sơ Đã Lưu:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              onChange={(e) => handleApplyProfileA(e.target.value)}
              className="px-2.5 py-1.5 border border-[#D6CEBE] rounded-sm bg-white text-xs text-[#1C1917]"
              defaultValue=""
            >
              <option value="" disabled>-- Chọn lá số 1 ({needsTwoCharts ? (feature === 'couple' ? 'Chồng' : 'Ông chủ') : 'Chính'}) --</option>
              {profiles.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.gender} - {p.birthDate.slice(0, 4)})</option>
              ))}
            </select>
            {needsTwoCharts && (
              <select
                onChange={(e) => handleApplyProfileB(e.target.value)}
                className="px-2.5 py-1.5 border border-[#D6CEBE] rounded-sm bg-white text-xs text-[#1C1917]"
                defaultValue=""
              >
                <option value="" disabled>-- Chọn lá số 2 ({feature === 'couple' ? 'Vợ' : 'Nhân viên'}) --</option>
                {profiles.map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.gender} - {p.birthDate.slice(0, 4)})</option>
                ))}
              </select>
            )}
          </div>
        </div>
      )}

      {/* Grid: Person 1 (and Person 2 if needed) */}
      <div className={`grid grid-cols-1 ${needsTwoCharts ? 'lg:grid-cols-2' : ''} gap-6`}>
        
        {/* Person 1 Box */}
        <div className="space-y-4 p-4 bg-[#FCFAF6] border border-[#E7DEC8] rounded-sm">
          <div className="font-serif font-bold text-base text-[#991B1B] border-b border-[#E7DEC8] pb-2 flex items-center justify-between">
            <span>
              {needsTwoCharts ? (feature === 'couple' ? '1. Thông Tin Lá Số Chồng' : '1. Thông Tin Ông Chủ / Lãnh Đạo') : 'Thông Tin Đương Số'}
            </span>
            <span className="text-xs font-sans font-normal text-[#78350F]">Chính chủ</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">Họ & Tên:</label>
              <input
                type="text"
                required
                value={nameA}
                onChange={(e) => setNameA(e.target.value)}
                placeholder="Ví dụ: Nguyễn Văn An"
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#991B1B] bg-white font-medium"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">Giới Tính:</label>
              <select
                value={genderA}
                onChange={(e) => setGenderA(e.target.value as 'Nam' | 'Nữ')}
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#991B1B] bg-white font-medium"
              >
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
          </div>

          {/* New Interactive Ngày / Tháng / Năm, Giờ sinh & Quốc gia Múi giờ */}
          <BirthTimePicker
            data={birthTimeA}
            onChange={setBirthTimeA}
            accentColor="#991B1B"
          />
        </div>

        {/* Person 2 Box (Only if 2 charts needed) */}
        {needsTwoCharts && (
          <div className="space-y-4 p-4 bg-[#FCFAF6] border border-[#E7DEC8] rounded-sm">
            <div className="font-serif font-bold text-base text-[#B45309] border-b border-[#E7DEC8] pb-2 flex items-center justify-between">
              <span>
                {feature === 'couple' ? '2. Thông Tin Lá Số Vợ' : '2. Thông Tin Nhân Viên / Cộng Sự'}
              </span>
              <span className="text-xs font-sans font-normal text-[#78350F]">Phối ngẫu / Đối tác</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#78350F] block mb-1">Họ & Tên:</label>
                <input
                  type="text"
                  required
                  value={nameB}
                  onChange={(e) => setNameB(e.target.value)}
                  placeholder="Ví dụ: Trần Thị Mai"
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#B45309] bg-white font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#78350F] block mb-1">Giới Tính:</label>
                <select
                  value={genderB}
                  onChange={(e) => setGenderB(e.target.value as 'Nam' | 'Nữ')}
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#B45309] bg-white font-medium"
                >
                  <option value="Nữ">Nữ</option>
                  <option value="Nam">Nam</option>
                </select>
              </div>
            </div>

            <BirthTimePicker
              data={birthTimeB}
              onChange={setBirthTimeB}
              accentColor="#B45309"
            />
          </div>
        )}
      </div>

      {/* Dynamic Extra Options for Specific Feature */}
      <div className="space-y-4 pt-2 border-t border-[#E7DEC8]/80">
        
        {/* Feature: Xem Bát Tự theo năm (Lưu Niên) */}
        {feature === 'year_fortune' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Chọn Năm Muốn Xem Vận Trình (Lưu Niên):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1950"
                  max="2060"
                  required
                  value={targetYear}
                  onChange={(e) => setTargetYear(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white font-bold text-[#991B1B]"
                />
              </div>
              <div className="flex items-center gap-1.5 mt-2 overflow-x-auto text-[11px]">
                <span className="text-[#78716C] shrink-0">Gợi ý năm:</span>
                {[2025, 2026, 2027, 2028, 2029].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setTargetYear(yr)}
                    className={`px-2 py-0.5 rounded-xs border cursor-pointer ${
                      targetYear === yr
                        ? 'bg-[#991B1B] text-white border-[#991B1B] font-bold'
                        : 'bg-[#FAF7F2] text-[#44403C] border-[#D6CEBE] hover:border-[#B45309]'
                    }`}
                  >
                    Năm {yr}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Trọng Tâm Bạn Quan Tâm Nhất Trong Năm:
              </label>
              <input
                type="text"
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                placeholder="Ví dụ: Tài chính kinh doanh, thăng tiến công danh, hay hôn nhân..."
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              />
            </div>
          </div>
        )}

        {/* Feature 4: Chọn giờ sinh con */}
        {feature === 'child_birth' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Ngày Dự Sinh (Dương Lịch):
              </label>
              <input
                type="date"
                required
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              />
            </div>
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-sm text-xs text-rose-800 flex items-center">
              Lưu ý: Hệ thống sẽ tự động đối chiếu các khung giờ Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi trong ngày dự sinh.
            </div>
          </div>
        )}

        {/* Feature 5: Chọn giờ khai trương */}
        {feature === 'grand_opening_hour' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Ngày Dự Định Khai Trương (Dương Lịch):
              </label>
              <input
                type="date"
                required
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Mảng / Ngành Nghề Kinh Doanh:
              </label>
              <input
                type="text"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                placeholder="Nhà hàng, thời trang, bất động sản..."
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              />
            </div>
          </div>
        )}

        {/* Feature 8: Hướng nhà */}
        {feature === 'house_direction' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Hướng Nhà Hiện Tại Hoặc Định Mua/Thuê:
              </label>
              <select
                value={houseDirection}
                onChange={(e) => setHouseDirection(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              >
                {houseDirections.map((dir) => (
                  <option key={dir} value={dir}>{dir}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Hiện Trạng Nhà / Kinh Doanh (Tùy Chọn):
              </label>
              <input
                type="text"
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                placeholder="Ví dụ: Nhà mặt phố kinh doanh, đang có cửa phụ..."
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              />
            </div>
          </div>
        )}

        {/* Feature 9: Nghề nghiệp */}
        {feature === 'career' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Công Việc / Ngành Nghề Hiện Tại:
              </label>
              <input
                type="text"
                value={currentIndustry}
                onChange={(e) => setCurrentIndustry(e.target.value)}
                placeholder="Lập trình viên, ngân hàng, tự doanh..."
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Mong Muốn Định Hướng Thêm:
              </label>
              <input
                type="text"
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                placeholder="Nên làm thuê hay tự mở công ty?..."
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              />
            </div>
          </div>
        )}

        {/* Feature 10: Sếp & Nhân viên */}
        {feature === 'boss_staff' && (
          <div>
            <label className="text-xs font-bold text-[#78350F] block mb-1">
              Vị Trí Dự Kiến Giao Cho Nhân Viên:
            </label>
            <input
              type="text"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="Trưởng phòng kinh doanh, kế toán trưởng, trợ lý..."
              className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
            />
          </div>
        )}

        {/* Feature 11: Xem Nơi Giữ Tiền (Tài Khố) */}
        {feature === 'wealth_vault' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Lĩnh Vực Tích Lũy / Làm Ăn Trọng Tâm:
              </label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              >
                <option value="Bất động sản & Đất đai">Bất động sản & Đất đai (Thổ tích lũy)</option>
                <option value="Kinh doanh buôn bán & Doanh nghiệp">Kinh doanh thương mại & Bán lẻ</option>
                <option value="Tài chính, chứng khoán & Vàng">Chứng khoán, tài chính & tích trữ vàng</option>
                <option value="Sản xuất, gia công & Công nghệ">Sản xuất, công nghệ & dịch vụ</option>
                <option value="Thu nhập chuyên môn & Quản lý cấp cao">Tích lũy từ thu nhập chuyên môn & quản lý</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-[#78350F] block mb-1">
                Kỳ Vọng / Kế Hoạch Tài Chính Lớn:
              </label>
              <input
                type="text"
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                placeholder="Ví dụ: Dự định mua thêm đất, đầu tư chứng khoán..."
                className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
              />
            </div>
          </div>
        )}

        {/* Common optional question box */}
        {!['child_birth', 'house_direction', 'career', 'wealth_vault'].includes(feature) && (
          <div>
            <label className="text-xs font-bold text-[#78350F] block mb-1">
              Câu Hỏi Chi Tiết Thêm (Tùy Chọn):
            </label>
            <input
              type="text"
              value={userQuestion}
              onChange={(e) => setUserQuestion(e.target.value)}
              placeholder="Ví dụ: Dự định trong 3 năm tới?..."
              className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-sm bg-white"
            />
          </div>
        )}
      </div>

      {/* Submit Action */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto px-7 py-3 text-sm font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{isLoading ? 'Đang Lập Lá Số & Đại Vận...' : 'Lập Lá Số Bát Tự & Đại Vận'}</span>
        </button>
      </div>
    </form>
  );
};
