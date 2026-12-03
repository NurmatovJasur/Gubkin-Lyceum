import type { MetadataRoute } from 'next';
import {
  getClubs,
  getDirections,
  getFacilities,
  getNews,
  getSite,
  getTeachers
} from '@/lib/cms';

/**
 * Карта сайта: статические маршруты, направления, преподаватели, новости,
 * клубы и помещения.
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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, directions, news, teachers, clubs, facilities] = await Promise.all([
    getSite(),
    getDirections(),
    getNews(),
    getTeachers(),
    getClubs(),
    getFacilities()
  ]);

  const routes = [
    { path: '/', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/admission', priority: 0.95, changeFrequency: 'monthly' as const },
    { path: '/directions', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/contacts', priority: 0.8, changeFrequency: 'yearly' as const },
    { path: '/teachers', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/news', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/administration', priority: 0.6, changeFrequency: 'yearly' as const },
    { path: '/campus/club', priority: 0.5, changeFrequency: 'monthly' as const },
    { path: '/campus/sport', priority: 0.5, changeFrequency: 'monthly' as const },
    { path: '/campus/facilities', priority: 0.5, changeFrequency: 'monthly' as const },
    { path: '/campus/events', priority: 0.5, changeFrequency: 'weekly' as const }
  ];

  return [
    ...routes.map((route) => ({
      url: `${site.origin}${route.path}`,
      lastModified: SITE_UPDATED,
      changeFrequency: route.changeFrequency,
      priority: route.priority
    })),
    ...directions.map((direction) => ({
      url: `${site.origin}/directions/${direction.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.85
    })),
    ...news.map((article) => ({
      url: `${site.origin}/news/${article.slug}`,
      lastModified: article.date ? new Date(article.date) : SITE_UPDATED,
      changeFrequency: 'yearly' as const,
      priority: 0.6
    })),
    ...teachers.map((teacher) => ({
      url: `${site.origin}/teachers/${teacher.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'yearly' as const,
      priority: 0.5
    })),
    ...clubs.map((club) => ({
      url: `${site.origin}/campus/club/${club.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.4
    })),
    ...facilities.map((item) => ({
      url: `${site.origin}/campus/facilities/${item.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.4
    }))
  ];
}
