import { WuXing } from '../types/bazi.ts';

export function getElementColor(element: WuXing | string): {
  bg: string;
  text: string;
  border: string;
  badge: string;
  hex: string;
} {
  switch (element) {
    case 'Kim':
      return {
        bg: 'bg-amber-50',
        text: 'text-amber-800',
        border: 'border-amber-300',
        badge: 'bg-amber-100/80 text-amber-900 border-amber-300/80',
        hex: '#D97706'
      };
    case 'Mộc':
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-800',
        border: 'border-emerald-300',
        badge: 'bg-emerald-100/80 text-emerald-900 border-emerald-300/80',
        hex: '#059669'
      };
    case 'Thủy':
      return {
        bg: 'bg-sky-50',
        text: 'text-sky-900',
        border: 'border-sky-300',
        badge: 'bg-sky-100/80 text-sky-900 border-sky-300/80',
        hex: '#0284C7'
      };
    case 'Hỏa':
      return {
        bg: 'bg-rose-50',
        text: 'text-rose-800',
        border: 'border-rose-300',
        badge: 'bg-rose-100/80 text-rose-900 border-rose-300/80',
        hex: '#E11D48'
      };
    case 'Thổ':
      return {
        bg: 'bg-stone-100',
        text: 'text-stone-800',
        border: 'border-stone-300',
        badge: 'bg-stone-200/80 text-stone-900 border-stone-400/80',
        hex: '#78716C'
      };
    default:
      return {
        bg: 'bg-stone-50',
        text: 'text-stone-700',
        border: 'border-stone-200',
        badge: 'bg-stone-100 text-stone-800 border-stone-200',
        hex: '#57534E'
      };
  }
}
