/**
 * Партнёры лицея — секция `Partners` на главной.
 *
 * Состав и порядок — из реестра договоров лицея: в нём 21 строка, из них три
 * повторные (№ 10, 15 и 18), поэтому организаций 18. Логотипы взяты с сайтов
 * самих организаций; эмблемы ИРНИТУ и Пироговского университета — из
 * Wikimedia Commons, спортшкол — с их страниц в Facebook и Instagram,
 * ZAR DONISH — с macmillan.uz.
 *
 * У спортшколы № 1 Бектемирского района эмблема не найдена — вместо неё
 * плитка с названием. Когда файл появится, достаточно добавить `logo`.
 *
 * Файлы лежат в /public/images/partners.
 */
export type Partner = {
  /** Название организации — идёт в `alt` и всплывающую подсказку. */
  name: string;
  /** Без логотипа на плитке выводится само название. */
  logo?: string;
  /** Логотип нарисован белым и виден только на тёмной плитке. */
  onDark?: boolean;
};

export const partners: Partner[] = [
  { name: 'Московский физико-технический институт', logo: '/images/partners/mipt.svg' },
  {
    name: 'Иркутский национальный исследовательский технический университет',
    logo: '/images/partners/istu.png'
  },
  { name: 'РНИМУ имени Н. И. Пирогова', logo: '/images/partners/rsmu.png' },
  { name: 'Университет Нархоз', logo: '/images/partners/narxoz.png' },
  { name: 'ЧП «ZAR DONISH»', logo: '/images/partners/zar-donish.svg', onDark: true },
  { name: 'Ташкентский химико-технологический институт', logo: '/images/partners/tkti.png' },
  {
    name: 'Спортивная школа № 2 Бектемирского района',
    logo: '/images/partners/bektemir-sport-2.png'
  },
  //   — неразрывный пробел, чтобы «№» не отрывался от цифры
  { name: 'Спортивная школа № 1 Бектемирского района' },
  {
    name: 'Центр образования Республики Корея в Ташкенте',
    logo: '/images/partners/korea-education-center.png'
  },
  {
    name: 'Финансовый университет при Правительстве Российской Федерации',
    logo: '/images/partners/fin-university.svg'
  },
  {
    name: 'Университет мировых цивилизаций имени В. В. Жириновского',
    logo: '/images/partners/uwc.png'
  },
  { name: 'РТУ МИРЭА', logo: '/images/partners/mirea.svg' },
  { name: 'САФУ имени М. В. Ломоносова', logo: '/images/partners/narfu.svg' },
  { name: 'Hancom Academy', logo: '/images/partners/hancom-academy.png' },
  { name: 'Edu-Action Exams Centre', logo: '/images/partners/edu-action.png' },
  {
    name: 'Спортивная школа № 1 Яшнабадского района',
    logo: '/images/partners/yashnabad-sport-1.png'
  },
  { name: 'РХТУ имени Д. И. Менделеева', logo: '/images/partners/muctr.png' },
  { name: 'Университет Аджу в Ташкенте', logo: '/images/partners/ajou-tashkent.png' }
];
