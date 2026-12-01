import type {
  CampusClub,
  CampusEvent,
  CampusFacilityGroup,
  SiteImage
} from '@/types';
import { aboutGallery, aboutImage, parallaxGallery } from '@/data/gallery';
import { news } from '@/data/news';

/**
 * Страницы раздела «Жизнь в лицее» — куда ведут арочные «оконца» на главной.
 *
 * Структура страниц повторяет newuu.uz (student-club, sport-facilities,
 * campus-facilities, events). Тексты и фотографии — только лицейские:
 * чужие факты и снимки сюда не переносятся.
 *
 * ПРАВИЛО: всё, что администрация лицея ещё не подтвердила, помечено
 * [ТРЕБУЕТСЯ УТОЧНЕНИЕ] или стоит как `null` (на сайте — прочерк).
 */

const photo = (file: string, alt: string, note: string): SiteImage => ({
  file,
  alt,
  note,
  ratio: '4/3'
});

const newsPhoto = (id: number): SiteImage => news[id - 1].image;

/* --- Клуб учеников --------------------------------------------------------- */

/**
 * Направления внеурочной жизни, названные в согласованных текстах сайта
 * (data/content.ts → `why`, рубрики data/news.ts).
 * [ТРЕБУЕТСЯ УТОЧНЕНИЕ] названия действующих клубов и секций.
 */
export const clubs: CampusClub[] = [
  {
    slug: 'olympiads',
    title: 'Олимпиады',
    cover: photo('campus-olympiads.jpg', 'Подготовка лицеистов к олимпиаде', 'КЛУБ: подготовка к олимпиаде'),
    text: [
      'Олимпиады — часть повседневной жизни лицея.',
      '[ТРЕБУЕТСЯ УТОЧНЕНИЕ] — по каким предметам идёт подготовка, расписание занятий и как записаться.'
    ],
    photos: []
  },
  {
    slug: 'science',
    title: 'Научные проекты',
    cover: newsPhoto(3),
    text: [news[2].excerpt, '[ТРЕБУЕТСЯ УТОЧНЕНИЕ] — расписание занятий и как записаться.'],
    photos: [newsPhoto(3), aboutGallery[2], parallaxGallery[0], newsPhoto(6), newsPhoto(5)]
  },
  {
    slug: 'creative',
    title: 'Творческие конкурсы',
    cover: photo('campus-club.jpg', 'Лицеисты на творческом конкурсе', 'КЛУБ: творческий конкурс'),
    text: [
      'Творческие конкурсы дают каждому ученику возможность раскрыть свои способности.',
      '[ТРЕБУЕТСЯ УТОЧНЕНИЕ] — какие конкурсы проводятся и как принять участие.'
    ],
    photos: []
  },
  {
    slug: 'international',
    title: 'Международные проекты',
    cover: newsPhoto(1),
    text: [news[0].excerpt, news[4].excerpt],
    photos: [aboutGallery[0], aboutGallery[1], aboutImage, newsPhoto(5), newsPhoto(1)]
  },
  {
    slug: 'excursions',
    title: 'Экскурсии',
    cover: newsPhoto(2),
    text: [news[1].excerpt, news[3].excerpt],
    photos: [newsPhoto(2), newsPhoto(4)]
  },
  {
    slug: 'meetings',
    title: 'Встречи с гостями',
    cover: newsPhoto(6),
    text: [news[5].excerpt],
    photos: [aboutGallery[3], parallaxGallery[1], aboutGallery[4], newsPhoto(5), newsPhoto(6)]
  }
];

export const getClub = (slug: string) => clubs.find((club) => club.slug === slug);

/* --- Спорт ----------------------------------------------------------------- */

/** [ТРЕБУЕТСЯ УТОЧНЕНИЕ] весь перечень спортивных объектов и секций. */
export const sportPage = {
  title: 'Спортивные объекты',
  intro:
    'Спорт — часть дня ученика вокруг уроков. [ТРЕБУЕТСЯ УТОЧНЕНИЕ] — какие площадки доступны лицеистам и в какие часы.',
  listTitle: 'Что есть в лицее',
  items: [
    { name: '[ТРЕБУЕТСЯ УТОЧНЕНИЕ]', text: 'спортивный зал или площадка' },
    { name: '[ТРЕБУЕТСЯ УТОЧНЕНИЕ]', text: 'виды спорта и секции' },
    { name: '[ТРЕБУЕТСЯ УТОЧНЕНИЕ]', text: 'расписание тренировок' }
  ],
  photos: [
    photo('campus-sports.jpg', 'Ученики лицея на спортивном занятии', 'СПОРТ: спортзал или площадка, общий план'),
    photo('sport-02.jpg', 'Спортивная площадка лицея', 'СПОРТ: площадка с другой точки'),
    photo('sport-03.jpg', 'Тренировка лицеистов', 'СПОРТ: тренировка или игра'),
    photo('sport-04.jpg', 'Спортивный инвентарь лицея', 'СПОРТ: инвентарь, тренажёры')
  ]
} as const;

/* --- Инфраструктура -------------------------------------------------------- */

/**
 * [ТРЕБУЕТСЯ УТОЧНЕНИЕ] перечень помещений и их количество.
 * `count: null` → на плитке прочерк. Пустой `photos` → «фотографии позже».
 */
export const facilityGroups: CampusFacilityGroup[] = [
  {
    id: 'study',
    title: 'Учебные помещения',
    tone: 'primary',
    stats: [
      {
        slug: 'classrooms',
        title: 'Аудитории',
        count: null,
        icon: 'classroom',
        photos: [parallaxGallery[0], aboutGallery[2]]
      },
      { slug: 'computer-rooms', title: 'Компьютерные классы', count: null, icon: 'computer', photos: [] },
      { slug: 'laboratories', title: 'Лаборатории', count: null, icon: 'lab', photos: [] },
      {
        slug: 'assembly-hall',
        title: 'Актовый зал',
        count: null,
        icon: 'hall',
        photos: [aboutGallery[3], aboutGallery[4], parallaxGallery[1]]
      }
    ],
    items: [
      { slug: 'library', title: 'Библиотека', icon: 'library', photos: [] },
      { slug: 'canteen', title: 'Столовая', icon: 'canteen', photos: [] },
      { slug: 'gym', title: 'Спортивный зал', icon: 'gym', photos: [] },
      { slug: 'medical-room', title: 'Медицинский кабинет', icon: 'medical', photos: [] },
      { slug: 'teachers-room', title: 'Преподавательская', icon: 'office', photos: [] }
    ]
  }
];

export const grounds = {
  title: 'Территория лицея',
  paragraphs: [
    '[ТРЕБУЕТСЯ УТОЧНЕНИЕ] — описание территории лицея и её озеленения.',
    '[ТРЕБУЕТСЯ УТОЧНЕНИЕ] — какие зоны отдыха доступны ученикам.'
  ],
  stats: [
    { id: 'trees', label: 'Деревья', count: null, icon: 'tree' },
    { id: 'flowers', label: 'Цветники', count: null, icon: 'flower' },
    { id: 'fruit', label: 'Фруктовые деревья', count: null, icon: 'fruit' },
    { id: 'fir', label: 'Хвойные деревья', count: null, icon: 'fir' }
  ]
} as const;

export const facilities = facilityGroups.flatMap((group) => [...group.stats, ...group.items]);

export const getFacility = (slug: string) => facilities.find((item) => item.slug === slug);

/* --- Мероприятия ----------------------------------------------------------- */

/** Где проходило событие — только то, что прямо следует из текста новости. */
const places: Record<string, string> = {
  'news-1': 'Академический лицей им. И.М. Губкина',
  'news-2': 'Бухарский НПЗ',
  'news-4': 'Центральный аппарат АО «Узбекнефтегаз»',
  'news-5': 'Академический лицей им. И.М. Губкина'
};

/**
 * Мероприятия берутся из новостей лицея: это уже состоявшиеся события.
 * Даты — из data/news.ts (часть там помечена как временные). Время начала
 * не подтверждено, поэтому не выводится.
 */
export const previousEvents: CampusEvent[] = news
  .map((article) => ({
    slug: article.slug,
    title: article.title,
    place: places[article.id] ?? null,
    date: article.date,
    time: null,
    text: [article.excerpt, ...article.body],
    image: article.image
  }))
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

/** [ЗАМЕНИТЬ НА ФАКТИЧЕСКИЕ ДАННЫЕ] анонсы предстоящих мероприятий. */
export const upcomingEvents: CampusEvent[] = [];

export const getEvent = (slug: string) =>
  [...upcomingEvents, ...previousEvents].find((event) => event.slug === slug);
