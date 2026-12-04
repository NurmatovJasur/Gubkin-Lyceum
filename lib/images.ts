import fs from 'node:fs';
import path from 'node:path';
import type { ResolvedImage, SiteImage } from '@/types';
import { getImageOverrides } from '@/lib/cms/site-images';
import { getDict } from '@/lib/i18n/server';

/**
 * Разрешение путей к фотографиям.
 *
 * СЕРВЕРНЫЙ МОДУЛЬ: использует `node:fs` и вызывается только в Server
 * Components. Клиентские компоненты получают уже разрешённые объекты
 * `ResolvedImage` через props.
 *
 * Порядок выбора кадра:
 *  1. фото, загруженное в админке прямо к записи (`image.url`);
 *  2. фото, загруженное в админке на это «место» (раздел «Фото и фоны на
 *     страницах») — ищется по имени файла;
 *  3. файл из `public/images/`;
 *  4. временная замена `fallback`;
 *  5. заглушка с подписью, какой кадр нужен (см. components/ui/Media.tsx).
 */

const imagesDir = path.join(process.cwd(), 'public', 'images');

const fileExists = (file: string): boolean => {
  if (!file) return false;
  try {
    return fs.statSync(path.join(imagesDir, file)).isFile();
  } catch {
    return false;
  }
};

export const resolveImage = async (source: SiteImage): Promise<ResolvedImage> => {
  // Подписи под кадрами хранятся в коде по-русски; для узбекской версии берём перевод.
  const captions = (await getDict()).imageCaptions;
  const image: SiteImage = source.caption
    ? { ...source, caption: captions[source.caption] ?? source.caption }
    : source;

  if (image.url) {
    return { ...image, src: image.url, isPlaceholder: false };
  }

  const override = (await getImageOverrides()).get(image.file);
  if (override) {
    return {
      ...image,
      src: override.url,
      alt: override.alt || image.alt,
      isPlaceholder: false
    };
  }

  const real = fileExists(image.file);

  if (!real && image.fallback && fileExists(image.fallback.file)) {
    const fallbackOverride = (await getImageOverrides()).get(image.fallback.file);
    return {
      ...image,
      file: image.fallback.file,
      alt: image.fallback.alt,
      src: fallbackOverride?.url ?? `/images/${image.fallback.file}`,
      isPlaceholder: false
    };
  }

  return {
    ...image,
    src: `/images/${image.file}`,
    isPlaceholder: !real
  };
};

export const resolveImages = (images: SiteImage[]): Promise<ResolvedImage[]> =>
  Promise.all(images.map(resolveImage));

/**
 * Официальный логотип лицея — `public/images/logo.png`. Заменить его можно в
 * админке («Фото и фоны на страницах» → «Логотип»). Если файла нет, вместо
 * него показывается служебная монограмма из `Brand`.
 */
export const getLogo = async (): Promise<string | null> => {
  const override = (await getImageOverrides()).get('logo.png');
  if (override) return override.url;
  const candidate = ['logo.svg', 'logo.png'].find(fileExists);
  return candidate ? `/images/${candidate}` : null;
};
