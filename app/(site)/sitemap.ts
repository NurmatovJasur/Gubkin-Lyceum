import type { MetadataRoute } from 'next';
import {
  getClubs,
  getDirections,
  getFacilities,
  getNews,
  getSite,
  getTeachers
} from '@/lib/cms';
import { localizePath, locales } from '@/lib/i18n/config';

/**
 * Карта сайта: статические маршруты, направления, преподаватели, новости,
 * клубы и помещения — каждая страница в двух языках (русский и узбекский)
 * со ссылками друг на друга (hreflang).
 *
 * Адреса материалов одинаковы на обоих языках, поэтому берём их из русских
 * данных, а на узбекский язык добавляем тот же адрес с приставкой `/uz`.
 *
 * `lastModified` — не «сейчас» при каждой сборке (это сбивает поисковик:
 * он видит «обновлено» у страниц, которые не менялись), а конкретная дата.
 * Для новостей берётся дата публикации, для остального — SITE_UPDATED,
 * которую достаточно обновить при заметной правке контента.
 *
 * Страницы мероприятий /campus/events/[slug] в карту не входят: у них
 * canonical указывает на тот же материал в /news.
 */
const SITE_UPDATED = new Date('2026-12-03');

type Entry = {
  path: string;
  lastModified: Date;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, directions, news, teachers, clubs, facilities] = await Promise.all([
    getSite('ru'),
    getDirections('ru'),
    getNews('ru'),
    getTeachers('ru'),
    getClubs('ru'),
    getFacilities('ru')
  ]);

  const entries: Entry[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/admission', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/directions', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contacts', priority: 0.8, changeFrequency: 'yearly' },
    { path: '/teachers', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/news', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/administration', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/campus/club', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/campus/sport', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/campus/facilities', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/campus/events', priority: 0.5, changeFrequency: 'weekly' }
  ].map((route) => ({ ...route, lastModified: SITE_UPDATED }) as Entry);

  entries.push(
    ...directions.map((item) => ({
      path: `/directions/${item.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.85
    })),
    ...news.map((item) => ({
      path: `/news/${item.slug}`,
      lastModified: item.date ? new Date(item.date) : SITE_UPDATED,
      changeFrequency: 'yearly' as const,
      priority: 0.6
    })),
    ...teachers.map((item) => ({
      path: `/teachers/${item.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'yearly' as const,
      priority: 0.5
    })),
    ...clubs.map((item) => ({
      path: `/campus/club/${item.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.4
    })),
    ...facilities.map((item) => ({
      path: `/campus/facilities/${item.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.4
    }))
  );

  const url = (path: string, locale: (typeof locales)[number]) => {
    const localized = localizePath(path, locale);
    return localized === '/' ? site.origin : `${site.origin}${localized}`;
  };

  return entries.flatMap((entry) =>
    locales.map((locale) => ({
      url: url(entry.path, locale),
      lastModified: entry.lastModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      alternates: {
        languages: {
          ru: url(entry.path, 'ru'),
          uz: url(entry.path, 'uz')
        }
      }
    }))
  );
}
