import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { IntroBanner } from './components/IntroBanner.tsx';
import { ChartInputForm, FormSubmitPayload } from './components/ChartInputForm.tsx';
import { FullBaziVisualChart } from './components/FullBaziVisualChart.tsx';
import { InterpretationResultView } from './components/InterpretationResultView.tsx';
import { CalendarModule } from './components/CalendarModule.tsx';
import { IChingModule } from './components/IChingModule.tsx';
import { ApiStatusModal } from './components/ApiStatusModal.tsx';
import { ConsultationModal } from './components/ConsultationModal.tsx';
import { BaziSymbolsModal } from './components/BaziSymbolIcons.tsx';
import { CalligraphyWatermarkBackground } from './components/CalligraphyWatermarkBackground.tsx';
import { MobileBottomNav } from './components/MobileBottomNav.tsx';
import { analyzeBazi } from './engine/index.ts';
import { Profile } from './types/bazi.ts';
import { SupportedLang, getSavedLang } from './utils/i18n.ts';
import {
  Compass, Calendar, Coins, Users, Sparkles,
  Heart, Building, Clock, Briefcase, Award, TrendingUp, AlertTriangle,
  MessageSquare, RefreshCw
} from 'lucide-react';

const INITIAL_PROFILES: Profile[] = [
  {
    id: 'sample_1',
    name: 'Nguyễn Văn An',
    gender: 'Nam',
    birthDate: '1990-05-15',
    birthHour: 9,
    birthMinute: 30,
    country: 'Việt Nam',
    gmtOffset: 7,
    birthPlace: 'Hà Nội',
    notes: 'Bản thân (Chủ doanh nghiệp)',
    createdAt: Date.now() - 8000000
  },
  {
    id: 'sample_2',
    name: 'Trần Thị Mai',
    gender: 'Nữ',
    birthDate: '1993-08-20',
    birthHour: 14,
    birthMinute: 15,
    country: 'Việt Nam',
    gmtOffset: 7,
    birthPlace: 'TP. Hồ Chí Minh',
    notes: 'Vợ (Cộng sự kinh doanh)',
    createdAt: Date.now() - 5000000
  }
];

export const BAZI_FEATURES = [
  {
    id: 'lifetime',
    title: 'Bát Tự Trọn Đời (Đại Vận 10 Năm)',
    icon: Compass,
    shortDesc: 'Tổng quan mệnh cách, tính cách, tài lộc, sự nghiệp, gia đạo và chi tiết 8 chu kỳ đại vận 10 năm.',
    badge: 'Đại Vận 10 Năm'
  },
  {
    id: 'year_fortune',
    title: 'Xem Bát Tự Theo Năm (Lưu Niên)',
    icon: Calendar,
    shortDesc: 'Luận giải chi tiết vận trình Lưu niên từng năm: Tài lộc, sự nghiệp, tình duyên, sức khỏe và diễn biến 12 tháng.',
    badge: 'Lưu Niên Năm'
  },
  {
    id: 'couple',
    title: 'Vợ Chồng Hợp Khắc & Hóa Giải',
    icon: Heart,
    shortDesc: 'So sánh 2 lá số, cung phu thê, tương sinh hay cản trở và phương pháp hóa giải mâu thuẫn.',
    badge: 'So 2 Lá Số'
  },
  {
    id: 'child_birth',
    title: 'Chọn Giờ Sinh Cho Con',
    icon: Award,
    shortDesc: 'Xếp hạng top giờ sinh tốt trong ngày: Tài lộc, quyền quý, học vấn (kèm khuyến cáo y tế).',
    badge: 'Sinh Nở'
  },
  {
    id: 'grand_opening_hour',
    title: 'Chọn Giờ Khai Trương',
    icon: Clock,
    shortDesc: 'Chọn giờ vượng sinh Dụng thần gia chủ, tránh giờ xung sát hình hại.',
    badge: 'Khởi Sự'
  },
  {
    id: 'year_opening',
    title: 'Năm Nay Có Hợp Khai Trương?',
    icon: TrendingUp,
    shortDesc: 'So sánh Lưu niên với lá số, đánh giá thiên thời khởi nghiệp, các tháng tốt và giải pháp.',
    badge: 'Thiên Thời'
  },
  {
    id: 'love_marriage',
    title: 'Năm Nào Gặp Người Thương?',
    icon: Sparkles,
    shortDesc: 'Tìm năm xuất hiện sao Đào Hoa, Hồng Loan, Chính Quan, Thiên Tài trong 10 năm tới.',
    badge: 'Tình Duyên'
  },
  {
    id: 'house_direction',
    title: 'Hướng Nhà & Bát Trạch',
    icon: Building,
    shortDesc: 'Kết hợp Bát Trạch & Dụng thần: Chấm điểm hướng nhà, bố trí cửa, bếp, két tiền, giường ngủ.',
    badge: 'Gia Trạch'
  },
  {
    id: 'career',
    title: 'Định Hướng Nghề Nghiệp',
    icon: Briefcase,
    shortDesc: 'Khám phá ngũ hành Dụng thần, nên tự kinh doanh, làm quản lý hay làm chuyên môn.',
    badge: 'Công Danh'
  },
  {
    id: 'boss_staff',
    title: 'Nhân Viên & Sếp Hợp Tác',
    icon: Users,
    shortDesc: 'Xét xem nhân viên trợ mệnh hay hao tài, vị trí giao phó phù hợp.',
    badge: 'Quản Trị'
  },
  {
    id: 'wealth_vault',
    title: 'Xem Nơi Giữ Tiền (Tài Khố)',
    icon: Coins,
    shortDesc: 'Xác định Tài Khố (Thìn Tuất Sửu Mùi) theo Nhật Can, tra cứu năm mở kho tài phát đạt.',
    badge: 'Tài Khố'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'bazi' | 'calendar' | 'iching'>('bazi');
  const [activeFeature, setActiveFeature] = useState<string>('lifetime');
  const [mobileShowAllTopics, setMobileShowAllTopics] = useState(false);

  // Profiles
  const [profiles, setProfiles] = useState<Profile[]>(() => {
    try {
      const saved = localStorage.getItem('bazi_profiles');
      if (saved) {
        const parsed = JSON.parse(saved);
        const filtered = parsed.filter((p: Profile) => p.id !== 'sample_test');
        return filtered.length > 0 ? filtered : INITIAL_PROFILES;
      }
      return INITIAL_PROFILES;
    } catch {
      return INITIAL_PROFILES;
    }
  });

  const [selectedProfileA, setSelectedProfileA] = useState<Profile | null>(profiles[0] || null);
  const [selectedProfileB, setSelectedProfileB] = useState<Profile | null>(profiles[1] || null);

  // Calculated Bazi chart results - initially null until user submits form
  const [chartResultA, setChartResultA] = useState<any>(null);
  const [chartResultB, setChartResultB] = useState<any>(null);

  const [currentPersonInfo, setCurrentPersonInfo] = useState<{
    name: string;
    gender: 'Nam' | 'Nữ';
    solarDate: string;
    birthHour: number;
    birthMinute: number;
    country?: string;
    gmtOffset?: number;
    city?: string;
    placeOfBirth?: string;
  }>({
    name: '',
    gender: 'Nam',
    solarDate: '1990-05-15',
    birthHour: 9,
    birthMinute: 30,
    country: 'Việt Nam',
    gmtOffset: 7,
    city: 'Hà Nội',
    placeOfBirth: 'Hà Nội (Việt Nam, GMT+7)'
  });

  // State for interpretation
  const [interpretation, setInterpretation] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formVisible, setFormVisible] = useState(true);

  // Modals
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [isSymbolsModalOpen, setIsSymbolsModalOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState('Tư vấn Bát Tự & Hướng nghiệp');

  // Multi-Language State
  const [currentLang, setCurrentLang] = useState<SupportedLang>(() => getSavedLang());

  useEffect(() => {
    const handleLangChange = (e: any) => {
      if (e.detail) setCurrentLang(e.detail);
    };
    window.addEventListener('bazi_lang_changed', handleLangChange);
    return () => window.removeEventListener('bazi_lang_changed', handleLangChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('bazi_profiles', JSON.stringify(profiles));
    } catch (e) {
      console.error(e);
    }
  }, [profiles]);

  const handleSaveProfile = (newProfile: Profile) => {
    setProfiles(prev => [newProfile, ...prev]);
  };

  const handleDeleteProfile = (id: string) => {
    setProfiles(prev => prev.filter(p => p.id !== id));
  };

  const openConsultWithTopic = (topicName: string) => {
    setConsultTopic(topicName);
    setIsConsultModalOpen(true);
  };

  // Form Submission: Instant calculate Bát Tự & Đại Vận
  const handleFormSubmit = async (payload: FormSubmitPayload) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      // 1. Calculate Chart A instantly via JS engine (lunar-javascript)
      const [yA, mA, dA] = payload.chartAData.birthDate.split('-').map(Number);
      const isFemaleA = payload.chartAData.gender === 'Nữ';
      const baziResA = analyzeBazi(yA, mA, dA, payload.chartAData.birthHour, {
        female: isFemaleA,
        minute: payload.chartAData.birthMinute,
        country: payload.chartAData.country,
        gmtOffset: payload.chartAData.gmtOffset,
        city: payload.chartAData.city
      });
      setChartResultA(baziResA);

      setCurrentPersonInfo({
        name: payload.chartAData.fullName,
        gender: payload.chartAData.gender,
        solarDate: payload.chartAData.birthDate,
        birthHour: payload.chartAData.birthHour,
        birthMinute: payload.chartAData.birthMinute,
        country: payload.chartAData.country,
        gmtOffset: payload.chartAData.gmtOffset,
        city: payload.chartAData.city,
        placeOfBirth: payload.chartAData.placeOfBirth
      });

      // 2. Calculate Chart B if needed
      let baziResB: any = null;
      if (payload.chartBData) {
        const [yB, mB, dB] = payload.chartBData.birthDate.split('-').map(Number);
        const isFemaleB = payload.chartBData.gender === 'Nữ';
        baziResB = analyzeBazi(yB, mB, dB, payload.chartBData.birthHour, {
          female: isFemaleB,
          minute: payload.chartBData.birthMinute,
          country: payload.chartBData.country,
          gmtOffset: payload.chartBData.gmtOffset,
          city: payload.chartBData.city
        });
        setChartResultB(baziResB);
      } else {
        setChartResultB(null);
      }

      // Smooth scroll to chart view
      setTimeout(() => {
        const el = document.getElementById('bazi-chart-view');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Lỗi khi tính toán lá số');
    } finally {
      setIsLoading(false);
    }
  };

  const currentFeatureMeta = BAZI_FEATURES.find(f => f.id === activeFeature) || BAZI_FEATURES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917] selection:bg-[#B45309]/20 selection:text-[#78350F] relative">
      
      {/* Ancient Chinese Calligraphy & Seal Watermark Background */}
      <CalligraphyWatermarkBackground />

      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenStatusModal={() => setIsStatusModalOpen(true)}
        onOpenSymbolsModal={() => setIsSymbolsModalOpen(true)}
        currentLang={currentLang}
        onSelectLang={setCurrentLang}
      />

      {/* Main Content */}
      <main className={`flex-1 ${activeTab === 'calendar' ? 'max-w-[1440px]' : 'max-w-7xl'} w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-5 sm:space-y-8 relative z-10 pb-24 sm:pb-8`}>
        
        {/* TAB 1: BÁT TỰ 11 CHUYÊN ĐỀ */}
        {activeTab === 'bazi' && (
          <div className="space-y-5 sm:space-y-8">
            
            {/* 1. Intro Banner (Hiển thị đầy đủ như trước) */}
            <IntroBanner />

            {/* 2. Lưới 11 Chuyên Đề Tử Bình Ứng Dụng (Mobile-first) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-bold text-[#78350F] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#991B1B]" />
                  <span>11 CHUYÊN ĐỀ TỬ BÌNH ỨNG DỤNG</span>
                </span>
                <span className="text-xs text-[#57534E] hidden sm:inline">
                  Bấm vào từng chuyên đề để chuyển đổi chế độ xem
                </span>
                <button
                  type="button"
                  onClick={() => setMobileShowAllTopics(!mobileShowAllTopics)}
                  className="sm:hidden text-xs text-[#991B1B] font-semibold underline cursor-pointer"
                >
                  {mobileShowAllTopics ? 'Thu gọn ▲' : 'Xem cả 11 thẻ ▼'}
                </button>
              </div>

              {/* Mobile Horizontal Topics Carousel */}
              <div className="sm:hidden -mx-3.5 px-3.5 overflow-x-auto flex gap-2 pb-1.5 no-scrollbar scroll-smooth">
                {BAZI_FEATURES.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeFeature === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveFeature(item.id);
                        setErrorMessage(null);
                      }}
                      className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-sm border text-xs transition-all cursor-pointer select-none active:scale-95 ${
                        isActive
                          ? 'bg-[#991B1B] text-white border-[#7F1D1D] shadow-xs font-semibold'
                          : 'bg-white text-[#44403C] border-[#E7DEC8] hover:border-[#B45309]'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-200' : 'text-[#991B1B]'}`} />
                      <span className="whitespace-nowrap">{item.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Grid on Desktop, or when expanded on Mobile */}
              <div className={`${mobileShowAllTopics ? 'grid' : 'hidden sm:grid'} grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3`}>
                {BAZI_FEATURES.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeFeature === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveFeature(item.id);
                        setErrorMessage(null);
                        setMobileShowAllTopics(false);
                      }}
                      className={`p-3 sm:p-4 text-left rounded-sm border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between active:scale-[0.98] ${
                        isActive
                          ? 'bg-white border-[#991B1B] shadow-sm ring-1 ring-[#991B1B]'
                          : 'bg-[#FCFAF6] border-[#E7DEC8] hover:border-[#B45309] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className={`w-8 h-8 rounded-sm flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-[#991B1B] text-white' : 'bg-[#FAF7F2] text-[#991B1B] border border-[#E7DEC8]'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-xs font-semibold ${
                          isActive ? 'bg-[#991B1B]/10 text-[#991B1B]' : 'bg-[#E7DEC8]/60 text-[#57534E]'
                        }`}>
                          {item.badge}
                        </span>
                      </div>

                      <div className="mt-2.5">
                        <div className={`font-serif font-bold text-xs sm:text-sm leading-snug line-clamp-1 ${
                          isActive ? 'text-[#991B1B]' : 'text-[#1C1917]'
                        }`}>
                          {item.title}
                        </div>
                        <p className="text-[11px] text-[#57534E] line-clamp-2 mt-1 leading-normal">
                          {item.shortDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Thanh thông tin chuyên đề đang kích hoạt & nút thao tác */}
            <div className="p-3.5 sm:p-4 bg-[#F2ECE1]/60 border border-[#E7DEC8] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-[#991B1B] text-white flex items-center justify-center shrink-0 font-serif font-bold text-lg shadow-xs">
                  {currentFeatureMeta.title.slice(0, 1)}
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm sm:text-base text-[#1C1917]">
                    {currentFeatureMeta.title}
                  </h3>
                  <p className="text-xs text-[#57534E] line-clamp-1 sm:line-clamp-none">
                    {currentFeatureMeta.shortDesc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                <button
                  onClick={() => openConsultWithTopic(currentFeatureMeta.title)}
                  className="text-xs font-medium text-[#991B1B] hover:text-[#7F1D1D] flex items-center gap-1 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Tham vấn</span>
                </button>

                <button
                  onClick={() => setFormVisible(!formVisible)}
                  className="text-xs font-semibold text-[#78350F] hover:text-[#991B1B] underline cursor-pointer"
                >
                  {formVisible ? 'Ẩn Form' : 'Mở Form'}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-4 bg-rose-50 border border-rose-300 rounded-sm text-xs sm:text-sm text-rose-900 flex items-start gap-2 animate-in fade-in">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Lỗi: </span>
                  {errorMessage}
                </div>
              </div>
            )}

            {/* 4. Form Nhập Liệu */}
            {formVisible && (
              <ChartInputForm
                feature={activeFeature}
                profiles={profiles}
                selectedProfileA={selectedProfileA}
                selectedProfileB={selectedProfileB}
                onSelectProfileA={setSelectedProfileA}
                onSelectProfileB={setSelectedProfileB}
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
              />
            )}

            {/* 5. HIỂN THỊ LÁ SỐ BÁT TỰ & ĐẠI VẬN ĐẦY ĐỦ (Chỉ hiển thị khi người dùng nhập thông tin và lập lá số) */}
            {chartResultA && (
              <div id="bazi-chart-view" className="space-y-4 pt-2">
                <FullBaziVisualChart
                  chartResult={chartResultA}
                  personInfo={currentPersonInfo}
                />

                {/* Nếu có lá số thứ 2 (Vợ/Chồng hoặc Nhân viên) */}
                {chartResultB && (
                  <div className="pt-6 border-t border-[#E7DEC8]">
                    <div className="text-xs uppercase font-bold text-[#78350F] mb-3">
                      LÁ SỐ THỨ HAI ({activeFeature === 'couple' ? 'VỢ / PHỐI NGẪU' : 'NHÂN VIÊN / CỘNG SỰ'})
                    </div>
                    <FullBaziVisualChart
                      chartResult={chartResultB}
                      personInfo={{
                        name: 'Người phối ngẫu / Cộng sự',
                        gender: 'Nữ',
                        solarDate: '1993-08-20',
                        birthHour: 14,
                        birthMinute: 15
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            {/* 6. Results Card nếu có luận giải chi tiết */}
            {interpretation && (
              <InterpretationResultView
                feature={activeFeature}
                data={interpretation}
                title={currentFeatureMeta.title}
                onOpenConsult={() => openConsultWithTopic(currentFeatureMeta.title)}
              />
            )}

          </div>
        )}

        {/* TAB 2: NGỌC HẠP THÔNG THƯ (LỊCH VẠN NIÊN) */}
        {activeTab === 'calendar' && (
          <CalendarModule
            userBirthYearStemBranch={`${currentPersonInfo.name} - ${currentPersonInfo.solarDate.slice(0, 4)}`}
            onOpenConsult={() => openConsultWithTopic('Tư vấn chọn ngày giờ tốt')}
            currentLang={currentLang}
          />
        )}

        {/* TAB 3: GIEO QUẺ KINH DỊCH */}
        {activeTab === 'iching' && (
          <IChingModule
            onOpenConsult={() => openConsultWithTopic('Luận giải quẻ Chu Dịch')}
            currentLang={currentLang}
          />
        )}

      </main>

      {/* Floating Action Button */}
      <aside aria-label="Hỗ trợ nhanh" className="fixed bottom-20 sm:bottom-6 right-3.5 sm:right-6 z-30 print:hidden">
        <button
          onClick={() => openConsultWithTopic('Tham vấn Bát Tự & Mệnh lý')}
          className="bg-[#991B1B] hover:bg-[#7F1D1D] text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-lg flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 active:scale-95 border border-[#B91C1C]"
          title="Đăng ký tham vấn trực tiếp"
        >
          <MessageSquare className="w-5 h-5 text-amber-200" />
          <span className="text-xs font-semibold hidden sm:inline">Tham Vấn Chuyên Gia</span>
        </button>
      </aside>

      {/* Status Modal */}
      <ApiStatusModal
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
      />

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        defaultTopic={consultTopic}
      />

      {/* 22 Biểu Tượng Can Chi Modal */}
      <BaziSymbolsModal
        isOpen={isSymbolsModalOpen}
        onClose={() => setIsSymbolsModalOpen(false)}
      />

      {/* Mobile Fixed Bottom Navigation Bar */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLang={currentLang}
      />

      {/* Footer */}
      <footer className="mt-auto border-t border-[#E7DEC8] bg-[#FAF7F2]/90 backdrop-blur-xs py-8 text-center text-xs text-[#78716C] space-y-3 relative z-10 pb-20 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="font-serif font-bold text-sm text-[#1C1917]">
            BÁT TỰ CHÍNH TÔNG • TỬ BÌNH & KINH DỊCH TOÀN THƯ
          </div>
          <p className="max-w-3xl mx-auto text-[11px] text-[#57534E] leading-relaxed mt-1">
            Nền tảng mệnh lý phương Đông bảo tồn nguyên lý Tử Bình chính tông: Lấy Nhật Can làm chủ, Nguyệt Lệnh làm trọng tâm cân bằng ngũ hành, tính toán thiên văn chính xác qua lunar-javascript.
          </p>
        </div>
      </footer>
    </div>
  );
}
