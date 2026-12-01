const MONTHS = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря'
];

/** ISO-дата → «28 июля» и «2025». Разбор строки не зависит от часового пояса. */
export const formatEventDate = (date: string | null) => {
  if (!date) return { day: '[ДАТА]', year: null };
  const [year, month, day] = date.split('-').map(Number);
  return { day: `${day} ${MONTHS[month - 1]}`, year: String(year) };
};
