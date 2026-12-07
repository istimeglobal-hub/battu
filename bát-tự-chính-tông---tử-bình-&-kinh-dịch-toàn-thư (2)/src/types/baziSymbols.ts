export interface SymbolMeta {
  code: string;
  name: string;
  element: string;
  symbolName: string;
  symbolDescription: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

// ── 10 THIÊN CAN (HEAVENLY STEMS) ──────────────────────────────────
export const CAN_SYMBOLS_DATA: Record<string, SymbolMeta> = {
  'Giáp': {
    code: '甲',
    name: 'Giáp',
    element: 'Mộc',
    symbolName: 'Cây to (Đại thụ)',
    symbolDescription: 'Cây cổ thụ vững chãi, tán lá sum suê, thẳng thắn và kiên định',
    color: '#15803D',
    bgColor: '#DCFCE7',
    borderColor: '#86EFAC'
  },
  'Ất': {
    code: '乙',
    name: 'Ất',
    element: 'Mộc',
    symbolName: 'Cỏ hoa (Dây leo)',
    symbolDescription: 'Cỏ cây hoa lá mềm mại, uyển chuyển, thích nghi tốt và khéo léo',
    color: '#16A34A',
    bgColor: '#F0FDF4',
    borderColor: '#BBF7D0'
  },
  'Bính': {
    code: '丙',
    name: 'Bính',
    element: 'Hỏa',
    symbolName: 'Mặt trời (Thái dương)',
    symbolDescription: 'Mặt trời chói lọi, ấm áp, hào sảng, soi sáng vạn vật',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    borderColor: '#FCA5A5'
  },
  'Đinh': {
    code: '丁',
    name: 'Đinh',
    element: 'Hỏa',
    symbolName: 'Ngọn lửa (Đèn dầu/Ngọn đuốc)',
    symbolDescription: 'Ngọn lửa đèn, ngọn đuốc ấm cúng, tinh tế, nội tâm ấm áp',
    color: '#EA580C',
    bgColor: '#FFEDD5',
    borderColor: '#FDBA74'
  },
  'Mậu': {
    code: '戊',
    name: 'Mậu',
    element: 'Thổ',
    symbolName: 'Núi cao (Thành trì)',
    symbolDescription: 'Núi non hùng vĩ, đất dày vững chắc, bao dung và uy nghiêm',
    color: '#B45309',
    bgColor: '#FEF3C7',
    borderColor: '#FDE68A'
  },
  'Kỷ': {
    code: '己',
    name: 'Kỷ',
    element: 'Thổ',
    symbolName: 'Đất ruộng (Điền viên chi thổ)',
    symbolDescription: 'Đất phù sa phì nhiêu màu mỡ, nuôi dưỡng vạn vật, khiêm nhường',
    color: '#A16207',
    bgColor: '#FEF9C3',
    borderColor: '#FEF08A'
  },
  'Canh': {
    code: '庚',
    name: 'Canh',
    element: 'Kim',
    symbolName: 'Kim loại lớn (Thép/Đao kiếm & Khiên)',
    symbolDescription: 'Khối kim loại cứng rắn, đao kiếm báu, quyết đoán và trọng nghĩa khí',
    color: '#475569',
    bgColor: '#F1F5F9',
    borderColor: '#CBD5E1'
  },
  'Tân': {
    code: '辛',
    name: 'Tân',
    element: 'Kim',
    symbolName: 'Trang sức (Kim cương/Ngọc bích)',
    symbolDescription: 'Kim cương, nhẫn ngọc, trang sức lấp lánh quý giá, thanh lịch và mẫn cảm',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    borderColor: '#BAE6FD'
  },
  'Nhâm': {
    code: '壬',
    name: 'Nhâm',
    element: 'Thủy',
    symbolName: 'Sóng biển (Đại dương/Sông lớn)',
    symbolDescription: 'Sóng biển cuộn trào, dòng sông lớn cuồn cuộn, thông minh và phóng khoáng',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    borderColor: '#93C5FD'
  },
  'Quý': {
    code: '癸',
    name: 'Quý',
    element: 'Thủy',
    symbolName: 'Mưa (Mây mưa/Vũ lộ)',
    symbolDescription: 'Mưa lành tưới mát vạn vật, giọt sương dịu êm, mềm mỏng và sâu sắc',
    color: '#0D9488',
    bgColor: '#CCFBF1',
    borderColor: '#99F6E4'
  }
};

// ── 12 ĐỊA CHI (EARTHLY BRANCHES) ──────────────────────────────────
export const CHI_SYMBOLS_DATA: Record<string, SymbolMeta> = {
  'Tý': {
    code: '子',
    name: 'Tý',
    element: 'Thủy',
    symbolName: 'Chuột (Thủy)',
    symbolDescription: 'Lanh lợi, thông minh, khả năng sinh sôi và tính cơ hội cao',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    borderColor: '#BFDBFE'
  },
  'Sửu': {
    code: '丑',
    name: 'Sửu',
    element: 'Thổ',
    symbolName: 'Trâu (Thổ)',
    symbolDescription: 'Chăm chỉ, kiên trì, đáng tin cậy, bền bỉ và chất phác',
    color: '#B45309',
    bgColor: '#FEF3C7',
    borderColor: '#FDE68A'
  },
  'Dần': {
    code: '寅',
    name: 'Dần',
    element: 'Mộc',
    symbolName: 'Hổ (Mộc)',
    symbolDescription: 'Dũng mãnh, quyết đoán, phong thái thủ lĩnh, dám nghĩ dám làm',
    color: '#15803D',
    bgColor: '#DCFCE7',
    borderColor: '#86EFAC'
  },
  'Mão': {
    code: '卯',
    name: 'Mão',
    element: 'Mộc',
    symbolName: 'Mèo / Thỏ (Mộc)',
    symbolDescription: 'Nhanh nhẹn, duyên dáng, nhạy cảm, giao thiệp khéo léo',
    color: '#16A34A',
    bgColor: '#F0FDF4',
    borderColor: '#BBF7D0'
  },
  'Thìn': {
    code: '辰',
    name: 'Thìn',
    element: 'Thổ',
    symbolName: 'Rồng (Thổ)',
    symbolDescription: 'Uy quyền, biến hóa khôn lường, tham vọng lớn, biểu tượng phú quý',
    color: '#B45309',
    bgColor: '#FEF3C7',
    borderColor: '#FDE68A'
  },
  'Tỵ': {
    code: '巳',
    name: 'Tỵ',
    element: 'Hỏa',
    symbolName: 'Rắn (Hỏa)',
    symbolDescription: 'Sâu sắc, cẩn trọng, bí ẩn, trực giác nhạy bén và bình tĩnh',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    borderColor: '#FCA5A5'
  },
  'Ngọ': {
    code: '午',
    name: 'Ngọ',
    element: 'Hỏa',
    symbolName: 'Ngựa (Hỏa)',
    symbolDescription: 'Tự do, nhiệt huyết, tốc độ, yêu chuộng độc lập và khám phá',
    color: '#EA580C',
    bgColor: '#FFEDD5',
    borderColor: '#FDBA74'
  },
  'Mùi': {
    code: '未',
    name: 'Mùi',
    element: 'Thổ',
    symbolName: 'Dê (Thổ)',
    symbolDescription: 'Ôn hòa, lương thiện, nghệ thuật, giàu lòng trắc ẩn',
    color: '#A16207',
    bgColor: '#FEF9C3',
    borderColor: '#FEF08A'
  },
  'Thân': {
    code: '申',
    name: 'Thân',
    element: 'Kim',
    symbolName: 'Khỉ (Kim)',
    symbolDescription: 'Thông minh, hoạt bát, sáng tạo, ứng biến linh hoạt tài tình',
    color: '#475569',
    bgColor: '#F1F5F9',
    borderColor: '#CBD5E1'
  },
  'Dậu': {
    code: '酉',
    name: 'Dậu',
    element: 'Kim',
    symbolName: 'Gà (Kim)',
    symbolDescription: 'Đúng giờ, tinh tế, quy củ, chăm chút diện mạo và tỉ mỉ',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    borderColor: '#BAE6FD'
  },
  'Tuất': {
    code: '戌',
    name: 'Tuất',
    element: 'Thổ',
    symbolName: 'Chó (Thổ)',
    symbolDescription: 'Trung thành, thẳng thắn, chính trực, bảo vệ người thân',
    color: '#B45309',
    bgColor: '#FEF3C7',
    borderColor: '#FDE68A'
  },
  'Hợi': {
    code: '亥',
    name: 'Hợi',
    element: 'Thủy',
    symbolName: 'Lợn (Thủy)',
    symbolDescription: 'Hào phóng, an nhàn, chân thành, phúc lộc viên mãn',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    borderColor: '#BFDBFE'
  }
};
