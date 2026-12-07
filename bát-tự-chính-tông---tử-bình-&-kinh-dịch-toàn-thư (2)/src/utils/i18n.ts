export type SupportedLang = 'vi' | 'en' | 'zh' | 'zh-SG' | 'zh-HK' | 'ko' | 'ja';

export interface LangOption {
  code: SupportedLang;
  label: string;
  nativeName: string;
  flag: string;
  region: string;
}

export const LANG_OPTIONS: LangOption[] = [
  { code: 'vi', label: 'Tiếng Việt', nativeName: 'Tiếng Việt', flag: '🇻🇳', region: 'Việt Nam' },
  { code: 'en', label: 'English', nativeName: 'English', flag: '🇺🇸', region: 'International' },
  { code: 'zh', label: '简体中文', nativeName: '简体中文', flag: '🇨🇳', region: '中国大陆' },
  { code: 'zh-SG', label: 'Singapore (中文)', nativeName: '华文 (新加坡)', flag: '🇸🇬', region: 'Singapore' },
  { code: 'zh-HK', label: '繁體中文 (香港)', nativeName: '繁體中文 (香港)', flag: '🇭🇰', region: 'Hong Kong' },
  { code: 'ko', label: '한국어', nativeName: '한국어', flag: '🇰🇷', region: '대한민국' },
  { code: 'ja', label: '日本語', nativeName: '日本語', flag: '🇯🇵', region: '日本' },
];

export const TRANSLATIONS: Record<SupportedLang, Record<string, string>> = {
  vi: {
    app_title: 'Bát Tự Chính Tông',
    app_subtitle: 'Tử Bình & Kinh Dịch Toàn Thư',
    nav_bazi: 'Xem Bát Tự',
    nav_calendar: 'Xem Ngày Tốt Xấu',
    nav_iching: 'Gieo Quẻ Kinh Dịch',
    nav_11_topics: '11 Chuyên Đề',
    nav_ngoc_hap: 'Ngọc Hạp Thông Thư',
    nav_gieo_que: 'Gieo Quẻ Chu Dịch',
    login_google: 'Đăng nhập Google',
    login_short: 'Đăng nhập',
    logout: 'Đăng xuất',
    account_connected: 'Tài khoản Google đã kết nối',
    language: 'Ngôn ngữ',

    // I Ching specific
    iching_title: 'Gieo Quẻ Chu Dịch & Lục Hào Nạp Giáp',
    iching_subtitle: 'Hệ thống Chu Dịch chính tông, Lục Hào Nạp Giáp thế ứng, Mai Hoa Dịch Số thể dụng & Luận giải AI sâu sắc',
    iching_method_liuyao: 'Gieo Quẻ Lục Hào (3 Đồng Xu)',
    iching_method_meihua_num: 'Mai Hoa Tâm Niệm (Nhập Số)',
    iching_method_meihua_time: 'Mai Hoa Thời Gian (Thiên Thời)',
    
    iching_question_placeholder: 'Nhập câu hỏi hoặc sự việc cần dự đoán (tài lộc, công danh, hôn nhân, xuất hành...)...',
    iching_toss_coin: 'Tung Xu (Lần {n}/6)',
    iching_toss_all: 'Gieo Nhanh Cả 6 Hào',
    iching_reset: 'Gieo Quẻ Mới',
    iching_loading: 'Đang gieo quẻ...',
    iching_asking_ai: 'Gemini AI Đang Phân Tích & Luận Giải...',
    iching_btn_interpret: 'Thỉnh Quẻ & Luận Giải Toàn Diện',
    iching_que_chu: 'Quẻ Chủ (Gốc)',
    iching_que_bien: 'Quẻ Biến (Sau Động)',
    iching_que_ho: 'Hỗ Quái (Trung Gian)',
    iching_hao_dong: 'Hào Động',
    iching_khong_dong: 'Quẻ Tĩnh (Không có hào động)',
    iching_najia_table: 'Bảng Lục Hào Nạp Giáp & Thế Ứng',
    iching_thoan_tu: 'Thoán Từ (Quái Từ):',
    iching_dai_tuong: 'Đại Tượng Truyện:',
    iching_ti_dung: 'Thể Dụng Mai Hoa:',
    iching_six_relatives: 'Lục Thân',
    iching_six_beasts: 'Lục Thú',
    iching_shi_ying: 'Thế / Ứng',
    iching_action_advice: 'Lời Khuyên Hành Động',
    iching_comprehensive_analysis: 'Luận Giải Chu Dịch & Lục Hào Toàn Diện:',
    
    // Meihua inputs
    meihua_num1: 'Số Thượng Quái (1 - 999):',
    meihua_num2: 'Số Hạ Quái (1 - 999):',
    meihua_num3: 'Số Hào Động (tùy chọn):',
    meihua_btn_cast: 'Lập Quẻ Mai Hoa',
    meihua_time_desc: 'Tự động tính Thượng quái, Hạ quái và Hào động theo năm, tháng, ngày, giờ âm lịch hiện tại.',
    
    // General
    status_cat: 'Cát',
    status_dai_cat: 'Đại Cát',
    status_binh_hoa: 'Bình Hòa',
    status_tieu_hung: 'Tiểu Hung',
    status_hung: 'Hung',
  },

  en: {
    app_title: 'Orthodox BaZi & I Ching',
    app_subtitle: 'Authentic Four Pillars & Book of Changes',
    nav_bazi: 'Four Pillars BaZi',
    nav_calendar: 'Auspicious Days',
    nav_iching: 'I Ching Divination',
    nav_11_topics: '11 Topics',
    nav_ngoc_hap: 'Almanac',
    nav_gieo_que: 'Cast Hexagram',
    login_google: 'Sign in with Google',
    login_short: 'Sign in',
    logout: 'Sign out',
    account_connected: 'Google Account Connected',
    language: 'Language',

    iching_title: 'I Ching Divination & Liu Yao Najia',
    iching_subtitle: 'Authentic Book of Changes, Six Lines Najia, Plum Blossom Divination & In-depth AI Interpretation',
    iching_method_liuyao: 'Six Lines Liu Yao (3 Coins)',
    iching_method_meihua_num: 'Plum Blossom (Mind Numbers)',
    iching_method_meihua_time: 'Plum Blossom (Current Time)',
    
    iching_question_placeholder: 'Enter your inquiry (career, business, relationships, health, travel...)...',
    iching_toss_coin: 'Toss Coins (Round {n}/6)',
    iching_toss_all: 'Quick Cast All 6 Lines',
    iching_reset: 'New Divination',
    iching_loading: 'Casting coins...',
    iching_asking_ai: 'Gemini AI Is Interpreting...',
    iching_btn_interpret: 'Cast Hexagram & AI Interpretation',
    iching_que_chu: 'Primary Hexagram',
    iching_que_bien: 'Transformed Hexagram',
    iching_que_ho: 'Nuclear Hexagram',
    iching_hao_dong: 'Moving Lines',
    iching_khong_dong: 'Static Hexagram (No changing lines)',
    iching_najia_table: 'Liu Yao Najia & Six Relatives Table',
    iching_thoan_tu: 'The Judgement (Hexagram Text):',
    iching_dai_tuong: 'The Image (Great Commentary):',
    iching_ti_dung: 'Body & Function (Ti-Yong):',
    iching_six_relatives: 'Six Relatives (Liu Qin)',
    iching_six_beasts: 'Six Spirits (Liu Shou)',
    iching_shi_ying: 'Host / Guest (Shi / Ying)',
    iching_action_advice: 'Strategic Action Advice',
    iching_comprehensive_analysis: 'Comprehensive I Ching & Liu Yao Analysis:',
    
    meihua_num1: 'Upper Trigram Number (1 - 999):',
    meihua_num2: 'Lower Trigram Number (1 - 999):',
    meihua_num3: 'Moving Line Number (Optional):',
    meihua_btn_cast: 'Generate Plum Blossom Hexagram',
    meihua_time_desc: 'Automatically computes Upper/Lower Trigrams and Moving Line based on current Lunar time.',
    
    status_cat: 'Auspicious',
    status_dai_cat: 'Great Fortune',
    status_binh_hoa: 'Neutral',
    status_tieu_hung: 'Minor Misfortune',
    status_hung: 'Ominous',
  },

  zh: {
    app_title: '正宗八字与易经',
    app_subtitle: '子平命理与周易全书',
    nav_bazi: '八字命盘',
    nav_calendar: '黄道吉日',
    nav_iching: '周易六爻起卦',
    nav_11_topics: '十一专论',
    nav_ngoc_hap: '玉匣通书',
    nav_gieo_que: '周易起卦',
    login_google: 'Google 登录',
    login_short: '登录',
    logout: '退出登录',
    account_connected: 'Google 账号已连接',
    language: '语言选择',

    iching_title: '周易六爻起卦与纳甲精断',
    iching_subtitle: '正宗周易六十四卦、六爻纳甲世应、梅花易数体用生克与 AI 深度推断',
    iching_method_liuyao: '六爻铜钱起卦 (三钱法)',
    iching_method_meihua_num: '梅花易数 (报数起卦)',
    iching_method_meihua_time: '梅花易数 (先天时辰)',
    
    iching_question_placeholder: '请输入您所卜问之事（财运、事业、婚恋、吉凶、出行等）...',
    iching_toss_coin: '摇卦掷钱 (第 {n}/6 爻)',
    iching_toss_all: '一键排得六爻',
    iching_reset: '重新起卦',
    iching_loading: '正在摇卦...',
    iching_asking_ai: 'Gemini AI 正在深度断卦...',
    iching_btn_interpret: '请卦并全面 AI 解卦',
    iching_que_chu: '本卦 (主卦)',
    iching_que_bien: '变卦 (之卦)',
    iching_que_ho: '互卦',
    iching_hao_dong: '动爻',
    iching_khong_dong: '静卦 (无动爻)',
    iching_najia_table: '六爻纳甲世应六亲六神盘',
    iching_thoan_tu: '卦辞 (彖传):',
    iching_dai_tuong: '大象传:',
    iching_ti_dung: '梅花体用生克:',
    iching_six_relatives: '六亲',
    iching_six_beasts: '六神',
    iching_shi_ying: '世应',
    iching_action_advice: '行事决断指引',
    iching_comprehensive_analysis: '周易与六爻深度推断解析:',
    
    meihua_num1: '上卦心数 (1 - 999):',
    meihua_num2: '下卦心数 (1 - 999):',
    meihua_num3: '动爻参数 (可选):',
    meihua_btn_cast: '生成梅花易卦',
    meihua_time_desc: '根据当前阴历年月日时天时自动推排上卦、下卦与变动爻位。',
    
    status_cat: '吉',
    status_dai_cat: '大吉',
    status_binh_hoa: '平',
    status_tieu_hung: '小凶',
    status_hung: '凶',
  },

  'zh-SG': {
    app_title: '正宗八字与易经',
    app_subtitle: '子平命理与周易全书 (新加坡)',
    nav_bazi: '八字命盘',
    nav_calendar: '黄道吉日',
    nav_iching: '周易六爻起卦',
    nav_11_topics: '十一专论',
    nav_ngoc_hap: '通书择吉',
    nav_gieo_que: '周易起卦',
    login_google: 'Google 登录',
    login_short: '登录',
    logout: '退出登录',
    account_connected: 'Google 账号已连接',
    language: '语言 / Language',

    iching_title: '周易六爻与梅花易数起卦',
    iching_subtitle: '正宗周易六十四卦、六爻纳甲世应、体用生克与 AI 智能推断',
    iching_method_liuyao: '六爻铜钱起卦 (三钱法)',
    iching_method_meihua_num: '梅花易数 (数字起卦)',
    iching_method_meihua_time: '梅花易数 (时辰天时)',
    
    iching_question_placeholder: '请输入您要咨询的事项（财运、事业、投资、合作、吉凶等）...',
    iching_toss_coin: '掷钱起爻 (第 {n}/6 爻)',
    iching_toss_all: '快速起全六爻',
    iching_reset: '重新起卦',
    iching_loading: '正在摇卦...',
    iching_asking_ai: 'Gemini AI 正在深入分析解卦...',
    iching_btn_interpret: '请卦并启动 AI 智能解读',
    iching_que_chu: '本卦 (主卦)',
    iching_que_bien: '变卦 (之卦)',
    iching_que_ho: '互卦',
    iching_hao_dong: '动爻',
    iching_khong_dong: '静卦 (无动爻)',
    iching_najia_table: '六爻纳甲世应六亲六神排盘',
    iching_thoan_tu: '卦辞 (彖传):',
    iching_dai_tuong: '大象传:',
    iching_ti_dung: '梅花体用生克:',
    iching_six_relatives: '六亲',
    iching_six_beasts: '六神',
    iching_shi_ying: '世应',
    iching_action_advice: '行事策略与建议',
    iching_comprehensive_analysis: '周易与六爻全面精解:',
    
    meihua_num1: '上卦心数 (1 - 999):',
    meihua_num2: '下卦心数 (1 - 999):',
    meihua_num3: '动爻参数 (可选):',
    meihua_btn_cast: '排定梅花卦',
    meihua_time_desc: '根据当前农历时辰年月日天时自动生成上卦、下卦与变爻。',
    
    status_cat: '吉',
    status_dai_cat: '大吉',
    status_binh_hoa: '平',
    status_tieu_hung: '小凶',
    status_hung: '凶',
  },

  'zh-HK': {
    app_title: '正宗八字與易經',
    app_subtitle: '子平命理與周易全書 (香港)',
    nav_bazi: '八字排盤',
    nav_calendar: '通勝擇日',
    nav_iching: '周易六爻起卦',
    nav_11_topics: '十一專題',
    nav_ngoc_hap: '通勝曆法',
    nav_gieo_que: '周易起卦',
    login_google: 'Google 登入',
    login_short: '登入',
    logout: '登出',
    account_connected: 'Google 帳號已連接',
    language: '語言設定',

    iching_title: '周易六爻起卦與納甲精斷',
    iching_subtitle: '正宗周易六十四卦、六爻納甲世應、梅花易數體用生剋與 AI 深度推算',
    iching_method_liuyao: '六爻銅錢起卦 (三錢法)',
    iching_method_meihua_num: '梅花易數 (報數起卦)',
    iching_method_meihua_time: '梅花易數 (天時起卦)',
    
    iching_question_placeholder: '請輸入閣下欲問之事（財運、事業、姻緣、吉凶、投資等）...',
    iching_toss_coin: '搖卦擲錢 (第 {n}/6 爻)',
    iching_toss_all: '一鍵排齊六爻',
    iching_reset: '重新起卦',
    iching_loading: '正在起卦...',
    iching_asking_ai: 'Gemini AI 正在深度斷卦解析...',
    iching_btn_interpret: '請卦並全面 AI 斷卦',
    iching_que_chu: '本卦 (主卦)',
    iching_que_bien: '變卦 (之卦)',
    iching_que_ho: '互卦',
    iching_hao_dong: '動爻',
    iching_khong_dong: '靜卦 (無動爻)',
    iching_najia_table: '六爻納甲世應六親六神排盤',
    iching_thoan_tu: '卦辭 (彖辭):',
    iching_dai_tuong: '大象傳:',
    iching_ti_dung: '梅花體用生剋:',
    iching_six_relatives: '六親',
    iching_six_beasts: '六神',
    iching_shi_ying: '世應',
    iching_action_advice: '行事策略與指引',
    iching_comprehensive_analysis: '周易與六爻全面精解斷論:',
    
    meihua_num1: '上卦心數 (1 - 999):',
    meihua_num2: '下卦心數 (1 - 999):',
    meihua_num3: '動爻參數 (可選):',
    meihua_btn_cast: '排定梅花卦',
    meihua_time_desc: '依據當前農曆年月日時天時天元，自動排演上卦、下卦與動爻。',
    
    status_cat: '吉',
    status_dai_cat: '大吉',
    status_binh_hoa: '平',
    status_tieu_hung: '小凶',
    status_hung: '凶',
  },

  ko: {
    app_title: '정통 사주팔자 & 주역',
    app_subtitle: '자평진전 명리학과 주역 역학 백과',
    nav_bazi: '사주팔자 감명',
    nav_calendar: '택일 길일 길시',
    nav_iching: '주역 육효 점괘',
    nav_11_topics: '11가지 테마',
    nav_ngoc_hap: '옥합통서',
    nav_gieo_que: '주역 점괘',
    login_google: 'Google 로그인',
    login_short: '로그인',
    logout: '로그아웃',
    account_connected: 'Google 계정 연결됨',
    language: '언어 선택',

    iching_title: '주역 육효점 & 납갑 길흉 분석',
    iching_subtitle: '정통 주역 64괘, 육효 납갑 세응, 매화역수 체용 생극 및 AI 심층 감명',
    iching_method_liuyao: '육효 엽전점 (동전 3개)',
    iching_method_meihua_num: '매화역수 (숫자 점괘)',
    iching_method_meihua_time: '매화역수 (현재 시각 점괘)',
    
    iching_question_placeholder: '궁금한 질문을 입력하세요 (재물, 사업, 시험, 인연, 건강 등)...',
    iching_toss_coin: '동전 던지기 ({n}/6효)',
    iching_toss_all: '6효 원클릭 생성',
    iching_reset: '새로운 점괘',
    iching_loading: '괘를 뽑는 중...',
    iching_asking_ai: 'Gemini AI 가 점괘를 심층 풀이 중입니다...',
    iching_btn_interpret: '점괘 완성 및 AI 종합 해설',
    iching_que_chu: '본괘 (주괘)',
    iching_que_bien: '변괘 (지괘)',
    iching_que_ho: '호괘',
    iching_hao_dong: '동효 (변화 효)',
    iching_khong_dong: '정괘 (동효 없음)',
    iching_najia_table: '육효 납갑 세응 육친 육수 일람표',
    iching_thoan_tu: '괘사 (원문):',
    iching_dai_tuong: '대상전 (상사):',
    iching_ti_dung: '매화역수 체용 생극:',
    iching_six_relatives: '육친 (六親)',
    iching_six_beasts: '육수 (六獸)',
    iching_shi_ying: '세응 (世/應)',
    iching_action_advice: '행동 전략 조언',
    iching_comprehensive_analysis: '주역 및 육효 종합 풀이:',
    
    meihua_num1: '상괘 숫자 (1 - 999):',
    meihua_num2: '하괘 숫자 (1 - 999):',
    meihua_num3: '동효 번호 (선택):',
    meihua_btn_cast: '매화역수 괘 생성',
    meihua_time_desc: '현재 음력 년·월·일·시를 기반으로 상괘, 하괘, 동효를 자동 계산합니다.',
    
    status_cat: '길 (吉)',
    status_dai_cat: '대길 (大吉)',
    status_binh_hoa: '평 (平)',
    status_tieu_hung: '소흉 (小凶)',
    status_hung: '흉 (凶)',
  },

  ja: {
    app_title: '正統四柱推命と易経',
    app_subtitle: '子平命理学と周易全書',
    nav_bazi: '四柱推命 命式',
    nav_calendar: '吉日・吉時 撰日',
    nav_iching: '周易 六爻占断',
    nav_11_topics: '11の鑑定テーマ',
    nav_ngoc_hap: '通書 暦法',
    nav_gieo_que: '周易立卦',
    login_google: 'Google でログイン',
    login_short: 'ログイン',
    logout: 'ログアウト',
    account_connected: 'Google アカウント連携済み',
    language: '言語設定',

    iching_title: '周易六爻占断＆納甲精義',
    iching_subtitle: '正統周易六十四卦、六爻納甲世応、梅花心易体用生剋と AI 深度鑑定',
    iching_method_liuyao: '六爻銭占法 (古銭3枚)',
    iching_method_meihua_num: '梅花心易 (心数立卦)',
    iching_method_meihua_time: '梅花心易 (天時時刻)',
    
    iching_question_placeholder: '占いたい事柄を入力してください（金運、仕事、恋愛、決断、方位など）...',
    iching_toss_coin: 'コインを振る ({n}/6 爻)',
    iching_toss_all: 'ワンクリックで全6爻立卦',
    iching_reset: '新たな立卦',
    iching_loading: '立卦中...',
    iching_asking_ai: 'Gemini AI が卦象を深層解析中...',
    iching_btn_interpret: '卦象確定と AI 総合鑑定',
    iching_que_chu: '本卦 (主卦)',
    iching_que_bien: '変卦 (之卦)',
    iching_que_ho: '互卦',
    iching_hao_dong: '動爻 (変化する爻)',
    iching_khong_dong: '静卦 (動爻なし)',
    iching_najia_table: '六爻納甲世応六親六獣盤',
    iching_thoan_tu: '卦辞 (彖伝):',
    iching_dai_tuong: '大象伝:',
    iching_ti_dung: '梅花体用生剋:',
    iching_six_relatives: '六親',
    iching_six_beasts: '六神・六獣',
    iching_shi_ying: '世応 (世/応)',
    iching_action_advice: '行動指針と助言',
    iching_comprehensive_analysis: '周易と六爻の総合深層鑑定:',
    
    meihua_num1: '上卦心数 (1 - 999):',
    meihua_num2: '下卦心数 (1 - 999):',
    meihua_num3: '動爻数 (任意):',
    meihua_btn_cast: '梅花心易の卦を生成',
    meihua_time_desc: '現在の旧暦年月日時から上卦・下卦・動爻を自動計算します。',
    
    status_cat: '吉',
    status_dai_cat: '大吉',
    status_binh_hoa: '平',
    status_tieu_hung: '小凶',
    status_hung: '凶',
  }
};

const LANG_STORAGE_KEY = 'bazi_selected_lang';

export function getSavedLang(): SupportedLang {
  if (typeof window === 'undefined') return 'vi';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) as SupportedLang | null;
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {}
  return 'vi';
}

export function saveLang(lang: SupportedLang): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    window.dispatchEvent(new CustomEvent('bazi_lang_changed', { detail: lang }));
  } catch {}
}

export function t(key: string, lang: SupportedLang = getSavedLang(), params?: Record<string, string | number>): string {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS['vi'];
  let text = dict[key] || TRANSLATIONS['vi'][key] || key;
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    });
  }
  return text;
}
