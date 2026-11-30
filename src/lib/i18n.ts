import type { LangMode } from '../types';

export function pickText(lang: LangMode, te: string, en: string): string {
  if (lang === 'te') return te;
  if (lang === 'en') return en;
  if (!te) return en;
  if (!en) return te;
  return `${te} / ${en}`;
}

export function formatINR(amount: number): string {
  const isNegative = amount < 0;
  const formatted = Math.abs(Math.round(amount)).toLocaleString('en-IN');
  return `${isNegative ? '-' : ''}₹${formatted}`;
}

export interface DistrictOption {
  id: string;
  te: string;
  en: string;
}

export const DISTRICTS: DistrictOption[] = [
  { id: 'Warangal, Telangana', te: 'వరంగల్, తెలంగాణ', en: 'Warangal, Telangana' },
  { id: 'Guntur, Andhra Pradesh', te: 'గుంటూరు, ఆంధ్రప్రదేశ్', en: 'Guntur, Andhra Pradesh' },
  { id: 'Karimnagar, Telangana', te: 'కరీంనగర్, తెలంగాణ', en: 'Karimnagar, Telangana' },
  { id: 'Nalgonda, Telangana', te: 'నల్గొండ, తెలంగాణ', en: 'Nalgonda, Telangana' },
  { id: 'Kurnool, Andhra Pradesh', te: 'కర్నూలు, ఆంధ్రప్రదేశ్', en: 'Kurnool, Andhra Pradesh' },
  { id: 'Nizamabad, Telangana', te: 'నిజామాబాద్, తెలంగాణ', en: 'Nizamabad, Telangana' },
  { id: 'East Godavari, Andhra Pradesh', te: 'తూర్పు గోదావరి, ఆంధ్రప్రదేశ్', en: 'East Godavari, Andhra Pradesh' },
  { id: 'Anantapur, Andhra Pradesh', te: 'అనంతపురం, ఆంధ్రప్రదేశ్', en: 'Anantapur, Andhra Pradesh' },
  { id: 'Khammam, Telangana', te: 'ఖమ్మం, తెలంగాణ', en: 'Khammam, Telangana' },
];
