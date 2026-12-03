import { cache } from 'react';
import type { SiteImage } from '@/types';
import { listAll, safe } from './client';

/**
 * Замена фотографий «по месту».
 *
 * Все фото в коде имеют имя файла (`hero.jpg`, `about-01.jpg`…). В админке
 * в разделе «Фото и фоны на страницах» на каждое такое имя можно загрузить
 * новый файл — тогда сайт подставит его вместо файла из `public/images/`.
 */

type SiteImageDoc = { key: string; url?: string | null; alt?: string | null };
type Override = { url: string; alt?: string };

export const getImageOverrides = cache(async (): Promise<Map<string, Override>> => {
  const docs = await safe('site-images', () => listAll<SiteImageDoc>('site-images', { depth: 0 }), []);
  const map = new Map<string, Override>();
  for (const doc of docs) {
    if (doc.key && doc.url) map.set(doc.key, { url: doc.url, alt: doc.alt ?? undefined });
  }
  return map;
});

type MediaLike = { url?: string | null; alt?: string | null } | number | string | null | undefined;

/** Фото из библиотеки → `SiteImage`. Если фото не выбрано, остаётся запасное. */
export const imageFrom = (media: MediaLike, base: SiteImage, plain = false): SiteImage => {
  if (media && typeof media === 'object' && media.url) {
    return {
      ...base,
      url: media.url,
      alt: media.alt || base.alt,
      fallback: undefined,
      ...(plain ? { plain: true } : {})
    };
  }
  return base;
};

/** Запасное фото для новых записей, у которых ещё нет картинки. */
export const blankImage = (alt: string, ratio: SiteImage['ratio'] = '4/3'): SiteImage => ({
  file: '',
  alt,
  note: 'Загрузите фотографию в админке',
  ratio
});
