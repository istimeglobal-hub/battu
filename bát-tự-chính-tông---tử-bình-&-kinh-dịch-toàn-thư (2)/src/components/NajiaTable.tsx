import React from 'react';
import { LiuyaoChart } from '../utils/liuyaoEngine.ts';
import { SupportedLang, t } from '../utils/i18n.ts';

interface NajiaTableProps {
  chart: LiuyaoChart;
  currentLang?: SupportedLang;
}

export const NajiaTable: React.FC<NajiaTableProps> = ({ chart, currentLang = 'vi' }) => {
  // Lục thú màu sắc
  const getBeastColor = (beast: string) => {
    switch (beast) {
      case 'Thanh Long': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'Chu Tước': return 'text-red-700 bg-red-50 border-red-200';
      case 'Câu Trần': return 'text-amber-800 bg-amber-50 border-amber-200';
      case 'Đằng Xà': return 'text-purple-700 bg-purple-50 border-purple-200';
      case 'Bạch Hổ': return 'text-stone-700 bg-stone-100 border-stone-300';
      case 'Huyền Vũ': return 'text-blue-700 bg-blue-50 border-blue-200';
      default: return 'text-stone-700 bg-stone-50 border-stone-200';
    }
  };

  // Ngũ hành màu sắc
  const getElementBadge = (el: string) => {
    switch (el) {
      case 'Kim': return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Mộc': return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'Thủy': return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'Hỏa': return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'Thổ': return 'bg-amber-200 text-amber-950 border-amber-400';
      default: return 'bg-stone-100 text-stone-800 border-stone-300';
    }
  };

  // Lục thân màu
  const getLiuQinColor = (lq: string) => {
    switch (lq) {
      case 'Thê Tài': return 'text-emerald-700 font-bold';
      case 'Quan Quỷ': return 'text-rose-700 font-bold';
      case 'Tử Tôn': return 'text-blue-700 font-bold';
      case 'Phụ Mẫu': return 'text-amber-800 font-bold';
      case 'Huynh Đệ': return 'text-stone-700 font-bold';
      default: return 'text-stone-800';
    }
  };

  // Đảo ngược thứ tự hiển thị: Từ Hào 6 (trên cùng) xuống Hào 1 (dưới cùng) theo chuẩn Chu Dịch
  const reversedLines = [...chart.lines].reverse();

  return (
    <div className="bg-white border-2 border-[#E7DEC8] rounded-sm p-3.5 sm:p-5 shadow-xs space-y-4 text-xs font-sans">
      
      {/* Header thông tin thiên thời & cung quẻ */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-3 border-b border-[#E7DEC8] gap-2.5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#991B1B] text-white rounded-xs font-bold font-serif text-[11px]">
              {chart.palace}
            </span>
            <span className="text-sm sm:text-base font-bold font-serif text-[#1C1917]">
              {chart.queChu.name} ({chart.queChu.hanzi})
            </span>
            {chart.queBien && (
              <>
                <span className="text-[#78350F] font-bold">➜</span>
                <span className="text-sm sm:text-base font-bold font-serif text-[#B45309]">
                  {chart.queBien.name} ({chart.queBien.hanzi})
                </span>
              </>
            )}
          </div>
          <div className="text-[11px] text-[#78350F] mt-1 flex flex-wrap gap-x-3 gap-y-1">
            <span><strong>Năm:</strong> {chart.yearGanChi}</span>
            <span><strong>Tháng:</strong> {chart.monthGanChi}</span>
            <span><strong>Ngày:</strong> {chart.dayGanChi}</span>
            <span><strong>Giờ:</strong> {chart.hourGanChi}</span>
          </div>
        </div>

        {/* Hỗ quái */}
        {chart.queHo && (
          <div className="px-2.5 py-1 bg-amber-50/80 border border-amber-200 rounded-xs text-[11px] text-[#78350F]">
            <span className="font-semibold">Hỗ Quái: </span>
            <span className="font-serif font-bold text-[#1C1917]">{chart.queHo.name}</span>
            <span className="ml-1 text-[#78716C]">({chart.queHo.hanzi})</span>
          </div>
        )}
      </div>

      {/* Bảng chi tiết Lục Hào Nạp Giáp */}
      <div className="overflow-x-auto">
        <table className="w-full text-center border-collapse border border-[#E7DEC8] text-[11px] sm:text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#E7DEC8] text-[#78350F] font-serif font-bold">
              <th className="py-2 px-1.5 border-r border-[#E7DEC8]">Lục Thú</th>
              <th className="py-2 px-1.5 border-r border-[#E7DEC8]">Thế / Ứng</th>
              <th className="py-2 px-2 border-r border-[#E7DEC8]">Lục Thân</th>
              <th className="py-2 px-2 border-r border-[#E7DEC8]">Nạp Giáp (Quẻ Chủ)</th>
              <th className="py-2 px-3 border-r border-[#E7DEC8]">Tượng Hào</th>
              <th className="py-2 px-1.5 border-r border-[#E7DEC8]">Vị Trí</th>
              <th className="py-2 px-2.5 bg-amber-50/50">Hào Biến (Quẻ Biến)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7DEC8]/80 text-[#292524]">
            {reversedLines.map((line) => {
              const isMoving = line.isMoving;
              return (
                <tr
                  key={line.position}
                  className={`transition-colors ${
                    isMoving
                      ? 'bg-amber-50/60 font-semibold'
                      : line.position % 2 === 0
                      ? 'bg-stone-50/40'
                      : 'bg-white'
                  }`}
                >
                  {/* Lục Thú */}
                  <td className="py-2 px-1.5 border-r border-[#E7DEC8]">
                    <span className={`px-1.5 py-0.5 rounded-xs border text-[10px] sm:text-[11px] font-medium ${getBeastColor(line.liuShou)}`}>
                      {line.liuShou}
                    </span>
                  </td>

                  {/* Thế Ứng */}
                  <td className="py-2 px-1.5 border-r border-[#E7DEC8]">
                    {line.isShi && (
                      <span className="px-1.5 py-0.5 bg-[#991B1B] text-white rounded-xs font-bold text-[10px]">
                        THẾ (世)
                      </span>
                    )}
                    {line.isYing && (
                      <span className="px-1.5 py-0.5 bg-[#B45309] text-white rounded-xs font-bold text-[10px]">
                        ỨNG (应)
                      </span>
                    )}
                  </td>

                  {/* Lục Thân */}
                  <td className={`py-2 px-2 border-r border-[#E7DEC8] ${getLiuQinColor(line.liuQin)}`}>
                    {line.liuQin}
                  </td>

                  {/* Nạp Giáp Chi + Ngũ Hành */}
                  <td className="py-2 px-2 border-r border-[#E7DEC8]">
                    <span className="font-mono font-bold mr-1">{line.branch}</span>
                    <span className={`px-1 py-0.2 rounded-xs border text-[10px] ${getElementBadge(line.element)}`}>
                      {line.element}
                    </span>
                  </td>

                  {/* Tượng hào (Dương/Âm/Động) */}
                  <td className="py-2 px-3 border-r border-[#E7DEC8]">
                    <div className="flex items-center justify-center gap-1.5">
                      {line.isYang ? (
                        <div className={`h-2.5 w-12 sm:w-16 rounded-xs ${isMoving ? 'bg-amber-600 ring-2 ring-amber-400' : 'bg-[#991B1B]'}`} />
                      ) : (
                        <div className="flex gap-1.5 w-12 sm:w-16 justify-between">
                          <div className={`h-2.5 w-5 sm:w-7 rounded-xs ${isMoving ? 'bg-amber-600 ring-2 ring-amber-400' : 'bg-[#1C1917]'}`} />
                          <div className={`h-2.5 w-5 sm:w-7 rounded-xs ${isMoving ? 'bg-amber-600 ring-2 ring-amber-400' : 'bg-[#1C1917]'}`} />
                        </div>
                      )}
                      {isMoving && (
                        <span className="text-[10px] font-bold text-amber-700 animate-pulse">
                          {line.isYang ? '○ Động' : '✕ Động'}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Vị trí hào */}
                  <td className="py-2 px-1.5 border-r border-[#E7DEC8] font-serif text-[#78350F] text-[11px]">
                    {line.positionName}
                  </td>

                  {/* Hào biến */}
                  <td className="py-2 px-2.5 bg-amber-50/30">
                    {line.transformedLine ? (
                      <div className="flex items-center justify-center gap-1.5 text-[11px]">
                        <span className="text-[#991B1B] font-bold">➜</span>
                        <span className="font-bold">{line.transformedLine.liuQin}</span>
                        <span className="font-mono">{line.transformedLine.branch}</span>
                        <span className={`px-1 py-0.2 rounded-xs border text-[10px] ${getElementBadge(line.transformedLine.element)}`}>
                          {line.transformedLine.element}
                        </span>
                      </div>
                    ) : (
                      <span className="text-stone-400 text-[10px]">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mai Hoa Dịch Số: Phân định Thể - Dụng (nếu có hào động) */}
      {chart.meihua && (
        <div className="p-3 bg-gradient-to-r from-amber-50/90 to-orange-50/90 border border-amber-200 rounded-sm space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold font-serif text-[#78350F] uppercase tracking-wider flex items-center gap-1.5">
              <span>✦</span> Mai Hoa Thể Dụng Tương Tác
            </span>
            <span className="px-2 py-0.5 bg-amber-600 text-white rounded-xs font-bold text-[10px]">
              {chart.meihua.evaluation}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px] text-[#44403C]">
            <div className="flex items-center gap-2">
              <strong>Quẻ THỂ (Bản thân / Gia chủ):</strong>
              <span className="font-serif font-bold text-[#1C1917]">{chart.meihua.tiTrigram} ({chart.meihua.tiElement})</span>
            </div>
            <div className="flex items-center gap-2">
              <strong>Quẻ DỤNG (Sự việc / Đối phương):</strong>
              <span className="font-serif font-bold text-[#991B1B]">{chart.meihua.yongTrigram} ({chart.meihua.yongElement})</span>
            </div>
          </div>
          <div className="text-[11px] text-[#1C1917] pt-0.5">
            <strong>Mối quan hệ:</strong> <span className="text-[#991B1B] font-semibold">{chart.meihua.relation}</span>
          </div>
        </div>
      )}

      {/* Thoán Từ & Tượng Truyện của Quẻ Chủ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
        <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-1">
          <div className="font-serif font-bold text-[#78350F] flex items-center justify-between">
            <span>Thoán Từ (Quái Từ):</span>
            <span className="text-[10px] text-[#A8A29E]">{chart.queChu.hanzi}</span>
          </div>
          <p className="text-[#44403C] italic leading-relaxed">{chart.queChu.quaiTu}</p>
        </div>

        <div className="p-3 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-1">
          <div className="font-serif font-bold text-[#78350F]">Đại Tượng Truyện:</div>
          <p className="text-[#44403C] italic leading-relaxed">{chart.queChu.tuongTruyen}</p>
        </div>
      </div>
    </div>
  );
};
