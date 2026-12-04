import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import { defaultLocale, type Locale } from '@/lib/i18n/config';
import { getLocale } from '@/lib/i18n/server';

/**
 * Доступ к админке (Payload) с сервера сайта.
 *
 * Если базы нет или она ещё не наполнена, сайт не падает, а показывает
 * прежние тексты и фото из `data/` — поэтому каждый запрос идёт через `safe`.
 */

export const getCms = cache(() => getPayload({ config }));

export async function safe<T>(label: string, run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await run();
  } catch (error) {
    console.warn(`[cms] ${label}: используются запасные данные.`, error instanceof Error ? error.message : error);
    return fallback;
  }
}

/** Наполнена ли админка начальными данными (`npm run seed`). */
export const isSeeded = cache(async (): Promise<boolean> =>
  safe(
    'isSeeded',
    async () => {
      const cms = await getCms();
      const settings = await cms.findGlobal({ slug: 'site-settings', depth: 0 });
      return Boolean((settings as { seeded?: boolean }).seeded);
    },
    false
  )
);

/** Все записи коллекции. `_order` — порядок, заданный перетаскиванием. */
export async function listAll<T>(
  slug: string,
  options: { sort?: string; where?: Record<string, unknown>; depth?: number; locale?: Locale } = {}
): Promise<T[]> {
  const cms = await getCms();
  const result = await cms.find({
    collection: slug as never,
    pagination: false,
    depth: options.depth ?? 2,
    sort: options.sort,
    where: options.where as never,
    locale: (options.locale ?? defaultLocale) as never,
    // Нет перевода — берём русский текст.
    fallbackLocale: defaultLocale as never,
    overrideAccess: true
  });
  return result.docs as unknown as T[];
}

export async function readGlobal<T>(slug: string, locale: Locale = defaultLocale): Promise<T> {
  const cms = await getCms();
  return (await cms.findGlobal({
    slug: slug as never,
    depth: 2,
    locale: locale as never,
    fallbackLocale: defaultLocale as never,
    overrideAccess: true
  })) as unknown as T;
}

/**
 * Обёртка для запросов к админке: результат кэшируется на время одного
 * запроса отдельно для каждого языка. Язык можно передать явно (sitemap,
 * robots) или он берётся из адреса страницы.
 */
export function localized<T, Args extends unknown[]>(
  run: (locale: Locale, ...args: Args) => Promise<T>
): (locale?: Locale, ...args: Args) => Promise<T> {
  const cached = cache(run);
  return async (locale, ...args) => cached(locale ?? (await getLocale()), ...args);
}
