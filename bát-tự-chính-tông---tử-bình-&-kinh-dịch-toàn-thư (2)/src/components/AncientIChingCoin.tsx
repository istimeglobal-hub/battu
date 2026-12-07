import React from 'react';

export interface AncientIChingCoinProps {
  /**
   * 3 = Dương (Mặt Ngửa - Bảo Đại Thông Bảo)
   * 2 = Âm (Mặt Sấp - Thập Văn)
   */
  side?: number | 'yin' | 'yang';
  size?: number;
  className?: string;
  isFlipping?: boolean;
  coinIndex?: 0 | 1 | 2;
  showLabel?: boolean;
  onClick?: () => void;
}

export const AncientIChingCoin: React.FC<AncientIChingCoinProps> = ({
  side = 3,
  size = 64,
  className = '',
  isFlipping = false,
  coinIndex = 0,
  showLabel = false,
  onClick
}) => {
  const isYang = side === 3 || side === 'yang';
  const coinId = React.useId().replace(/:/g, '');

  const getTossAnimation = () => {
    if (!isFlipping) return '';
    if (coinIndex === 0) return 'animate-[coinToss1_1s_cubic-bezier(0.25,1,0.5,1)]';
    if (coinIndex === 1) return 'animate-[coinToss2_1.05s_cubic-bezier(0.25,1,0.5,1)]';
    return 'animate-[coinToss3_1.02s_cubic-bezier(0.25,1,0.5,1)]';
  };

  return (
    <div
      onClick={onClick}
      style={{ width: size }}
      className={`inline-flex flex-col items-center select-none shrink-0 ${onClick ? 'cursor-pointer active:scale-95' : ''} ${className}`}
      title={isYang ? 'Mặt Dương (3)' : 'Mặt Âm (2)'}
    >
      <div
        className="relative shrink-0"
        style={{ width: size, height: size, perspective: 800 }}
      >
        <div
          className={`w-full h-full relative transition-transform duration-300 ${getTossAnimation()}`}
          style={{ transformStyle: 'preserve-3d' }}
        >
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-md overflow-visible"
        >
          <defs>
            {/* 1. Vàng nhạt vành ngoài đồng tiền (Bright Light Yellow Gold Outer Rim) */}
            <linearGradient id={`goldOuterRim-${coinId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E048" />
              <stop offset="35%" stopColor="#E5CE2D" />
              <stop offset="70%" stopColor="#DEC726" />
              <stop offset="100%" stopColor="#D0B51A" />
            </linearGradient>

            {/* 2. Lòng trong đồng xu màu vàng đậm hơn nhẹ như ảnh mẫu (Inner Disc Gold) */}
            <linearGradient id={`goldInnerDisc-${coinId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D6BD26" />
              <stop offset="45%" stopColor="#C9AC1C" />
              <stop offset="85%" stopColor="#BD9D14" />
              <stop offset="100%" stopColor="#AE8F0E" />
            </linearGradient>

            {/* 3. Vệt sáng xiên chéo bóng loáng đặc trưng như ảnh mẫu (Diagonal Glossy Sheen Streak) */}
            <linearGradient id={`goldShineBeam-${coinId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.26" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.3" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* 4. Gradient chữ đúc nổi vàng nhạt tươi sáng (Bright Yellow Gold Embossed Hanzi) */}
            <linearGradient id={`goldChar-${coinId}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF99C" />
              <stop offset="40%" stopColor="#F7E240" />
              <stop offset="100%" stopColor="#DCB81F" />
            </linearGradient>

            {/* 5. Filter độ nổi và bóng đổ vàng kim loại tinh tế như ảnh */}
            <filter id={`goldEmboss-${coinId}`} x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0.6" dy="1.1" stdDeviation="0.4" floodColor="#4A3D07" floodOpacity="0.85" />
            </filter>
          </defs>

          {/* ── 1. VÀNH NGOÀI VÀ THÂN ĐỒNG XU (CIRCULAR OUTER BODY) ── */}
          {/* Vành ngoài cùng màu vàng tươi sáng */}
          <circle cx="50" cy="50" r="48" fill={`url(#goldOuterRim-${coinId})`} stroke="#63540F" strokeWidth="1" />
          <circle cx="50" cy="50" r="47.2" fill="none" stroke="#FDF3AA" strokeWidth="0.7" opacity="0.9" />

          {/* Lòng trong đồng xu màu vàng nhạt sâu sắc */}
          <circle cx="50" cy="50" r="39.5" fill={`url(#goldInnerDisc-${coinId})`} stroke="#63540F" strokeWidth="1.2" />

          {/* Vệt ánh sáng chéo xiên tạo độ bóng kim loại vàng óng */}
          <circle cx="50" cy="50" r="39" fill={`url(#goldShineBeam-${coinId})`} />

          {/* Gờ sáng tròn lòng trong */}
          <circle cx="50" cy="50" r="38.5" fill="none" stroke="#FAF1A6" strokeWidth="0.6" opacity="0.7" />

          {/* ── 2. LỖ VUÔNG TRUNG TÂM VỚI GỜ VUÔNG ĐÚC NỔI ── */}
          {/* Gờ vuông nổi bao quanh lỗ vuông màu vàng */}
          <rect
            x="34"
            y="34"
            width="32"
            height="32"
            rx="0.5"
            fill={`url(#goldOuterRim-${coinId})`}
            stroke="#63540F"
            strokeWidth="1.2"
          />
          {/* Gờ sáng của khung vuông */}
          <rect
            x="34.8"
            y="34.8"
            width="30.4"
            height="30.4"
            fill="none"
            stroke="#FDF3AA"
            strokeWidth="0.8"
            opacity="0.9"
          />

          {/* Lỗ vuông khoét rỗng ở chính giữa (Square Cutout Hole) */}
          <rect
            x="38.5"
            y="38.5"
            width="23"
            height="23"
            fill="#FAF7F2"
            stroke="#52430A"
            strokeWidth="1.2"
          />
          {/* Chiều sâu / bóng tối bên trong lỗ vuông */}
          <path d="M38.5 38.5H61.5V40.5H40.5V61.5H38.5Z" fill="#4A3C06" opacity="0.65" />
          <path d="M40.5 40.5H59V42H42V59H40.5Z" fill="#6B590E" opacity="0.3" />

          {/* ── 3. CHỮ NỔI THEO TỪNG MẶT (HANZI CHARACTERS) ── */}
          {isYang ? (
            /* ══ MẶT DƯƠNG: BẢO ĐẠI THÔNG BẢO (保大通寶) ══ */
            <g
              filter={`url(#goldEmboss-${coinId})`}
              fill={`url(#goldChar-${coinId})`}
              stroke="#52430A"
              strokeWidth="0.6"
              paintOrder="stroke fill"
              style={{
                fontFamily: '"Noto Serif CJK SC", "Songti SC", "SimSun", "STSong", "KaiTi", serif',
                fontWeight: 900
              }}
            >
              {/* Phía trên: Chữ "保" (Bảo) */}
              <text
                x="50"
                y="22.5"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="18"
                letterSpacing="-0.5"
              >
                保
              </text>

              {/* Phía dưới: Chữ "大" (Đại) */}
              <text
                x="50"
                y="78.5"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="19"
                letterSpacing="-0.5"
              >
                大
              </text>

              {/* Bên phải: Chữ "通" (Thông) */}
              <text
                x="79.5"
                y="50.5"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="18"
                letterSpacing="-0.5"
              >
                通
              </text>

              {/* Bên trái: Chữ "寶" (Bảo) */}
              <text
                x="20.5"
                y="50.5"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="17.5"
                letterSpacing="-0.5"
              >
                寶
              </text>
            </g>
          ) : (
            /* ══ MẶT ÂM: THẬP VĂN (十文) ══ */
            <g
              filter={`url(#goldEmboss-${coinId})`}
              fill={`url(#goldChar-${coinId})`}
              stroke="#52430A"
              strokeWidth="0.7"
              paintOrder="stroke fill"
              style={{
                fontFamily: '"Noto Serif CJK SC", "Songti SC", "SimSun", "STSong", "KaiTi", serif',
                fontWeight: 900
              }}
            >
              {/* Bên trái lỗ vuông: Chữ "文" (Văn) */}
              <text
                x="22"
                y="51"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="22"
                letterSpacing="-0.5"
              >
                文
              </text>

              {/* Bên phải lỗ vuông: Chữ "十" (Thập) */}
              <text
                x="78"
                y="50.5"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="25"
                fontWeight="900"
              >
                十
              </text>
            </g>
          )}
        </svg>
        </div>
      </div>

      {/* Realistic Shadow beneath coin - fixed dimensions, no scale */}
      <div
        className={`w-3/4 h-1.5 mt-1 rounded-[50%] bg-[#5C3D10]/20 pointer-events-none transition-opacity ${
          isFlipping ? 'animate-[coinShadow_0.85s_ease-in-out]' : ''
        }`}
      />

      {showLabel && (
        <div className="mt-1 text-center h-5 flex items-center justify-center">
          <div className={`text-[11px] font-bold px-2 py-0.5 rounded-xs border leading-tight shadow-2xs whitespace-nowrap transition-all ${
            isFlipping
              ? 'bg-amber-100 text-amber-900 border-amber-300 animate-pulse'
              : isYang
              ? 'bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]/70'
              : 'bg-stone-100 text-stone-700 border-stone-300'
          }`}>
            {isFlipping ? 'Đang gieo...' : (isYang ? 'Mặt Dương (3)' : 'Mặt Âm (2)')}
          </div>
        </div>
      )}
    </div>
  );
};
