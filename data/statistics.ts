import { teachers } from '@/data/teachers';
import { directions } from '@/data/directions';

/**
 * Лицей в цифрах — плитки на главной и на странице «О лицее».
 *
 * Цифры считаются из данных сайта, поэтому не расходятся с остальными
 * страницами: преподаватели — из data/teachers.ts, направления — из
 * data/directions.ts, размер группы — исходные сведения лицея («не более 26
 * учеников»). Количество учащихся — около 500 (со слов лицея), поэтому у
 * плитки `approx: true` — перед цифрой выводится «~».
 *
 * `value === null` по-прежнему выводится как «[УТОЧНИТЬ]» — это защита от
 * случайной публикации непроверенной цифры.
 *
 * ВЁРСТКА: подпись плитки — одно короткое слово или фраза до ~20 знаков.
 * `icon` выбирает глиф из набора секции (components/sections/AboutIcons.tsx).
 */
export type AboutCard = {
  id: string;
  icon: 'students' | 'staff' | 'schools' | 'faculty';
  /** Строка с цифрой; разделитель тысяч — пробел, как в оригинале. */
  value: string | null;
  label: string;
  /** Округлённая цифра: перед ней выводится «~», счётчик считает до самого значения. */
  approx?: boolean;
};

export const aboutCards: AboutCard[] = [
  {
    id: 'students',
    icon: 'students',
    value: '500',
    approx: true,
    label: 'учащихся'
  },
  {
    id: 'directions',
    icon: 'schools',
    value: String(directions.length),
    label: 'направлений'
  },
  {
    id: 'teachers',
    icon: 'staff',
    value: String(teachers.length),
    label: 'преподавателей'
  },
  {
    id: 'group-size',
    icon: 'faculty',
    // Подтверждено: в каждой группе не более 26 учеников
    value: '26',
    label: 'учеников в группе'
  }
];
