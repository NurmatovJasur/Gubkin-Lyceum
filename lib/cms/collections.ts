import type {
  AdminLevel,
  AdminMember,
  CampusClub,
  CampusEvent,
  CampusFacility,
  CampusFacilityGroup,
  Direction,
  FAQItem,
  NewsArticle,
  SiteImage,
  Teacher,
  TeacherRank
} from '@/types';
import { news as staticNews } from '@/data/news';
import { directions as staticDirections } from '@/data/directions';
import { teachers as staticTeachers } from '@/data/teachers';
import { administrationLevels, director as staticDirector } from '@/data/administration';
import { faq as staticFaq } from '@/data/faq';
import { partners as staticPartners, type Partner } from '@/data/partners';
import {
  clubs as staticClubs,
  facilityGroups as staticFacilityGroups,
  previousEvents as staticPreviousEvents,
  upcomingEvents as staticUpcomingEvents
} from '@/data/campusPages';
import { slugify } from '@/lib/slug';
import type { Locale } from '@/lib/i18n/config';
import { dictionaries } from '@/lib/i18n/dictionaries';
import { isSeeded, listAll, localized, readGlobal, safe } from './client';
import { blankImage, imageFrom } from './site-images';
import { hasRichText, lexicalToParagraphs } from './richtext';

/**
 * Данные из админки в тех же формах, что и `data/*.ts`.
 *
 * Если админка не наполнена или недоступна, возвращаются прежние данные из
 * `data/` — сайт продолжает работать как раньше.
 */

type Media = { url?: string | null; alt?: string | null } | number | string | null | undefined;
type Item = { text?: string | null };
const lines = (value: unknown): string[] =>
  Array.isArray(value)
    ? (value as Item[]).map((item) => item?.text ?? '').filter((text) => text.length > 0)
    : [];

/* --- Новости ---------------------------------------------------------------- */

type NewsDoc = {
  id: number | string;
  slug?: string | null;
  title: string;
  category: string;
  date?: string | null;
  excerpt: string;
  image?: Media;
  body?: unknown;
  place?: string | null;
};

const toArticle = (doc: NewsDoc, index: number): NewsArticle => ({
  id: `news-${doc.id}`,
  slug: doc.slug || String(doc.id),
  category: doc.category,
  date: doc.date ? doc.date.slice(0, 10) : null,
  title: doc.title,
  excerpt: doc.excerpt,
  body: [],
  richBody: hasRichText(doc.body) ? doc.body : undefined,
  place: doc.place ?? null,
  featured: index === 0,
  image: imageFrom(doc.image, blankImage(doc.title, index === 0 ? '16/9' : '4/3'))
});

export const getNews = localized(async (locale): Promise<NewsArticle[]> => {
  /* Рубрика в админке — выбор из списка с русскими названиями; подпись берём из словаря. */
  const labels = dictionaries[locale].newsCategories;
  const withLabels = (list: NewsArticle[]) =>
    list.map((article) => ({ ...article, category: labels[article.category] ?? article.category }));

  if (!(await isSeeded())) return withLabels(staticNews);
  return safe(
    'news',
    async () =>
      withLabels(
        (
          await listAll<NewsDoc>('news', { sort: '-date', where: { published: { equals: true } }, locale })
        ).map(toArticle)
      ),
    withLabels(staticNews)
  );
});

export const getArticle = async (slug: string, locale?: Locale) =>
  (await getNews(locale)).find((article) => article.slug === slug);

/** Абзацы новости обычным текстом (для описания страницы и списка мероприятий). */
export const articleParagraphs = (article: NewsArticle): string[] =>
  article.richBody ? lexicalToParagraphs(article.richBody) : article.body;

/* --- Направления ------------------------------------------------------------ */

type DirectionDoc = {
  slug?: string | null;
  title: string;
  description: string;
  intro: string;
  image?: Media;
  hero?: Media;
  study?: unknown;
  subjects?: unknown;
  skills?: unknown;
  activities?: unknown;
  next?: unknown;
};

export const getDirections = localized(async (locale): Promise<Direction[]> => {
  if (!(await isSeeded())) return staticDirections;
  return safe(
    'directions',
    async () => {
      const docs = await listAll<DirectionDoc>('directions', { sort: '_order', locale });
      return docs.map((doc, index): Direction => {
        const slug = doc.slug || slugify(doc.title);
        const base = staticDirections.find((item) => item.slug === slug);
        return {
          id: slug,
          slug,
          number: String(index + 1).padStart(2, '0'),
          title: doc.title,
          titleUpper: doc.title.toUpperCase(),
          description: doc.description,
          intro: doc.intro,
          image: imageFrom(doc.image, base?.image ?? blankImage(doc.title)),
          hero: imageFrom(doc.hero, base?.hero ?? blankImage(doc.title, '21/9')),
          study: lines(doc.study),
          subjects: lines(doc.subjects),
          skills: lines(doc.skills),
          activities: lines(doc.activities),
          next: lines(doc.next)
        };
      });
    },
    staticDirections
  );
});

export const getDirection = async (slug: string, locale?: Locale) =>
  (await getDirections(locale)).find((direction) => direction.slug === slug);

/* --- Преподаватели ---------------------------------------------------------- */

type TeacherDoc = {
  slug?: string | null;
  name: string;
  subject: string;
  role: string;
  rank: TeacherRank;
  bio?: string | null;
  photo?: Media;
  photoKind?: 'portrait' | 'poster' | null;
};

export const getTeachers = localized(async (locale): Promise<Teacher[]> => {
  if (!(await isSeeded())) return staticTeachers;
  return safe(
    'teachers',
    async () => {
      const docs = await listAll<TeacherDoc>('teachers', { sort: '_order', locale });
      return docs.map((doc, index): Teacher => {
        const slug = doc.slug || slugify(doc.name);
        const base = staticTeachers.find((item) => item.slug === slug)?.photo;
        return {
          id: `teacher-${index + 1}`,
          slug,
          name: doc.name,
          subject: doc.subject,
          role: doc.role,
          rank: doc.rank,
          bio: doc.bio || null,
          photo: imageFrom(
            doc.photo,
            base ?? blankImage(`${dictionaries[locale].pages.teacher.portrait}: ${doc.name}`, '3/4'),
            doc.photoKind !== 'poster'
          )
        };
      });
    },
    staticTeachers
  );
});

export const getTeacher = async (slug: string, locale?: Locale) =>
  (await getTeachers(locale)).find((teacher) => teacher.slug === slug);

/* --- Администрация ---------------------------------------------------------- */

type StaffDoc = {
  level: 'director' | 'deputies' | 'services' | 'specialists';
  surname: string;
  givenNames: string;
  position: string;
  degree?: string | null;
  cabinet?: string | null;
  scope?: unknown;
  photo?: Media;
  photoKind?: 'portrait' | 'poster' | null;
};

export type Administration = {
  director: AdminMember;
  levels: AdminLevel[];
  all: AdminMember[];
};

const staticAdministration: Administration = {
  director: staticDirector,
  levels: administrationLevels,
  all: [staticDirector, ...administrationLevels.flatMap((level) => level.members)]
};

export const getAdministration = localized(async (locale): Promise<Administration> => {
  if (!(await isSeeded())) return staticAdministration;
  return safe(
    'staff',
    async () => {
      const docs = await listAll<StaffDoc>('staff', { sort: '_order', locale });
      const known = [staticDirector, ...administrationLevels.flatMap((level) => level.members)];

      const toMember = (doc: StaffDoc, index: number): AdminMember => {
        const name = `${doc.surname} ${doc.givenNames}`;
        const base = known.find((member) => member.surname === doc.surname)?.photo;
        return {
          id: `admin-${index + 1}`,
          surname: doc.surname,
          givenNames: doc.givenNames,
          position: doc.position,
          degree: doc.degree || null,
          cabinet: doc.cabinet || null,
          scope: lines(doc.scope),
          photo: imageFrom(
            doc.photo,
            base ?? blankImage([name, doc.position].join(', '), '3/4'),
            doc.photoKind !== 'poster'
          )
        };
      };

      const members = docs.map((doc, index) => ({ doc, member: toMember(doc, index) }));
      const director = members.find(({ doc }) => doc.level === 'director')?.member ?? staticDirector;

      const levels: AdminLevel[] = administrationLevels
        .map((level) => ({
          ...level,
          members: members.filter(({ doc }) => doc.level === level.id).map(({ member }) => member)
        }))
        .filter((level) => level.members.length > 0);

      return { director, levels, all: [director, ...levels.flatMap((level) => level.members)] };
    },
    staticAdministration
  );
});

/* --- Частые вопросы и партнёры --------------------------------------------- */

export const getFaq = localized(async (locale): Promise<FAQItem[]> => {
  if (!(await isSeeded())) return staticFaq;
  return safe(
    'faq',
    async () =>
      (await listAll<{ id: number | string; question: string; answer: string }>('faq', { sort: '_order', locale })).map(
        (doc) => ({ id: `faq-${doc.id}`, question: doc.question, answer: doc.answer })
      ),
    staticFaq
  );
});

export const getPartners = localized(async (locale): Promise<Partner[]> => {
  if (!(await isSeeded())) return staticPartners;
  return safe(
    'partners',
    async () =>
      (
        await listAll<{ name: string; logo?: Media; onDark?: boolean | null }>('partners', {
          sort: '_order',
          locale
        })
      ).map((doc) => {
        const logo = doc.logo && typeof doc.logo === 'object' ? doc.logo.url : undefined;
        return {
          name: doc.name,
          ...(logo ? { logo } : {}),
          ...(doc.onDark ? { onDark: true } : {})
        };
      }),
    staticPartners
  );
});

/* --- Жизнь в лицее ---------------------------------------------------------- */

type PhotoRow = { photo?: Media };
const photos = (rows: unknown, alt: string): SiteImage[] =>
  Array.isArray(rows)
    ? (rows as PhotoRow[])
        .map((row) => imageFrom(row?.photo, blankImage(alt)))
        .filter((image) => image.url)
    : [];

export const getClubs = localized(async (locale): Promise<CampusClub[]> => {
  if (!(await isSeeded())) return staticClubs;
  return safe(
    'clubs',
    async () =>
      (
        await listAll<{
          slug?: string | null;
          title: string;
          cover?: Media;
          text?: unknown;
          photos?: unknown;
        }>('clubs', { sort: '_order', locale })
      ).map((doc) => ({
        slug: doc.slug || slugify(doc.title),
        title: doc.title,
        cover: imageFrom(doc.cover, blankImage(doc.title)),
        text: lines(doc.text),
        photos: photos(doc.photos, doc.title)
      })),
    staticClubs
  );
});

export const getClub = async (slug: string, locale?: Locale) =>
  (await getClubs(locale)).find((club) => club.slug === slug);

type FacilityDoc = {
  slug?: string | null;
  title: string;
  icon: CampusFacility['icon'];
  tile: 'big' | 'small';
  count?: string | null;
  text?: string | null;
  photos?: unknown;
};

export const getFacilityGroups = localized(async (locale): Promise<CampusFacilityGroup[]> => {
  if (!(await isSeeded())) return staticFacilityGroups;
  return safe(
    'facilities',
    async () => {
      const docs = await listAll<FacilityDoc>('facilities', { sort: '_order', locale });
      const settings = await readGlobal<{ facilitiesGroupTitle?: string | null }>('campus-pages', locale);
      const groupTitle = settings.facilitiesGroupTitle;
      const toFacility = (doc: FacilityDoc): CampusFacility => ({
        slug: doc.slug || slugify(doc.title),
        title: doc.title,
        icon: doc.icon,
        text: doc.text || undefined,
        photos: photos(doc.photos, doc.title)
      });
      const baseGroup = staticFacilityGroups[0];
      return [
        {
          id: baseGroup.id,
          title: groupTitle || baseGroup.title,
          tone: baseGroup.tone,
          stats: docs
            .filter((doc) => doc.tile === 'big')
            .map((doc) => ({ ...toFacility(doc), count: doc.count || null })),
          items: docs.filter((doc) => doc.tile !== 'big').map(toFacility)
        }
      ];
    },
    staticFacilityGroups
  );
});

export const getFacilities = async (locale?: Locale): Promise<CampusFacility[]> =>
  (await getFacilityGroups(locale)).flatMap((group) => [...group.stats, ...group.items]);

export const getFacility = async (slug: string, locale?: Locale) =>
  (await getFacilities(locale)).find((facility) => facility.slug === slug);

/* --- Мероприятия ------------------------------------------------------------ */

type EventDoc = {
  slug?: string | null;
  title: string;
  date: string;
  time?: string | null;
  place?: string | null;
  text?: unknown;
  image?: Media;
};

export const getEvents = localized(
  async (locale): Promise<{ previous: CampusEvent[]; upcoming: CampusEvent[] }> => {
    const fallback = { previous: staticPreviousEvents, upcoming: staticUpcomingEvents };
    if (!(await isSeeded())) return fallback;

    return safe(
      'events',
      async () => {
        const [articles, docs] = await Promise.all([
          getNews(locale),
          listAll<EventDoc>('events', { sort: 'date', locale })
        ]);
        const today = new Date().toISOString().slice(0, 10);

        const fromNews = (article: NewsArticle): CampusEvent => ({
          slug: article.slug,
          title: article.title,
          place: article.place ?? null,
          date: article.date,
          time: null,
          text: [article.excerpt, ...articleParagraphs(article)],
          image: article.image
        });

        const fromEvent = (doc: EventDoc): CampusEvent => ({
          slug: doc.slug || slugify(doc.title),
          title: doc.title,
          place: doc.place || null,
          date: doc.date.slice(0, 10),
          time: doc.time || null,
          text: lines(doc.text),
          image: imageFrom(doc.image, blankImage(doc.title))
        });

        const announced = docs.map(fromEvent);
        const upcoming = announced.filter((event) => (event.date ?? '') >= today);
        const passed = announced.filter((event) => (event.date ?? '') < today);

        const previous = [...articles.map(fromNews), ...passed].sort((a, b) =>
          (b.date ?? '').localeCompare(a.date ?? '')
        );
        return { previous, upcoming };
      },
      fallback
    );
  }
);

export const getEvent = async (slug: string, locale?: Locale) => {
  const { previous, upcoming } = await getEvents(locale);
  return [...upcoming, ...previous].find((event) => event.slug === slug);
};
