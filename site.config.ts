import type { Contact } from '@/types';

/**
 * Единый источник правды по контактам, SEO и общим настройкам сайта.
 *
 * ВАЖНО: значения, помеченные PLACEHOLDER, должны быть подтверждены
 * администрацией лицея перед публикацией. Не заменять их на выдуманные данные.
 */

const contacts: Contact = {
  addressLines: ['Бектемирский район,', 'м-в Водник, 84'],
  addressFull: 'Ташкент, Бектемирский район, м-в Водник, 84',
  city: 'Ташкент, Узбекистан',
  phone: '+998 (71) 295-77-31',
  phoneHref: 'tel:+998712957731',

  /** Официальный Telegram-канал лицея. */
  telegram: {
    label: '@akademiclitsey_UNG_uz',
    href: 'https://t.me/akademiclitsey_UNG_uz'
  },

  /**
   * PLACEHOLDER — официальная страница в Instagram не подтверждена.
   * Как только ссылка будет известна, впишите её сюда —
   * иконка сама появится в шапке и подвале:
   * instagram: { label: '@...', href: 'https://instagram.com/...' }
   */
  instagram: null,

  /** PLACEHOLDER — уточнить официальный e-mail лицея. */
  email: null,

  /**
   * Карта. Точные координаты не подтверждены — используется поиск по адресу.
   * [ТРЕБУЕТСЯ УТОЧНЕНИЕ] точных координат для более точной метки.
   */
  mapQuery:
    'Академический лицей имени И.М. Губкина, Бектемирский район, Водник 84, Ташкент'
};

/** Боевой домен лицея. Переменная NEXT_PUBLIC_SITE_URL имеет приоритет (например, для тестового стенда). */
const FALLBACK_ORIGIN = 'https://gubkinlife.us';

/**
 * Канонический домен. Задаётся переменной окружения NEXT_PUBLIC_SITE_URL
 * (см. .env.example).
 *
 * Оператор `??` здесь не подходит: на хостинге переменная может быть
 * объявлена, но пустой, и тогда `new URL('')` роняет сборку с ERR_INVALID_URL.
 * Поэтому пустая строка считается «не задано».
 */
function resolveOrigin(): string {
  const stripTrailingSlash = (value: string) => value.replace(/\/+$/, '');

  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return stripTrailingSlash(fromEnv);

  // Preview-деплои на Vercel: домен известен только во время сборки.
  const fromVercel = (
    process.env.NEXT_PUBLIC_VERCEL_URL ?? process.env.VERCEL_URL
  )?.trim();
  if (fromVercel) {
    return stripTrailingSlash(`https://${fromVercel.replace(/^https?:\/\//, '')}`);
  }

  return FALLBACK_ORIGIN;
}

export const site = {
  origin: resolveOrigin(),

  name: 'Академический лицей имени И.М. Губкина',
  fullName:
    'Академический лицей при филиале РГУ нефти и газа имени И.М. Губкина в Ташкенте',
  nameLines: ['Академический лицей', 'имени И.М. Губкина'] as const,

  /** Название, как его вводят в поиске: «лицей Губкина». */
  shortName: 'Лицей Губкина',

  /** Родительский вуз — для микроразметки и текстов. */
  parent: {
    name: 'Российский государственный университет нефти и газа (НИУ) имени И.М. Губкина',
    shortName: 'РГУ нефти и газа имени И.М. Губкина'
  },

  seo: {
    title: 'Академический лицей имени И.М. Губкина в Ташкенте | Поступление',
    description:
      'Академический лицей Губкина в Ташкенте: экономика, техника, финансы, IT и биоинженерия. Группы до 26 учеников, сильные педагоги, подготовка к вузу. Поступление.',
    locale: 'ru_RU',
    /**
     * Запросы, по которым лицей должен находиться. Google meta keywords не
     * учитывает, но Яндекс и Bing читают их как слабый сигнал; главное — те
     * же формулировки живут в заголовках и текстах страниц.
     */
    keywords: [
      'академический лицей Губкина',
      'лицей Губкина Ташкент',
      'академический лицей Ташкент',
      'лицей при РГУ нефти и газа',
      'РГУ нефти и газа Ташкент',
      'поступление в лицей Ташкент',
      'поступление в академический лицей',
      'лицей при вузе Ташкент',
      'Бектемирский район лицей',
      'Gubkin lyceum Tashkent',
      'Gubkin akademik litseyi'
    ],
    /** Варианты написания для микроразметки (alternateName). */
    alternateNames: [
      'Лицей Губкина',
      'Академический лицей Губкина',
      'Академический лицей при РГУ нефти и газа в Ташкенте',
      'Gubkin Academic Lyceum',
      'Gubkin akademik litseyi'
    ]
  },

  contacts,

  /** Год в подвале. */
  copyrightYear: 2026
} as const;

/** Ссылка на карту в новой вкладке. */
export const mapLink = (query: string = site.contacts.mapQuery) =>
  `https://yandex.uz/maps/?text=${encodeURIComponent(query)}`;

/** Встраиваемая карта — подгружается только по клику пользователя. */
export const mapEmbed = (query: string = site.contacts.mapQuery) =>
  `https://yandex.uz/map-widget/v1/?text=${encodeURIComponent(query)}&z=16`;
