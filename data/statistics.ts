import { teachers } from '@/data/teachers';

/**
 * Лицей в цифрах — плитки на главной и на странице «О лицее».
 *
 * ПРАВИЛО: `value === null` — цифра НЕ подтверждена администрацией, на сайте
 * выводится «[УТОЧНИТЬ]». Никаких выдуманных цифр.
 *
 * `icon` выбирает глиф из набора секции (components/sections/AboutIcons.tsx).
 */
export type AboutCard = {
  id: string;
  icon: 'students' | 'staff' | 'schools' | 'faculty';
  /** Строка с цифрой; разделитель тысяч — пробел, как в оригинале. */
  value: string | null;
  label: string;
};

export const aboutCards: AboutCard[] = [
  {
    id: 'students',
    icon: 'students',
    // [ЗАМЕНИТЬ НА ФАКТИЧЕСКИЕ ДАННЫЕ] — точное количество учащихся
    value: null,
    label: 'учащихся'
  },
  {
    id: 'teachers',
    icon: 'staff',
    // Подтверждено: столько преподавателей перечислено в data/teachers.ts
    value: String(teachers.length),
    label: 'преподавателей'
  },
  {
    id: 'directions',
    icon: 'schools',
    // Подтверждено: 4 направления обучения
    value: '4',
    label: 'направления'
  },
  {
    id: 'group-size',
    icon: 'faculty',
    // Подтверждено: в каждой группе не более 26 учеников
    value: '26',
    label: 'учеников в группе'
  }
];
