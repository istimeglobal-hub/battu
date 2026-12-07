// -*- coding: utf-8 -*-
import { GAN, ZHI, GAN_VI, ZHI_VI, GAN_WX } from './data.ts';

export const THANG_AM: Record<string, number> = {
  "寅":1,"卯":2,"辰":3,"巳":4,"午":5,"未":6,
  "申":7,"酉":8,"戌":9,"亥":10,"子":11,"丑":12
};

export const NGU_HO_DON: Record<string, string> = {
  "甲":"丙","己":"丙","乙":"戊","庚":"戊","丙":"庚",
  "辛":"庚","丁":"壬","壬":"壬","戊":"甲","癸":"甲"
};

export function getThaiNguyen(sizhu: any) {
  const mGan = sizhu.month.gan, mZhi = sizhu.month.zhi;
  const gIdx = GAN.indexOf(mGan), zIdx = ZHI.indexOf(mZhi);
  const thaiGan = GAN[(gIdx + 1) % 10];
  const thaiZhi = ZHI[(zIdx + 3) % 12];
  return {
    gan: thaiGan,
    zhi: thaiZhi,
    gan_vi: GAN_VI[thaiGan],
    zhi_vi: ZHI_VI[thaiZhi],
    wx: GAN_WX[thaiGan]
  };
}

export function getCungMenh(sizhu: any) {
  const yGan = sizhu.year.gan, mZhi = sizhu.month.zhi, hZhi = sizhu.hour.zhi;
  const thangSo = THANG_AM[mZhi] || 1;
  const xIdx = (thangSo - 1) % 12;
  const gioIdx = ZHI.indexOf(hZhi);
  const cungIdx = (xIdx - gioIdx + 12) % 12;
  const cungZhi = ZHI[cungIdx];

  const ganDan = NGU_HO_DON[yGan] || "丙";
  const ganDanIdx = GAN.indexOf(ganDan);
  const danIdx = ZHI.indexOf("寅");
  const offset = (cungIdx - danIdx + 12) % 12;
  const cungGan = GAN[(ganDanIdx + offset) % 10];

  return {
    gan: cungGan,
    zhi: cungZhi,
    gan_vi: GAN_VI[cungGan],
    zhi_vi: ZHI_VI[cungZhi],
    wx: GAN_WX[cungGan]
  };
}

export function getThaiNguyenCungMenh(sizhu: any) {
  return { thai_nguyen: getThaiNguyen(sizhu), cung_menh: getCungMenh(sizhu) };
}
