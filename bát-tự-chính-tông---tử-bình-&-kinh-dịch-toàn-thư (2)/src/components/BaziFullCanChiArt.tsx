import React from 'react';
import { CAN_SYMBOLS_DATA, CHI_SYMBOLS_DATA } from '../types/baziSymbols';

export interface CanChiArtworkProps {
  name: string;
  size?: number;
  className?: string;
  showText?: boolean;
  showHanzi?: boolean;
  darkBg?: boolean;
}

// ── BỘ 10 THIÊN CAN BẢN ĐẦY ĐỦ (100% THEO ẢNH MẪU NGƯỜI DÙNG CUNG CẤP) ─────────────────
export const FullCanGraphic: React.FC<CanChiArtworkProps> = ({
  name,
  size = 64,
  className = '',
  showText = true,
  showHanzi = true,
  darkBg = false
}) => {
  const meta = CAN_SYMBOLS_DATA[name] || { code: name, color: '#15803D' };
  const color = meta.color;
  const hanzi = meta.code;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
    >
      {darkBg && <rect width="100" height="100" rx="8" fill="#09090B" />}

      {/* 1. HÁN TỰ CHÌM Ở TRUNG TÂM / NỀN (THEO MẪU) */}
      {showHanzi && (
        <text
          x="50"
          y="78"
          textAnchor="middle"
          fill={color}
          fontSize="76"
          fontFamily="'Noto Serif SC', 'Songti SC', 'KaiTi', 'SimSun', serif"
          fontWeight="900"
          opacity="0.88"
        >
          {hanzi}
        </text>
      )}

      {/* 2. CHỮ TIẾNG VIỆT GÓC TRÊN BÊN TRÁI (THEO MẪU) */}
      {showText && (
        <text
          x="8"
          y="24"
          fill={color}
          fontSize="22"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        >
          {name}
        </text>
      )}

      {/* 3. TƯỢNG HÌNH NGHỆ THUẬT PHÍA TRƯỚC (FOREGROUND ILLUSTRATION) */}
      {name === 'Giáp' && (
        <g id="Giap-Moc-Tree">
          {/* Grassy hillock base */}
          <path d="M12 90 Q50 78 88 90 Q50 96 12 90 Z" fill="#4ADE80" />
          <path d="M16 89 Q50 82 84 89 Q50 94 16 89 Z" fill="#22C55E" />
          {/* Trunk & branches */}
          <path d="M44 56 L40 89 H58 L54 56 L62 45 L56 43 L49 52 L42 42 L36 45 Z" fill="#78350F" />
          <path d="M47 62 L43 89 M52 64 L55 89" stroke="#5A2E0E" strokeWidth="1.5" strokeLinecap="round" />
          {/* Rich rounded canopy puffs */}
          <circle cx="50" cy="38" r="22" fill="#15803D" />
          <circle cx="34" cy="46" r="16" fill="#16A34A" />
          <circle cx="66" cy="46" r="16" fill="#16A34A" />
          <circle cx="40" cy="30" r="15" fill="#22C55E" />
          <circle cx="60" cy="30" r="15" fill="#22C55E" />
          <circle cx="50" cy="24" r="13" fill="#4ADE80" />
          {/* Leaf clover highlights */}
          <circle cx="32" cy="44" r="3" fill="#86EFAC" />
          <circle cx="68" cy="44" r="3" fill="#86EFAC" />
          <circle cx="48" cy="24" r="3.5" fill="#BBF7D0" />
        </g>
      )}

      {name === 'Ất' && (
        <g id="At-Moc-Garden">
          {/* Dense grass blades */}
          <path d="M22 92 C22 68 18 48 10 38 C18 48 26 68 26 92" fill="#15803D" />
          <path d="M28 92 C28 62 24 38 18 26 C26 38 34 64 34 92" fill="#16A34A" />
          <path d="M38 92 C38 56 36 32 32 18 C38 34 42 62 42 92" fill="#22C55E" />
          <path d="M46 92 C46 62 50 40 56 26 C50 38 48 64 48 92" fill="#16A34A" />
          <path d="M54 92 C54 70 58 52 68 40 C60 52 56 70 56 92" fill="#15803D" />
          <path d="M64 92 C64 74 72 58 84 46 C74 58 68 74 66 92" fill="#16A34A" />
          {/* Big Pink Flower Right */}
          <circle cx="70" cy="42" r="14" fill="#FB7185" />
          <circle cx="70" cy="42" r="10" fill="#F43F5E" />
          <circle cx="70" cy="42" r="5" fill="#FACC15" />
          {/* Pink Flower Left */}
          <circle cx="28" cy="46" r="12" fill="#FB7185" />
          <circle cx="28" cy="46" r="8" fill="#F43F5E" />
          <circle cx="28" cy="46" r="4" fill="#FACC15" />
          {/* Small Top Bud */}
          <circle cx="48" cy="30" r="7" fill="#F43F5E" />
          <circle cx="48" cy="30" r="3" fill="#FDE047" />
          {/* White Jasmine Star Blossom at base */}
          <g transform="translate(52, 78)">
            <circle cx="0" cy="0" r="2.5" fill="#FACC15" />
            <ellipse cx="0" cy="-6" rx="2.5" ry="4" fill="#FFFFFF" />
            <ellipse cx="6" cy="0" rx="4" ry="2.5" fill="#FFFFFF" />
            <ellipse cx="0" cy="6" rx="2.5" ry="4" fill="#FFFFFF" />
            <ellipse cx="-6" cy="0" rx="4" ry="2.5" fill="#FFFFFF" />
          </g>
        </g>
      )}

      {name === 'Bính' && (
        <g id="Binh-Hoa-Sun">
          {/* 24 Wavy Radiating Solar Rays */}
          <g fill="#F59E0B">
            <path d="M50 12 Q54 22 50 28 Q46 22 50 12 Z" />
            <path d="M50 88 Q54 78 50 72 Q46 78 50 88 Z" />
            <path d="M12 50 Q22 46 28 50 Q22 54 12 50 Z" />
            <path d="M88 50 Q78 46 72 50 Q78 54 88 50 Z" />
            <path d="M23 23 Q33 27 35 33 Q27 35 23 23 Z" />
            <path d="M77 77 Q67 73 65 67 Q73 65 77 77 Z" />
            <path d="M23 77 Q27 67 33 65 Q35 73 23 77 Z" />
            <path d="M77 23 Q73 33 67 35 Q65 27 77 23 Z" />
            {/* Intermediate diagonal flames */}
            <path d="M36 16 Q42 24 40 30 Q34 26 36 16 Z" fill="#F97316" />
            <path d="M64 16 Q58 24 60 30 Q66 26 64 16 Z" fill="#F97316" />
            <path d="M84 36 Q76 42 70 40 Q74 34 84 36 Z" fill="#F97316" />
            <path d="M84 64 Q76 58 70 60 Q74 66 84 64 Z" fill="#F97316" />
            <path d="M64 84 Q58 76 60 70 Q66 74 64 84 Z" fill="#F97316" />
            <path d="M36 84 Q42 76 40 70 Q34 74 36 84 Z" fill="#F97316" />
            <path d="M16 64 Q24 58 30 60 Q26 66 16 64 Z" fill="#F97316" />
            <path d="M16 36 Q24 42 30 40 Q26 34 16 36 Z" fill="#F97316" />
          </g>
          {/* Outer Sun Disc with White highlight ring */}
          <circle cx="50" cy="50" r="23" fill="#F59E0B" />
          <circle cx="50" cy="50" r="21" fill="#FFFFFF" />
          <circle cx="50" cy="50" r="19" fill="#F59E0B" />
          <circle cx="50" cy="50" r="15" fill="#FBBF24" />
          <circle cx="50" cy="50" r="10" fill="#FEF08A" />
        </g>
      )}

      {name === 'Đinh' && (
        <g id="Dinh-Hoa-Torch">
          {/* Radial Spike Halo Rays (40+ Spikes) */}
          <g stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round">
            {Array.from({ length: 32 }).map((_, i) => {
              const rad = (i * 360) / 32 * (Math.PI / 180);
              const x1 = 50 + Math.cos(rad) * 23;
              const y1 = 44 + Math.sin(rad) * 23;
              const x2 = 50 + Math.cos(rad) * 35;
              const y2 = 44 + Math.sin(rad) * 35;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
          {/* Metallic Torch Handle and Cup */}
          <path d="M42 56 L47 88 H53 L58 56 Z" fill="#94A3B8" />
          <path d="M40 54 H60 V58 H40 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <path d="M44 68 H56" stroke="#475569" strokeWidth="1.5" />
          {/* Upward Leaping Fire Flames */}
          <path
            d="M50 24 C54 32 60 38 60 48 C60 55 54 58 50 58 C46 58 40 55 40 48 C40 38 46 32 50 24 Z"
            fill="#DC2626"
          />
          <path
            d="M50 30 C53 36 57 40 57 48 C57 53 53 55 50 55 C47 55 43 53 43 48 C43 40 47 36 50 30 Z"
            fill="#F97316"
          />
          <path
            d="M50 38 C52 42 54 44 54 49 C54 52 52 53 50 53 C48 53 46 52 46 49 C46 44 48 42 50 38 Z"
            fill="#FEF08A"
          />
        </g>
      )}

      {name === 'Mậu' && (
        <g id="Mau-Tho-Mountains">
          {/* Rugged Mountain Ridges */}
          <path d="M8 82 L26 44 L44 64 L66 32 L84 56 L94 82 Z" fill="#78350F" />
          {/* Sunlight Mountain Face */}
          <path d="M26 44 L44 64 L66 32 L78 68 L84 56 L94 82 H8 Z" fill="#92400E" />
          <path d="M66 32 L58 60 L66 54 L78 68 L66 32 Z" fill="#B45309" />
          <path d="M26 44 L20 62 L26 56 L38 68 L26 44 Z" fill="#B45309" />
          {/* Evergreen Pine silhouettes on slope */}
          <g fill="#14532D">
            <polygon points="18,66 22,60 26,66" />
            <polygon points="19,72 22,64 25,72" />
            <polygon points="26,68 30,62 34,68" />
            <polygon points="27,74 30,66 33,74" />
          </g>
          {/* Mountain base line */}
          <path d="M8 82 H94 V88 H8 Z" fill="#5A2E0E" />
        </g>
      )}

      {name === 'Kỷ' && (
        <g id="Ky-Tho-Soil-Sprout">
          {/* Fertile Soil Mound */}
          <ellipse cx="50" cy="74" rx="40" ry="14" fill="#78350F" />
          <ellipse cx="50" cy="73" rx="34" ry="11" fill="#9A3412" />
          <path d="M18 76 C32 82 68 82 82 76" stroke="#5A2E0E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M28 72 Q38 78 50 74 Q62 70 72 75" stroke="#5A2E0E" strokeWidth="1.5" strokeLinecap="round" />
          {/* Sprouting Seedling with 2 Vibrant Leaves */}
          <path d="M50 73 C50 56 49 44 49 38" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          {/* Left Leaf */}
          <path d="M49 44 C34 40 26 48 30 56 C40 60 48 50 49 44 Z" fill="#22C55E" />
          <path d="M49 44 C42 48 34 52 30 56" stroke="#16A34A" strokeWidth="1" />
          {/* Right Leaf */}
          <path d="M49 40 C64 34 72 42 68 50 C58 55 50 46 49 40 Z" fill="#4ADE80" />
          <path d="M49 40 C56 43 64 46 68 50" stroke="#16A34A" strokeWidth="1" />
        </g>
      )}

      {name === 'Canh' && (
        <g id="Canh-Kim-Shield-Swords">
          {/* Crossed Broadswords */}
          <g stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round">
            <line x1="22" y1="22" x2="78" y2="78" />
            <line x1="78" y1="22" x2="22" y2="78" />
          </g>
          {/* Sword Guards and Pommels */}
          <g fill="#CBD5E1" stroke="#475569" strokeWidth="1">
            <rect x="24" y="28" width="10" height="3" transform="rotate(-45 29 29.5)" rx="1" />
            <circle cx="21" cy="21" r="3" />
            <rect x="66" y="28" width="10" height="3" transform="rotate(45 71 29.5)" rx="1" />
            <circle cx="79" cy="21" r="3" />
          </g>
          {/* Steel Heater Battle Shield */}
          <path
            d="M32 38 H68 C68 38 72 62 50 78 C28 62 32 38 32 38 Z"
            fill="#CBD5E1"
            stroke="#475569"
            strokeWidth="2.5"
          />
          <path
            d="M36 42 H64 C64 42 67 60 50 73 C33 60 36 42 36 42 Z"
            fill="#94A3B8"
          />
          {/* Shield Rivets & Emblem */}
          <circle cx="36" cy="42" r="1.5" fill="#475569" />
          <circle cx="64" cy="42" r="1.5" fill="#475569" />
          <circle cx="50" cy="42" r="1.5" fill="#475569" />
          <circle cx="40" cy="54" r="1.5" fill="#475569" />
          <circle cx="60" cy="54" r="1.5" fill="#475569" />
          <circle cx="50" cy="70" r="1.5" fill="#475569" />
          {/* Central metallic crest */}
          <circle cx="50" cy="54" r="7" fill="none" stroke="#475569" strokeWidth="2" />
          <circle cx="50" cy="54" r="3" fill="#475569" />
        </g>
      )}

      {name === 'Tân' && (
        <g id="Tan-Kim-Diamond">
          {/* Brilliant Cut Faceted Diamond */}
          <polygon points="32,46 68,46 78,54 50,78 22,54" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
          {/* Crown Triangular Facets */}
          <polygon points="32,46 42,54 22,54" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <polygon points="42,54 50,46 58,54" fill="#FFFFFF" stroke="#475569" strokeWidth="1" />
          <polygon points="32,46 50,46 42,54" fill="#F1F5F9" stroke="#475569" strokeWidth="1" />
          <polygon points="50,46 68,46 58,54" fill="#F1F5F9" stroke="#475569" strokeWidth="1" />
          <polygon points="68,46 78,54 58,54" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          {/* Pavilion Facets */}
          <polygon points="22,54 42,54 50,78" fill="#64748B" stroke="#475569" strokeWidth="1" />
          <polygon points="42,54 58,54 50,78" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
          <polygon points="58,54 78,54 50,78" fill="#475569" stroke="#475569" strokeWidth="1" />
          {/* 4-Point Star Glints */}
          <g fill="#FFFFFF">
            <polygon points="28,42 30,46 32,42 30,38" />
            <polygon points="26,44 30,46 34,44 30,42" />
            <polygon points="72,50 74,54 76,50 74,46" />
            <polygon points="70,52 74,54 78,52 74,50" />
            <polygon points="48,70 50,74 52,70 50,66" />
          </g>
        </g>
      )}

      {name === 'Nhâm' && (
        <g id="Nham-Thuy-Wave">
          {/* Ocean Water Swell */}
          <path
            d="M8 82 C16 78 24 74 36 78 C48 82 56 76 68 70 C78 65 86 68 94 72 V86 H8 Z"
            fill="#1E3A8A"
          />
          <path
            d="M8 78 C20 72 32 68 44 74 C56 80 66 72 76 62 C82 56 88 58 94 64 V84 H8 Z"
            fill="#1D4ED8"
          />
          {/* Curling Great Tidal Wave */}
          <path
            d="M10 84 C26 78 40 68 48 54 C54 44 60 38 68 38 C76 38 80 44 76 52 C72 60 64 62 58 58 C54 55 56 50 60 50 C63 50 64 53 62 55"
            fill="#0284C7"
          />
          {/* Cresting White Foam Caps */}
          <path
            d="M48 54 C52 46 58 38 68 38 C76 38 82 44 78 52 C74 46 70 42 64 42 C56 42 52 48 48 54 Z"
            fill="#FFFFFF"
          />
          <path
            d="M14 80 C24 74 36 70 46 74 C44 72 34 68 22 74 Z"
            fill="#BAE6FD"
          />
          <circle cx="70" cy="36" r="2" fill="#FFFFFF" />
          <circle cx="76" cy="40" r="1.5" fill="#FFFFFF" />
          <circle cx="82" cy="46" r="1.5" fill="#FFFFFF" />
        </g>
      )}

      {name === 'Quý' && (
        <g id="Quy-Thuy-Cloud-Rain">
          {/* Cumulus Rain Cloud Body */}
          <path
            d="M26 62 H74 C80 62 86 56 86 50 C86 44 80 39 74 40 C73 32 66 26 58 26 C52 26 46 30 44 35 C40 33 34 35 32 39 C25 40 20 46 20 52 C20 58 24 62 26 62 Z"
            fill="#38BDF8"
          />
          {/* Cloud Layer Shading & Highlights */}
          <path
            d="M32 62 H70 C75 62 80 57 80 52 C80 47 75 43 70 44 C69 37 63 32 56 32 C51 32 46 35 44 39 C41 38 36 39 34 43 C29 44 26 48 26 53 C26 58 29 62 32 62 Z"
            fill="#60A5FA"
          />
          <circle cx="56" cy="38" r="9" fill="#93C5FD" opacity="0.6" />
          {/* Falling Teardrop Raindrops */}
          <g fill="#38BDF8">
            <path d="M28 68 C28 68 26 73 26 75 C26 76.5 27 77.5 28 77.5 C29 77.5 30 76.5 30 75 C30 73 28 68 28 68 Z" />
            <path d="M40 70 C40 70 38 75 38 77 C38 78.5 39 79.5 40 79.5 C41 79.5 42 78.5 42 77 C42 75 40 70 40 70 Z" />
            <path d="M52 68 C52 68 50 73 50 75 C50 76.5 51 77.5 52 77.5 C53 77.5 54 76.5 54 75 C54 73 52 68 52 68 Z" />
            <path d="M64 70 C64 70 62 75 62 77 C62 78.5 63 79.5 64 79.5 C65 79.5 66 78.5 66 77 C66 75 64 70 64 70 Z" />
            <path d="M76 68 C76 68 74 73 74 75 C74 76.5 75 77.5 76 77.5 C77 77.5 78 76.5 78 75 C78 73 76 68 76 68 Z" />
            <path d="M34 80 C34 80 32 85 32 87 C32 88.5 33 89.5 34 89.5 C35 89.5 36 88.5 36 87 C36 85 34 80 34 80 Z" />
            <path d="M46 82 C46 82 44 87 44 89 C44 90.5 45 91.5 46 91.5 C47 91.5 48 90.5 48 89 C48 87 46 82 46 82 Z" />
            <path d="M58 80 C58 80 56 85 56 87 C56 88.5 57 89.5 58 89.5 C59 89.5 60 88.5 60 87 C60 85 58 80 58 80 Z" />
            <path d="M70 82 C70 82 68 87 68 89 C68 90.5 69 91.5 70 91.5 C71 91.5 72 90.5 72 89 C72 87 70 82 70 82 Z" />
          </g>
        </g>
      )}
    </svg>
  );
};

// ── BỘ 12 ĐỊA CHI BẢN ĐẦY ĐỦ (HỌA TIẾT DÂN GIAN ĐÔNG HỒ / HOA MAI CHUẨN XÁC) ─────────
export const FullChiGraphic: React.FC<CanChiArtworkProps> = ({
  name,
  size = 64,
  className = '',
  showText = true,
  showHanzi = true,
  darkBg = false
}) => {
  const meta = CHI_SYMBOLS_DATA[name] || { code: name, color: '#B45309' };
  const color = meta.color;
  const hanzi = meta.code;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
    >
      {darkBg && <rect width="100" height="100" rx="8" fill="#09090B" />}

      {/* 1. HÁN TỰ CHÌM Ở TRUNG TÂM / NỀN (THEO MẪU) */}
      {showHanzi && (
        <text
          x="50"
          y="78"
          textAnchor="middle"
          fill={color}
          fontSize="76"
          fontFamily="'Noto Serif SC', 'Songti SC', 'KaiTi', 'SimSun', serif"
          fontWeight="900"
          opacity="0.88"
        >
          {hanzi}
        </text>
      )}

      {/* 2. CHỮ TIẾNG VIỆT GÓC TRÊN BÊN TRÁI (THEO MẪU) */}
      {showText && (
        <text
          x="8"
          y="24"
          fill={color}
          fontSize="22"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        >
          {name}
        </text>
      )}

      {/* 3. TƯỢNG HÌNH NGHỆ THUẬT PHÍA TRƯỚC (FOREGROUND ILLUSTRATION) */}
      {name === 'Tý' && (
        <g id="Ty-Thuy-Rat">
          {/* Long Sinuous Tail */}
          <path d="M22 74 C14 70 8 58 12 42 C16 30 24 26 30 32 C34 36 32 46 26 52 C22 58 22 66 26 74" stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Mouse Body */}
          <path d="M24 74 C24 58 36 48 54 54 C64 57 74 60 80 64 C84 66 85 70 82 73 C76 76 66 78 56 80 C40 82 28 82 24 74 Z" fill="#1D4ED8" />
          {/* Mouse Head & Snout */}
          <path d="M68 56 L86 48 C88 47 90 49 89 51 L84 66 Z" fill="#1D4ED8" />
          <circle cx="74" cy="52" r="2.5" fill="#FFFFFF" />
          <circle cx="74.5" cy="51.5" r="1.2" fill="#09090B" />
          <ellipse cx="88" cy="49" rx="2" ry="1.5" fill="#F472B6" />
          {/* Whiskers */}
          <line x1="86" y1="48" x2="94" y2="44" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="86" y1="50" x2="95" y2="50" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="86" y1="52" x2="93" y2="56" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          {/* Upright Ear */}
          <path d="M64 52 C64 42 70 38 74 44 C72 48 68 52 64 52 Z" fill="#1D4ED8" />
          <path d="M66 50 C66 44 70 42 72 46" stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Plum Blossom Rosette on Flank */}
          <circle cx="44" cy="68" r="3" fill="#FFFFFF" />
          <circle cx="40" cy="64" r="2.2" fill="#FFFFFF" />
          <circle cx="48" cy="64" r="2.2" fill="#FFFFFF" />
          <circle cx="40" cy="72" r="2.2" fill="#FFFFFF" />
          <circle cx="48" cy="72" r="2.2" fill="#FFFFFF" />
          <circle cx="44" cy="68" r="1.2" fill="#1D4ED8" />
          {/* Shoulder floret & spiral */}
          <circle cx="60" cy="64" r="2.2" fill="#FFFFFF" />
          <circle cx="58" cy="61" r="1.6" fill="#FFFFFF" />
          <circle cx="62" cy="61" r="1.6" fill="#FFFFFF" />
          <circle cx="58" cy="67" r="1.6" fill="#FFFFFF" />
          <circle cx="62" cy="67" r="1.6" fill="#FFFFFF" />
          <circle cx="60" cy="64" r="0.9" fill="#1D4ED8" />
          <path d="M34 62 C40 56 50 62 60 58" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      )}

      {name === 'Sửu' && (
        <g id="Suu-Tho-Ox">
          {/* Charging Golden Ox Body */}
          <path d="M18 56 C24 50 36 48 54 52 C64 54 74 58 84 66 L78 80 H68 L64 72 H42 L38 80 H28 L24 68 L18 56 Z" fill="#D97706" />
          {/* 4 Strong Hooves */}
          <rect x="26" y="78" width="8" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="38" y="76" width="8" height="7" rx="1.5" fill="#FFFFFF" />
          <rect x="66" y="76" width="8" height="7" rx="1.5" fill="#FFFFFF" />
          <rect x="76" y="76" width="8" height="7" rx="1.5" fill="#FFFFFF" />
          {/* Head & Curved Horns */}
          <path d="M74 62 L88 64 L86 76 L76 72 Z" fill="#D97706" />
          <path d="M84 62 C88 52 96 54 94 62" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M78 60 C80 50 86 52 84 58" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="82" cy="66" r="2" fill="#FFFFFF" />
          <circle cx="82.5" cy="66" r="1" fill="#09090B" />
          {/* Tail flicking */}
          <path d="M18 56 C14 54 10 58 12 64 C14 66 16 64 15 60" stroke="#D97706" strokeWidth="2.5" fill="none" />
          {/* White Rosette on Flank */}
          <circle cx="36" cy="60" r="3.5" fill="#FFFFFF" />
          <circle cx="31" cy="56" r="2.5" fill="#FFFFFF" />
          <circle cx="41" cy="56" r="2.5" fill="#FFFFFF" />
          <circle cx="31" cy="64" r="2.5" fill="#FFFFFF" />
          <circle cx="41" cy="64" r="2.5" fill="#FFFFFF" />
          <circle cx="36" cy="60" r="1.5" fill="#D97706" />
          {/* Shoulder plum blossoms */}
          <circle cx="56" cy="62" r="2.5" fill="#FFFFFF" />
          <circle cx="53" cy="59" r="1.8" fill="#FFFFFF" />
          <circle cx="59" cy="59" r="1.8" fill="#FFFFFF" />
          <circle cx="53" cy="65" r="1.8" fill="#FFFFFF" />
          <circle cx="59" cy="65" r="1.8" fill="#FFFFFF" />
          <circle cx="56" cy="62" r="1" fill="#D97706" />
          <path d="M30 52 C42 46 54 50 66 48" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
      )}

      {name === 'Dần' && (
        <g id="Dan-Moc-Tiger">
          {/* Roaring Emerald Tiger looking back */}
          <path d="M26 84 C24 72 26 56 42 54 C54 52 64 56 72 64 L78 84 H68 L64 74 H48 L46 84 H36 L34 76 L26 84 Z" fill="#009A44" />
          {/* Head looking back upward with open roar */}
          <path d="M66 58 L76 44 L86 52 L78 64 Z" fill="#009A44" />
          <path d="M78 44 L86 48 L82 54 Z" fill="#FFFFFF" />
          <circle cx="74" cy="48" r="2.5" fill="#FFFFFF" />
          <circle cx="74.5" cy="48" r="1.2" fill="#09090B" />
          {/* Whiskers & Fangs */}
          <line x1="84" y1="48" x2="94" y2="44" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="84" y1="51" x2="95" y2="51" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          {/* Tiger Tail with White Rings */}
          <path d="M26 80 C18 78 12 68 14 54 C16 46 22 42 26 46 C28 50 26 58 24 64" stroke="#009A44" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="16" cy="52" r="1.5" fill="#FFFFFF" />
          <circle cx="18" cy="60" r="1.5" fill="#FFFFFF" />
          <circle cx="22" cy="70" r="1.5" fill="#FFFFFF" />
          {/* White Tiger Stripes & Rosette */}
          <path d="M46 54 L44 64 M52 54 L50 64 M58 56 L56 66 M64 60 L62 68" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="36" cy="68" r="3" fill="#FFFFFF" />
          <circle cx="32" cy="64" r="2" fill="#FFFFFF" />
          <circle cx="40" cy="64" r="2" fill="#FFFFFF" />
          <circle cx="32" cy="72" r="2" fill="#FFFFFF" />
          <circle cx="40" cy="72" r="2" fill="#FFFFFF" />
          <circle cx="36" cy="68" r="1.2" fill="#009A44" />
          {/* Claws */}
          <rect x="36" y="82" width="8" height="4" rx="1.5" fill="#FFFFFF" />
          <rect x="68" y="82" width="8" height="4" rx="1.5" fill="#FFFFFF" />
        </g>
      )}

      {name === 'Mão' && (
        <g id="Mao-Moc-Rabbit">
          {/* Sitting Green Rabbit Body */}
          <path d="M28 82 C24 74 28 64 38 60 C48 56 60 58 68 66 L74 82 H28 Z" fill="#009A44" />
          {/* Rabbit Head & Tall Perked Ears */}
          <path d="M60 62 L74 54 L78 64 L68 70 Z" fill="#009A44" />
          <path d="M66 54 C66 40 70 34 74 38 C72 46 70 52 68 54 Z" fill="#009A44" />
          <path d="M68 52 C68 42 70 38 72 42" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M72 56 C74 44 80 40 82 46 C80 52 78 56 76 58 Z" fill="#009A44" />
          <path d="M74 54 C76 46 80 44 80 48" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="72" cy="60" r="2" fill="#FFFFFF" />
          <circle cx="72.5" cy="60" r="1" fill="#09090B" />
          {/* Whiskers */}
          <line x1="78" y1="62" x2="86" y2="60" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="78" y1="64" x2="86" y2="65" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          {/* Fluffy tail */}
          <circle cx="26" cy="76" r="4.5" fill="#009A44" />
          <circle cx="26" cy="76" r="2.5" fill="#FFFFFF" />
          {/* White Plum Blossom Rosette on Flank */}
          <circle cx="44" cy="70" r="3.2" fill="#FFFFFF" />
          <circle cx="40" cy="66" r="2.2" fill="#FFFFFF" />
          <circle cx="48" cy="66" r="2.2" fill="#FFFFFF" />
          <circle cx="40" cy="74" r="2.2" fill="#FFFFFF" />
          <circle cx="48" cy="74" r="2.2" fill="#FFFFFF" />
          <circle cx="44" cy="70" r="1.3" fill="#009A44" />
          {/* Chest florets */}
          <circle cx="58" cy="68" r="2" fill="#FFFFFF" />
          <circle cx="58" cy="74" r="2" fill="#FFFFFF" />
        </g>
      )}

      {name === 'Thìn' && (
        <g id="Thin-Tho-Dragon">
          {/* Soaring Golden Serpentine Dragon */}
          <path
            d="M16 82 C22 72 32 72 40 78 C48 84 56 86 64 78 C72 70 70 56 64 48 C60 42 66 36 74 38 C80 40 84 46 86 52"
            stroke="#D97706"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          {/* Dragon Head with Antlers & Wide Open Jaws */}
          <path d="M78 40 L88 34 L94 44 L86 48 Z" fill="#D97706" />
          <path d="M84 34 L88 24 L94 30 Z" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="84" cy="38" r="2.5" fill="#FFFFFF" />
          <circle cx="84.5" cy="38" r="1.2" fill="#09090B" />
          {/* Whiskers & Flaming Pearl */}
          <path d="M92 40 Q98 36 94 48" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <circle cx="92" cy="56" r="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.2" />
          {/* 4 Clawed Legs */}
          <path d="M30 82 L26 88 M46 80 L50 88 M60 74 L66 82 M68 54 L76 58" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          {/* White Scales and Plum Blossoms along serpentine body */}
          <circle cx="34" cy="78" r="2" fill="#FFFFFF" />
          <circle cx="42" cy="78" r="2" fill="#FFFFFF" />
          <circle cx="50" cy="80" r="2" fill="#FFFFFF" />
          <circle cx="58" cy="76" r="2" fill="#FFFFFF" />
          <circle cx="64" cy="68" r="2" fill="#FFFFFF" />
          <circle cx="66" cy="58" r="2" fill="#FFFFFF" />
          <path d="M30 76 Q38 72 46 76" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <path d="M52 78 Q60 74 66 68" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
        </g>
      )}

      {name === 'Tỵ' && (
        <g id="Ty-Hoa-Snake">
          {/* Coiled Crimson Red Snake Body */}
          <path
            d="M26 82 C16 78 14 66 22 58 C32 48 48 48 58 56 C68 64 78 68 84 62 C88 56 86 46 78 42 C70 38 66 42 62 46"
            stroke="#DC2626"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          {/* Snake Head */}
          <ellipse cx="60" cy="46" rx="7" ry="5.5" fill="#DC2626" />
          <circle cx="58" cy="44" r="2" fill="#FFFFFF" />
          <circle cx="58" cy="44" r="1" fill="#09090B" />
          {/* Forked Tongue */}
          <path d="M54 47 L46 48 L42 45 M46 48 L42 51" stroke="#F43F5E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* White Plum Blossom Garland along body */}
          <g fill="#FFFFFF">
            <circle cx="24" cy="68" r="2.5" />
            <circle cx="34" cy="54" r="2.5" />
            <circle cx="46" cy="52" r="2.5" />
            <circle cx="58" cy="58" r="2.5" />
            <circle cx="70" cy="64" r="2.5" />
            <circle cx="80" cy="62" r="2.5" />
            <circle cx="78" cy="48" r="2" />
          </g>
          {/* Crosshatch Belly Scales */}
          <path d="M22 62 L26 66 M32 50 L36 54 M44 50 L48 54 M56 56 L60 60 M68 62 L72 66" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}

      {name === 'Ngọ' && (
        <g id="Ngo-Hoa-Horse">
          {/* Rearing Stallion Body */}
          <path d="M26 86 C28 72 32 64 42 60 C52 56 60 52 68 44 L78 52 L68 62 C64 72 68 80 72 86 H62 L56 74 H42 L38 86 H26 Z" fill="#DC2626" />
          {/* Rearing Front Legs */}
          <path d="M64 54 L76 44 L86 46 M66 58 L78 52 L84 56" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="86" cy="46" r="2" fill="#FFFFFF" />
          <circle cx="84" cy="56" r="2" fill="#FFFFFF" />
          {/* Stallion Head & Flowing Wind-Swept Mane */}
          <path d="M66 46 L76 34 L84 38 L76 48 Z" fill="#DC2626" />
          <polygon points="74,34 76,26 80,32" fill="#DC2626" />
          <circle cx="74" cy="38" r="2" fill="#FFFFFF" />
          <circle cx="74.5" cy="38" r="1" fill="#09090B" />
          <path d="M68 44 C64 36 60 40 56 46 C58 38 62 34 66 36" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Flowing Plume Tail */}
          <path d="M26 82 C16 78 12 66 16 54 C20 46 24 50 22 62" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Plum Blossom Rosette on Hip */}
          <circle cx="38" cy="68" r="3.2" fill="#FFFFFF" />
          <circle cx="34" cy="64" r="2.2" fill="#FFFFFF" />
          <circle cx="42" cy="64" r="2.2" fill="#FFFFFF" />
          <circle cx="34" cy="72" r="2.2" fill="#FFFFFF" />
          <circle cx="42" cy="72" r="2.2" fill="#FFFFFF" />
          <circle cx="38" cy="68" r="1.3" fill="#DC2626" />
          {/* Star-burst flecks on shoulder */}
          <circle cx="56" cy="62" r="1.8" fill="#FFFFFF" />
          <circle cx="62" cy="60" r="1.8" fill="#FFFFFF" />
          <circle cx="58" cy="66" r="1.8" fill="#FFFFFF" />
        </g>
      )}

      {name === 'Mùi' && (
        <g id="Mui-Tho-Goat">
          {/* Stepping Terracotta Mountain Goat */}
          <path d="M22 64 C28 56 40 54 54 56 C64 58 72 64 78 72 L74 86 H66 L62 76 H42 L38 86 H30 L28 72 L22 64 Z" fill="#EA580C" />
          {/* Head, Ridged Curved Horns & Beard */}
          <path d="M70 64 L82 58 L84 70 L74 74 Z" fill="#EA580C" />
          <path d="M78 70 L82 78 L80 72 Z" fill="#EA580C" />
          <path d="M74 58 C74 44 84 40 88 48 C84 50 80 54 78 58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M70 56 C70 46 78 44 82 50" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="76" cy="62" r="2" fill="#FFFFFF" />
          <circle cx="76.5" cy="62" r="1" fill="#09090B" />
          {/* Raised Front Leg Hoof */}
          <rect x="66" y="82" width="7" height="4" rx="1.5" fill="#FFFFFF" />
          <rect x="30" y="82" width="7" height="4" rx="1.5" fill="#FFFFFF" />
          {/* White Plum Blossom Rosette on Flank */}
          <circle cx="38" cy="66" r="3.2" fill="#FFFFFF" />
          <circle cx="34" cy="62" r="2.2" fill="#FFFFFF" />
          <circle cx="42" cy="62" r="2.2" fill="#FFFFFF" />
          <circle cx="34" cy="70" r="2.2" fill="#FFFFFF" />
          <circle cx="42" cy="70" r="2.2" fill="#FFFFFF" />
          <circle cx="38" cy="66" r="1.3" fill="#EA580C" />
          {/* Shoulder floral petals */}
          <circle cx="56" cy="64" r="2" fill="#FFFFFF" />
          <circle cx="62" cy="64" r="2" fill="#FFFFFF" />
        </g>
      )}

      {name === 'Thân' && (
        <g id="Than-Kim-Monkey">
          {/* Perched Monkey Body holding sacred peach */}
          <path d="M32 82 C28 72 32 62 42 58 C50 54 58 56 64 64 L68 82 H32 Z" fill="#64748B" />
          {/* Monkey Head with Round Ears */}
          <circle cx="56" cy="50" r="9" fill="#64748B" />
          <circle cx="47" cy="48" r="3.5" fill="#64748B" />
          <circle cx="65" cy="48" r="3.5" fill="#64748B" />
          <circle cx="53" cy="50" r="2" fill="#FFFFFF" />
          <circle cx="59" cy="50" r="2" fill="#FFFFFF" />
          <circle cx="53" cy="50" r="1" fill="#09090B" />
          <circle cx="59" cy="50" r="1" fill="#09090B" />
          {/* Long Curled Tail */}
          <path d="M32 78 C22 74 16 62 18 50 C20 42 26 44 24 54" stroke="#64748B" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Sacred Peach in Hands */}
          <path d="M62 68 C62 62 70 58 76 64 C80 68 78 76 72 78 C66 78 62 74 62 68 Z" fill="#F43F5E" />
          <circle cx="72" cy="66" r="3" fill="#FDE047" />
          {/* White Plum Blossom Rosette on Hip */}
          <circle cx="40" cy="72" r="2.8" fill="#FFFFFF" />
          <circle cx="36" cy="68" r="1.8" fill="#FFFFFF" />
          <circle cx="44" cy="68" r="1.8" fill="#FFFFFF" />
          <circle cx="36" cy="76" r="1.8" fill="#FFFFFF" />
          <circle cx="44" cy="76" r="1.8" fill="#FFFFFF" />
          <circle cx="40" cy="72" r="1" fill="#64748B" />
        </g>
      )}

      {name === 'Dậu' && (
        <g id="Dau-Kim-Rooster">
          {/* Crowing Rooster Body & Sickle Tail Feathers */}
          <path d="M42 66 C42 58 48 52 58 54 C66 56 70 62 72 72 L70 84 H62 L60 76 H50 L48 84 H42 L42 66 Z" fill="#64748B" />
          {/* Magnificent Arching Tail Feathers */}
          <path d="M44 68 C34 60 22 52 24 38 C32 46 38 54 44 62" stroke="#64748B" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M44 68 C32 64 26 58 28 46 C34 52 40 60 46 64" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Rooster Head, Serrated Comb & Throat Wattle */}
          <path d="M64 54 L74 44 L78 52 L70 58 Z" fill="#64748B" />
          <polygon points="68,44 72,36 76,42 80,36 82,46" fill="#F43F5E" />
          <circle cx="78" cy="54" r="3" fill="#F43F5E" />
          <polygon points="76,46 86,48 78,52" fill="#FACC15" />
          <circle cx="72" cy="48" r="1.8" fill="#FFFFFF" />
          <circle cx="72.5" cy="48" r="0.9" fill="#09090B" />
          {/* White Plum Blossom on Wing */}
          <circle cx="54" cy="66" r="3" fill="#FFFFFF" />
          <circle cx="50" cy="62" r="2" fill="#FFFFFF" />
          <circle cx="58" cy="62" r="2" fill="#FFFFFF" />
          <circle cx="50" cy="70" r="2" fill="#FFFFFF" />
          <circle cx="58" cy="70" r="2" fill="#FFFFFF" />
          <circle cx="54" cy="66" r="1.2" fill="#64748B" />
        </g>
      )}

      {name === 'Tuất' && (
        <g id="Tuat-Tho-Dog">
          {/* Standing Proud Golden Dog */}
          <path d="M26 68 C32 60 44 58 56 60 C66 62 72 68 76 74 L74 86 H66 L62 76 H44 L40 86 H32 L30 74 L26 68 Z" fill="#B45309" />
          {/* Dog Head, Alert Ears & Paw Raised */}
          <path d="M68 64 L78 54 L86 62 L76 72 Z" fill="#B45309" />
          <polygon points="72,56 76,44 82,52" fill="#B45309" />
          <circle cx="76" cy="60" r="2" fill="#FFFFFF" />
          <circle cx="76.5" cy="60" r="1" fill="#09090B" />
          <circle cx="86" cy="62" r="2" fill="#09090B" />
          {/* Paw raised */}
          <path d="M72 74 L82 72 L84 76" stroke="#B45309" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="84" cy="74" r="2" fill="#FFFFFF" />
          {/* Curly Plume Tail High */}
          <path d="M26 68 C18 64 16 52 22 46 C28 42 32 48 28 58" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* White Four-Leaf Flower on Body */}
          <circle cx="44" cy="68" r="3.2" fill="#FFFFFF" />
          <circle cx="40" cy="64" r="2.2" fill="#FFFFFF" />
          <circle cx="48" cy="64" r="2.2" fill="#FFFFFF" />
          <circle cx="40" cy="72" r="2.2" fill="#FFFFFF" />
          <circle cx="48" cy="72" r="2.2" fill="#FFFFFF" />
          <circle cx="44" cy="68" r="1.3" fill="#B45309" />
          <circle cx="58" cy="66" r="2" fill="#FFFFFF" />
        </g>
      )}

      {name === 'Hợi' && (
        <g id="Hoi-Thuy-Pig">
          {/* Plump Indigo Pig Body */}
          <path d="M22 68 C20 58 26 50 40 48 C54 46 68 50 76 56 L82 66 L78 80 H68 L64 74 H40 L36 80 H28 L24 74 L22 68 Z" fill="#1D4ED8" />
          {/* Pig Head with Flat Snout & Folded Ears */}
          <path d="M70 56 L84 62 L80 72 L70 70 Z" fill="#1D4ED8" />
          <polygon points="70,54 74,44 80,50" fill="#1D4ED8" />
          <ellipse cx="84" cy="66" rx="3" ry="4.5" fill="#3B82F6" />
          <circle cx="83.5" cy="65" r="1" fill="#FFFFFF" />
          <circle cx="83.5" cy="67" r="1" fill="#FFFFFF" />
          <circle cx="76" cy="60" r="2" fill="#FFFFFF" />
          <circle cx="76.5" cy="60" r="1" fill="#09090B" />
          {/* Curled Tail */}
          <path d="M22 66 C16 64 14 70 16 74 C18 76 22 72 20 68" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* White Plum Blossom Rosette on Flank */}
          <circle cx="42" cy="62" r="3.2" fill="#FFFFFF" />
          <circle cx="38" cy="58" r="2.2" fill="#FFFFFF" />
          <circle cx="46" cy="58" r="2.2" fill="#FFFFFF" />
          <circle cx="38" cy="66" r="2.2" fill="#FFFFFF" />
          <circle cx="46" cy="66" r="2.2" fill="#FFFFFF" />
          <circle cx="42" cy="62" r="1.3" fill="#1D4ED8" />
          {/* Second floret on shoulder */}
          <circle cx="58" cy="62" r="2.2" fill="#FFFFFF" />
          <circle cx="55" cy="59" r="1.6" fill="#FFFFFF" />
          <circle cx="61" cy="59" r="1.6" fill="#FFFFFF" />
          <circle cx="55" cy="65" r="1.6" fill="#FFFFFF" />
          <circle cx="61" cy="65" r="1.6" fill="#FFFFFF" />
          <circle cx="58" cy="62" r="0.9" fill="#1D4ED8" />
        </g>
      )}
    </svg>
  );
};

