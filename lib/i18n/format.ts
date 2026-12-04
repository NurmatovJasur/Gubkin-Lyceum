import type { Locale } from './config';
import { dictionaries } from './dictionaries';

/** Подстановка значений в строку словаря: fmt('Привет, {name}', { name: 'Анна' }). */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

/**
 * Дата материала: «28 июля 2025» / «28 iyul 2025».
 * Разбор строки не зависит от часового пояса. Нет даты — видимая заглушка.
 */
export function formatDate(date: string | null, locale: Locale): string {
  const { months, datePending } = dictionaries[locale].common;
  if (!date) return datePending;
  const [year, month, day] = date.slice(0, 10).split('-').map(Number);
  if (!year || !month || !day) return datePending;
  return `${day} ${months[month - 1]} ${year}`;
}
