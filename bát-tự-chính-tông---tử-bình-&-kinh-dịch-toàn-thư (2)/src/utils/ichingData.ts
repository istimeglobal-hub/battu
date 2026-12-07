export interface HexagramMeta {
  number: number;
  name: string;
  hanzi: string;
  symbol: string;
  vietnameseName: string;
  trigramUpper: string;
  trigramLower: string;
  lines: number[]; // 1 for solid (Yang), 0 for broken (Yin) from line 1 (bottom) to line 6 (top)
  nature: string;
  quaiTu: string;
  tuongTruyen: string;
  summary: string;
  element: string;
}

// 8 Quẻ Đơn (Bát Quái)
export const TRIGRAMS: Record<string, { symbol: string; element: string; nature: string; lines: [number, number, number] }> = {
  'Càn': { symbol: '☰', element: 'Kim', nature: 'Trời', lines: [1, 1, 1] },
  'Đoài': { symbol: '☱', element: 'Kim', nature: 'Đầm', lines: [1, 1, 0] },
  'Ly': { symbol: '☲', element: 'Hỏa', nature: 'Lửa', lines: [1, 0, 1] },
  'Chấn': { symbol: '☳', element: 'Mộc', nature: 'Sấm', lines: [1, 0, 0] },
  'Tốn': { symbol: '☴', element: 'Mộc', nature: 'Gió', lines: [0, 1, 1] },
  'Khảm': { symbol: '☵', element: 'Thủy', nature: 'Nước', lines: [0, 1, 0] },
  'Cấn': { symbol: '☶', element: 'Thổ', nature: 'Núi', lines: [0, 0, 1] },
  'Khôn': { symbol: '☷', element: 'Thổ', nature: 'Đất', lines: [0, 0, 0] }
};

export function getLineName(position: number, isYang: boolean): string {
  const yangNames = ['', 'Sơ Cửu', 'Cửu Nhị', 'Cửu Tam', 'Cửu Tứ', 'Cửu Ngũ', 'Thượng Cửu'];
  const yinNames = ['', 'Sơ Lục', 'Lục Nhị', 'Lục Tam', 'Lục Tứ', 'Lục Ngũ', 'Thượng Lục'];
  return isYang ? yangNames[position] : yinNames[position];
}

// 64 Quẻ Chu Dịch trọn vẹn theo Văn Vương Bát Quái
export const HEXAGRAMS_64: HexagramMeta[] = [
  {
    number: 1, name: 'Thuần Càn', hanzi: '乾', symbol: '䷀', vietnameseName: 'Càn vi Thiên',
    trigramUpper: 'Càn', trigramLower: 'Càn', lines: [1,1,1,1,1,1],
    nature: 'Trời — Cương kiện, quang minh',
    quaiTu: 'Nguyên, hanh, lợi, trinh.',
    tuongTruyen: 'Thiên hành kiện, quân tử dĩ tự cường bất tức.',
    summary: 'Đại Cát hanh thông, tượng trưng cho sức mạnh cương kiện, đạo trời quang minh.',
    element: 'Kim'
  },
  {
    number: 2, name: 'Thuần Khôn', hanzi: '坤', symbol: '䷁', vietnameseName: 'Khôn vi Địa',
    trigramUpper: 'Khôn', trigramLower: 'Khôn', lines: [0,0,0,0,0,0],
    nature: 'Đất — Nhu thuận, bao dung',
    quaiTu: 'Nguyên hanh, lợi tẫn mã chi trinh.',
    tuongTruyen: 'Địa thế khôn, quân tử dĩ hậu đức tải vật.',
    summary: 'Nhu thuận, bền bỉ kiên trì, bao dung vạn vật, lấy tĩnh chế động.',
    element: 'Thổ'
  },
  {
    number: 3, name: 'Thủy Lôi Truân', hanzi: '屯', symbol: '䷂', vietnameseName: 'Thủy Lôi Truân',
    trigramUpper: 'Khảm', trigramLower: 'Chấn', lines: [1,0,0,0,1,0],
    nature: 'Mầm non đội đất — Gian nan khởi đầu',
    quaiTu: 'Nguyên, hanh, lợi, trinh. Vật dụng hữu du vãng, lợi kiến hầu.',
    tuongTruyen: 'Vân lôi Truân, quân tử dĩ kinh luân.',
    summary: 'Gian nan buổi đầu, mầm non vượt đất, cẩn trọng lập mưu chờ thời.',
    element: 'Thủy'
  },
  {
    number: 4, name: 'Sơn Thủy Mông', hanzi: '蒙', symbol: '䷃', vietnameseName: 'Sơn Thủy Mông',
    trigramUpper: 'Cấn', trigramLower: 'Khảm', lines: [0,1,0,0,0,1],
    nature: 'Suối dưới chân núi — Non trẻ mờ mịt, khai sáng',
    quaiTu: 'Hanh. Phỉ ngã cầu đồng mông, đồng mông cầu ngã.',
    tuongTruyen: 'Sơn hạ xuất tuyền, Mông, quân tử dĩ quả hành dục đức.',
    summary: 'Khởi đầu non trẻ, cần tìm minh sư chỉ điểm, khai sáng trí tuệ.',
    element: 'Thổ'
  },
  {
    number: 5, name: 'Thủy Thiên Nhu', hanzi: '需', symbol: '䷄', vietnameseName: 'Thủy Thiên Nhu',
    trigramUpper: 'Khảm', trigramLower: 'Càn', lines: [1,1,1,0,1,0],
    nature: 'Mây đọng trên trời — Chờ đợi thời cơ, tích dưỡng',
    quaiTu: 'Hữu phu, quang hanh, trinh cát, lợi thiệp đại xuyên.',
    tuongTruyen: 'Vân thượng vu thiên, Nhu, quân tử dĩ ẩm thực yến lạc.',
    summary: 'Chờ đợi thời cơ chín muồi, tích lũy nội lực, tất thành đại sự.',
    element: 'Thủy'
  },
  {
    number: 6, name: 'Thiên Thủy Tụng', hanzi: '訟', symbol: '䷅', vietnameseName: 'Thiên Thủy Tụng',
    trigramUpper: 'Càn', trigramLower: 'Khảm', lines: [0,1,0,1,1,1],
    nature: 'Trời nước nghịch hướng — Tranh chấp bất hòa',
    quaiTu: 'Hữu phu, trất dịch, thích trung cát, chung hung.',
    tuongTruyen: 'Thiên dữ thủy vi hành, Tụng, quân tử dĩ tác sự mưu thủy.',
    summary: 'Tranh chấp bất hòa, dĩ hòa vi quý, không nên kiện tụng tranh thắng bại.',
    element: 'Kim'
  },
  {
    number: 7, name: 'Địa Thủy Sư', hanzi: '師', symbol: '䷆', vietnameseName: 'Địa Thủy Sư',
    trigramUpper: 'Khôn', trigramLower: 'Khảm', lines: [0,1,0,0,0,0],
    nature: 'Nước trong lòng đất — Dụng binh kỷ luật, tập hợp chúng dân',
    quaiTu: 'Trinh, trượng nhân cát, vô cữu.',
    tuongTruyen: 'Địa trung hữu thủy, Sư, quân tử dĩ dung dân súc chúng.',
    summary: 'Kỷ luật nghiêm minh, tập hợp sức mạnh tập thể, chính nghĩa tất thắng.',
    element: 'Thổ'
  },
  {
    number: 8, name: 'Thủy Địa Tỷ', hanzi: '比', symbol: '䷇', vietnameseName: 'Thủy Địa Tỷ',
    trigramUpper: 'Khảm', trigramLower: 'Khôn', lines: [0,0,0,0,1,0],
    nature: 'Nước nhuần trên đất — Thân ái gắn kết, tương trợ',
    quaiTu: 'Cát. Nguyên phệ, nguyên vĩnh trinh, vô cữu.',
    tuongTruyen: 'Địa thượng hữu thủy, Tỷ, tiên vương dĩ kiến vạn quốc, thân chư hầu.',
    summary: 'Thân thiết gắn bó, tương trợ lẫn nhau, đồng tâm hiệp lực tạo phúc lớn.',
    element: 'Thủy'
  },
  {
    number: 9, name: 'Phong Thiên Tiểu Súc', hanzi: '小畜', symbol: '䷈', vietnameseName: 'Phong Thiên Tiểu Súc',
    trigramUpper: 'Tốn', trigramLower: 'Càn', lines: [1,1,1,0,1,1],
    nature: 'Gió bay trên trời — Tích lũy nhỏ, mây kéo chưa mưa',
    quaiTu: 'Hanh. Mật vân bất vũ, tự ngã tây giao.',
    tuongTruyen: 'Phong hành thiên thượng, Tiểu Súc, quân tử dĩ ý văn đức.',
    summary: 'Tích lũy từng bước nhỏ, nhẫn nại bền chí, vun đắp tài năng.',
    element: 'Mộc'
  },
  {
    number: 10, name: 'Thiên Trạch Lý', hanzi: '履', symbol: '䷉', vietnameseName: 'Thiên Trạch Lý',
    trigramUpper: 'Càn', trigramLower: 'Đoài', lines: [1,1,0,1,1,1],
    nature: 'Đạp đuôi hổ — Giữ lễ cẩn trọng, vượt hiểm an toàn',
    quaiTu: 'Lý hổ vĩ, bất xoa nhân, hanh.',
    tuongTruyen: 'Thượng thiên hạ trạch, Lý, quân tử dĩ biện thượng hạ, định dân chí.',
    summary: 'Giữ đúng lễ nghĩa phép tắc, cư xử đúng mực, gặp nguy hiểm vẫn hóa an lành.',
    element: 'Kim'
  },
  {
    number: 11, name: 'Địa Thiên Thái', hanzi: '泰', symbol: '䷊', vietnameseName: 'Địa Thiên Thái',
    trigramUpper: 'Khôn', trigramLower: 'Càn', lines: [1,1,1,0,0,0],
    nature: 'Trời đất giao cảm — Thịnh vượng hanh thông, thái bình',
    quaiTu: 'Tiểu vãng đại lai, cát hanh.',
    tuongTruyen: 'Thiên địa giao, Thái, hậu dĩ tài thành thiên địa chi đạo.',
    summary: 'Thời kỳ cực thịnh, âm dương giao hòa, việc nhỏ đi việc lớn đến, vạn sự hanh thông.',
    element: 'Thổ'
  },
  {
    number: 12, name: 'Thiên Địa Bĩ', hanzi: '否', symbol: '䷋', vietnameseName: 'Thiên Địa Bĩ',
    trigramUpper: 'Càn', trigramLower: 'Khôn', lines: [0,0,0,1,1,1],
    nature: 'Trời đất bế tắc — Ngăn trở, giữ mình chờ vận',
    quaiTu: 'Bĩ chi phỉ nhân, bất lợi quân tử trinh, đại vãng tiểu lai.',
    tuongTruyen: 'Thiên địa bất giao, Bĩ, quân tử dĩ kiệm đức tị nan.',
    summary: 'Bế tắc ngăn trở, nên giữ mình thanh tịnh, tiết kiệm đức hạnh chờ thời.',
    element: 'Kim'
  },
  {
    number: 13, name: 'Thiên Hỏa Đồng Nhân', hanzi: '同人', symbol: '䷌', vietnameseName: 'Thiên Hỏa Đồng Nhân',
    trigramUpper: 'Càn', trigramLower: 'Ly', lines: [1,0,1,1,1,1],
    nature: 'Lửa bốc lên trời — Đồng tâm hiệp lực, hòa đồng',
    quaiTu: 'Đồng nhân vu dã, hanh. Lợi thiệp đại xuyên.',
    tuongTruyen: 'Thiên dữ hỏa, Đồng Nhân, quân tử dĩ loại tộc biện vật.',
    summary: 'Hòa hợp quần chúng, công minh chính trực, hiệp lực làm nên sự nghiệp vẻ vang.',
    element: 'Kim'
  },
  {
    number: 14, name: 'Hỏa Thiên Đại Hữu', hanzi: '大有', symbol: '䷍', vietnameseName: 'Hỏa Thiên Đại Hữu',
    trigramUpper: 'Ly', trigramLower: 'Càn', lines: [1,1,1,1,0,1],
    nature: 'Mặt trời giữa trời — Sở hữu to lớn, giàu sang hiển vinh',
    quaiTu: 'Nguyên hanh.',
    tuongTruyen: 'Hỏa tại thiên thượng, Đại Hữu, quân tử dĩ át ác dương thiện.',
    summary: 'Mặt trời chiếu sáng rực rỡ, tài lộc dồi dào, sở hữu cơ đồ lớn mạnh.',
    element: 'Hỏa'
  },
  {
    number: 15, name: 'Địa Sơn Khiêm', hanzi: '謙', symbol: '䷎', vietnameseName: 'Địa Sơn Khiêm',
    trigramUpper: 'Khôn', trigramLower: 'Cấn', lines: [0,0,1,0,0,0],
    nature: 'Núi ẩn mình dưới đất — Khiêm tốn hưởng phúc, đạo đức vẹn toàn',
    quaiTu: 'Hanh, quân tử hữu chung.',
    tuongTruyen: 'Địa trung hữu sơn, Khiêm, quân tử dĩ phẫu đa ích quả.',
    summary: 'Quẻ toàn cát toàn phúc, người khiêm hạ nhường nhịn vạn sự thông đạt.',
    element: 'Thổ'
  },
  {
    number: 16, name: 'Lôi Địa Dự', hanzi: '豫', symbol: '䷏', vietnameseName: 'Lôi Địa Dự',
    trigramUpper: 'Chấn', trigramLower: 'Khôn', lines: [0,0,0,1,0,0],
    nature: 'Sấm vang trên đất — Hoan hỷ vui vẻ, dự bị chu toàn',
    quaiTu: 'Lợi kiến hầu hành sư.',
    tuongTruyen: 'Lôi xuất địa phấn, Dự, tiên vương dĩ tác nhạc sùng đức.',
    summary: 'Vui vẻ phấn khởi, nắm bắt thời cơ thuận lợi tiến bước nhưng chớ quá buông thả.',
    element: 'Mộc'
  },
  {
    number: 17, name: 'Trạch Lôi Tùy', hanzi: '隨', symbol: '䷐', vietnameseName: 'Trạch Lôi Tùy',
    trigramUpper: 'Đoài', trigramLower: 'Chấn', lines: [1,0,0,1,1,0],
    nature: 'Đầm trên sấm — Thuận theo thời thế, tùy cơ ứng biến',
    quaiTu: 'Nguyên hanh lợi trinh, vô cữu.',
    tuongTruyen: 'Trạch trung hữu lôi, Tùy, quân tử dĩ hướng hối nhập yến tức.',
    summary: 'Thuận theo thiên lý và lòng người, tùy thời biến thông tất đạt thành công.',
    element: 'Kim'
  },
  {
    number: 18, name: 'Sơn Phong Cổ', hanzi: '蠱', symbol: '䷑', vietnameseName: 'Sơn Phong Cổ',
    trigramUpper: 'Cấn', trigramLower: 'Tốn', lines: [0,1,1,0,0,1],
    nature: 'Gió dưới núi tù đọng — Cải cách đổi mới, chấn chỉnh nề nếp',
    quaiTu: 'Nguyên hanh, lợi thiệp đại xuyên.',
    tuongTruyen: 'Sơn hạ hữu phong, Cổ, quân tử dĩ chấn dân dục đức.',
    summary: 'Trừ bỏ cái cũ hủ bại, cải cách canh tân, chấn hưng cơ nghiệp.',
    element: 'Thổ'
  },
  {
    number: 19, name: 'Địa Trạch Lâm', hanzi: '臨', symbol: '䷒', vietnameseName: 'Địa Trạch Lâm',
    trigramUpper: 'Khôn', trigramLower: 'Đoài', lines: [1,1,0,0,0,0],
    nature: 'Đầm nước dưới đất — Đến gần, bao quát, lớn mạnh',
    quaiTu: 'Nguyên hanh lợi trinh, chí vu bát nguyệt hữu hung.',
    tuongTruyen: 'Địa thượng hữu trạch, Lâm, quân tử dĩ giáo tư vô cùng.',
    summary: 'Thế lực ngày càng lớn mạnh, thời cơ đang tiến triển tốt, cần chuẩn bị hậu sự.',
    element: 'Thổ'
  },
  {
    number: 20, name: 'Phong Địa Quan', hanzi: '觀', symbol: '䷓', vietnameseName: 'Phong Địa Quan',
    trigramUpper: 'Tốn', trigramLower: 'Khôn', lines: [0,0,0,0,1,1],
    nature: 'Gió lướt trên đất — Quan sát tỏ tường, nêu gương sáng',
    quaiTu: 'Quán quán nhi bất tiến, hữu phu ngung nhược.',
    tuongTruyen: 'Phong hành địa thượng, Quan, tiên vương dĩ tỉnh phương quan dân thiết giáo.',
    summary: 'Quan sát thời thế, tu dưỡng đức hạnh làm gương cho người khác noi theo.',
    element: 'Mộc'
  },
  {
    number: 21, name: 'Hỏa Lôi Phệ Hạp', hanzi: '噬嗑', symbol: '䷔', vietnameseName: 'Hỏa Lôi Phệ Hạp',
    trigramUpper: 'Ly', trigramLower: 'Chấn', lines: [1,0,0,1,0,1],
    nature: 'Sấm chớp cắn xuyên — Trừ khử chướng ngại, thực thi công lý',
    quaiTu: 'Hanh, lợi dụng ngục.',
    tuongTruyen: 'Lôi điện Phệ Hạp, tiên vương dĩ minh phạt sắc pháp.',
    summary: 'Quyết đoán diệt trừ trở ngại, chấp pháp công minh, ắt vượt qua khó khăn.',
    element: 'Hỏa'
  },
  {
    number: 22, name: 'Sơn Hỏa Bí', hanzi: '賁', symbol: '䷕', vietnameseName: 'Sơn Hỏa Bí',
    trigramUpper: 'Cấn', trigramLower: 'Ly', lines: [1,0,1,0,0,1],
    nature: 'Lửa sáng dưới núi — Trang sức điểm tô, văn hóa tao nhã',
    quaiTu: 'Hanh, tiểu lợi hữu du vãng.',
    tuongTruyen: 'Sơn hạ hữu hỏa, Bí, quân tử dĩ minh thứ chính.',
    summary: 'Tươi đẹp bề ngoài, trọng văn hóa tao nhã nhưng cốt lõi vẫn phải chân thực.',
    element: 'Thổ'
  },
  {
    number: 23, name: 'Sơn Địa Bác', hanzi: '剝', symbol: '䷖', vietnameseName: 'Sơn Địa Bác',
    trigramUpper: 'Cấn', trigramLower: 'Khôn', lines: [0,0,0,0,0,1],
    nature: 'Núi lở trên đất — Tiêu điều hao mòn, nhẫn nại ẩn nhẫn',
    quaiTu: 'Bất lợi hữu du vãng.',
    tuongTruyen: 'Sơn phụ vu địa, Bác, thượng dĩ hậu hạ an trạch.',
    summary: 'Khí suy vận thoái, không nên vội vã hành động, nhẫn nại gìn giữ gốc rễ.',
    element: 'Thổ'
  },
  {
    number: 24, name: 'Địa Lôi Phục', hanzi: '復', symbol: '䷗', vietnameseName: 'Địa Lôi Phục',
    trigramUpper: 'Khôn', trigramLower: 'Chấn', lines: [1,0,0,0,0,0],
    nature: 'Sấm trong lòng đất — Hồi sinh phục hồi, dương khí trở lại',
    quaiTu: 'Hanh. Xuất nhập vô tật, bằng lai vô cữu.',
    tuongTruyen: 'Lôi tại địa trung, Phục, tiên vương dĩ chí nhật bế quan.',
    summary: 'Khí xuân ấm áp trở về, vận hội mới bắt đầu hé nở, khởi đầu hanh thông.',
    element: 'Thổ'
  },
  {
    number: 25, name: 'Thiên Lôi Vô Vọng', hanzi: '無妄', symbol: '䷘', vietnameseName: 'Thiên Lôi Vô Vọng',
    trigramUpper: 'Càn', trigramLower: 'Chấn', lines: [1,0,0,1,1,1],
    nature: 'Sấm động dưới trời — Ngay thẳng tự nhiên, không làm bậy',
    quaiTu: 'Nguyên hanh lợi trinh. Kì phỉ chính hữu sảnh.',
    tuongTruyen: 'Thiên hạ lôi hành, vật dữ vô vọng, tiên vương dĩ mậu đối thời dục vạn vật.',
    summary: 'Giữ lòng chân thật ngay thẳng, không mưu cầu gian dối thì tự nhiên an lành.',
    element: 'Kim'
  },
  {
    number: 26, name: 'Sơn Thiên Đại Súc', hanzi: '大畜', symbol: '䷙', vietnameseName: 'Sơn Thiên Đại Súc',
    trigramUpper: 'Cấn', trigramLower: 'Càn', lines: [1,1,1,0,0,1],
    nature: 'Trời trong lòng núi — Tích lũy lớn lao, đức tài trọn vẹn',
    quaiTu: 'Lợi trinh, bất gia thực cát, lợi thiệp đại xuyên.',
    tuongTruyen: 'Thiên tại sơn trung, Đại Súc, quân tử dĩ đa thức tiền ngôn vãng hạnh.',
    summary: 'Tích tụ tài năng đức độ lớn lao, sẵn sàng gánh vác sứ mệnh quan trọng.',
    element: 'Thổ'
  },
  {
    number: 27, name: 'Sơn Lôi Di', hanzi: '頤', symbol: '䷚', vietnameseName: 'Sơn Lôi Di',
    trigramUpper: 'Cấn', trigramLower: 'Chấn', lines: [1,0,0,0,0,1],
    nature: 'Hình mép hàm nhai — Nuôi dưỡng thân tâm, cẩn trọng lời ăn',
    quaiTu: 'Trinh cát, quan di, tự cầu khẩu thực.',
    tuongTruyen: 'Sơn hạ hữu lôi, Di, quân tử dĩ thận ngôn ngữ, tiết ẩm thực.',
    summary: 'Thận trọng lời ăn tiếng nói, biết cách nuôi dưỡng thân tâm và người khác.',
    element: 'Thổ'
  },
  {
    number: 28, name: 'Trạch Phong Đại Quá', hanzi: '大過', symbol: '䷛', vietnameseName: 'Trạch Phong Đại Quá',
    trigramUpper: 'Đoài', trigramLower: 'Tốn', lines: [0,1,1,1,1,0],
    nature: 'Đầm lụt cây cối — Việc phi thường, cột kèo chịu lực',
    quaiTu: 'Đống nạo, lợi hữu du vãng, hanh.',
    tuongTruyen: 'Trạch diệt mộc, Đại Quá, quân tử dĩ độc lập bất cụ.',
    summary: 'Gánh vác trọng trách lớn lao, độc lập không sợ hãi, quyết đoán hành động.',
    element: 'Kim'
  },
  {
    number: 29, name: 'Thuần Khảm', hanzi: '坎', symbol: '䷜', vietnameseName: 'Khảm vi Thủy',
    trigramUpper: 'Khảm', trigramLower: 'Khảm', lines: [0,1,0,0,1,0],
    nature: 'Nước sâu hãm địa — Gian nan thử thách, giữ lòng vững vàng',
    quaiTu: 'Tập Khảm, hữu phu duy tâm hanh, hành hữu thượng.',
    tuongTruyen: 'Thủy phong chí, Tập Khảm, quân tử dĩ thường đức hạnh, tập giáo sự.',
    summary: 'Hiểm trở trùng trùng, giữ đức tin kiên định, bền gan vượt qua mọi phong ba.',
    element: 'Thủy'
  },
  {
    number: 30, name: 'Thuần Ly', hanzi: '離', symbol: '䷝', vietnameseName: 'Ly vi Hỏa',
    trigramUpper: 'Ly', trigramLower: 'Ly', lines: [1,0,1,1,0,1],
    nature: 'Lửa — Sáng sủa, bám víu',
    quaiTu: 'Lợi trinh, hanh thông. Nuôi bò mẹ tốt.',
    tuongTruyen: 'Sáng sủa đôi bên, đại nhân kế minh chiếu tứ phương.',
    summary: 'Sáng suốt quang minh, bám víu vào chính đạo và người hiền thì mọi sự tốt lành.',
    element: 'Hỏa'
  },
  {
    number: 31, name: 'Trạch Sơn Hàm', hanzi: '咸', symbol: '䷞', vietnameseName: 'Trạch Sơn Hàm',
    trigramUpper: 'Đoài', trigramLower: 'Cấn', lines: [0,0,1,1,1,0],
    nature: 'Đầm trên núi cao — Cảm ứng giao hòa, chân tình',
    quaiTu: 'Hanh, lợi trinh, thủ nữ cát.',
    tuongTruyen: 'Sơn thượng hữu trạch, Hàm, quân tử dĩ hư thụ nhân.',
    summary: 'Chân thành cảm ứng, hòa hợp tình cảm phu thê và nhân duyên cát lợi.',
    element: 'Kim'
  },
  {
    number: 32, name: 'Lôi Phong Hằng', hanzi: '恆', symbol: '䷟', vietnameseName: 'Lôi Phong Hằng',
    trigramUpper: 'Chấn', trigramLower: 'Tốn', lines: [0,1,1,1,0,0],
    nature: 'Sấm gió cùng thổi — Lâu dài bền vững, kiên trì nhất quán',
    quaiTu: 'Hanh, vô cữu, lợi trinh, lợi hữu du vãng.',
    tuongTruyen: 'Lôi phong Hằng, quân tử dĩ lập bất dịch phương.',
    summary: 'Giữ vững mục tiêu, kiên trì không đổi hướng, đạo nghĩa lâu dài bền chặt.',
    element: 'Mộc'
  },
  {
    number: 33, name: 'Thiên Sơn Độn', hanzi: '遯', symbol: '䷠', vietnameseName: 'Thiên Sơn Độn',
    trigramUpper: 'Càn', trigramLower: 'Cấn', lines: [0,0,1,1,1,1],
    nature: 'Núi dưới trời cao — Rút lui ẩn mình, tránh xa hiểm họa',
    quaiTu: 'Hanh, tiểu lợi trinh.',
    tuongTruyen: 'Thiên hạ hữu sơn, Độn, quân tử dĩ viễn tiểu nhân.',
    summary: 'Thoái lui hợp thời, tránh xa tranh chấp tiểu nhân, bảo tồn nguyên khí.',
    element: 'Kim'
  },
  {
    number: 34, name: 'Lôi Thiên Đại Tráng', hanzi: '大壯', symbol: '䷡', vietnameseName: 'Lôi Thiên Đại Tráng',
    trigramUpper: 'Chấn', trigramLower: 'Càn', lines: [1,1,1,1,0,0],
    nature: 'Sấm gầm trên trời — Lớn mạnh uy dũng, không cậy thế lạm quyền',
    quaiTu: 'Lợi trinh.',
    tuongTruyen: 'Lôi tại thiên thượng, Đại Tráng, quân tử dĩ phi lễ bất lý.',
    summary: 'Khí thế đang lên rất mạnh, chớ cậy tài kiêu ngạo, hành sự hợp khuôn phép.',
    element: 'Mộc'
  },
  {
    number: 35, name: 'Hỏa Địa Tấn', hanzi: '晉', symbol: '䷢', vietnameseName: 'Hỏa Địa Tấn',
    trigramUpper: 'Ly', trigramLower: 'Khôn', lines: [0,0,0,1,0,1],
    nature: 'Mặt trời mọc trên mặt đất — Thăng tiến rực rỡ, được ân huệ',
    quaiTu: 'Khang hầu dụng tích mã phiên thứ, trú nhật tam tiếp.',
    tuongTruyen: 'Minh xuất địa thượng, Tấn, quân tử dĩ tự chiêu minh đức.',
    summary: 'Công danh thăng tiến rạng ngời, được bề trên trọng thưởng, phúc lộc hiển vinh.',
    element: 'Hỏa'
  },
  {
    number: 36, name: 'Địa Hỏa Minh Di', hanzi: '明夷', symbol: '䷣', vietnameseName: 'Địa Hỏa Minh Di',
    trigramUpper: 'Khôn', trigramLower: 'Ly', lines: [1,0,1,0,0,0],
    nature: 'Ánh sáng lặn vào đất — Tổn thương che giấu, ẩn nhẫn qua đêm tối',
    quaiTu: 'Lợi gian trinh.',
    tuongTruyen: 'Minh nhập địa trung, Minh Di, quân tử dĩ vị chúng, dụng hối nhi minh.',
    summary: 'Thời buổi khó khăn tăm tối, nên giấu tài giữ mình, kiên định chờ bình minh.',
    element: 'Thổ'
  },
  {
    number: 37, name: 'Phong Hỏa Gia Nhân', hanzi: '家人', symbol: '䷤', vietnameseName: 'Phong Hỏa Gia Nhân',
    trigramUpper: 'Tốn', trigramLower: 'Ly', lines: [1,0,1,0,1,1],
    nature: 'Gió sinh từ lửa — Đạo tề gia, gia đạo hưng thịnh, nghiêm minh',
    quaiTu: 'Lợi nữ trinh.',
    tuongTruyen: 'Phong tự hỏa xuất, Gia Nhân, quân tử dĩ ngôn hữu vật nhi hành hữu thường.',
    summary: 'Gia đạo hòa thuận, đạo vợ chồng đúng mực, gốc rễ êm ấm ắt sự nghiệp hưng thịnh.',
    element: 'Mộc'
  },
  {
    number: 38, name: 'Hỏa Trạch Khuê', hanzi: '睽', symbol: '䷥', vietnameseName: 'Hỏa Trạch Khuê',
    trigramUpper: 'Ly', trigramLower: 'Đoài', lines: [1,1,0,1,0,1],
    nature: 'Lửa trên đầm nước — Trái ngược bất đồng, tìm điểm chung',
    quaiTu: 'Tiểu sự cát.',
    tuongTruyen: 'Thượng hỏa hạ trạch, Khuê, quân tử dĩ đồng nhi dị.',
    summary: 'Ý kiến bất đồng chia rẽ, nên dĩ hòa vi quý, cầu đồng tồn dị mới đạt được việc nhỏ.',
    element: 'Hỏa'
  },
  {
    number: 39, name: 'Thủy Sơn Kiển', hanzi: '蹇', symbol: '䷦', vietnameseName: 'Thủy Sơn Kiển',
    trigramUpper: 'Khảm', trigramLower: 'Cấn', lines: [0,0,1,0,1,0],
    nature: 'Nước hiểm trên núi cao — Trắc trở bước đi khập khiễng, phản tỉnh tu thân',
    quaiTu: 'Lợi tây nam, bất lợi đông bắc, lợi kiến đại nhân, trinh cát.',
    tuongTruyen: 'Sơn thượng hữu thủy, Kiển, quân tử dĩ phản thân tu đức.',
    summary: 'Gặp trở ngại hiểm nguy, thấy hiểm biết dừng lại xem xét bản thân, tu sửa đức nghiệp.',
    element: 'Thủy'
  },
  {
    number: 40, name: 'Lôi Thủy Giải', hanzi: '解', symbol: '䷧', vietnameseName: 'Lôi Thủy Giải',
    trigramUpper: 'Chấn', trigramLower: 'Khảm', lines: [0,1,0,1,0,0],
    nature: 'Sấm mưa xua tan oi bức — Giải tỏa ách tắc, khoan thứ lỗi lầm',
    quaiTu: 'Lợi tây nam, vô sở vãng, kì lai phục cát.',
    tuongTruyen: 'Lôi vũ tác, Giải, quân tử dĩ xá quá hữu tội.',
    summary: 'Ách tắc tiêu tan, nguy hiểm qua đi, nên hành động nhanh gọn và khoan dung độ lượng.',
    element: 'Mộc'
  },
  {
    number: 41, name: 'Sơn Trạch Tổn', hanzi: '損', symbol: '䷨', vietnameseName: 'Sơn Trạch Tổn',
    trigramUpper: 'Cấn', trigramLower: 'Đoài', lines: [1,1,0,0,0,1],
    nature: 'Đầm khoét sâu dưới núi — Bớt dưới thêm trên, kìm bớt lòng tham',
    quaiTu: 'Hữu phu, nguyên cát, vô cữu, khả trinh, lợi hữu du vãng.',
    tuongTruyen: 'Sơn hạ hữu trạch, Tổn, quân tử dĩ trừng phẫn trất dục.',
    summary: 'Chịu thiệt trước để hưởng lợi sau, tiết chế dục vọng, bớt giận giữ tâm thanh tịnh.',
    element: 'Thổ'
  },
  {
    number: 42, name: 'Phong Lôi Ích', hanzi: '益', symbol: '䷩', vietnameseName: 'Phong Lôi Ích',
    trigramUpper: 'Tốn', trigramLower: 'Chấn', lines: [1,0,0,0,1,1],
    nature: 'Gió sấm cùng gia tăng — Tăng ích bồi bổ, làm việc nghĩa thu phúc đức',
    quaiTu: 'Lợi hữu du vãng, lợi thiệp đại xuyên.',
    tuongTruyen: 'Phong lôi Ích, quân tử dĩ kiến thiện tắc thiên, hữu quá tắc cải.',
    summary: 'Tăng tiến tài lộc và đức độ, thấy điều thiện thì làm, thấy lỗi thì sửa ắt đại cát.',
    element: 'Mộc'
  },
  {
    number: 43, name: 'Trạch Thiên Quái', hanzi: '夬', symbol: '䷪', vietnameseName: 'Trạch Thiên Quái',
    trigramUpper: 'Đoài', trigramLower: 'Càn', lines: [1,1,1,1,1,0],
    nature: 'Đầm nước dâng lên trời — Quyết đoán dứt khoát, loại bỏ tiểu nhân',
    quaiTu: 'Dương vu vương đình, phu hào hữu lệ.',
    tuongTruyen: 'Trạch thượng vu thiên, Quái, quân tử dĩ thí lộc cập hạ.',
    summary: 'Cần dứt khoát hành động, nhưng phải giữ phong thái quang minh chính đại.',
    element: 'Kim'
  },
  {
    number: 44, name: 'Thiên Phong Cấu', hanzi: '姤', symbol: '䷫', vietnameseName: 'Thiên Phong Cấu',
    trigramUpper: 'Càn', trigramLower: 'Tốn', lines: [0,1,1,1,1,1],
    nature: 'Gió thổi dưới trời — Tương ngộ bất ngờ, đề phòng mầm mống bất trắc',
    quaiTu: 'Nữ tráng, vật dụng thủ nữ.',
    tuongTruyen: 'Thiên hạ hữu phong, Cấu, hậu dĩ thí mệnh cáo tứ phương.',
    summary: 'Gặp gỡ tình cờ, cần cảnh giác trước những cám dỗ hoặc tiểu nhân ẩn giấu.',
    element: 'Kim'
  },
  {
    number: 45, name: 'Trạch Địa Tụy', hanzi: '萃', symbol: '䷬', vietnameseName: 'Trạch Địa Tụy',
    trigramUpper: 'Đoài', trigramLower: 'Khôn', lines: [0,0,0,1,1,0],
    nature: 'Đầm tụ họp trên đất — Tụ hội đông vui, đoàn kết hướng thiện',
    quaiTu: 'Hanh, vương cách hữu miếu, lợi kiến đại nhân.',
    tuongTruyen: 'Trạch thượng vu địa, Tụy, quân tử dĩ trừ nhưng khí, giới bất ngu.',
    summary: 'Tụ tập nhân tài, đồng lòng nhất trí, chuẩn bị sẵn sàng trước biến cố.',
    element: 'Kim'
  },
  {
    number: 46, name: 'Địa Phong Thăng', hanzi: '升', symbol: '䷭', vietnameseName: 'Địa Phong Thăng',
    trigramUpper: 'Khôn', trigramLower: 'Tốn', lines: [0,1,1,0,0,0],
    nature: 'Cây vươn từ lòng đất — Thăng tiến từng bước, thuận theo lẽ tự nhiên',
    quaiTu: 'Nguyên hanh, dụng kiến đại nhân, vật tuất.',
    tuongTruyen: 'Địa trung sinh mộc, Thăng, quân tử dĩ thuận đức, tích tiểu dĩ cao đại.',
    summary: 'Từng bước thăng hoa vững chắc, nhờ có đức hạnh mà đạt đến vị thế cao sang.',
    element: 'Thổ'
  },
  {
    number: 47, name: 'Trạch Thủy Khốn', hanzi: '困', symbol: '䷮', vietnameseName: 'Trạch Thủy Khốn',
    trigramUpper: 'Đoài', trigramLower: 'Khảm', lines: [0,1,0,1,1,0],
    nature: 'Đầm cạn kiệt nước — Khốn cùng bế tắc, giữ vững chí khí quân tử',
    quaiTu: 'Hanh, trinh, đại nhân cát, vô cữu, hữu ngôn bất tín.',
    tuongTruyen: 'Trạch vô thủy, Khốn, quân tử dĩ trí mệnh toại chí.',
    summary: 'Gian nan khốn cùng, nói ít làm nhiều, người có tài đức qua cơn bĩ cực sẽ vinh hiển.',
    element: 'Kim'
  },
  {
    number: 48, name: 'Thủy Phong Tỉnh', hanzi: '井', symbol: '䷯', vietnameseName: 'Thủy Phong Tỉnh',
    trigramUpper: 'Khảm', trigramLower: 'Tốn', lines: [0,1,1,0,1,0],
    nature: 'Gỗ múc nước giếng — Giếng nước nuôi dân, nguồn tài nguyên vô tận',
    quaiTu: 'Cải ấp bất cải tỉnh, vô táng vô đắc.',
    tuongTruyen: 'Mộc thượng hữu thủy, Tỉnh, quân tử dĩ lao dân khuyến tương.',
    summary: 'Tích lũy tài năng phục vụ nhân sinh, nguồn sinh lực dồi dào, cần giữ gìn nề nếp.',
    element: 'Thủy'
  },
  {
    number: 49, name: 'Trạch Hỏa Cách', hanzi: '革', symbol: '䷰', vietnameseName: 'Trạch Hỏa Cách',
    trigramUpper: 'Đoài', trigramLower: 'Ly', lines: [1,0,1,1,1,0],
    nature: 'Lửa đun nước đầm — Canh tân đổi mới, hợp lòng người thuận thiên đạo',
    quaiTu: 'Tị nhật nãi phu, nguyên hanh, lợi trinh, hối vong.',
    tuongTruyen: 'Trạch trung hữu hỏa, Cách, quân tử dĩ trị lịch minh thời.',
    summary: 'Thời khắc chuyển giao đổi mới triệt để, dũng cảm rũ bỏ cái cũ sẽ gặt hái đại thành.',
    element: 'Kim'
  },
  {
    number: 50, name: 'Hỏa Phong Đỉnh', hanzi: '鼎', symbol: '䷱', vietnameseName: 'Hỏa Phong Đỉnh',
    trigramUpper: 'Ly', trigramLower: 'Tốn', lines: [0,1,1,1,0,1],
    nature: 'Lửa đun nồi đỉnh quý — Thiết lập nghiệp lớn, chuyển hóa tinh hoa',
    quaiTu: 'Nguyên cát, hanh.',
    tuongTruyen: 'Mộc thượng hữu hỏa, Đỉnh, quân tử dĩ chính vị ngưng mệnh.',
    summary: 'Tạo dựng cơ nghiệp vững chắc như đỉnh đồng, chiêu hiền đãi sĩ, đại cát thịnh vượng.',
    element: 'Hỏa'
  },
  {
    number: 51, name: 'Thuần Chấn', hanzi: '震', symbol: '䷲', vietnameseName: 'Chấn vi Lôi',
    trigramUpper: 'Chấn', trigramLower: 'Chấn', lines: [1,0,0,1,0,0],
    nature: 'Sấm rền trăm dặm — Chấn động kinh sợ, tu thân tỉnh ngộ',
    quaiTu: 'Hanh, chấn lai hực hực, tiếu ngôn ách ách.',
    tuongTruyen: 'Tuấn lôi Chấn, quân tử dĩ khủng cụ tu tỉnh.',
    summary: 'Biến cố ập đến làm kinh sợ nhưng biết giữ bình tĩnh tu dưỡng thì sau sẽ mỉm cười hoan hỷ.',
    element: 'Mộc'
  },
  {
    number: 52, name: 'Thuần Cấn', hanzi: '艮', symbol: '䷳', vietnameseName: 'Cấn vi Sơn',
    trigramUpper: 'Cấn', trigramLower: 'Cấn', lines: [0,0,1,0,0,1],
    nature: 'Núi non sừng sững — Ngăn giữ đứng yên, tĩnh tại đúng lúc',
    quaiTu: 'Cấn kì bối, bất hoạch kì thân, hành kì đình, bất kiến kì nhân.',
    tuongTruyen: 'Kiêm sơn Cấn, quân tử dĩ tư bất xuất kì vị.',
    summary: 'Biết dừng đúng chỗ đúng lúc, giữ tâm an định, không màng danh lợi phiền toái.',
    element: 'Thổ'
  },
  {
    number: 53, name: 'Phong Sơn Tiệm', hanzi: '漸', symbol: '䷴', vietnameseName: 'Phong Sơn Tiệm',
    trigramUpper: 'Tốn', trigramLower: 'Cấn', lines: [0,0,1,0,1,1],
    nature: 'Cây mọc trên núi — Tiến triển tuần tự, chim nhạn bay có đàn',
    quaiTu: 'Nữ quy cát, lợi trinh.',
    tuongTruyen: 'Sơn thượng hữu mộc, Tiệm, quân tử dĩ cư hiền đức thiện tục.',
    summary: 'Tiến bước chậm mà chắc, không nôn nóng, đạo lý tiến triển tự nhiên vững bền.',
    element: 'Mộc'
  },
  {
    number: 54, name: 'Lôi Trạch Quy Muội', hanzi: '歸妹', symbol: '䷵', vietnameseName: 'Lôi Trạch Quy Muội',
    trigramUpper: 'Chấn', trigramLower: 'Đoài', lines: [1,1,0,1,0,0],
    nature: 'Gái về nhà chồng vội vã — Hấp tấp sai lầm, kết cuộc không bền',
    quaiTu: 'Chinh hung, vô du lợi.',
    tuongTruyen: 'Trạch thượng hữu lôi, Quy Muội, quân tử dĩ vĩnh chung tri tệ.',
    summary: 'Hành động theo cảm tính nhất thời, cần suy xét cẩn trọng trước khi quyết định.',
    element: 'Mộc'
  },
  {
    number: 55, name: 'Lôi Hỏa Phong', hanzi: '豐', symbol: '䷶', vietnameseName: 'Lôi Hỏa Phong',
    trigramUpper: 'Chấn', trigramLower: 'Ly', lines: [1,0,1,1,0,0],
    nature: 'Sấm chớp sáng rực — Phong phú cực thịnh, như mặt trời ban trưa',
    quaiTu: 'Hanh, vương cách chi, vật ưu, nghi nhật trung.',
    tuongTruyen: 'Lôi điện giai chí, Phong, quân tử dĩ chiết ngục trí hình.',
    summary: 'Vận may cực thịnh, tài lộc dồi dào, cần biết phòng ngừa suy vi khi đã lên đến đỉnh cao.',
    element: 'Hỏa'
  },
  {
    number: 56, name: 'Hỏa Sơn Lữ', hanzi: '旅', symbol: '䷷', vietnameseName: 'Hỏa Sơn Lữ',
    trigramUpper: 'Ly', trigramLower: 'Cấn', lines: [0,0,1,1,0,1],
    nature: 'Lửa cháy trên núi — Khách tha hương lữ hành, giữ mình khiêm tốn',
    quaiTu: 'Tiểu hanh, lữ trinh cát.',
    tuongTruyen: 'Sơn thượng hữu hỏa, Lữ, quân tử dĩ minh thận dụng hình.',
    summary: 'Thân ở nơi xa lạ, cần cẩn trọng lời ăn tiếng nói, dĩ nhu thắng cương mới bảo toàn thân.',
    element: 'Hỏa'
  },
  {
    number: 57, name: 'Thuần Tốn', hanzi: '巽', symbol: '䷸', vietnameseName: 'Tốn vi Phong',
    trigramUpper: 'Tốn', trigramLower: 'Tốn', lines: [0,1,1,0,1,1],
    nature: 'Gió thuận khắp chốn — Nhu thuận thấu suốt, khiêm nhường',
    quaiTu: 'Tiểu hanh, lợi hữu du vãng, lợi kiến đại nhân.',
    tuongTruyen: 'Tùy phong Tốn, quân tử dĩ thân mệnh hành sự.',
    summary: 'Thuận theo thời cuộc, thâm nhập êm ái, kính trọng người hiền ắt gặp quý nhân.',
    element: 'Mộc'
  },
  {
    number: 58, name: 'Thuần Đoài', hanzi: '兌', symbol: '䷹', vietnameseName: 'Đoài vi Trạch',
    trigramUpper: 'Đoài', trigramLower: 'Đoài', lines: [1,1,0,1,1,0],
    nature: 'Đầm nước liền nhau — Vui tươi đẹp lòng, bạn bè học hỏi tương giao',
    quaiTu: 'Hanh, lợi trinh.',
    tuongTruyen: 'Lệ trạch Đoài, quân tử dĩ bằng hữu giảng tập.',
    summary: 'Niềm vui thuần khiết, kết giao bạn hữu tri kỷ cùng nhau tiến bộ.',
    element: 'Kim'
  },
  {
    number: 59, name: 'Phong Thủy Hoán', hanzi: '渙', symbol: '䷺', vietnameseName: 'Phong Thủy Hoán',
    trigramUpper: 'Tốn', trigramLower: 'Khảm', lines: [0,1,0,0,1,1],
    nature: 'Gió lướt tan sóng — Tan biến ưu phiền, cứu vãn ly tán',
    quaiTu: 'Hanh, vương cách hữu miếu, lợi thiệp đại xuyên.',
    tuongTruyen: 'Phong hành thủy thượng, Hoán, tiên vương dĩ hưởng vu đế lập miếu.',
    summary: 'Giải tỏa ngăn cách hiểu lầm, tụ hợp lại lòng người hướng về mục tiêu chung.',
    element: 'Mộc'
  },
  {
    number: 60, name: 'Thủy Trạch Tiết', hanzi: '節', symbol: '䷻', vietnameseName: 'Thủy Trạch Tiết',
    trigramUpper: 'Khảm', trigramLower: 'Đoài', lines: [1,1,0,0,1,0],
    nature: 'Nước giữ trong đầm — Tiết chế chừng mực, có giới hạn điều độ',
    quaiTu: 'Hanh, khổ tiết bất khả trinh.',
    tuongTruyen: 'Trạch thượng hữu thủy, Tiết, quân tử dĩ chế số độ, nghị đức hạnh.',
    summary: 'Biết chừng mực trong chi tiêu và hành xử, tiết độ hợp lý sẽ mang lại bình an lâu bền.',
    element: 'Thủy'
  },
  {
    number: 61, name: 'Phong Trạch Trung Phu', hanzi: '中孚', symbol: '䷼', vietnameseName: 'Phong Trạch Trung Phu',
    trigramUpper: 'Tốn', trigramLower: 'Đoài', lines: [1,1,0,0,1,1],
    nature: 'Gió trên mặt hồ — Tín nghĩa chân thành, cảm hóa muôn loài',
    quaiTu: 'Đồn ngư cát, lợi thiệp đại xuyên, lợi trinh.',
    tuongTruyen: 'Trạch thượng hữu phong, Trung Phu, quân tử dĩ nghị ngục hoãn tử.',
    summary: 'Lấy chữ tín và lòng chân thành làm đầu, cảm thông sâu sắc ắt việc lớn đều thành.',
    element: 'Mộc'
  },
  {
    number: 62, name: 'Lôi Sơn Tiểu Quá', hanzi: '小過', symbol: '䷽', vietnameseName: 'Lôi Sơn Tiểu Quá',
    trigramUpper: 'Chấn', trigramLower: 'Cấn', lines: [0,0,1,1,0,0],
    nature: 'Sấm trên núi cao — Vượt mức đôi chút, làm việc nhỏ được việc lớn khó',
    quaiTu: 'Hanh, lợi trinh, khả tiểu sự, bất khả đại sự.',
    tuongTruyen: 'Sơn thượng hữu lôi, Tiểu Quá, quân tử dĩ hành quá hồ cung, táng quá hồ ai.',
    summary: 'Cẩn trọng khiêm tốn, chỉ nên giải quyết việc cụ thể nhỏ gọn, chớ mưu đồ chuyện to lớn.',
    element: 'Thổ'
  },
  {
    number: 63, name: 'Thủy Hỏa Ký Tế', hanzi: '既濟', symbol: '䷾', vietnameseName: 'Thủy Hỏa Ký Tế',
    trigramUpper: 'Khảm', trigramLower: 'Ly', lines: [1,0,1,0,1,0],
    nature: 'Nước trên lửa dưới nấu chín — Việc đã thành tựu, giữ gìn phòng suy',
    quaiTu: 'Hanh tiểu, lợi trinh, sơ cát chung loạn.',
    tuongTruyen: 'Thủy tại hỏa thượng, Ký Tế, quân tử dĩ tư hoạn nhi dự phòng chi.',
    summary: 'Công việc đã thành tựu viên mãn, cần hết sức thận trọng phòng ngừa thoái trào về sau.',
    element: 'Thủy'
  },
  {
    number: 64, name: 'Hỏa Thủy Vị Tế', hanzi: '未濟', symbol: '䷿', vietnameseName: 'Hỏa Thủy Vị Tế',
    trigramUpper: 'Ly', trigramLower: 'Khảm', lines: [0,1,0,1,0,1],
    nature: 'Lửa trên nước dưới cách biệt — Chưa xong, mở ra chu kỳ sinh sôi mới',
    quaiTu: 'Hanh, tiểu hồ ngật tế, nhu kì vĩ, vô sở lợi.',
    tuongTruyen: 'Hỏa tại thủy thượng, Vị Tế, quân tử dĩ thận biện vật cư phương.',
    summary: 'Chưa kết thúc hoàn toàn, là khởi đầu cho một hành trình mới đầy hứa hẹn.',
    element: 'Hỏa'
  }
];

export function findHexagramByLines(lines: number[]): HexagramMeta {
  const lineKey = lines.join('');
  const match = HEXAGRAMS_64.find(h => h.lines.join('') === lineKey);
  if (match) return match;

  // Fallback
  const num = (lines.reduce((a, b) => a + b, 0) * 7) % 64 + 1;
  return HEXAGRAMS_64[num - 1] || HEXAGRAMS_64[0];
}
