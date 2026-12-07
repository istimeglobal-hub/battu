import React, { useState } from 'react';
export type { SymbolMeta } from '../types/baziSymbols';
export { CAN_SYMBOLS_DATA, CHI_SYMBOLS_DATA } from '../types/baziSymbols';
import { CAN_SYMBOLS_DATA, CHI_SYMBOLS_DATA } from '../types/baziSymbols';
import { FullCanGraphic, FullChiGraphic } from './BaziFullCanChiArt';
export { FullCanGraphic, FullChiGraphic };


// ── VECTOR ILLUSTRATIONS CHO 10 THIÊN CAN (BẢN ĐẦY ĐỦ CHUẨN XÁC) ──
export interface CanGraphicProps {
  can: string;
  size?: number;
  className?: string;
  showText?: boolean;
  showHanzi?: boolean;
  darkBg?: boolean;
}

export const CanGraphic: React.FC<CanGraphicProps> = ({
  can,
  size = 48,
  className = '',
  showText = true,
  showHanzi = true,
  darkBg = false
}) => {
  return (
    <FullCanGraphic
      name={can}
      size={size}
      className={className}
      showText={showText}
      showHanzi={showHanzi}
      darkBg={darkBg}
    />
  );
};

// ── VECTOR ILLUSTRATIONS CHO 12 ĐỊA CHI (HỌA TIẾT DÂN GIAN ĐÔNG HỒ / HOA MAI CHUẨN XÁC) ──
export interface ChiGraphicProps {
  chi: string;
  size?: number;
  className?: string;
  showText?: boolean;
  showHanzi?: boolean;
  darkBg?: boolean;
}

export const ChiGraphic: React.FC<ChiGraphicProps> = ({
  chi,
  size = 54,
  className = "",
  showText = true,
  showHanzi = true,
  darkBg = false
}) => {
  return (
    <FullChiGraphic
      name={chi}
      size={size}
      className={className}
      showText={showText}
      showHanzi={showHanzi}
      darkBg={darkBg}
    />
  );
};

// ── MODAL BẢNG BIỂU TƯỢNG GỐC 22 YẾU TỐ BÁT TỰ ───────────────────
interface BaziSymbolsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BaziSymbolsModal: React.FC<BaziSymbolsModalProps> = ({ isOpen, onClose }) => {
  const [selectedItem, setSelectedItem] = useState<{ type: 'can' | 'chi'; name: string } | null>(null);

  if (!isOpen) return null;

  const canList = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const chiList = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in">
      <div className="bg-[#FAF7F2] border-2 border-[#E7DEC8] rounded-sm max-w-5xl w-full shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#991B1B] text-white p-4 sm:p-5 flex items-center justify-between border-b border-[#7F1D1D]">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-amber-200 font-semibold">
              BẢNG BIỂU TƯỢNG GỐC TRỌN BỘ • BÁT TỰ TỬ BÌNH
            </div>
            <h2 className="text-lg sm:text-2xl font-bold font-serif">
              22 YẾU TỐ BÁT TỰ (10 CAN + 12 CHI BẢN ĐẦY ĐỦ)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-sm bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer text-xl"
            title="Đóng bảng tra cứu"
          >
            ✕
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* SECTION 1: 10 THIÊN CAN */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-1.5">
              <span className="font-serif font-bold text-sm sm:text-base text-[#991B1B] flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#991B1B]"></span>
                <span>10 THIÊN CAN (HEAVENLY STEMS - BẢN ĐẦY ĐỦ)</span>
              </span>
              <span className="text-xs text-[#78716C]">
                Click vào thẻ để xem chi tiết cỡ lớn
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
              {canList.map((c) => {
                const meta = CAN_SYMBOLS_DATA[c];
                return (
                  <div
                    key={c}
                    onClick={() => setSelectedItem({ type: 'can', name: c })}
                    className="p-2.5 bg-white border rounded-sm text-center shadow-xs flex flex-col items-center justify-between transition-all hover:scale-[1.02] cursor-pointer hover:shadow-md"
                    style={{ borderColor: meta.borderColor }}
                  >
                    {/* SVG Graphic Bản Đầy Đủ */}
                    <div className="my-1 flex items-center justify-center">
                      <CanGraphic can={c} size={88} />
                    </div>

                    {/* Header info */}
                    <div className="w-full pt-1 border-t border-stone-100">
                      <div className="font-serif font-bold text-sm text-[#1C1917] flex items-center justify-center gap-1">
                        <span>{c}</span>
                        <span className="text-xs text-[#78716C] font-normal">({meta.code})</span>
                      </div>
                      <div className="text-[11px] font-semibold" style={{ color: meta.color }}>
                        {meta.element} • {meta.symbolName.split('(')[1]?.replace(')', '') || meta.symbolName}
                      </div>
                    </div>

                    {/* Tượng trưng */}
                    <div className="mt-1 text-[10px] text-[#78716C] line-clamp-2">
                      {meta.symbolDescription}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 2: 12 ĐỊA CHI */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-1.5">
              <span className="font-serif font-bold text-sm sm:text-base text-[#B45309] flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]"></span>
                <span>12 ĐỊA CHI (EARTHLY BRANCHES - BẢN ĐẦY ĐỦ)</span>
              </span>
              <span className="text-xs text-[#78716C]">
                12 Con Giáp Họa Tiết Hoa Mai & Dân Gian
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3">
              {chiList.map((ch) => {
                const meta = CHI_SYMBOLS_DATA[ch];
                return (
                  <div
                    key={ch}
                    onClick={() => setSelectedItem({ type: 'chi', name: ch })}
                    className="p-2.5 bg-white border rounded-sm text-center shadow-xs flex flex-col items-center justify-between transition-all hover:scale-[1.02] cursor-pointer hover:shadow-md"
                    style={{ borderColor: meta.borderColor }}
                  >
                    {/* SVG Graphic Bản Đầy Đủ */}
                    <div className="my-1 flex items-center justify-center">
                      <ChiGraphic chi={ch} size={88} />
                    </div>

                    {/* Header info */}
                    <div className="w-full pt-1 border-t border-stone-100">
                      <div className="font-serif font-bold text-sm text-[#1C1917] flex items-center justify-center gap-1">
                        <span>{ch}</span>
                        <span className="text-xs text-[#78716C] font-normal">({meta.code})</span>
                      </div>
                      <div className="text-[11px] font-semibold" style={{ color: meta.color }}>
                        {meta.symbolName}
                      </div>
                    </div>

                    {/* Tượng trưng */}
                    <div className="mt-1 text-[10px] text-[#78716C] line-clamp-2">
                      {meta.symbolDescription}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 3: BỘ 8 THẺ BÀI THIÊN CAN ĐỊA CHI KẾT HỢP (TÁI TẠO TỪ ẢNH MẪU) */}
          <div className="space-y-3 pt-3 border-t border-[#E7DEC8]">
            <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-1.5">
              <span className="font-serif font-bold text-sm sm:text-base text-[#14532D] flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#14532D]"></span>
                <span>BỘ THẺ BÀI THIÊN CAN ĐỊA CHI (HỌA TIẾT DÂN GIAN Á ĐÔNG)</span>
              </span>
              <span className="text-xs text-[#78716C]">
                Tái tạo chuẩn theo mẫu Can Chi truyền thống
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { can: 'Giáp', zhi: 'Thìn' },
                { can: 'Ất', zhi: 'Tỵ' },
                { can: 'Bính', zhi: 'Ngọ' },
                { can: 'Nhâm', zhi: 'Dần' },
                { can: 'Mậu', zhi: 'Tuất' },
                { can: 'Kỷ', zhi: 'Hợi' },
                { can: 'Canh', zhi: 'Tý' },
                { can: 'Tân', zhi: 'Sửu' }
              ].map((pair, idx) => (
                <CanChiCard
                  key={idx}
                  can={pair.can}
                  zhi={pair.zhi}
                  className="hover:scale-[1.02]"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-3.5 bg-[#F2ECE1] border-t border-[#E7DEC8] flex items-center justify-between text-xs text-[#78716C]">
          <span>Biểu tượng thiên văn học cổ truyền: 10 Can tượng trưng cho Trời, 12 Chi tượng trưng cho Đất. Click vào thẻ để phóng to.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#991B1B] text-white rounded-sm font-semibold hover:bg-[#7F1D1D] transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>

        {/* LIGHTBOX DIALOG PHÓNG TO CHI TIẾT BẢN ĐẦY ĐỦ */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-60 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="bg-white border-2 border-stone-800 rounded-sm p-5 max-w-sm w-full shadow-2xl flex flex-col items-center text-center relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center cursor-pointer text-sm font-bold"
              >
                ✕
              </button>
              <div className="text-[11px] uppercase tracking-wider text-amber-700 font-bold mb-2">
                {selectedItem.type === 'can' ? 'THIÊN CAN BẢN ĐẦY ĐỦ' : 'ĐỊA CHI BẢN ĐẦY ĐỦ'}
              </div>
              <div className="p-3 bg-stone-950 rounded-sm shadow-inner my-1 flex items-center justify-center">
                {selectedItem.type === 'can' ? (
                  <CanGraphic can={selectedItem.name} size={180} darkBg={true} />
                ) : (
                  <ChiGraphic chi={selectedItem.name} size={180} darkBg={true} />
                )}
              </div>
              <div className="mt-3">
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  {selectedItem.name} ({selectedItem.type === 'can' ? CAN_SYMBOLS_DATA[selectedItem.name]?.code : CHI_SYMBOLS_DATA[selectedItem.name]?.code})
                </h3>
                <p className="text-xs text-stone-700 font-semibold mt-0.5">
                  {selectedItem.type === 'can'
                    ? CAN_SYMBOLS_DATA[selectedItem.name]?.symbolName
                    : CHI_SYMBOLS_DATA[selectedItem.name]?.symbolName}
                </p>
                <p className="text-xs text-stone-500 mt-2 px-2 leading-relaxed">
                  {selectedItem.type === 'can'
                    ? CAN_SYMBOLS_DATA[selectedItem.name]?.symbolDescription
                    : CHI_SYMBOLS_DATA[selectedItem.name]?.symbolDescription}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ── COMPONENT Ô TRỤ CHUẨN CÓ HÁN TỰ CHÌM & BIỂU TƯỢNG (BAZI PILLAR CELL) ──
export interface BaziPillarCellProps {
  type: 'can' | 'chi';
  nameVi: string;
  chineseChar: string;
  elementName?: string;
  elementColor?: string;
  sideLabel?: string;
  isDayMaster?: boolean;
  badges?: Array<'KV' | 'yinyang' | 'scholar' | 'star' | 'heart' | string>;
  size?: number;
  className?: string;
}

export const BaziPillarCell: React.FC<BaziPillarCellProps> = ({
  type,
  nameVi,
  chineseChar: _chineseChar,
  elementColor: _elementColor = '#1C1917',
  sideLabel,
  isDayMaster = false,
  badges = [],
  size = 64,
  className = ''
}) => {
  return (
    <div
      className={`relative border border-[#CBD5E1] p-1 sm:p-1.5 flex flex-col items-center justify-between min-h-[114px] sm:min-h-[128px] overflow-hidden select-none transition-all ${
        isDayMaster ? 'bg-[#DFF0D8]/75 border-[#86EFAC]' : 'bg-white'
      } ${className}`}
    >
      {/* 1. CÁC HUY HIỆU GÓC TRÊN BÊN PHẢI (KV, Âm Dương, Học vấn, Cát tinh, Đào hoa) */}
      {badges && badges.length > 0 && (
        <div className="absolute top-1 right-1 z-20 flex flex-col gap-0.5 items-center">
          {badges.map((b, idx) => {
            if (b === 'KV') {
              return (
                <div
                  key={idx}
                  className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-[#1E40AF] bg-white text-[#1E40AF] font-black text-[8px] sm:text-[9px] flex items-center justify-center shadow-2xs"
                  title="Lâm Không Vong (KV)"
                >
                  KV
                </div>
              );
            }
            if (b === 'yinyang') {
              return (
                <div
                  key={idx}
                  className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-stone-800 bg-white text-stone-900 font-bold text-[10px] sm:text-[11px] flex items-center justify-center shadow-2xs"
                  title="Thái Cực Quý Nhân / Âm Dương"
                >
                  ☯
                </div>
              );
            }
            if (b === 'scholar') {
              return (
                <div
                  key={idx}
                  className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-stone-800 bg-stone-100 text-stone-800 text-[9px] sm:text-[10px] flex items-center justify-center shadow-2xs"
                  title="Văn Xương Quý Nhân / Khôi Tinh / Học đường"
                >
                  🎓
                </div>
              );
            }
            if (b === 'star') {
              return (
                <div
                  key={idx}
                  className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-amber-600 bg-amber-50 text-amber-600 text-[9px] sm:text-[10px] flex items-center justify-center shadow-2xs"
                  title="Thiên Ất Quý Nhân / Cát Tinh"
                >
                  ⭐
                </div>
              );
            }
            if (b === 'heart') {
              return (
                <div
                  key={idx}
                  className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-rose-500 bg-rose-50 text-rose-600 text-[9px] sm:text-[10px] flex items-center justify-center shadow-2xs"
                  title="Đào Hoa / Hồng Loan / Hỷ Thần"
                >
                  ❤️
                </div>
              );
            }
            return null;
          })}
        </div>
      )}

      {/* 2. HÌNH ẢNH BIỂU TƯỢNG BẢN ĐẦY ĐỦ (TÊN VIỆT + HÁN TỰ + CON VẬT/ĐỒ HOẠ THẬT THEO MẪU) */}
      <div className="relative z-10 my-auto flex items-center justify-center pt-0.5">
        {type === 'can' ? (
          <CanGraphic can={nameVi} size={size} showText={true} showHanzi={true} />
        ) : (
          <ChiGraphic chi={nameVi} size={size} showText={true} showHanzi={true} />
        )}
      </div>

      {/* 3. CHỮ THỰC THẦN / THẬP THẦN HOẶC TRƯỜNG SINH NẰM BÊN DƯỚI HÌNH ẢNH */}
      {sideLabel && (
        <div className="relative z-10 w-full text-center pb-1 mt-0.5">
          <span className="inline-block text-[11px] sm:text-xs font-semibold text-[#44403C] bg-stone-100/90 border border-stone-200/80 px-2 py-0.5 rounded-xs tracking-tight shadow-2xs">
            {sideLabel}
          </span>
        </div>
      )}
    </div>
  );
};

// ── THẺ BÀI CAN CHI KẾT HỢP (TÁI TẠO CHUẨN XÁC THEO ẢNH MẪU NGƯỜI DÙNG CUNG CẤP) ──
export interface CanChiCardProps {
  can: string;
  zhi: string;
  className?: string;
  isDayMaster?: boolean;
  shishen?: string;
  changsheng?: string;
  pillarTitle?: string;
  subTitle?: string;
}

export const CanChiCard: React.FC<CanChiCardProps> = ({
  can,
  zhi,
  className = '',
  isDayMaster = false,
  shishen,
  changsheng,
  pillarTitle,
  subTitle
}) => {
  const canMeta = CAN_SYMBOLS_DATA[can] || { code: can, color: '#15803D' };
  const chiMeta = CHI_SYMBOLS_DATA[zhi] || { code: zhi, color: '#B45309' };

  return (
    <div
      className={`relative bg-white border border-[#CBD5E1] rounded-sm p-3.5 flex flex-col justify-between overflow-hidden shadow-xs select-none transition-all ${
        isDayMaster ? 'ring-2 ring-[#166534] bg-[#F0FDF4]/40 border-[#86EFAC]' : 'hover:shadow-md'
      } ${className}`}
    >
      {/* 1. Chữ Hán chìm mờ ảo phía sau */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none text-8xl font-serif font-black opacity-[0.08] leading-none"
        style={{ color: chiMeta.color }}
      >
        {chiMeta.code || zhi}
      </div>

      {/* 2. Header: Tên Can Chi to bên trái & Con dấu tròn góc phải (chuẩn như ảnh) */}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          {pillarTitle && (
            <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
              {pillarTitle} {isDayMaster && '• NHẬT CHỦ'}
            </div>
          )}
          {subTitle && (
            <div className="text-[10px] text-stone-400 font-normal">
              {subTitle}
            </div>
          )}
          <div className="text-2xl sm:text-3xl font-black font-sans tracking-tight leading-none mt-1">
            <span style={{ color: canMeta.color }}>{can}</span>
            <span className="block mt-0.5" style={{ color: chiMeta.color }}>{zhi}</span>
          </div>
        </div>

        {/* Con dấu triện tròn cổ phong (Circular Stamp chuẩn như ảnh mẫu) */}
        <div className="w-8 h-8 rounded-full border border-stone-500/70 flex flex-col items-center justify-center p-0.5 text-stone-700 bg-[#FAF7F2]/90 shadow-2xs">
          <div className="text-[7px] leading-tight text-stone-500 font-sans">{can}</div>
          <div className="text-[11px] leading-none font-serif font-bold text-[#991B1B]">{canMeta.code}</div>
        </div>
      </div>

      {/* 3. Đồ họa trung tâm: Thiên Can ở trên, Địa Chi ở dưới (như ảnh mẫu) */}
      <div className="relative z-10 my-auto py-2.5 flex flex-col items-center justify-center gap-1.5 min-h-[150px]">
        {/* Thiên Can (Cây to, Cỏ hoa, Mặt trời, Sóng biển, Núi non, Đất mầm, Khiên kiếm, Kim cương...) */}
        <div className="flex justify-center items-center">
          <CanGraphic can={can} size={54} showText={false} showHanzi={false} />
        </div>
        {/* Địa Chi (Rồng vàng, Rắn đỏ hoa mai, Ngựa đỏ hoa mai, Hổ xanh hoa mai, Chó vàng, Lợn xanh, Chuột xanh...) */}
        <div className="flex justify-center items-center">
          <ChiGraphic chi={zhi} size={64} showText={false} showHanzi={false} />
        </div>
      </div>

      {/* 4. Footer: Thập Thần & Trường Sinh */}
      <div className="relative z-10 w-full pt-1.5 border-t border-stone-200/70 flex items-center justify-between text-[11px] text-[#57534E]">
        {shishen ? (
          <span className="font-semibold px-1.5 py-0.5 bg-stone-100 rounded-xs text-[#78350F]">
            {shishen}
          </span>
        ) : (
          <span className="text-[10px] text-stone-400 font-medium">Bát Tự</span>
        )}
        {changsheng && (
          <span className="font-medium text-stone-600 text-[10px]">
            {changsheng}
          </span>
        )}
      </div>
    </div>
  );
};

