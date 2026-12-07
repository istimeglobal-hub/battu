// -*- coding: utf-8 -*-
/** Bảng tra Nạp Âm (60 Hoa Giáp → 30 Nạp Âm) */

export const NAP_AM: Record<string, [string, string, string]> = {
  "甲子": ["海中金", "Hải Trung Kim", "金"], "乙丑": ["海中金", "Hải Trung Kim", "金"],
  "丙寅": ["爐中火", "Lô Trung Hỏa", "火"], "丁卯": ["爐中火", "Lô Trung Hỏa", "火"],
  "戊辰": ["大林木", "Đại Lâm Mộc", "木"], "己巳": ["大林木", "Đại Lâm Mộc", "木"],
  "庚午": ["路旁土", "Lộ Bàng Thổ", "土"], "辛未": ["路旁土", "Lộ Bàng Thổ", "土"],
  "壬申": ["劍鋒金", "Kiếm Phong Kim", "金"], "癸酉": ["劍鋒金", "Kiếm Phong Kim", "金"],
  "甲戌": ["山頭火", "Sơn Đầu Hỏa", "火"], "乙亥": ["山頭火", "Sơn Đầu Hỏa", "火"],
  "丙子": ["澗下水", "Giản Hạ Thủy", "水"], "丁丑": ["澗下水", "Giản Hạ Thủy", "水"],
  "戊寅": ["城頭土", "Thành Đầu Thổ", "土"], "己卯": ["城頭土", "Thành Đầu Thổ", "土"],
  "庚辰": ["白蠟金", "Bạch Lạp Kim", "金"], "辛巳": ["白蠟金", "Bạch Lạp Kim", "金"],
  "壬午": ["楊柳木", "Dương Liễu Mộc", "木"], "癸未": ["楊柳木", "Dương Liễu Mộc", "木"],
  "甲申": ["泉中水", "Tuyền Trung Thủy", "水"], "乙酉": ["泉中水", "Tuyền Trung Thủy", "水"],
  "丙戌": ["屋上土", "Ốc Thượng Thổ", "土"], "丁亥": ["屋上土", "Ốc Thượng Thổ", "土"],
  "戊子": ["霹靂火", "Tích Lịch Hỏa", "火"], "己丑": ["霹靂火", "Tích Lịch Hỏa", "火"],
  "庚寅": ["松柏木", "Tùng Bách Mộc", "木"], "辛卯": ["松柏木", "Tùng Bách Mộc", "木"],
  "壬辰": ["長流水", "Trường Lưu Thủy", "水"], "癸巳": ["長流水", "Trường Lưu Thủy", "水"],
  "甲午": ["沙中金", "Sa Trung Kim", "金"], "乙未": ["沙中金", "Sa Trung Kim", "金"],
  "丙申": ["山下火", "Sơn Hạ Hỏa", "火"], "丁酉": ["山下火", "Sơn Hạ Hỏa", "火"],
  "戊戌": ["平地木", "Bình Địa Mộc", "木"], "己亥": ["平地木", "Bình Địa Mộc", "木"],
  "庚子": ["壁上土", "Bích Thượng Thổ", "土"], "辛丑": ["壁上土", "Bích Thượng Thổ", "土"],
  "壬寅": ["金箔金", "Kim Bạc Kim", "金"], "癸卯": ["金箔金", "Kim Bạc Kim", "金"],
  "甲辰": ["覆燈火", "Phú Đăng Hỏa", "火"], "乙巳": ["覆燈火", "Phú Đăng Hỏa", "火"],
  "丙午": ["天河水", "Thiên Hà Thủy", "水"], "丁未": ["天河水", "Thiên Hà Thủy", "水"],
  "戊申": ["大驛土", "Đại Trạch Thổ", "土"], "己酉": ["大驛土", "Đại Trạch Thổ", "土"],
  "庚戌": ["釵釧金", "Thoa Xuyến Kim", "金"], "辛亥": ["釵釧金", "Thoa Xuyến Kim", "金"],
  "壬子": ["桑柘木", "Tang Đố Mộc", "木"], "癸丑": ["桑柘木", "Tang Đố Mộc", "木"],
  "甲寅": ["大溪水", "Đại Khê Thủy", "水"], "乙卯": ["大溪水", "Đại Khê Thủy", "水"],
  "丙辰": ["沙中土", "Sa Trung Thổ", "土"], "丁巳": ["沙中土", "Sa Trung Thổ", "土"],
  "戊午": ["天上火", "Thiên Thượng Hỏa", "火"], "己未": ["天上火", "Thiên Thượng Hỏa", "火"],
  "庚申": ["石榴木", "Thạch Lựu Mộc", "木"], "辛酉": ["石榴木", "Thạch Lựu Mộc", "木"],
  "壬戌": ["大海水", "Đại Hải Thủy", "水"], "癸亥": ["大海水", "Đại Hải Thủy", "水"],
};

export function getNapAm(gan: string, zhi: string): [string, string, string] {
  const key = gan + zhi;
  return NAP_AM[key] || ["?", "Không xác định", "?"];
}

export function getNapAmHanviet(gan: string, zhi: string): string {
  return getNapAm(gan, zhi)[1];
}
