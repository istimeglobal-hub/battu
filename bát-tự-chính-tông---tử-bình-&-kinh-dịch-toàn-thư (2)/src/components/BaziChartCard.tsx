import React, { useState } from 'react';
import { BaziChart, Pillar } from '../types/bazi.ts';
import { getElementColor } from '../utils/elementColor.ts';
import { ChevronDown, ChevronUp, Copy, Check, Sparkles } from 'lucide-react';

interface BaziChartCardProps {
  chart: BaziChart;
  label?: string;
  isCompactDefault?: boolean;
}

export const BaziChartCard: React.FC<BaziChartCardProps> = ({
  chart,
  label = 'Lá Số Bát Tự',
  isCompactDefault = false
}) => {
  const [isExpanded, setIsExpanded] = useState(!isCompactDefault);
  const [copied, setCopied] = useState(false);

  const copyChartJson = () => {
    navigator.clipboard.writeText(JSON.stringify(chart, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderPillarColumn = (p: Pillar, title: string, isDayMaster = false) => {
    const stemColor = getElementColor(p.stemElement);
    const branchColor = getElementColor(p.branchElement);
    const naYinColor = getElementColor(p.naYinElement);

    return (
      <div className={`flex flex-col border border-[#E7DEC8] bg-[#FCFAF6] rounded-sm text-center overflow-hidden transition-all ${isDayMaster ? 'ring-2 ring-[#991B1B] shadow-sm' : ''}`}>
        {/* Header */}
        <div className={`py-1.5 px-2 text-xs font-semibold uppercase tracking-wider border-b border-[#E7DEC8] ${isDayMaster ? 'bg-[#991B1B] text-white' : 'bg-[#F2ECE1] text-[#44403C]'}`}>
          {title} {isDayMaster && '★ (Nhật Chủ)'}
        </div>

        {/* Stem God (Thập thần Can) */}
        <div className="py-1 text-[11px] text-[#78350F] font-medium border-b border-[#E7DEC8]/60 bg-[#FAF7F2]">
          {p.stemGod}
        </div>

        {/* Thiên Can */}
        <div className={`py-3 px-1 border-b border-[#E7DEC8] ${stemColor.bg}`}>
          <div className={`text-2xl font-bold font-serif ${stemColor.text}`}>
            {p.stem}
          </div>
          <div className="text-[11px] font-medium text-[#57534E] mt-0.5">
            {p.stemElement}
          </div>
        </div>

        {/* Địa Chi */}
        <div className={`py-3 px-1 border-b border-[#E7DEC8] ${branchColor.bg}`}>
          <div className={`text-2xl font-bold font-serif ${branchColor.text}`}>
            {p.branch}
          </div>
          <div className="text-[11px] font-medium text-[#57534E] mt-0.5">
            {p.branchElement}
          </div>
        </div>

        {/* Tàng Can */}
        <div className="p-2 border-b border-[#E7DEC8]/60 text-left bg-white text-[11px] flex-1">
          <div className="text-[10px] uppercase font-bold text-[#78716C] mb-1">Tàng:</div>
          <div className="space-y-1">
            {p.hiddenStems.map((h, idx) => (
              <div key={idx} className="flex items-center justify-between text-[#292524]">
                <span className="font-semibold">{h.stem} ({h.element})</span>
                <span className="text-[10px] text-[#78350F]">{h.god}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Nạp Âm & Vòng Tràng Sinh */}
        <div className="p-1.5 bg-[#FAF7F2] text-[10px] border-t border-[#E7DEC8]/40 space-y-0.5">
          <div className={`font-medium ${naYinColor.text}`}>
            {p.naYin}
          </div>
          <div className="text-[#78716C]">
            Tràng Sinh: {p.phase12 || 'Lâm Quan'}
          </div>
        </div>
      </div>
    );
  };

  const usefulGodColor = getElementColor(chart.usefulGod);
  const favorableGodColor = getElementColor(chart.favorableGod);
  const unfavorableGodColor = getElementColor(chart.unfavorableGod);

  return (
    <div className="bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm p-4 sm:p-5 text-[#1C1917] shadow-sm">
      {/* Header Summary Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E7DEC8]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#991B1B]"></span>
            <h3 className="font-serif text-lg font-bold text-[#1C1917]">
              {chart.fullName} • {chart.gender} ({label})
            </h3>
            <span className="text-xs text-[#78350F] font-medium px-2 py-0.5 bg-[#FEF3C7] rounded-sm border border-[#FDE68A]">
              {chart.strength}
            </span>
          </div>
          <div className="text-xs text-[#57534E] mt-1 flex flex-wrap items-center gap-x-2">
            <span>Dương lịch: {chart.solarDate} ({chart.birthHour}h{chart.birthMinute < 10 ? '0' : ''}{chart.birthMinute})</span>
            <span aria-hidden="true">•</span>
            <span>Âm lịch: {chart.lunarDate}</span>
            <span aria-hidden="true">•</span>
            <span>Mệnh Cung: {chart.guaMing} ({chart.guaGroup})</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={copyChartJson}
            className="px-2.5 py-1 text-xs border border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917] hover:border-[#B45309] rounded-sm transition-all flex items-center gap-1.5 cursor-pointer"
            title="Sao chép JSON lá số"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Đã chép' : 'Chép JSON'}</span>
          </button>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-2.5 py-1 text-xs border border-[#D6CEBE] bg-[#F2ECE1] text-[#44403C] hover:bg-[#E7DEC8] rounded-sm transition-all flex items-center gap-1 cursor-pointer"
          >
            <span>{isExpanded ? 'Thu gọn' : 'Xem 4 trụ & Đại vận'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Core Insights Ribbon (Always visible) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-3 border-b border-[#E7DEC8] text-xs">
        <div className="p-2 bg-white rounded-sm border border-[#E7DEC8]/80">
          <div className="text-[10px] text-[#78716C] uppercase font-bold">Nhật Chủ:</div>
          <div className="text-sm font-bold text-[#991B1B] font-serif mt-0.5">
            {chart.dayMaster} ({chart.dayMasterElement})
          </div>
        </div>

        <div className="p-2 bg-white rounded-sm border border-[#E7DEC8]/80">
          <div className="text-[10px] text-[#78716C] uppercase font-bold">Dụng Thần:</div>
          <div className={`text-sm font-bold font-serif mt-0.5 ${usefulGodColor.text}`}>
            Hành {chart.usefulGod}
          </div>
        </div>

        <div className="p-2 bg-white rounded-sm border border-[#E7DEC8]/80">
          <div className="text-[10px] text-[#78716C] uppercase font-bold">Hỷ Thần:</div>
          <div className={`text-sm font-bold font-serif mt-0.5 ${favorableGodColor.text}`}>
            Hành {chart.favorableGod}
          </div>
        </div>

        <div className="p-2 bg-white rounded-sm border border-[#E7DEC8]/80">
          <div className="text-[10px] text-[#78716C] uppercase font-bold">Kỵ Thần:</div>
          <div className={`text-sm font-bold font-serif mt-0.5 ${unfavorableGodColor.text}`}>
            Hành {chart.unfavorableGod}
          </div>
        </div>
      </div>

      {/* Expandable 4 Pillars and Luck Pillars */}
      {isExpanded && (
        <div className="mt-4 space-y-4">
          <div>
            <div className="text-xs uppercase tracking-wider font-bold text-[#57534E] mb-2 flex items-center justify-between">
              <span>Bảng Tứ Trụ (Năm - Tháng - Ngày - Giờ)</span>
              <span className="text-[11px] text-[#78350F] font-normal">Cốt cách Tử Bình chính tông</span>
            </div>
            
            {/* 4 Pillars Grid (Right to Left in East Asian tradition: Năm -> Tháng -> Ngày -> Giờ) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              {renderPillarColumn(chart.yearPillar, 'Trụ Năm')}
              {renderPillarColumn(chart.monthPillar, 'Trụ Tháng')}
              {renderPillarColumn(chart.dayPillar, 'Trụ Ngày', true)}
              {renderPillarColumn(chart.hourPillar, 'Trụ Giờ')}
            </div>
          </div>

          {/* 8 Luck Pillars (Bảng Đại Vận 10 Năm) */}
          {chart.luckPillars && chart.luckPillars.length > 0 && (
            <div className="pt-2 border-t border-[#E7DEC8]/80">
              <div className="text-xs uppercase tracking-wider font-bold text-[#57534E] mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
                <span>Bảng 8 Chu Kỳ Đại Vận (Mỗi vận 10 năm)</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-center text-xs">
                {chart.luckPillars.map((luck, idx) => {
                  const elemColor = getElementColor(luck.element);
                  return (
                    <div key={idx} className="p-1.5 bg-white border border-[#E7DEC8] rounded-sm hover:border-[#991B1B] transition-colors">
                      <div className="text-[10px] text-[#78716C]">{luck.ageStart} - {luck.ageEnd}t</div>
                      <div className={`font-bold font-serif text-sm my-0.5 ${elemColor.text}`}>
                        {luck.stem} {luck.branch}
                      </div>
                      <div className="text-[9px] text-[#78350F] truncate">{luck.stemGod}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Phong Thủy Bát Trạch & Thần Sát */}
          <div className="pt-2 border-t border-[#E7DEC8]/80 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-semibold text-[#1C1917]">4 Hướng Sinh Khí: </span>
              <span className="text-[#047857]">{chart.favorableDirections?.join(', ')}</span>
            </div>
            <div>
              <span className="font-semibold text-[#1C1917]">4 Hướng Cần Tránh: </span>
              <span className="text-[#B91C1C]">{chart.unfavorableDirections?.join(', ')}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
