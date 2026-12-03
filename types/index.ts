/**
 * Типы контента сайта.
 *
 * Данные лежат в `data/` и полностью типизированы: любое поле, которое
 * ещё не подтверждено администрацией лицея, имеет тип `null` или содержит
 * видимый placeholder — выдуманные факты в код не попадают.
 */

import type { ComponentType, ReactNode, Ref } from 'react';

/**
 * Тег-обёртка для компонентов со свойством `as` (Container, Section, Reveal).
 *
 * Снаружи такие компоненты по-прежнему принимают обычный `React.ElementType`
 * («любой тег или компонент»), а внутри тег приводится к этому типу.
 * Причина: @react-three/fiber (3D-галерея на странице «О лицее») дописывает
 * в глобальный JSX свои элементы — `mesh`, `planeGeometry` и ещё сотни
 * других. После этого `ElementType` означает «в том числе и они», и общий
 * для всех вариантов тип пропа `className` схлопывается в `never` —
 * TypeScript перестаёт принимать `<Tag className=…>`. Здесь перечислено
 * ровно то, что такие обёртки на тег действительно ставят.
 */
export type PolymorphicTag<E extends HTMLElement = HTMLElement> = ComponentType<{
  children?: ReactNode;
  className?: string;
  id?: string;
  ref?: Ref<E>;
  'aria-label'?: string;
  'data-reveal'?: boolean;
}>;

/** Соотношение сторон фотографии — используется и для placeholder'а. */
export type AspectRatio = '16/9' | '16/10' | '21/9' | '4/3' | '4/5' | '3/4' | '1/1';

/** Описание фотографии в данных: файл + альт + подсказка для съёмки. */
export type SiteImage = {
  /** Имя файла в `public/images/` (например `hero.jpg`). */
  file: string;
  /** Альтернативный текст: доступность и SEO. */
  alt: string;
  /** Что именно нужно снять — печатается на заглушке. */
  note: string;
  ratio: AspectRatio;
  /** Короткая подпись под кадром в полноэкранном просмотре. */
  caption?: string;
  /**
   * Временная замена, пока нет файла `file`: имеющийся снимок и его честная
   * подпись. Как только в `public/images/` появится файл с именем `file`,
   * он автоматически вытеснит замену — в данных ничего менять не нужно.
   */
  fallback?: { file: string; alt: string };
  /**
   * Адрес фотографии, загруженной через админку. Если задан — используется
   * вместо файла из `public/images/`.
   */
  url?: string;
  /**
   * true → обычный портретный кадр, загруженный через админку. По умолчанию
   * (false) портрет считается печатной карточкой-плакатом: лицо вырезается
   * из верхней части листа (см. components/ui/TeacherPortrait.tsx).
   */
  plain?: boolean;
};

/** Фотография, готовая к выводу: путь разрешён, известно, заглушка это или нет. */
export type ResolvedImage = SiteImage & {
  src: string;
  /** true → настоящего файла ещё нет, показывается сгенерированная заглушка. */
  isPlaceholder: boolean;
};

export type Direction = {
  id: string;
  slug: string;
  /** Порядковый номер для editorial-нумерации: «01», «02»… */
  number: string;
  title: string;
  titleUpper: string;
  /** Короткое описание для карточки. */
  description: string;
  intro: string;
  image: SiteImage;
  hero: SiteImage;
  study: string[];
  subjects: string[];
  skills: string[];
  activities: string[];
  next: string[];
};

/** Звание для группировки на /teachers — от высшего к младшему. */
export type TeacherRank = 'professor' | 'chief' | 'senior' | 'leading';

export type Teacher = {
  id: string;
  /** Адрес персональной страницы: /teachers/<slug>. */
  slug: string;
  name: string;
  subject: string;
  /** Полная должность — как на печатной карточке лицея. */
  role: string;
  rank: TeacherRank;
  bio: string | null;
  photo: SiteImage;
};

/** Сотрудник администрации лицея. */
export type AdminMember = {
  id: string;
  /** Фамилия — первой строкой в карточке. */
  surname: string;
  /** Имя и отчество. */
  givenNames: string;
  position: string;
  /** Учёная степень, если есть. */
  degree: string | null;
  /** Номер кабинета или null, если не указан. */
  cabinet: string | null;
  /**
   * Круг вопросов, с которыми обращаются к сотруднику: 2–4 коротких
   * пункта для карточки и справочника кабинетов.
   */
  scope: string[];
  photo: SiteImage;
};

/** Уровень в структуре администрации: сверху вниз по должностям. */
export type AdminLevel = {
  id: string;
  number: string;
  title: string;
  /** Одна строка под заголовком уровня — что это за звено структуры. */
  caption?: string;
  members: AdminMember[];
};

export type NewsArticle = {
  id: string;
  slug: string;
  category: string;
  /** ISO-дата (YYYY-MM-DD) или null, если дата не подтверждена. */
  date: string | null;
  title: string;
  excerpt: string;
  /** Абзацы полного текста новости (запасные данные из `data/news.ts`). */
  body: string[];
  /**
   * Текст новости из редактора админки (Lexical). Если он есть, на странице
   * выводится он, а `body` не используется.
   */
  richBody?: unknown;
  /** Где проходило событие — для раздела «Мероприятия». */
  place?: string | null;
  image: SiteImage;
  featured?: boolean;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type Contact = {
  addressLines: string[];
  addressFull: string;
  city: string;
  phone: string;
  phoneHref: string;
  telegram: { label: string; href: string } | null;
  /** null → официальная страница не подтверждена, иконка не выводится. */
  instagram: { label: string; href: string } | null;
  email: string | null;
  mapQuery: string;
};

export type Advantage = {
  number: string;
  title: string;
  lead: string;
  text: string;
};

export type NavItem = {
  id: string;
  label: string;
  href: string;
  /**
   * Вложенные разделы выпадающего списка в шапке.
   * Пункт с таким списком раскрывается по наведению и с клавиатуры,
   * а своя страница пункта идёт первой строкой списка.
   */
  children?: NavItem[];
};

/**
 * «Оконце» в секции «Жизнь в лицее»: фотография в арке + подпись.
 *
 * `href: null` — отдельной страницы по теме на сайте пока нет, карточка
 * выводится без ссылки (выдуманные маршруты не создаём).
 */
export type CampusWindow = {
  id: string;
  title: string;
  href: string | null;
  image: SiteImage;
};

/* --- Страницы раздела «Жизнь в лицее» (app/campus) ------------------------ */

/** Пункт бокового меню: ссылка или раскрывающийся список. */
export type CampusMenuLink =
  | { label: string; href: string; children?: never }
  | { label: string; href?: never; children: { label: string; href: string }[] };

export type CampusMenu = { title: string; links: CampusMenuLink[] };

export type CampusClub = {
  slug: string;
  title: string;
  cover: SiteImage;
  text: string[];
  /** Кадры карусели под текстом; пустой список — карусели нет. */
  photos: SiteImage[];
};

export type CampusIcon =
  | 'classroom'
  | 'computer'
  | 'lab'
  | 'hall'
  | 'library'
  | 'canteen'
  | 'gym'
  | 'medical'
  | 'office';

export type CampusFacility = {
  slug: string;
  title: string;
  icon: CampusIcon;
  /** Короткое описание помещения: выводится над галереей на его странице. */
  text?: string;
  photos: SiteImage[];
};

export type CampusFacilityGroup = {
  id: string;
  title: string;
  tone: 'primary' | 'secondary';
  /** Крупные цветные плитки с цифрой; `null` — цифра не подтверждена. */
  stats: (CampusFacility & { count: string | null })[];
  /** Белые плитки без цифр. */
  items: CampusFacility[];
};

export type CampusEvent = {
  slug: string;
  title: string;
  place: string | null;
  /** ISO-дата или null. */
  date: string | null;
  time: string | null;
  text: string[];
  image: SiteImage;
};
