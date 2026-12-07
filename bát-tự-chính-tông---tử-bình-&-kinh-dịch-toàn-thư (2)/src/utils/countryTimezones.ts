export interface CountryTimezone {
  country: string;
  defaultCity: string;
  gmtOffset: number;
  label: string;
  flag: string;
}

export const COUNTRIES_TIMEZONES: CountryTimezone[] = [
  { country: 'Việt Nam', defaultCity: 'Hà Nội / TP.HCM', gmtOffset: 7, label: 'Việt Nam (GMT+7)', flag: '🇻🇳' },
  { country: 'Nhật Bản', defaultCity: 'Tokyo / Osaka', gmtOffset: 9, label: 'Nhật Bản (GMT+9)', flag: '🇯🇵' },
  { country: 'Hàn Quốc', defaultCity: 'Seoul / Busan', gmtOffset: 9, label: 'Hàn Quốc (GMT+9)', flag: '🇰🇷' },
  { country: 'Mỹ (Bờ Tây - California/Los Angeles)', defaultCity: 'Los Angeles / San Francisco', gmtOffset: -8, label: 'Hoa Kỳ / Mỹ - Bờ Tây PST (GMT-8)', flag: '🇺🇸' },
  { country: 'Mỹ (Bờ Đông - New York/D.C)', defaultCity: 'New York / Washington D.C', gmtOffset: -5, label: 'Hoa Kỳ / Mỹ - Bờ Đông EST (GMT-5)', flag: '🇺🇸' },
  { country: 'Mỹ (Miền Trung - Texas/Chicago)', defaultCity: 'Houston / Chicago', gmtOffset: -6, label: 'Hoa Kỳ / Mỹ - Miền Trung CST (GMT-6)', flag: '🇺🇸' },
  { country: 'Mỹ (Miền Núi - Denver/Phoenix)', defaultCity: 'Denver / Phoenix', gmtOffset: -7, label: 'Hoa Kỳ / Mỹ - Miền Núi MST (GMT-7)', flag: '🇺🇸' },
  { country: 'Úc (Sydney/Melbourne)', defaultCity: 'Sydney / Melbourne', gmtOffset: 10, label: 'Úc / Australia - Đông AEST (GMT+10)', flag: '🇦🇺' },
  { country: 'Úc (Perth)', defaultCity: 'Perth', gmtOffset: 8, label: 'Úc / Australia - Tây AWST (GMT+8)', flag: '🇦🇺' },
  { country: 'Úc (Adelaide/Darwin)', defaultCity: 'Adelaide / Darwin', gmtOffset: 9.5, label: 'Úc / Australia - ACST (GMT+9:30)', flag: '🇦🇺' },
  { country: 'Canada (Toronto/Montreal)', defaultCity: 'Toronto / Montreal', gmtOffset: -5, label: 'Canada - Miền Đông (GMT-5)', flag: '🇨🇦' },
  { country: 'Canada (Vancouver)', defaultCity: 'Vancouver', gmtOffset: -8, label: 'Canada - Miền Tây (GMT-8)', flag: '🇨🇦' },
  { country: 'Vương Quốc Anh', defaultCity: 'London', gmtOffset: 0, label: 'Vương Quốc Anh (GMT+0 / UTC)', flag: '🇬🇧' },
  { country: 'Pháp', defaultCity: 'Paris', gmtOffset: 1, label: 'Pháp (GMT+1 / CET)', flag: '🇫🇷' },
  { country: 'Đức', defaultCity: 'Berlin / Frankfurt', gmtOffset: 1, label: 'Đức (GMT+1 / CET)', flag: '🇩🇪' },
  { country: 'Nga (Moscow)', defaultCity: 'Moscow', gmtOffset: 3, label: 'Nga - Moscow (GMT+3)', flag: '🇷🇺' },
  { country: 'Đài Loan', defaultCity: 'Đài Bắc', gmtOffset: 8, label: 'Đài Loan (GMT+8)', flag: '🇹🇼' },
  { country: 'Singapore', defaultCity: 'Singapore', gmtOffset: 8, label: 'Singapore (GMT+8)', flag: '🇸🇬' },
  { country: 'Trung Quốc', defaultCity: 'Bắc Kinh / Thượng Hải', gmtOffset: 8, label: 'Trung Quốc (GMT+8)', flag: '🇨🇳' },
  { country: 'Thái Lan', defaultCity: 'Bangkok', gmtOffset: 7, label: 'Thái Lan (GMT+7)', flag: '🇹🇭' },
  { country: 'Malaysia', defaultCity: 'Kuala Lumpur', gmtOffset: 8, label: 'Malaysia (GMT+8)', flag: '🇲🇾' },
  { country: 'UAE (Dubai)', defaultCity: 'Dubai', gmtOffset: 4, label: 'Các Tiểu Vương Quốc Ả Rập Thống Nhất / UAE - Dubai (GMT+4)', flag: '🇦🇪' },
  { country: 'Ấn Độ', defaultCity: 'New Delhi', gmtOffset: 5.5, label: 'Ấn Độ (GMT+5:30)', flag: '🇮🇳' },
  { country: 'Khác', defaultCity: 'Tùy chỉnh', gmtOffset: 7, label: 'Quốc gia khác (Tự chọn Múi Giờ GMT / UTC)', flag: '🌐' }
];

export const GMT_OPTIONS = [
  { value: -12, label: 'GMT-12:00 (Đảo Baker, Howland)' },
  { value: -11, label: 'GMT-11:00 (Samoa, Niue)' },
  { value: -10, label: 'GMT-10:00 (Hawaii, Honolulu, Tahiti)' },
  { value: -9, label: 'GMT-09:00 (Alaska, Anchorage)' },
  { value: -8, label: 'GMT-08:00 (Mỹ & Canada Bờ Tây - California, Los Angeles, Seattle, Vancouver)' },
  { value: -7, label: 'GMT-07:00 (Mỹ & Canada Miền Núi - Denver, Phoenix, Calgary)' },
  { value: -6, label: 'GMT-06:00 (Mỹ Miền Trung - Chicago, Houston, Dallas, Mexico City)' },
  { value: -5, label: 'GMT-05:00 (Mỹ & Canada Bờ Đông - New York, Washington D.C, Toronto, Montreal)' },
  { value: -4, label: 'GMT-04:00 (Santiago, La Paz, Caracas)' },
  { value: -3.5, label: 'GMT-03:30 (Newfoundland)' },
  { value: -3, label: 'GMT-03:00 (São Paulo, Buenos Aires, Rio de Janeiro)' },
  { value: -2, label: 'GMT-02:00 (Nam Georgia, Fernando de Noronha)' },
  { value: -1, label: 'GMT-01:00 (Azores, Cape Verde)' },
  { value: 0, label: 'GMT+00:00 / UTC (London, Dublin, Lisbon, Reykjavik)' },
  { value: 1, label: 'GMT+01:00 (Paris, Berlin, Rome, Madrid, Warsaw, Brussels)' },
  { value: 2, label: 'GMT+02:00 (Athens, Cairo, Helsinki, Kiev, Johannesburg)' },
  { value: 3, label: 'GMT+03:00 (Moscow, Istanbul, Riyadh, Doha, Nairobi)' },
  { value: 3.5, label: 'GMT+03:30 (Tehran)' },
  { value: 4, label: 'GMT+04:00 (Dubai, Abu Dhabi, Baku, Tbilisi)' },
  { value: 4.5, label: 'GMT+04:30 (Kabul)' },
  { value: 5, label: 'GMT+05:00 (Tashkent, Karachi, Islamabad)' },
  { value: 5.5, label: 'GMT+05:30 (New Delhi, Mumbai, Kolkata, Colombo)' },
  { value: 5.75, label: 'GMT+05:45 (Kathmandu)' },
  { value: 6, label: 'GMT+06:00 (Dhaka, Almaty, Astana)' },
  { value: 6.5, label: 'GMT+06:30 (Yangon)' },
  { value: 7, label: 'GMT+07:00 (Việt Nam, Bangkok, Jakarta, Vientiane, Phnom Penh)' },
  { value: 8, label: 'GMT+08:00 (Bắc Kinh, Singapore, Đài Bắc, Perth, Hong Kong, Kuala Lumpur)' },
  { value: 8.75, label: 'GMT+08:45 (Eucla)' },
  { value: 9, label: 'GMT+09:00 (Tokyo, Seoul, Osaka)' },
  { value: 9.5, label: 'GMT+09:30 (Adelaide, Darwin)' },
  { value: 10, label: 'GMT+10:00 (Sydney, Melbourne, Brisbane, Canberra, Guam)' },
  { value: 10.5, label: 'GMT+10:30 (Lord Howe Island)' },
  { value: 11, label: 'GMT+11:00 (Solomon, Noumea, Vladivostok)' },
  { value: 12, label: 'GMT+12:00 (Auckland, Wellington, Fiji, Marshall)' },
  { value: 12.75, label: 'GMT+12:45 (Chatham Islands)' },
  { value: 13, label: 'GMT+13:00 (Tonga, Samoa)' },
  { value: 14, label: 'GMT+14:00 (Kiritimati / Line Islands)' }
];
