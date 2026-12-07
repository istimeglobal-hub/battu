import { Solar, Lunar } from 'lunar-javascript';

export interface HourInfo {
  name: string; // Tý, Sửu...
  timeRange: string; // 23h00 - 01h00
  canChi: string; // Giáp Tý, Ất Sửu...
  tianShen: string; // Thanh Long, Minh Đường, Kim Quỹ...
  isHoangDao: boolean; // Hoàng đạo = true, Hắc đạo = false
  luck: 'Cát' | 'Hung';
}

export interface DayInfo {
  dateStr: string; // YYYY-MM-DD
  dayOfWeek: string; // Thứ Hai, Thứ Ba...
  solarDay: number;
  solarMonth: number;
  solarYear: number;
  lunarDay: number;
  lunarMonth: number;
  lunarYear: number;
  lunarStr: string; // Ngày 26 tháng 8 Âm lịch
  isLeapMonth: boolean;

  // Can Chi chuẩn thiên văn (Tháng tính chuẩn theo Tiết Khí)
  canChiDay: string;
  canChiMonth: string;
  canChiYear: string;

  // Tiết khí
  currentJieQi: string; // Tiết khí hiện tại
  nextJieQi?: string; // Tiết khí kế tiếp

  // Hoàng đạo / Hắc đạo
  tianShenDay: string; // Tên thần trị nhật
  isHoangDao: boolean;
  tier: 'Đại Cát' | 'Hoàng Đạo' | 'Bình Thường' | 'Hắc Đạo' | 'Đại Hung';
  badDayBadges: string[]; // ['Ngày Tam Nương', 'Ngày Nguyệt Kỵ', 'Ngày Sát Chủ'...]

  // Trực & Nhị thập bát tú
  truc: {
    name: string;
    hanzi: string;
    status: 'Đại Cát' | 'Cát' | 'Bình' | 'Hung' | 'Đại Hung';
    description: string;
    goodFor: string;
    badFor: string;
  };
  sao: {
    name: string;
    animal: string;
    nature: 'Đại Cát' | 'Cát' | 'Bình' | 'Hung' | 'Đại Hung';
    group: string; // Đông phương Thanh Long, Bắc phương Huyền Vũ...
    poem?: string;
    goodFor: string;
  };

  // Giờ Hoàng Đạo & Hắc Đạo
  hoangDaoHours: HourInfo[];
  hacDaoHours: HourInfo[];
  allHours: HourInfo[];

  // Việc Nên Làm (Việc Cát) & Kiêng Cữ (Việc Hung)
  suitableFor: string[];
  tabooFor: string[];

  // Chi tiết Phong thủy chuyên sâu
  hyThanDirection: string; // Hướng Hỷ Thần
  taiThanDirection: string; // Hướng Tài Thần
  chongAgeList: string; // Tuổi bị xung khắc
  satDirection: string; // Hướng Sát
  naYinDay: string; // Nạp Âm của ngày

  // Danh sách Cát Tinh & Hung Tinh
  catTinhList: string[];
  hungTinhList: string[];

  // Cá nhân hóa so với tuổi người dùng (nếu có)
  personalMatch?: {
    isXungChi: boolean;
    isTuHanhXung: boolean;
    isKhacNapAm: boolean;
    isSinhNapAm: boolean;
    summary: string;
  };
}

// Bảng 12 Trực (Thập Nhị Kiến Trừ)
export const TRUC_12_MAP: Record<string, {
  name: string;
  hanzi: string;
  status: 'Đại Cát' | 'Cát' | 'Bình' | 'Hung' | 'Đại Hung';
  description: string;
  goodFor: string;
  badFor: string;
}> = {
  '建': { name: 'Kiến', hanzi: '建', status: 'Cát', description: 'Khởi đầu sinh sôi, vạn sự hanh thông.', goodFor: 'Khai trương, xuất hành, đính hôn, nhận chức', badFor: 'Động thổ, an táng, phá dỡ' },
  '除': { name: 'Trừ', hanzi: '除', status: 'Bình', description: 'Trừ cũ đổi mới, giải ách trừ tà.', goodFor: 'Giải trừ, tắm gội, chữa bệnh, dọn dẹp', badFor: 'Cưới hỏi, mở kho, xuất hành đi xa' },
  '满': { name: 'Mãn', hanzi: '滿', status: 'Đại Cát', description: 'Viên mãn sung túc, phúc lộc đủ đầy.', goodFor: 'Khai trương, cầu phúc, nhập kho, tiệc tùng', badFor: 'Kiện tụng, an táng, tranh chấp' },
  '平': { name: 'Bình', hanzi: '平', status: 'Bình', description: 'Bình ổn hòa hảo, dĩ hòa vi quý.', goodFor: 'Tu bổ, may mặc, sửa chữa, đắp đập', badFor: 'Đi xa, kiện tụng, tranh chấp' },
  '定': { name: 'Định', hanzi: '定', status: 'Cát', description: 'Ổn định vững chắc, lập kế hoạch lâu dài.', goodFor: 'Ký kết hợp đồng, mua bán, dạm ngõ, lập ước', badFor: 'Kiện cáo, xuất quân, tranh đoạt' },
  '执': { name: 'Chấp', hanzi: '執', status: 'Bình', description: 'Nắm giữ kỷ cương, gìn giữ thành quả.', goodFor: 'Trồng trọt, xây đắp, bắt trộm, tế tự', badFor: 'Mở cửa hàng, dời nhà, xuất tiền' },
  '破': { name: 'Phá', hanzi: '破', status: 'Đại Hung', description: 'Xung phá đổ vỡ, ngày đại hung khởi sự.', goodFor: 'Phá dỡ nhà cũ, trừ tà, chữa bệnh', badFor: 'Khai trương, cưới hỏi, kết bạn, ký hợp đồng' },
  '危': { name: 'Nguy', hanzi: '危', status: 'Hung', description: 'Nguy nan trắc trở, cẩn thận hiểm nguy.', goodFor: 'Lễ bái thần Phật, tế tự, cầu an', badFor: 'Đi biển, leo núi, động thổ, xuất hành' },
  '成': { name: 'Thành', hanzi: '成', status: 'Đại Cát', description: 'Thành tựu mỹ mãn, mưu sự tất thành.', goodFor: 'Khai trương, cưới hỏi, nhập học, cất nóc', badFor: 'Kiện tụng, tranh chấp' },
  '收': { name: 'Thâu', hanzi: '收', status: 'Cát', description: 'Thu hoạch cất giữ, tích lũy tài nguyên.', goodFor: 'Thu nợ, mua sắm, cất giữ của cải, nhập trạch', badFor: 'An táng, khởi sự việc mới' },
  '开': { name: 'Khai', hanzi: '開', status: 'Đại Cát', description: 'Khai mở vận hội, đón rước tài lộc quang minh.', goodFor: 'Khai trương, mở tiệm, ký kết, về nhà mới', badFor: 'Động thổ, chôn cất, đào giếng' },
  '闭': { name: 'Bế', hanzi: '閉', status: 'Hung', description: 'Bế tắc ngưng trệ, ngăn trở thông hành.', goodFor: 'Đắp đập, ngăn nước, an táng', badFor: 'Khai trương, cưới hỏi, phẫu thuật, mở cửa' }
};

// 28 Tú (Nhị Thập Bát Tú)
export const SAO_28_MAP: Record<string, {
  name: string;
  animal: string;
  nature: 'Đại Cát' | 'Cát' | 'Bình' | 'Hung' | 'Đại Hung';
  group: string;
  goodFor: string;
}> = {
  '角': { name: 'Giác Mộc Giao', animal: 'Thuồng luồng', nature: 'Cát', group: 'Đông Phương Thanh Long', goodFor: 'Thi cử đỗ đạt, hôn nhân, thăng quan tiến chức' },
  '亢': { name: 'Cang Kim Long', animal: 'Rồng', nature: 'Hung', group: 'Đông Phương Thanh Long', goodFor: 'Chôn cất an táng; kiêng cưới hỏi, xây cất' },
  '氐': { name: 'Đê Thổ Lạc', animal: 'Nhím', nature: 'Hung', group: 'Đông Phương Thanh Long', goodFor: 'Phòng ngừa tranh chấp, kỵ kinh doanh khởi sự' },
  '房': { name: 'Phòng Nhật Thố', animal: 'Thỏ', nature: 'Đại Cát', group: 'Đông Phương Thanh Long', goodFor: 'Khai trương, xuất hành, xây dựng, vượng tài lộc' },
  '心': { name: 'Tâm Nguyệt Hồ', animal: 'Cáo', nature: 'Đại Hung', group: 'Đông Phương Thanh Long', goodFor: 'Tránh khởi sự công việc lớn, phòng thị phi' },
  '尾': { name: 'Vĩ Hỏa Hổ', animal: 'Hổ', nature: 'Đại Cát', group: 'Đông Phương Thanh Long', goodFor: 'Lập nghiệp, cưới hỏi, dựng nhà, xuất hành' },
  '箕': { name: 'Cơ Thủy Báo', animal: 'Báo', nature: 'Cát', group: 'Đông Phương Thanh Long', goodFor: 'Dựng cửa, nhập trạch, tích trữ ngũ cốc' },
  '斗': { name: 'Đẩu Mộc Giải', animal: 'Cua', nature: 'Cát', group: 'Bắc Phương Huyền Vũ', goodFor: 'Cát tường may mắn, cầu an, tế lễ, khai mương' },
  '牛': { name: 'Ngưu Kim Ngưu', animal: 'Trâu', nature: 'Hung', group: 'Bắc Phương Huyền Vũ', goodFor: 'Kiêng cưới xin, làm nhà, tránh việc lớn' },
  '女': { name: 'Nữ Thổ Bức', animal: 'Dơi', nature: 'Hung', group: 'Bắc Phương Huyền Vũ', goodFor: 'Tránh bàn chuyện hôn sự, mâu thuẫn' },
  '虚': { name: 'Hư Nhật Thử', animal: 'Chuột', nature: 'Đại Hung', group: 'Bắc Phương Huyền Vũ', goodFor: 'Không nên đi xa, xây cất, phòng trộm cắp' },
  '危': { name: 'Nguy Nguyệt Yến', animal: 'Chim én', nature: 'Bình', group: 'Bắc Phương Huyền Vũ', goodFor: 'Khai móng, san lấp; tránh đi thuyền bè' },
  '室': { name: 'Thất Hỏa Trư', animal: 'Lợn', nature: 'Đại Cát', group: 'Bắc Phương Huyền Vũ', goodFor: 'Xây dựng, mở tiệm, vinh hoa phú quý' },
  '壁': { name: 'Bích Thủy Du', animal: 'Rái cá', nature: 'Đại Cát', group: 'Bắc Phương Huyền Vũ', goodFor: 'Hôn nhân đại cát, thi cử, an khang thịnh vượng' },
  '奎': { name: 'Khuê Mộc Lang', animal: 'Sói', nature: 'Hung', group: 'Tây Phương Bạch Hổ', goodFor: 'Phòng quan tụng, kiêng cất nhà mở tiệm' },
  '娄': { name: 'Lâu Kim Cẩu', animal: 'Chó', nature: 'Cát', group: 'Tây Phương Bạch Hổ', goodFor: 'Cưới hỏi, xuất hành, mở cửa hàng kinh doanh' },
  '胃': { name: 'Vị Thổ Trĩ', animal: 'Chim trĩ', nature: 'Cát', group: 'Tây Phương Bạch Hổ', goodFor: 'Cầu tài, nhập kho, may mặc, an định gia trạch' },
  '昴': { name: 'Mão Nhật Kê', animal: 'Gà', nature: 'Đại Hung', group: 'Tây Phương Bạch Hổ', goodFor: 'Kiêng cưới gả, đào đất, cẩn trọng giấy tờ' },
  '毕': { name: 'Tất Nguyệt Ô', animal: 'Quạ', nature: 'Đại Cát', group: 'Tây Phương Bạch Hổ', goodFor: 'Khởi công tạo tác, cưới hỏi, xuất hành hanh thông' },
  '觜': { name: 'Chủy Hỏa Hầu', animal: 'Khỉ', nature: 'Đại Hung', group: 'Tây Phương Bạch Hổ', goodFor: 'Phòng tranh chấp khẩu thiệt, kiêng chôn cất' },
  '参': { name: 'Sâm Thủy Viên', animal: 'Vượn', nature: 'Bình', group: 'Tây Phương Bạch Hổ', goodFor: 'Tu bổ, lập giao ước, kiêng việc cưới gả' },
  '井': { name: 'Tỉnh Mộc Hãn', animal: 'Chó sói', nature: 'Cát', group: 'Nam Phương Chu Tước', goodFor: 'Đào giếng, trị bệnh, cầu phúc, giá thú' },
  '鬼': { name: 'Quỷ Kim Dương', animal: 'Dê', nature: 'Đại Hung', group: 'Nam Phương Chu Tước', goodFor: 'Tránh khởi công tạo tác, kiêng việc hôn sự' },
  '柳': { name: 'Liễu Thổ Chương', animal: 'Hoẵng', nature: 'Hung', group: 'Nam Phương Chu Tước', goodFor: 'Kiêng mai táng, cưới hỏi, đề phòng hao tài' },
  '星': { name: 'Tinh Nhật Mã', animal: 'Ngựa', nature: 'Bình', group: 'Nam Phương Chu Tước', goodFor: 'Trồng trọt, chăn nuôi, kiêng cưới hỏi' },
  '张': { name: 'Trương Nguyệt Lộc', animal: 'Nai', nature: 'Đại Cát', group: 'Nam Phương Chu Tước', goodFor: 'Khai trương, nhận chức, cưới hỏi, nhập trạch' },
  '翼': { name: 'Dực Hỏa Xà', animal: 'Rắn', nature: 'Bình', group: 'Nam Phương Chu Tước', goodFor: 'Gặp gỡ bạn bè, đi xa, kiêng động thổ' },
  '轸': { name: 'Chẩn Thủy Dẫn', animal: 'Giun', nature: 'Đại Cát', group: 'Nam Phương Chu Tước', goodFor: 'Thăng quan tiến chức, xuất hành, mua bán đại cát' }
};

// Từ điển dịch hành vi việc làm (Yi / Ji) từ Hán ngữ cổ sang tiếng Việt thực tế
const YI_TRANSLATIONS: Record<string, string> = {
  '嫁娶': 'Cưới hỏi, nghênh hôn',
  '开市': 'Khai trương, mở tiệm, bắt đầu kinh doanh',
  '立券': 'Ký kết hợp đồng, giao dịch mua bán',
  '交易': 'Giao dịch thương mại, mua bán tài sản',
  '出行': 'Xuất hành, đi xa, công tác',
  '动土': 'Động thổ, cuốc móng khởi công',
  '入宅': 'Nhập trạch, vào nhà mới, tân gia',
  '移徙': 'Chuyển nhà, di dời nơi ở/văn phòng',
  '祈福': 'Cầu phúc, dâng lễ, cầu an giải hạn',
  '祭祀': 'Tế tự, cúng lễ gia tiên, tạ ơn',
  '修造': 'Sửa chữa nhà cửa, trùng tu gia trạch',
  '安门': 'Dựng cửa, làm cổng, lắp cửa chính',
  '上梁': 'Gác đòn dông, cất nóc',
  '纳财': 'Thu nợ, nạp tài, nhập kho của cải',
  '求财': 'Cầu tài, mở kho, đầu tư tài chính',
  '开光': 'Khai quang điểm nhãn thần tượng/vật phẩm',
  '安葬': 'Mai táng, an táng, chôn cất',
  '破土': 'Đào huyệt, khởi công san lấp móng',
  '栽种': 'Trồng trọt, gieo hạt giống, làm vườn',
  '纳畜': 'Mua sắm gia súc, thú nuôi phong thủy',
  '造车器': 'Mua sắm, bàn giao xe cộ, máy móc mới',
  '安机械': 'Lắp đặt dây chuyền máy móc sản xuất'
};

const JI_TRANSLATIONS: Record<string, string> = {
  '词讼': 'Kiện tụng, tranh chấp, khiếu nại',
  '开市': 'Khai trương, mở cửa hàng',
  '嫁娶': 'Cưới hỏi, rước dâu',
  '动土': 'Động thổ, đào móng xây dựng',
  '入宅': 'Nhập trạch, chuyển vào nhà mới',
  '出行': 'Xuất hành đi xa, đi biển',
  '安葬': 'Mai táng, chôn cất, cải táng',
  '针灸': 'Phẫu thuật, mổ xẻ, châm cứu đại phẫu',
  '开渠': 'Đào giếng, khơi thông rãnh nước',
  '伐木': 'Chặt cây to, phá dỡ rừng',
  '移徙': 'Chuyển nhà, chuyển chỗ ở',
  '破土': 'Đập phá tường móng',
  '纳采': 'Dạm ngõ, ăn hỏi',
  '订盟': 'Đính hôn, lập hẹn ước'
};

const CATH_TINH_MAP: Record<string, string> = {
  '天德': 'Thiên Đức (Phúc thần che chở, vạn sự cát lành)',
  '月德': 'Nguyệt Đức (Hóa giải tai ách, gặp quý nhân trợ giúp)',
  '天恩': 'Thiên Ân (Ơn trời gia hộ, tốt cho mọi việc công danh tài lộc)',
  '天喜': 'Thiên Hỷ (Tin vui hỷ sự, tốt cho hôn nhân cưới hỏi)',
  '三合': 'Tam Hợp (Quý nhân đồng lòng, tốt cho hợp tác kinh doanh)',
  '六合': 'Lục Hợp (Hòa hợp tương trợ, vượng nhân duyên)',
  '母仓': 'Mẫu Thương (Nuôi dưỡng vượng khí, tốt cho xây dựng cầu tài)',
  '月恩': 'Nguyệt Ân (Hưởng ân lộc từ trên, tốt cho thăng quan tiến chức)',
  '四相': 'Tứ Tướng (Thời thế trợ lực, tốt cho đại sự)',
  '时阴': 'Thời Âm (Mát mẻ an hòa, gia đạo êm ấm)',
  '金堂': 'Kim Đường (Vàng bạc đầy nhà, tốt cho giao dịch ký kết)',
  '青龙': 'Thanh Long (Rồng xanh vượng phát, cực tốt cho khởi sự lớn)',
  '明堂': 'Minh Đường (Sáng sủa quang minh, tốt cho thi cử học vấn)',
  '金匮': 'Kim Quỹ (Kho vàng mở cửa, tốt cho mua sắm cầu tài)',
  '玉堂': 'Ngọc Đường (Nhà ngọc hiển vinh, tốt cho khai trương)',
  '司命': 'Tư Mệnh (Chủ quản vận mệnh, hanh thông bình an)',
  '生化': 'Sinh Khí (Mầm sống sinh sôi, tốt cho gieo mầm làm việc mới)'
};

const HUNG_TINH_MAP: Record<string, string> = {
  '死气': 'Tử Khí (Khí suy tàn, tránh khởi sự kinh doanh)',
  '八专': 'Bát Chuyên (Trục trặc trắc trở trong các mối quan hệ)',
  '触水龙': 'Xúc Thủy Long (Kỵ đi đường thủy, cẩn trọng sông nước)',
  '勾陈': 'Câu Trần (Vướng mắc pháp luật, chậm trễ giấy tờ)',
  '白虎': 'Bạch Hổ (Hung thần sát phạt, đề phòng thương tích tai nạn)',
  '天刑': 'Thiên Hình (Hình phạt kiện cáo, tránh tranh chấp cãi vã)',
  '朱雀': 'Chu Tước (Thị phi miệng tiếng, tai bay vạ gió khẩu thiệt)',
  '天牢': 'Thiên Lao (Giam hãm bế tắc, không nên mưu đại sự)',
  '玄武': 'Huyền Vũ (Mất mát tài sản, đề phòng trộm cắp tiểu nhân)',
  '大耗': 'Đại Hao (Hao tài tốn của, thất thoát ngân lượng lớn)',
  '小耗': 'Tiểu Hao (Thất thoát tiền bạc lặt vặt)',
  '灾煞': 'Tai Sát (Tai ương bất ngờ)',
  '岁破': 'Tuế Phá (Xung phá thái tuế, ngày đại hung)',
  '月破': 'Nguyệt Phá (Xung phá tháng, trăm sự bất thành)'
};

const NAYIN_ELEMENT_MAP: Record<string, 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ'> = {
  '海中金': 'Kim', '金箔金': 'Kim', '白蜡金': 'Kim', '沙中金': 'Kim', '钗钏金': 'Kim', '剑锋金': 'Kim',
  '大林木': 'Mộc', '杨柳木': 'Mộc', '松柏木': 'Mộc', '平地木': 'Mộc', '桑柘木': 'Mộc', '石榴木': 'Mộc',
  '涧下水': 'Thủy', '泉中水': 'Thủy', '长流水': 'Thủy', '天河水': 'Thủy', '大溪水': 'Thủy', '大海水': 'Thủy',
  '炉中火': 'Hỏa', '山头火': 'Hỏa', '霹雳火': 'Hỏa', '山下火': 'Hỏa', '覆灯火': 'Hỏa', '天上火': 'Hỏa',
  '路旁土': 'Thổ', '城头土': 'Thổ', '屋上土': 'Thổ', '壁上土': 'Thổ', '大驿土': 'Thổ', '沙中土': 'Thổ'
};

const DAY_OF_WEEK_NAMES = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

// Thuật toán kiểm tra ngày Tam Nương & Nguyệt Kỵ
function checkSpecialBadDays(lunarDay: number): string[] {
  const badges: string[] = [];
  // Tam Nương: ngày 3, 7, 13, 18, 22, 27
  if ([3, 7, 13, 18, 22, 27].includes(lunarDay)) {
    badges.push('Ngày Tam Nương (Kỵ xuất hành, cưới hỏi, khởi sự lớn)');
  }
  // Nguyệt Kỵ: ngày 5, 14, 23 ("Mùng 5, 14, 23 / Đi chơi cũng thiệt nữa là đi buôn")
  if ([5, 14, 23].includes(lunarDay)) {
    badges.push('Ngày Nguyệt Kỵ (Đại kỵ xuất hành, khai trương, cầu tài)');
  }
  return badges;
}

// Hàm tính toán chi tiết ngày chuẩn thiên văn
export function computeDayDetails(date: Date, userYearCanChi?: string): DayInfo {
  const solar = Solar.fromDate(date);
  const lunar = solar.getLunar();

  const dayOfWeek = DAY_OF_WEEK_NAMES[date.getDay()];
  const solarDay = date.getDate();
  const solarMonth = date.getMonth() + 1;
  const solarYear = date.getFullYear();

  const lunarDay = Math.abs(lunar.getDay());
  const lunarMonth = Math.abs(lunar.getMonth());
  const lunarYear = lunar.getYear();
  const isLeapMonth = lunar.getMonth() < 0;

  const pad = (n: number) => n < 10 ? `0${n}` : `${n}`;
  const dateStr = `${solarYear}-${pad(solarMonth)}-${pad(solarDay)}`;
  const lunarStr = `Ngày ${lunar.getDayInChinese()} tháng ${lunar.getMonthInChinese()} ${isLeapMonth ? '(nhuận) ' : ''}năm ${lunar.getYearInGanZhi()}`;

  // Can Chi ngày, tháng, năm (Tháng tính chuẩn Tiết Khí)
  const canChiDay = lunar.getDayInGanZhi();
  const canChiMonth = lunar.getMonthInGanZhi();
  const canChiYear = lunar.getYearInGanZhi();

  // Tiết khí
  const prevJq = lunar.getPrevJieQi();
  const currentJieQi = prevJq ? prevJq.getName() : 'Bình Hòa';
  const nextJq = lunar.getNextJieQi();
  const nextJieQi = nextJq ? `${nextJq.getName()} (${nextJq.getSolar().toYmd()})` : undefined;

  // Hoàng Đạo / Hắc Đạo của ngày
  const tianShenDay = lunar.getDayTianShen();
  const tianShenType = lunar.getDayTianShenType(); // '黄道' hoặc '黑道'
  const isHoangDao = tianShenType === '黄道';

  // Trực (Thập Nhị Kiến Trừ)
  const zhiXingRaw = lunar.getZhiXing();
  const truc = TRUC_12_MAP[zhiXingRaw] || {
    name: zhiXingRaw,
    hanzi: zhiXingRaw,
    status: 'Bình',
    description: 'Trực quản lý thời vận luân phiên trong tháng.',
    goodFor: 'Làm việc thiện, tế lễ',
    badFor: 'Tranh chấp, kiện tụng'
  };

  // Nhị Thập Bát Tú
  const xiuRaw = lunar.getXiu();
  const sao = SAO_28_MAP[xiuRaw] || {
    name: `${xiuRaw} Tinh`,
    animal: 'Linh thú',
    nature: 'Bình',
    group: 'Thiên Cung Tinh Tú',
    poem: lunar.getXiuSong() || '',
    goodFor: 'Tu bổ, an định'
  };

  // Giờ Hoàng Đạo & Hắc Đạo chi tiết từ lunar.getTimes()
  const rawTimes = lunar.getTimes();
  const TIME_RANGES = [
    '23h00 - 00h59', '01h00 - 02h59', '03h00 - 04h59', '05h00 - 06h59',
    '07h00 - 08h59', '09h00 - 10h59', '11h00 - 12h59', '13h00 - 14h59',
    '15h00 - 16h59', '17h00 - 18h59', '19h00 - 20h59', '21h00 - 22h59'
  ];

  const allHours: HourInfo[] = rawTimes.map((t: any, idx: number) => {
    const isHd = t.getTianShenType() === '黄道';
    return {
      name: t.getZhi(),
      timeRange: TIME_RANGES[idx] || `${t.getZhi()} Giờ`,
      canChi: t.getGanZhi(),
      tianShen: `${t.getTianShen()} (${isHd ? 'Hoàng Đạo' : 'Hắc Đạo'})`,
      isHoangDao: isHd,
      luck: t.getTianShenLuck() === '吉' ? 'Cát' : 'Hung'
    };
  });

  const hoangDaoHours = allHours.filter(h => h.isHoangDao);
  const hacDaoHours = allHours.filter(h => !h.isHoangDao);

  // Đánh giá ngày đặc biệt (Tam Nương, Nguyệt Kỵ)
  const badDayBadges = checkSpecialBadDays(lunarDay);
  if (!isHoangDao) {
    badDayBadges.push(`Ngày Hắc Đạo (${tianShenDay} trực nhật)`);
  }

  // Đánh giá mức độ Cát / Hung tổng thể
  let tier: DayInfo['tier'] = 'Bình Thường';
  if (badDayBadges.length > 0 && !isHoangDao) {
    tier = 'Đại Hung';
  } else if (!isHoangDao || truc.status === 'Hung' || sao.nature === 'Hung' || sao.nature === 'Đại Hung') {
    tier = 'Hắc Đạo';
  } else if (isHoangDao && (truc.status === 'Đại Cát' || sao.nature === 'Đại Cát') && badDayBadges.length === 0) {
    tier = 'Đại Cát';
  } else if (isHoangDao && badDayBadges.length === 0) {
    tier = 'Hoàng Đạo';
  }

  // Việc nên làm (Yi)
  const rawYi = lunar.getDayYi();
  const suitableFor: string[] = [];
  rawYi.forEach((y: string) => {
    if (YI_TRANSLATIONS[y] && !suitableFor.includes(YI_TRANSLATIONS[y])) {
      suitableFor.push(YI_TRANSLATIONS[y]);
    }
  });
  if (suitableFor.length === 0) {
    suitableFor.push('Cúng tế cầu an, tu dưỡng tâm tính, giữ gìn hòa khí');
  }

  // Việc kiêng cữ (Ji)
  const rawJi = lunar.getDayJi();
  const tabooFor: string[] = [];
  rawJi.forEach((j: string) => {
    if (JI_TRANSLATIONS[j] && !tabooFor.includes(JI_TRANSLATIONS[j])) {
      tabooFor.push(JI_TRANSLATIONS[j]);
    }
  });
  if (badDayBadges.some(b => b.includes('Tam Nương') || b.includes('Nguyệt Kỵ'))) {
    tabooFor.unshift('Khởi sự việc trọng đại, ký hợp đồng lớn, đi xa, cưới hỏi');
  }
  if (tabooFor.length === 0) {
    tabooFor.push('Tránh tranh chấp khẩu thiệt, cãi cọ thị phi');
  }

  // Phong thủy chi tiết: Hỷ Thần, Tài Thần, Xung Khắc, Nạp Âm
  const hyThanDirection = lunar.getDayPositionXiDesc() || 'Đông Nam';
  const taiThanDirection = lunar.getDayPositionCaiDesc() || 'Chính Nam';
  const chongAgeList = lunar.getDayChongDesc() || 'Không xung lớn';
  const satDirection = lunar.getDaySha() || 'Bắc';
  const naYinDay = lunar.getDayNaYin() || 'Sa Trung Thổ';

  // Cát tinh & Hung tinh
  const rawJiShen = lunar.getDayJiShen();
  const catTinhList: string[] = rawJiShen.map((js: string) => CATH_TINH_MAP[js] || js);

  const rawXiongSha = lunar.getDayXiongSha();
  const hungTinhList: string[] = rawXiongSha.map((xs: string) => HUNG_TINH_MAP[xs] || xs);

  // Cá nhân hóa so với tuổi người dùng (nếu có userYearCanChi)
  let personalMatch: DayInfo['personalMatch'] = undefined;
  if (userYearCanChi) {
    const dayChi = lunar.getDayZhi();
    const CHONG_MAP: Record<string, string> = {
      'Tý': 'Ngọ', 'Ngọ': 'Tý', 'Sửu': 'Mùi', 'Mùi': 'Sửu',
      'Dần': 'Thân', 'Thân': 'Dần', 'Mão': 'Dậu', 'Dậu': 'Mão',
      'Thìn': 'Tuất', 'Tuất': 'Thìn', 'Tỵ': 'Hợi', 'Hợi': 'Tỵ'
    };

    const isXungChi = userYearCanChi.includes(CHONG_MAP[dayChi] || '');
    const isTuHanhXung = ['Tý', 'Ngọ', 'Mão', 'Dậu'].filter(c => userYearCanChi.includes(c) && ['Tý', 'Ngọ', 'Mão', 'Dậu'].includes(dayChi)).length >= 2;
    
    const dayElement = NAYIN_ELEMENT_MAP[naYinDay] || 'Thổ';
    let userElement: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ' = 'Hỏa';
    // Match element from text
    if (userYearCanChi.includes('Kim')) userElement = 'Kim';
    else if (userYearCanChi.includes('Mộc')) userElement = 'Mộc';
    else if (userYearCanChi.includes('Thủy')) userElement = 'Thủy';
    else if (userYearCanChi.includes('Hỏa')) userElement = 'Hỏa';
    else if (userYearCanChi.includes('Thổ')) userElement = 'Thổ';

    const keMap = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' };
    const shengMap = { 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc' };

    const isKhacNapAm = keMap[dayElement] === userElement;
    const isSinhNapAm = shengMap[dayElement] === userElement || dayElement === userElement;

    let summary = 'Ngày bình hòa với tuổi của bạn.';
    if (isXungChi) {
      summary = `Ngày ${dayChi} xung trực tiếp tuổi ${CHONG_MAP[dayChi]} của bạn (Lục Xung), nên thận trọng khi tiến hành việc lớn.`;
    } else if (isKhacNapAm) {
      summary = `Ngũ hành ngày (${dayElement}) khắc Ngũ hành mệnh của bạn (${userElement}), cần giữ tâm bình khí hòa.`;
    } else if (isSinhNapAm) {
      summary = `Ngũ hành ngày (${dayElement}) tương sinh hoặc tương hòa mệnh của bạn (${userElement}), rất cát lợi!`;
    }

    personalMatch = {
      isXungChi,
      isTuHanhXung,
      isKhacNapAm,
      isSinhNapAm,
      summary
    };
  }

  return {
    dateStr,
    dayOfWeek,
    solarDay,
    solarMonth,
    solarYear,
    lunarDay,
    lunarMonth,
    lunarYear,
    lunarStr,
    isLeapMonth,
    canChiDay,
    canChiMonth,
    canChiYear,
    currentJieQi,
    nextJieQi,
    tianShenDay,
    isHoangDao,
    tier,
    badDayBadges,
    truc,
    sao,
    hoangDaoHours,
    hacDaoHours,
    allHours,
    suitableFor,
    tabooFor,
    hyThanDirection,
    taiThanDirection,
    chongAgeList,
    satDirection,
    naYinDay,
    catTinhList,
    hungTinhList,
    personalMatch
  };
}
