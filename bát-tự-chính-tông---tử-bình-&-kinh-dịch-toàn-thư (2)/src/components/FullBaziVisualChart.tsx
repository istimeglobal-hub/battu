import React, { useRef, useState } from 'react';
import {
  Download, Printer, Copy, Check, Sparkles, Shield,
  Layers, Compass, Calendar, ChevronDown, ChevronUp, Star,
  AlertCircle, Brain, Briefcase, Coins, Heart, Activity,
  GraduationCap, Palette, Navigation, Hash, Eye, RefreshCw
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { render as renderBaziText } from '../engine/report.ts';
import { getElementColor } from '../utils/elementColor.ts';
import {
  WX_VI, GAN_VI, ZHI_VI, SHISHEN_VI, CS_VI, GAN_WX, GAN_YY, ZHI_CANG,
  getChangsheng, getShishen
} from '../engine/data.ts';
import { getYearGanzhi, getLiunianShishen, get12ThanSat, getThanSatType } from '../engine/liunian-helper.ts';
import {
  CanGraphic,
  ChiGraphic,
  CAN_SYMBOLS_DATA,
  CHI_SYMBOLS_DATA,
  BaziSymbolsModal,
  BaziPillarCell,
  CanChiCard
} from './BaziSymbolIcons.tsx';

// ── HELPER CHUYỂN ĐỔI CHỮ VIẾT TẮT CHO THẬP THẦN & TRƯỜNG SINH ──────
function getShortCS(csKeyOrVi: string): string {
  const vi = CS_VI[csKeyOrVi] || csKeyOrVi;
  if (vi === 'Đế Vượng') return 'Đ.Vượng';
  if (vi === 'Quan Đới') return 'Q.Đới';
  if (vi === 'Mộc Dục') return 'M.Dục';
  if (vi === 'Lâm Quan') return 'L.Quan';
  if (vi === 'Trường Sinh') return 'Tr.Sinh';
  return vi || '';
}

function getShortShishen(ssKeyOrVi: string): string {
  const vi = SHISHEN_VI[ssKeyOrVi] || ssKeyOrVi;
  if (vi === 'Chính Quan') return 'Ch.Quan';
  if (vi === 'Chính Ấn') return 'Ch.Ấn';
  if (vi === 'Thiên Ấn') return 'Th.Ấn';
  if (vi === 'Chính Tài') return 'Ch.Tài';
  if (vi === 'Thiên Tài') return 'Th.Tài';
  if (vi === 'Thương Quan') return 'Thương';
  return vi || '';
}

// ── TÍNH HUY HIỆU TƯƠNG TÁC THẦN SÁT (KV, Âm Dương, Học vấn, Cát tinh, Đào hoa) ──
function calculateChiBadges(
  zhi: string,
  zhiVi: string,
  riCan: string,
  nienChi: string,
  kongwangObj: any
): Array<'KV' | 'yinyang' | 'scholar' | 'star' | 'heart'> {
  const badges: Array<'KV' | 'yinyang' | 'scholar' | 'star' | 'heart'> = [];

  // 1. Không Vong (KV)
  if (kongwangObj) {
    const isKw = Object.values(kongwangObj).some((k: any) =>
      k && (k.kw1_vi === zhiVi || k.kw2_vi === zhiVi || k.kw1 === zhi || k.kw2 === zhi)
    );
    if (isKw) badges.push('KV');
  }

  // 2. Thiên Ất Quý Nhân (Star)
  const thienAtMap: Record<string, string[]> = {
    '甲': ['丑', '未'], '戊': ['丑', '未'], '庚': ['丑', '未'],
    '乙': ['子', '申'], '己': ['子', '申'],
    '丙': ['亥', '酉'], '丁': ['亥', '酉'],
    '辛': ['午', '寅'],
    '壬': ['巳', '卯'], '癸': ['巳', '卯']
  };
  if (thienAtMap[riCan]?.includes(zhi)) {
    badges.push('star');
  }

  // 3. Đào Hoa (Heart)
  const daoHoaMap: Record<string, string> = {
    '申': '酉', '子': '酉', '辰': '酉',
    '寅': '卯', '午': '卯', '戌': '卯',
    '巳': '午', '酉': '午', '丑': '午',
    '亥': '子', '卯': '子', '未': '子'
  };
  if (daoHoaMap[nienChi] === zhi) {
    badges.push('heart');
  }

  // 4. Văn Xương Quý Nhân (Scholar)
  const vanXuongMap: Record<string, string> = {
    '甲': '巳', '乙': '午', '丙': '申', '戊': '申',
    '丁': '酉', '己': '酉', '庚': '亥', '辛': '子',
    '壬': '寅', '癸': '卯'
  };
  if (vanXuongMap[riCan] === zhi || zhi === '辰' || zhi === '丑') {
    if (!badges.includes('scholar') && badges.length < 3) badges.push('scholar');
  }

  // 5. Thái Cực Quý Nhân (Yin-Yang)
  const thaiCucMap: Record<string, string[]> = {
    '甲': ['子', '午'], '乙': ['子', '午'],
    '丙': ['卯', '酉'], '丁': ['卯', '酉'],
    '戊': ['辰', '戌', '丑', '未'], '己': ['辰', '戌', '丑', '未'],
    '庚': ['寅', '亥'], '辛': ['寅', '亥'],
    '壬': ['巳', '申'], '癸': ['巳', '申']
  };
  if (thaiCucMap[riCan]?.includes(zhi) && badges.length < 3) {
    badges.push('yinyang');
  }

  return badges;
}

interface FullBaziVisualChartProps {
  chartResult: any;
  personInfo: {
    name: string;
    gender: 'Nam' | 'Nữ';
    solarDate: string;
    birthHour: number;
    birthMinute: number;
    country?: string;
    gmtOffset?: number;
    city?: string;
    placeOfBirth?: string;
  };
}

export const FullBaziVisualChart: React.FC<FullBaziVisualChartProps> = ({
  chartResult,
  personInfo
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [selectedDayunIdx, setSelectedDayunIdx] = useState<number | null>(0);
  const [activeAnalysisTab, setActiveAnalysisTab] = useState<'dimensions' | 'relationships' | 'advice' | 'shensha'>('dimensions');
  const [showSymbolsModal, setShowSymbolsModal] = useState(false);
  const [showSymbolsInline, setShowSymbolsInline] = useState(false);
  const [chartViewMode, setChartViewMode] = useState<'table' | 'cards'>('table');

  if (!chartResult) return null;

  const { sizhu, scores, strength, yongshen, geju, dayun, gender, dimensions: dims } = chartResult;
  const adv = chartResult.advanced || {};
  const kongwang = chartResult.kongwang || {};
  const riCan = strength.rizhu_can;
  const riWx = strength.rizhu_wx;

  // Format date as Ngày / Tháng / Năm
  const [yStr, mStr, dStr] = personInfo.solarDate.split('-');
  const displayDateVN = `${dStr}/${mStr}/${yStr}`;
  const countryName = personInfo.country || chartResult.country || 'Việt Nam';
  const cityName = personInfo.city || chartResult.city || '';
  const gmtVal = personInfo.gmtOffset ?? chartResult.gmtOffset ?? 7;
  const gmtDisplay = `GMT${gmtVal >= 0 ? '+' : ''}${gmtVal} (UTC${gmtVal >= 0 ? '+' : ''}${gmtVal})`;

  // Export to PNG image
  const handleDownloadImage = async () => {
    if (!chartRef.current) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(chartRef.current, {
        quality: 0.95,
        backgroundColor: '#FAF7F2',
        pixelRatio: 2
      });
      const link = document.createElement('a');
      link.download = `La_So_Bat_Tu_${personInfo.name.replace(/\s+/g, '_')}_${dStr}_${mStr}_${yStr}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error generating image:', err);
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyReportText = () => {
    const text = renderBaziText(chartResult);
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const pillars = ['year', 'month', 'day', 'hour'];
  const pillarLabels: Record<string, string> = {
    year: 'Trụ Năm (Niên)',
    month: 'Trụ Tháng (Nguyệt)',
    day: 'Trụ Ngày (Nhật Chủ)',
    hour: 'Trụ Giờ (Thời)'
  };

  const totalScore = (Object.values(scores) as number[]).reduce((a, b) => a + b, 0) || 1;

  const strengthLabels: Record<string, string> = {
    "身强": "THÂN VƯỢNG",
    "身弱": "THÂN NHƯỢC",
    "均衡": "TRUNG BÌNH (CÂN BẰNG)",
    "极弱-从格": "CỰC NHƯỢC → TÙNG CÁCH",
    "极旺-专旺": "CỰC VƯỢNG → CHUYÊN VƯỢNG"
  };

  return (
    <div className="space-y-6">
      
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white border border-[#E7DEC8] rounded-sm shadow-xs print:hidden">
        <div>
          <span className="text-xs font-bold text-[#78350F] uppercase tracking-wider block">
            LÁ SỐ BÁT TỰ & ĐẠI VẬN CHÍNH TÔNG
          </span>
          <span className="text-sm font-serif font-bold text-[#1C1917]">
            {personInfo.name} ({personInfo.gender === 'Nam' ? 'Nam Mệnh' : 'Nữ Mệnh'}) • Sinh: {displayDateVN} ({personInfo.birthHour}h{personInfo.birthMinute < 10 ? '0' : ''}{personInfo.birthMinute}) • {countryName} {cityName ? `(${cityName})` : ''} • {gmtDisplay}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowSymbolsModal(true)}
            className="px-3 py-1.5 text-xs border border-[#B45309] bg-[#FEF3C7] text-[#78350F] hover:bg-[#FDE68A] rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95 font-semibold"
            title="Tra cứu bảng 22 biểu tượng gốc (10 Thiên Can + 12 Địa Chi)"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
            <span>22 Biểu Tượng Can Chi</span>
          </button>

          <button
            onClick={handleCopyReportText}
            className="px-3 py-1.5 text-xs border border-[#D6CEBE] bg-[#FAF7F2] text-[#44403C] hover:text-[#1C1917] hover:border-[#B45309] rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
            title="Sao chép toàn bộ báo cáo chi tiết dạng văn bản chuẩn"
          >
            {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedText ? 'Đã sao chép text' : 'Chép Báo Cáo Text'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 text-xs border border-[#D6CEBE] bg-[#FAF7F2] text-[#44403C] hover:text-[#1C1917] hover:border-[#B45309] rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>In Ấn</span>
          </button>

          <button
            onClick={handleDownloadImage}
            disabled={isExporting}
            className="px-4 py-1.5 text-xs font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Đang tạo ảnh...' : 'Tải Ảnh Lá Số (PNG)'}</span>
          </button>
        </div>
      </div>

      {/* Printable / Exportable Visual Chart Canvas */}
      <div
        ref={chartRef}
        className="bg-[#FAF7F2] border-2 border-[#E7DEC8] p-5 sm:p-8 rounded-sm text-[#1C1917] space-y-6 shadow-sm relative overflow-hidden"
      >
        {/* Subtle Watermark */}
        <div className="absolute top-4 right-6 pointer-events-none select-none opacity-[0.03] text-9xl font-serif text-[#991B1B]">
          八字
        </div>

        {/* 1. Header Banner */}
        <div className="text-center pb-4 border-b-2 border-[#991B1B]/40 space-y-1 relative z-10">
          <div className="text-xs uppercase tracking-widest font-bold text-[#78350F]">
            TỬ BÌNH CHÍNH TÔNG • THIÊN VĂN LẬP SỐ
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1C1917]">
            LÁ SỐ BÁT TỰ TỨ TRỤ
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#44403C] pt-1">
            <span>Họ tên: <strong>{personInfo.name}</strong></span>
            <span>•</span>
            <span>Mệnh: <strong>{personInfo.gender === 'Nam' ? 'Nam Mệnh' : 'Nữ Mệnh'}</strong></span>
            <span>•</span>
            <span>Dương lịch: <strong>Ngày {dStr} tháng {mStr} năm {yStr} lúc {personInfo.birthHour}h{personInfo.birthMinute < 10 ? '0' : ''}{personInfo.birthMinute}</strong></span>
            <span>•</span>
            <span>Nơi sinh: <strong>{countryName} {cityName ? `(${cityName})` : ''}</strong></span>
            <span>•</span>
            <span>Múi giờ: <strong>{gmtDisplay}</strong></span>
            {adv.thai_nguyen && (
              <>
                <span>•</span>
                <span>Thai Nguyên: <strong className="text-[#991B1B]">{adv.thai_nguyen.gan_vi} {adv.thai_nguyen.zhi_vi}</strong></span>
              </>
            )}
            {adv.cung_menh && (
              <>
                <span>•</span>
                <span>Cung Mệnh: <strong className="text-[#991B1B]">{adv.cung_menh.gan_vi} {adv.cung_menh.zhi_vi}</strong></span>
              </>
            )}
          </div>
        </div>

        {/* 2. BẢNG TỨ TRỤ CHÍNH (Năm, Tháng, Ngày, Giờ) */}
        <div>
          <div className="text-xs uppercase tracking-wider font-bold text-[#78350F] mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#991B1B]" />
              <span>I. BẢNG TỨ TRỤ MỆNH BÀN (NĂM - THÁNG - NGÀY - GIỜ)</span>
            </span>
            <div className="flex items-center gap-2">
              {/* Toggle Chế Độ Hiển Thị: Bảng 6 Cột vs Thẻ Bài Can Chi Dân Gian */}
              <div className="inline-flex rounded-xs border border-stone-300 p-0.5 bg-stone-100 text-xs">
                <button
                  type="button"
                  onClick={() => setChartViewMode('table')}
                  className={`px-2 py-0.5 rounded-2xs text-[11px] font-semibold transition-all cursor-pointer ${
                    chartViewMode === 'table'
                      ? 'bg-white text-[#166534] shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                  title="Xem dạng bảng 6 cột Tử Bình chuẩn"
                >
                  📊 Bảng 6 Cột
                </button>
                <button
                  type="button"
                  onClick={() => setChartViewMode('cards')}
                  className={`px-2 py-0.5 rounded-2xs text-[11px] font-semibold transition-all cursor-pointer ${
                    chartViewMode === 'cards'
                      ? 'bg-[#166534] text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                  title="Xem dạng thẻ bài Can Chi minh họa dân gian (như ảnh mẫu)"
                >
                  🎴 Thẻ Bài Can Chi
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowSymbolsInline(!showSymbolsInline)}
                className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 rounded-xs text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors"
                title="Bật/tắt hiển thị bảng 22 biểu tượng ngay trên lá số"
              >
                <span>{showSymbolsInline ? '▲ Ẩn Biểu Tượng' : '▼ Hiện 22 Biểu Tượng'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowSymbolsModal(true)}
                className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 rounded-xs text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Xem Bảng 22 Biểu Tượng & Thẻ Bài</span>
              </button>
            </div>
          </div>

          {/* Bảng 22 Biểu Tượng Gốc Inline (nếu người dùng bật để hiển thị trực tiếp trên lá số và ảnh PNG) */}
          {showSymbolsInline && (
            <div className="mb-4 p-4 bg-white border border-[#E7DEC8] rounded-sm space-y-4 shadow-xs animate-in fade-in">
              <div className="text-center border-b border-[#E7DEC8]/60 pb-2">
                <span className="text-[11px] font-bold text-[#78350F] uppercase tracking-wider block">
                  BẢNG BIỂU TƯỢNG GỐC TRỌN BỘ (22 YẾU TỐ BÁT TỰ: 10 CAN + 12 CHI)
                </span>
                <span className="text-[11px] text-[#78716C]">
                  Biểu tượng gốc truyền thống tượng trưng cho các hiện tượng tự nhiên và 12 con giáp
                </span>
              </div>

              {/* 10 Can Grid */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-[#991B1B] block">
                  • 10 THIÊN CAN (HEAVENLY STEMS):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                  {['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'].map(c => {
                    const meta = CAN_SYMBOLS_DATA[c];
                    return (
                      <div key={c} className="p-2 border rounded-xs bg-[#FAF7F2]" style={{ borderColor: meta.borderColor }}>
                        <div className="font-bold text-[#1C1917]">{c} ({meta.code})</div>
                        <div className="text-[10px] font-semibold" style={{ color: meta.color }}>
                          {meta.element} • {meta.symbolName}
                        </div>
                        <div className="my-1 flex justify-center">
                          <CanGraphic can={c} size={36} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 12 Chi Grid */}
              <div className="space-y-1.5 pt-2 border-t border-[#E7DEC8]/60">
                <span className="text-[11px] font-bold text-[#B45309] block">
                  • 12 ĐỊA CHI (EARTHLY BRANCHES):
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs">
                  {['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'].map(ch => {
                    const meta = CHI_SYMBOLS_DATA[ch];
                    return (
                      <div key={ch} className="p-2 border rounded-xs bg-white" style={{ borderColor: meta.borderColor }}>
                        <div className="font-bold text-[#1C1917]">{ch} ({meta.code})</div>
                        <div className="text-[10px] font-semibold" style={{ color: meta.color }}>
                          {meta.symbolName}
                        </div>
                        <div className="my-1 flex justify-center">
                          <ChiGraphic chi={ch} size={36} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 8 Thẻ Bài Can Chi Mẫu như ảnh mẫu */}
              <div className="space-y-1.5 pt-2 border-t border-[#E7DEC8]/60">
                <span className="text-[11px] font-bold text-[#14532D] block">
                  • 8 THẺ BÀI CAN CHI MẪU (HỌA TIẾT DÂN GIAN ĐÔNG HỒ):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { can: 'Giáp', zhi: 'Thìn' },
                    { can: 'Ất', zhi: 'Tỵ' },
                    { can: 'Bính', zhi: 'Ngọ' },
                    { can: 'Nhâm', zhi: 'Dần' },
                    { can: 'Mậu', zhi: 'Tuất' },
                    { can: 'Kỷ', zhi: 'Hợi' },
                    { can: 'Canh', zhi: 'Tý' },
                    { can: 'Tân', zhi: 'Sửu' }
                  ].map((p, i) => (
                    <CanChiCard key={i} can={p.can} zhi={p.zhi} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BẢNG TỨ TRỤ MỆNH BÀN & THAI NGUYÊN CUNG MỆNH 6 CỘT CHUẨN */}
          {(() => {
            const mainColumns = [
              {
                id: 'thai_nguyen',
                title: 'Thai nguyên',
                subTitle: '',
                gan: adv.thai_nguyen?.gan || '壬',
                zhi: adv.thai_nguyen?.zhi || '午',
                ganVi: adv.thai_nguyen?.gan_vi || 'Nhâm',
                zhiVi: adv.thai_nguyen?.zhi_vi || 'Ngọ',
                isDayMaster: false
              },
              {
                id: 'cung_menh',
                title: 'Cung mệnh',
                subTitle: '',
                gan: adv.cung_menh?.gan || '壬',
                zhi: adv.cung_menh?.zhi || '辰',
                ganVi: adv.cung_menh?.gan_vi || 'Nhâm',
                zhiVi: adv.cung_menh?.zhi_vi || 'Thìn',
                isDayMaster: false
              },
              {
                id: 'hour',
                title: 'Giờ sinh',
                subTitle: `${personInfo.birthHour}:${personInfo.birthMinute < 10 ? '0' : ''}${personInfo.birthMinute}`,
                gan: sizhu.hour.gan,
                zhi: sizhu.hour.zhi,
                ganVi: GAN_VI[sizhu.hour.gan] || sizhu.hour.gan,
                zhiVi: ZHI_VI[sizhu.hour.zhi] || sizhu.hour.zhi,
                isDayMaster: false
              },
              {
                id: 'day',
                title: 'Ngày sinh',
                subTitle: dStr,
                gan: sizhu.day.gan,
                zhi: sizhu.day.zhi,
                ganVi: GAN_VI[sizhu.day.gan] || sizhu.day.gan,
                zhiVi: ZHI_VI[sizhu.day.zhi] || sizhu.day.zhi,
                isDayMaster: true
              },
              {
                id: 'month',
                title: 'Tháng sinh',
                subTitle: mStr,
                gan: sizhu.month.gan,
                zhi: sizhu.month.zhi,
                ganVi: GAN_VI[sizhu.month.gan] || sizhu.month.gan,
                zhiVi: ZHI_VI[sizhu.month.zhi] || sizhu.month.zhi,
                isDayMaster: false
              },
              {
                id: 'year',
                title: 'Năm sinh',
                subTitle: yStr,
                gan: sizhu.year.gan,
                zhi: sizhu.year.zhi,
                ganVi: GAN_VI[sizhu.year.gan] || sizhu.year.gan,
                zhiVi: ZHI_VI[sizhu.year.zhi] || sizhu.year.zhi,
                isDayMaster: false
              }
            ];

            if (chartViewMode === 'cards') {
              return (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {mainColumns.map((col) => {
                    const shishen = col.isDayMaster ? 'Nhật Chủ' : (SHISHEN_VI[getShishen(riCan, col.gan)] || getShishen(riCan, col.gan));
                    const cs = CS_VI[getChangsheng(riCan, col.zhi)] || getChangsheng(riCan, col.zhi);
                    return (
                      <CanChiCard
                        key={col.id}
                        can={col.ganVi}
                        zhi={col.zhiVi}
                        pillarTitle={col.title}
                        subTitle={col.subTitle}
                        isDayMaster={col.isDayMaster}
                        shishen={shishen}
                        changsheng={cs}
                      />
                    );
                  })}
                </div>
              );
            }

            return (
              <div className="overflow-x-auto border border-[#CBD5E1] rounded-sm shadow-xs bg-white">
                <table className="w-full min-w-[680px] border-collapse text-center">
                  {/* Header Banner Màu Xanh Lục Bảo (Emerald Jade) */}
                  <thead>
                    <tr className="bg-[#14532D] text-white divide-x divide-emerald-800">
                      {mainColumns.map((col) => (
                        <th
                          key={col.id}
                          className={`py-2 px-1 sm:px-2 text-center font-serif ${
                            col.isDayMaster ? 'bg-[#166534]' : ''
                          }`}
                          style={{ width: `${100 / 6}%` }}
                        >
                          <div className="text-xs sm:text-sm font-bold tracking-wide">
                            {col.title}
                          </div>
                          {col.subTitle && (
                            <div className="text-[11px] sm:text-xs font-normal text-emerald-100 mt-0.5">
                              {col.subTitle}
                            </div>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {/* HÀNG 1: THIÊN CAN (CÓ CHỮ HÁN CHÌM TRONG NỀN & ICON) */}
                    <tr className="divide-x divide-[#CBD5E1] border-b border-[#CBD5E1]">
                      {mainColumns.map((col) => {
                        const shishen = col.isDayMaster ? 'Nhật Chủ' : (SHISHEN_VI[getShishen(riCan, col.gan)] || getShishen(riCan, col.gan));
                        const canMeta = CAN_SYMBOLS_DATA[col.ganVi] || { code: col.gan, color: '#1C1917' };
                        return (
                          <td
                            key={col.id}
                            className={`p-0 align-top ${col.isDayMaster ? 'bg-[#DFF0D8]/75' : 'bg-white'}`}
                          >
                            <BaziPillarCell
                              type="can"
                              nameVi={col.ganVi}
                              chineseChar={canMeta.code || col.gan}
                              elementColor={canMeta.color}
                              sideLabel={shishen}
                              isDayMaster={col.isDayMaster}
                              size={52}
                              className="border-0 rounded-none shadow-none"
                            />
                          </td>
                        );
                      })}
                    </tr>

                    {/* HÀNG 2: ĐỊA CHI (CÓ CHỮ HÁN CHÌM, CON GIÁP & HUY HIỆU KV, ÂM DƯƠNG, HỌC VẤN, CÁT TINH, ĐÀO HOA) */}
                    <tr className="divide-x divide-[#CBD5E1] border-b border-[#CBD5E1]">
                      {mainColumns.map((col) => {
                        const cs = CS_VI[getChangsheng(riCan, col.zhi)] || getChangsheng(riCan, col.zhi);
                        const chiMeta = CHI_SYMBOLS_DATA[col.zhiVi] || { code: col.zhi, color: '#1C1917' };
                        const badges = calculateChiBadges(col.zhi, col.zhiVi, riCan, sizhu.year.zhi, kongwang);
                        return (
                          <td
                            key={col.id}
                            className={`p-0 align-top ${col.isDayMaster ? 'bg-[#DFF0D8]/75' : 'bg-white'}`}
                          >
                            <BaziPillarCell
                              type="chi"
                              nameVi={col.zhiVi}
                              chineseChar={chiMeta.code || col.zhi}
                              elementColor={chiMeta.color}
                              sideLabel={cs}
                              badges={badges}
                              isDayMaster={col.isDayMaster}
                              size={52}
                              className="border-0 rounded-none shadow-none"
                            />
                          </td>
                        );
                      })}
                    </tr>

                    {/* HÀNG 3: TÀNG CAN & THẬP THẦN (3 DÒNG: CAN TÀNG, NGŨ HÀNH ÂM DƯƠNG, THẬP THẦN) */}
                    <tr className="divide-x divide-[#CBD5E1]">
                      {mainColumns.map((col) => {
                        const cangList = ZHI_CANG[col.zhi] || [];
                        return (
                          <td
                            key={col.id}
                            className={`py-2.5 px-1 align-top text-center ${
                              col.isDayMaster ? 'bg-[#DFF0D8]/60' : 'bg-white'
                            }`}
                          >
                            <div className="flex justify-around items-center gap-0.5 sm:gap-1 text-[11px] leading-tight">
                              {cangList.map(([cangGan]: [string, number], idx: number) => {
                                const cVi = GAN_VI[cangGan] || cangGan;
                                const cWx = WX_VI[GAN_WX[cangGan]] || '';
                                const cYy = GAN_YY[cangGan] ? '+' : '-';
                                const cSs = getShortShishen(getShishen(riCan, cangGan));
                                return (
                                  <div key={idx} className="flex-1 space-y-1">
                                    <div className="font-bold text-[#1C1917] text-xs sm:text-sm">{cVi}</div>
                                    <div className="text-[10px] text-stone-500 font-medium">
                                      {cYy}{cWx}
                                    </div>
                                    <div className="text-[10px] text-[#78350F] font-semibold">
                                      {cSs}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            );
          })()}

          {/* 2. BẢNG 10 CHU KỲ ĐẠI VẬN CHI TIẾT (ĐẨY LÊN SÁT LÁ SỐ BÁT TỰ THEO YÊU CẦU) */}
          {dayun && dayun.length > 0 && (
            <div className="space-y-1.5 mt-2">
              <div className="flex items-center justify-between px-0.5">
                <span className="text-xs uppercase tracking-wider font-bold text-[#78350F] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>II. BẢNG 10 CHU KỲ ĐẠI VẬN (MỖI VẬN 10 NĂM)</span>
                </span>
                <span className="text-[11px] text-[#78716C] hidden sm:inline">
                  Click vào từng vận để xem lưu niên tương ứng
                </span>
              </div>

              {/* BẢNG ĐẠI VẬN: BIỂU TƯỢNG TO, HÌNH CON VẬT THẬT, CHỮ THẬP THẦN DƯỚI HÌNH */}
              <div className="overflow-x-auto border border-[#CBD5E1] rounded-sm shadow-xs bg-white">
                <div className="inline-flex min-w-full divide-x divide-[#CBD5E1]">
                  {dayun.map((dy: any, idx: number) => {
                    const isSelected = selectedDayunIdx === idx;
                    const dyCanVi = dy.gan_vi || GAN_VI[dy.gan];
                    const dyZhiVi = dy.zhi_vi || ZHI_VI[dy.zhi];
                    const dyCanMeta = CAN_SYMBOLS_DATA[dyCanVi] || { code: dy.gan, color: '#1C1917' };
                    const dyChiMeta = CHI_SYMBOLS_DATA[dyZhiVi] || { code: dy.zhi, color: '#1C1917' };
                    const shishenCan = SHISHEN_VI[getShishen(riCan, dy.gan)] || getShishen(riCan, dy.gan);
                    const csChi = CS_VI[getChangsheng(riCan, dy.zhi)] || getChangsheng(riCan, dy.zhi);
                    const badges = calculateChiBadges(dy.zhi, dyZhiVi, riCan, sizhu.year.zhi, kongwang);

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedDayunIdx(idx)}
                        className={`flex-1 min-w-[105px] sm:min-w-[115px] p-0 text-center transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'ring-2 ring-[#165B33] bg-emerald-50/20'
                            : 'hover:bg-stone-50'
                        }`}
                      >
                        {/* Top Cell: Can */}
                        <div className="w-full border-b border-[#CBD5E1]">
                          <BaziPillarCell
                            type="can"
                            nameVi={dyCanVi}
                            chineseChar={dyCanMeta.code || dy.gan}
                            elementColor={dyCanMeta.color}
                            sideLabel={shishenCan}
                            size={56}
                            className="border-0 rounded-none shadow-none"
                          />
                        </div>

                        {/* Bottom Cell: Chi */}
                        <div className="w-full border-b border-[#CBD5E1]">
                          <BaziPillarCell
                            type="chi"
                            nameVi={dyZhiVi}
                            chineseChar={dyChiMeta.code || dy.zhi}
                            elementColor={dyChiMeta.color}
                            sideLabel={csChi}
                            badges={badges}
                            size={56}
                            className="border-0 rounded-none shadow-none"
                          />
                        </div>

                        {/* Footer: Tuổi & Năm Vận */}
                        <div className="py-2 px-1 bg-[#FAF7F2] text-center w-full space-y-0.5">
                          <div className="text-xs font-bold text-[#14532D]">
                            {dy.age_start}–{dy.age_end}t
                          </div>
                          <div className="text-[10px] text-[#78716C] truncate px-1">
                            {dy.verdict.split('—')[0].trim()}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Không Vong Summary Strip (đặt ngay dưới Đại Vận gọn gàng) */}
          {kongwang && Object.keys(kongwang).length > 0 && (
            <div className="mt-2.5 p-2 bg-stone-50 border border-stone-200 rounded-sm text-xs text-[#57534E] flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#78350F] flex items-center gap-1">
                <span>🪬 Bảng Tra Không Vong (空亡):</span>
              </span>
              <div className="flex flex-wrap items-center gap-3 text-[11px]">
                {pillars.map(p => {
                  const kw = kongwang[p];
                  if (!kw) return null;
                  return (
                    <span key={p}>
                      {pillarLabels[p].split(' ')[0]}: <strong>{kw.kw1_vi}, {kw.kw2_vi}</strong>
                      {kw.hits && kw.hits.length > 0 && (
                        <span className="text-rose-700 font-bold"> [Bị Không Vong]</span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Selected Dayun Deep Interaction */}
        {dayun && dayun.length > 0 && selectedDayunIdx !== null && dayun[selectedDayunIdx] && (() => {
              const curDy = dayun[selectedDayunIdx];
              const bDate = chartResult.birth_date;
              const birthYear = bDate ? (bDate instanceof Date ? bDate.getFullYear() : bDate.year || parseInt(personInfo.solarDate.slice(0, 4), 10)) : parseInt(personInfo.solarDate.slice(0, 4), 10);
              const yStart = birthYear + (curDy.age_start || 0) - 1;
              const yEnd = birthYear + (curDy.age_end !== undefined ? curDy.age_end : (curDy.age_start || 0) + 9) - 1;
              const nienChi = sizhu.year.zhi;
              
              const liunianYears: any[] = [];
              for (let yr = yStart; yr <= yEnd; yr++) {
                const [lnGan, lnZhi] = getYearGanzhi(yr);
                const [ssGan, ssZhi] = getLiunianShishen(lnGan, lnZhi, riCan);
                const age = yr - birthYear + 1;
                const sao = get12ThanSat(nienChi, lnZhi);
                const kind = getThanSatType(sao);
                liunianYears.push({
                  year: yr,
                  age,
                  gan: GAN_VI[lnGan] || lnGan,
                  zhi: ZHI_VI[lnZhi] || lnZhi,
                  ssGan: SHISHEN_VI[ssGan] || ssGan,
                  ssZhi: SHISHEN_VI[ssZhi] || ssZhi,
                  sao,
                  kind
                });
              }

              return (
                <div className="p-3.5 bg-white border border-[#E7DEC8] rounded-sm text-xs space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between border-b border-[#E7DEC8]/60 pb-1.5 gap-2">
                    <span className="font-bold text-[#991B1B] font-serif text-sm">
                      Đại Vận {selectedDayunIdx + 1}: {curDy.gan_vi} {curDy.zhi_vi} ({curDy.age_start}–{curDy.age_end} tuổi • Năm {yStart}–{yEnd})
                    </span>
                    <span className="font-semibold text-[#78350F]">
                      {curDy.verdict}
                    </span>
                  </div>

                  {curDy.dominant_interaction?.note && (
                    <div className="text-[11px] text-[#44403C]">
                      • Hình thái chính: <strong>{curDy.dominant_interaction.note}</strong>
                    </div>
                  )}

                  {curDy.notes && curDy.notes.length > 0 && (
                    <div className="space-y-0.5 text-[#57534E] text-[11px]">
                      {curDy.notes.map((n: string, i: number) => (
                        <div key={i}>• {n}</div>
                      ))}
                    </div>
                  )}

                  {/* 10 năm lưu niên strip */}
                  <div className="pt-2 border-t border-[#E7DEC8]/60">
                    <span className="font-bold text-[#78350F] block mb-1.5">
                      Bảng 10 Năm Lưu Niên (kèm 12 Thần Sát Lưu Niên):
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {liunianYears.map((ln) => {
                        const isCat = ln.kind === 'cat';
                        const isHung = ln.kind === 'hung';
                        return (
                          <div
                            key={ln.year}
                            className={`p-2 rounded-xs border text-[11px] space-y-0.5 ${
                              isCat ? 'bg-emerald-50/50 border-emerald-200' : isHung ? 'bg-rose-50/50 border-rose-200' : 'bg-[#FAF7F2] border-[#E7DEC8]'
                            }`}
                          >
                            <div className="flex items-center justify-between font-bold text-[#1C1917]">
                              <span>{ln.year}</span>
                              <span className="text-[#78716C] font-normal">{ln.age}t</span>
                            </div>
                            <div className="font-serif font-bold text-[#991B1B]">
                              {ln.gan} {ln.zhi}
                            </div>
                            <div className="text-[10px] text-[#57534E] truncate">
                              {ln.ssGan} | {ln.ssZhi}
                            </div>
                            <div className={`text-[10px] font-medium pt-0.5 flex items-center gap-1 ${
                              isCat ? 'text-emerald-800' : isHung ? 'text-rose-800' : 'text-stone-600'
                            }`}>
                              <span>{isCat ? '⭐' : isHung ? '⚠' : '•'}</span>
                              <span className="truncate">{ln.sao}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}

        {/* 3. NGŨ HÀNH, CƯỜNG NHƯỢC & DỤNG HỶ KỴ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Ngũ hành & Cường nhược */}
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 space-y-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-2">
              <span className="font-serif font-bold text-sm text-[#1C1917] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#B45309]" />
                <span>III. ĐIỂM NGŨ HÀNH & CƯỜNG NHƯỢC</span>
              </span>
              <span className="px-2 py-0.5 rounded-xs font-bold text-xs bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                {strengthLabels[strength.strength] || strength.strength}
              </span>
            </div>

            {/* Ngũ hành score bars */}
            <div className="space-y-1.5">
              {Object.entries(scores).sort((a: any, b: any) => b[1] - a[1]).map(([wx, sc]) => {
                const numSc = sc as number;
                const pct = ((numSc / totalScore) * 100).toFixed(1);
                const elem = WX_VI[wx] || wx;
                const color = getElementColor(elem);
                return (
                  <div key={wx} className="text-xs space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#1C1917]">{elem} ({wx}):</span>
                      <span className="text-[#57534E] font-mono">{numSc.toFixed(2)} điểm ({pct}%)</span>
                    </div>
                    <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: color.hex }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chi tiết căn khí */}
            <div className="pt-2 border-t border-[#E7DEC8]/60 text-xs text-[#44403C] space-y-1">
              <div>• Nguyệt Lệnh: <strong>{ZHI_VI[strength.yuezhi]}</strong> ({WX_VI[strength.season_wx]} lệnh)</div>
              <div>• Nhật Chủ <strong>{GAN_VI[strength.rizhu_can]}</strong> ({WX_VI[strength.rizhu_wx]}): Trạng thái tháng <strong>{strength.month_state}</strong></div>
              <div>• Thông căn: <strong>{strength.has_gen ? '✓ CÓ căn' : '✗ KHÔNG có căn'}</strong> (Điểm căn: {strength.tong_gen_score})</div>
              <div>• Đồng đảng: <strong>{strength.tong_score}</strong> | Dị đảng: <strong>{strength.yi_score}</strong> (Tỷ lệ: {(strength.ratio * 100).toFixed(1)}%)</div>
            </div>
          </div>

          {/* Dụng Thần & Cách Cục */}
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 space-y-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-2">
              <span className="font-serif font-bold text-sm text-[#1C1917] flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#991B1B]" />
                <span>IV. DỤNG THẦN — HỶ KỴ & CÁCH CỤC</span>
              </span>
              <span className={`px-2 py-0.5 rounded-xs font-bold text-xs ${
                geju.cheng ? 'bg-emerald-50 text-emerald-800 border border-emerald-300' : 'bg-amber-50 text-amber-800 border border-amber-300'
              }`}>
                {geju.cheng ? '✓ THÀNH CÁCH' : '⚠ PHÁ CÁCH'}
              </span>
            </div>

            {/* Dụng - Hỷ - Kỵ */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-emerald-50/70 border border-emerald-300 rounded-sm">
                <span className="text-[10px] uppercase font-bold text-emerald-800 block">DỤNG THẦN:</span>
                <span className="text-base font-bold font-serif text-emerald-900 block mt-0.5">
                  Hành {yongshen.yongshen_vi}
                </span>
                <span className="text-[10px] text-emerald-700">({yongshen.method})</span>
              </div>

              <div className="p-2 bg-sky-50/70 border border-sky-300 rounded-sm">
                <span className="text-[10px] uppercase font-bold text-sky-800 block">HỶ THẦN:</span>
                <span className="text-base font-bold font-serif text-sky-900 block mt-0.5">
                  Hành {yongshen.xishen_vi}
                </span>
                <span className="text-[10px] text-sky-700">(Trợ lực Dụng Thần)</span>
              </div>

              <div className="p-2 bg-rose-50/70 border border-rose-300 rounded-sm">
                <span className="text-[10px] uppercase font-bold text-rose-800 block">KỴ THẦN:</span>
                <span className="text-base font-bold font-serif text-rose-900 block mt-0.5">
                  Hành {yongshen.jishen_vi}
                </span>
                <span className="text-[10px] text-rose-700">(Xung khắc bất lợi)</span>
              </div>

              <div className="p-2 bg-stone-100 border border-stone-300 rounded-sm">
                <span className="text-[10px] uppercase font-bold text-stone-700 block">CỪU THẦN:</span>
                <span className="text-base font-bold font-serif text-stone-900 block mt-0.5">
                  Hành {yongshen.choushen_vi}
                </span>
                <span className="text-[10px] text-stone-600">(Sinh Kỵ khắc Dụng)</span>
              </div>
            </div>

            {/* Cách Cục & Điều Hậu */}
            <div className="pt-2 border-t border-[#E7DEC8]/60 text-xs text-[#44403C] space-y-1">
              <div>• Cách Cục Chính: <strong className="text-[#991B1B]">{geju.geju_vi}</strong></div>
              {geju.po_reason && (
                <div className="text-[11px] text-[#78350F] italic">• {geju.po_reason}</div>
              )}
              {yongshen.tiaohou && yongshen.tiaohou.length > 0 && (
                <div>• Điều Hậu (Cùng Thông Bảo Giám): <strong>{yongshen.tiaohou.map((g: string) => GAN_VI[g] || g).join(' → ')}</strong></div>
              )}
              {adv.special_geju?.name && adv.special_geju.name !== 'Thông thường' && (
                <div>• Cách Cục Đặc Biệt: <strong className="text-amber-800">{adv.special_geju.name}</strong></div>
              )}
            </div>
          </div>
        </div>

        {/* 4. 6 CHIỀU PHÂN TÍCH CHUYÊN SÂU TỬ BÌNH (TÍNH CÁCH, SỰ NGHIỆP, TÀI LỘC, HÔN NHÂN, SỨC KHỎE, HỌC VẤN) */}
        {dims && (
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 sm:p-5 space-y-3.5 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-2">
              <span className="font-serif font-bold text-sm sm:text-base text-[#1C1917] flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-[#991B1B]" />
                <span>V. 6 CHIỀU PHÂN TÍCH BẢN MỆNH TOÀN DIỆN</span>
              </span>
              <span className="text-xs text-[#78350F] font-semibold hidden sm:inline">
                Tính Cách • Sự Nghiệp • Tài Lộc • Hôn Nhân • Sức Khỏe • Học Vấn
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
              
              {/* 1. Tính Cách */}
              <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-2">
                <div className="font-serif font-bold text-[#991B1B] flex items-center gap-1.5 pb-1 border-b border-[#E7DEC8]/60">
                  <Brain className="w-3.5 h-3.5" />
                  <span>1. Tính Cách & Phong Thái</span>
                </div>
                <div className="space-y-1 text-[#44403C] text-[11px] leading-relaxed">
                  {dims.character && dims.character.length > 0 ? (
                    dims.character.map((c: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-1">
                        <span className="text-[#991B1B] shrink-0">•</span>
                        <span>{c}</span>
                      </div>
                    ))
                  ) : (
                    <div>Đang cập nhật phân tích tính cách...</div>
                  )}
                </div>
              </div>

              {/* 2. Sự Nghiệp */}
              <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-2">
                <div className="font-serif font-bold text-[#B45309] flex items-center gap-1.5 pb-1 border-b border-[#E7DEC8]/60">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>2. Sự Nghiệp & Công Danh</span>
                </div>
                <div className="space-y-1 text-[#44403C] text-[11px] leading-relaxed">
                  {dims.career && dims.career.length > 0 ? (
                    dims.career.map((c: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-1">
                        <span className="text-[#B45309] shrink-0">•</span>
                        <span>{c}</span>
                      </div>
                    ))
                  ) : (
                    <div>Đang cập nhật phân tích sự nghiệp...</div>
                  )}
                </div>
              </div>

              {/* 3. Tài Lộc */}
              <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-2">
                <div className="font-serif font-bold text-[#059669] flex items-center gap-1.5 pb-1 border-b border-[#E7DEC8]/60">
                  <Coins className="w-3.5 h-3.5" />
                  <span>3. Tài Lộc & Tiền Tài</span>
                </div>
                <div className="space-y-1 text-[#44403C] text-[11px] leading-relaxed">
                  {dims.wealth && dims.wealth.length > 0 ? (
                    dims.wealth.map((c: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-1">
                        <span className="text-[#059669] shrink-0">•</span>
                        <span>{c}</span>
                      </div>
                    ))
                  ) : (
                    <div>Đang cập nhật phân tích tài lộc...</div>
                  )}
                </div>
              </div>

              {/* 4. Hôn Nhân */}
              <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-2">
                <div className="font-serif font-bold text-[#E11D48] flex items-center gap-1.5 pb-1 border-b border-[#E7DEC8]/60">
                  <Heart className="w-3.5 h-3.5" />
                  <span>4. Hôn Nhân & Gia Đạo</span>
                </div>
                <div className="space-y-1 text-[#44403C] text-[11px] leading-relaxed">
                  {dims.marriage && dims.marriage.length > 0 ? (
                    dims.marriage.map((c: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-1">
                        <span className="text-[#E11D48] shrink-0">•</span>
                        <span>{c}</span>
                      </div>
                    ))
                  ) : (
                    <div>Đang cập nhật phân tích hôn nhân...</div>
                  )}
                </div>
              </div>

              {/* 5. Sức Khỏe */}
              <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-2">
                <div className="font-serif font-bold text-[#2563EB] flex items-center gap-1.5 pb-1 border-b border-[#E7DEC8]/60">
                  <Activity className="w-3.5 h-3.5" />
                  <span>5. Sức Khỏe & Ngũ Tạng</span>
                </div>
                <div className="space-y-1 text-[#44403C] text-[11px] leading-relaxed">
                  {dims.health && dims.health.length > 0 ? (
                    dims.health.map((c: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-1">
                        <span className="text-[#2563EB] shrink-0">•</span>
                        <span>{c}</span>
                      </div>
                    ))
                  ) : (
                    <div>Đang cập nhật phân tích sức khỏe...</div>
                  )}
                </div>
              </div>

              {/* 6. Học Vấn / Năng Khiếu */}
              <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-2">
                <div className="font-serif font-bold text-[#7C3AED] flex items-center gap-1.5 pb-1 border-b border-[#E7DEC8]/60">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>6. Học Vấn & Năng Khiếu</span>
                </div>
                <div className="space-y-1 text-[#44403C] text-[11px] leading-relaxed">
                  {dims.study && dims.study.length > 0 ? (
                    dims.study.map((c: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-1">
                        <span className="text-[#7C3AED] shrink-0">•</span>
                        <span>{c}</span>
                      </div>
                    ))
                  ) : (
                    <div>Đang cập nhật phân tích học vấn...</div>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 5. QUAN HỆ HỢP - XUNG - HÌNH - HẠI & PHONG THỦY CẢI MỆNH */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          
          {/* Quan hệ Hợp - Xung - Hình - Hại */}
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 space-y-2.5 shadow-xs">
            <span className="font-serif font-bold text-sm text-[#1C1917] flex items-center justify-between border-b border-[#E7DEC8] pb-1.5">
              <span>VI. TƯƠNG TÁC HỢP — XUNG — HÌNH — HẠI</span>
              <span className="text-[11px] font-normal text-[#78350F]">Tác động cục diện</span>
            </span>

            {adv.relationships_advanced ? (
              <div className="space-y-2">
                {Object.entries({
                  career: 'Sự nghiệp & Công việc',
                  wealth: 'Tài lộc & Tiền bạc',
                  marriage: 'Hôn nhân & Gia đình',
                  health: 'Sức khỏe & Bình an'
                }).map(([key, label]) => {
                  const items = adv.relationships_advanced[key];
                  if (!items || !items.length) return null;
                  return (
                    <div key={key} className="p-2 bg-[#FAF7F2] rounded-xs border border-[#E7DEC8]/70 text-[11px]">
                      <span className="font-bold text-[#78350F] block mb-0.5">• Tác động {label}:</span>
                      {items.map((it: string, idx: number) => (
                        <div key={idx} className="text-[#44403C] pl-2">{it}</div>
                      ))}
                    </div>
                  );
                })}

                {adv.relationships && adv.relationships.length > 0 && (
                  <div className="pt-1.5 border-t border-[#E7DEC8]/60 text-[#57534E] text-[11px] space-y-0.5">
                    <span className="font-semibold text-[#1C1917] block">Chi tiết các thế can chi:</span>
                    {adv.relationships.map((r: string, i: number) => (
                      <div key={i}>• {r}</div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs text-[#78716C]">Không có xung khắc bất lợi nghiêm trọng.</div>
            )}
          </div>

          {/* Lời khuyên Phong thủy & Dụng Thần */}
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 space-y-2.5 shadow-xs">
            <span className="font-serif font-bold text-sm text-[#1C1917] border-b border-[#E7DEC8] pb-1.5 flex items-center justify-between">
              <span>VII. PHONG THỦY CẢI MỆNH & LỜI KHUYÊN</span>
              <span className="text-[11px] font-normal text-[#059669]">Trợ Dụng Thần</span>
            </span>

            {adv.advice && (
              <div className="space-y-2 text-[11px]">
                <div className="p-2 bg-emerald-50/50 border border-emerald-200 rounded-xs flex items-center justify-between">
                  <span className="font-bold text-emerald-900 flex items-center gap-1">
                    <Palette className="w-3.5 h-3.5" />
                    <span>Màu sắc trợ mệnh:</span>
                  </span>
                  <span className="font-semibold text-emerald-800">{adv.advice.color || 'Màu hợp Dụng thần'}</span>
                </div>

                <div className="p-2 bg-sky-50/50 border border-sky-200 rounded-xs flex items-center justify-between">
                  <span className="font-bold text-sky-900 flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Phương hướng đại cát:</span>
                  </span>
                  <span className="font-semibold text-sky-800">{adv.advice.direction || 'Hướng Dụng thần'}</span>
                </div>

                {adv.advice.lucky_numbers && adv.advice.lucky_numbers.length > 0 && (
                  <div className="p-2 bg-amber-50/50 border border-amber-200 rounded-xs flex items-center justify-between">
                    <span className="font-bold text-amber-900 flex items-center gap-1">
                      <Hash className="w-3.5 h-3.5" />
                      <span>Con số may mắn:</span>
                    </span>
                    <span className="font-semibold text-amber-800">{adv.advice.lucky_numbers.join(', ')}</span>
                  </div>
                )}

                {adv.career_suggestions && adv.career_suggestions.length > 0 && (
                  <div className="pt-2 border-t border-[#E7DEC8]/60">
                    <span className="font-bold text-[#78350F] block mb-1">🎯 Nhóm ngành nghề tối ưu:</span>
                    <div className="space-y-0.5 text-[#44403C]">
                      {adv.career_suggestions.map((c: string, idx: number) => (
                        <div key={idx}>• {c}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 7. THẦN SÁT 26+ SAO & PHÂN TÍCH TÀI KHỐ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          
          {/* Thần Sát (26+ Sao) */}
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 space-y-2.5 shadow-xs">
            <span className="font-serif font-bold text-sm text-[#1C1917] flex items-center justify-between border-b border-[#E7DEC8] pb-1.5">
              <span>VIII. THẦN SÁT BẢN MỆNH</span>
              <span className="text-[11px] font-normal text-[#78350F]">
                {adv.shensha_extended?.total || 0} thần sát xuất hiện
              </span>
            </span>

            {adv.shensha_extended?.cat && adv.shensha_extended.cat.length > 0 && (
              <div>
                <span className="font-bold text-emerald-800 block mb-1">⭐ Cát Tinh:</span>
                <div className="flex flex-wrap gap-1.5">
                  {adv.shensha_extended.cat.map((s: string, i: number) => (
                    <span key={i} className="px-2 py-0.5 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xs text-[11px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {adv.shensha_extended?.hung && adv.shensha_extended.hung.length > 0 && (
              <div className="pt-1">
                <span className="font-bold text-rose-800 block mb-1">⚠ Hung Tinh:</span>
                <div className="flex flex-wrap gap-1.5">
                  {adv.shensha_extended.hung.map((s: string, i: number) => (
                    <span key={i} className="px-2 py-0.5 bg-rose-50 text-rose-900 border border-rose-200 rounded-xs text-[11px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {adv.shensha_extended?.details && adv.shensha_extended.details.length > 0 && (
              <div className="pt-2 border-t border-[#E7DEC8]/60 space-y-1 text-[#57534E] text-[11px] max-h-36 overflow-y-auto">
                {adv.shensha_extended.details.map((d: string, i: number) => (
                  <div key={i}>• {d}</div>
                ))}
              </div>
            )}
          </div>

          {/* Phân Tích Khố (Tài khố, Quan khố...) */}
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 space-y-2.5 shadow-xs">
            <span className="font-serif font-bold text-sm text-[#1C1917] border-b border-[#E7DEC8] pb-1.5 block">
              IX. PHÂN TÍCH KHỐ (TÀI KHỐ MỞ / ĐÓNG)
            </span>

            {adv.storage && Object.keys(adv.storage).length > 0 ? (
              <div className="space-y-2">
                {Object.entries(adv.storage).map(([key, info]: [string, any]) => {
                  const label = info.label || key;
                  const isOpen = info.open;
                  const isPresent = info.present;

                  return (
                    <div key={key} className="p-2 bg-[#FAF7F2] rounded-sm border border-[#E7DEC8]/80 text-[11px]">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold text-[#1C1917]">{label}:</span>
                        <span className={`px-1.5 py-0.2 rounded-xs font-semibold text-[10px] ${
                          isOpen
                            ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                            : isPresent
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-stone-200 text-stone-700'
                        }`}>
                          {isOpen ? 'ĐÃ MỞ' : isPresent ? 'CÓ KHỐ (ĐÓNG)' : 'KHÔNG CÓ TRONG TRỤ'}
                        </span>
                      </div>
                      <div className="text-[#57534E] leading-normal">{info.note}</div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-xs text-[#78716C]">Không có dữ liệu khố.</div>
            )}
          </div>
        </div>

        {/* 8. Footer Disclaimers in Image */}
        <div className="pt-4 border-t border-[#E7DEC8] text-center text-[10px] text-[#78716C] italic leading-relaxed">
          Lá số Bát Tự được lập theo thuật toán thiên văn Tử Bình chính tông (lunar-javascript). Mang tính tham khảo học thuật mệnh lý phương Đông.
        </div>
      </div>

      {/* Modal Bảng 22 Biểu Tượng Gốc (10 Can + 12 Chi) */}
      <BaziSymbolsModal
        isOpen={showSymbolsModal}
        onClose={() => setShowSymbolsModal(false)}
      />
    </div>
  );
};
