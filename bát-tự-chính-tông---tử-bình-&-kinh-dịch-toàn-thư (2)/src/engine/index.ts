// -*- coding: utf-8 -*-
import { Solar } from 'lunar-javascript';
import { fullAnalysis } from './engine.ts';
import { render } from './report.ts';
import { GAN, ZHI } from './data.ts';
import { analyzeKongwang } from './liunian-helper.ts';

export function analyzeBazi(
  year: number,
  month: number,
  day: number,
  hour: number,
  { female = false, minute = 0, gmtOffset = 7, country = 'Việt Nam', city = '' }: { female?: boolean; minute?: number; gmtOffset?: number; country?: string; city?: string } = {}
) {
  const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
  const lunar = solar.getLunar();
  const ba = lunar.getEightChar();

  const sizhu = {
    year:  { gan: ba.getYearGan(),  zhi: ba.getYearZhi() },
    month: { gan: ba.getMonthGan(), zhi: ba.getMonthZhi() },
    day:   { gan: ba.getDayGan(),   zhi: ba.getDayZhi() },
    hour:  { gan: ba.getTimeGan(),  zhi: ba.getTimeZhi() },
  };

  const gender = female ? "female" : "male";

  // getYun cần số 1 (Nam) hoặc 0 (Nữ)
  const yun = ba.getYun(female ? 0 : 1);
  const isForward = yun.isForward();

  const dayunList: any[] = [];
  const rawDaYun = yun.getDaYun();
  for (const dy of rawDaYun.slice(1)) {
    const gz = dy.getGanZhi();
    if (!gz || gz.length < 2) continue;
    dayunList.push({
      gan: gz[0], zhi: gz[1],
      age_start: dy.getStartAge(),
      age_end: dy.getStartAge() + 9
    });
  }

  // Bổ sung vận cuối nếu thiếu (đủ 10 vận = 100 năm)
  while (dayunList.length < 10 && dayunList.length > 0) {
    const last = dayunList[dayunList.length - 1];
    const gIdx = GAN.indexOf(last.gan);
    const zIdx = ZHI.indexOf(last.zhi);
    const dir = isForward ? 1 : -1;
    const nextGan = GAN[(gIdx + dir + 10) % 10];
    const nextZhi = ZHI[(zIdx + dir + 12) % 12];
    dayunList.push({
      gan: nextGan, zhi: nextZhi,
      age_start: last.age_start + 10,
      age_end: last.age_end + 10
    });
  }

  const birthDate = new Date(year, month - 1, day, hour, minute);
  const result = fullAnalysis(sizhu, dayunList, gender, birthDate);
  (result as any).country = country;
  (result as any).gmtOffset = gmtOffset;
  (result as any).city = city;
  (result as any).kongwang = analyzeKongwang(sizhu);
  return result;
}

export function analyzeBaziText(year: number, month: number, day: number, hour: number, options = {}) {
  return render(analyzeBazi(year, month, day, hour, options));
}
