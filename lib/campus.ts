import type { Locale } from '@/lib/i18n/config';
import { dictionaries } from '@/lib/i18n/dictionaries';

/** ISO-дата → «28 июля» / «28 iyul» и «2025». Разбор строки не зависит от часового пояса. */
export const formatEventDate = (date: string | null, locale: Locale) => {
  const { months, datePending } = dictionaries[locale].common;
  if (!date) return { day: datePending, year: null };
  const [year, month, day] = date.split('-').map(Number);
  return { day: `${day} ${months[month - 1]}`, year: String(year) };
};
