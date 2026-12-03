import fs from 'node:fs';
import path from 'node:path';
import type { ResolvedImage, SiteImage } from '@/types';

/**
 * Разрешение путей к фотографиям.
 *
 * СЕРВЕРНЫЙ МОДУЛЬ: использует `node:fs` и вызывается только в Server
 * Components (на этапе сборки). Клиентские компоненты получают уже
 * разрешённые объекты `ResolvedImage` через props.
 *
 * На сайте не используются стоковые и сгенерированные изображения. Пока
 * настоящего файла нет, вместо фотографии выводится нейтральная заглушка
 * с подписью, какой кадр нужен (см. components/ui/Media.tsx).
 *
 * Чтобы поставить настоящее фото — положите файл с тем же именем в
 * `public/images/`. Ничего в коде менять не нужно.
 */

const imagesDir = path.join(process.cwd(), 'public', 'images');

const fileExists = (file: string): boolean => {
  try {
    return fs.statSync(path.join(imagesDir, file)).isFile();
  } catch {
    return false;
  }
};

export const resolveImage = (image: SiteImage): ResolvedImage => {
  const real = fileExists(image.file);

  if (!real && image.fallback && fileExists(image.fallback.file)) {
    return {
      ...image,
      file: image.fallback.file,
      alt: image.fallback.alt,
      src: `/images/${image.fallback.file}`,
      isPlaceholder: false
    };
  }

  return {
    ...image,
    src: `/images/${image.file}`,
    isPlaceholder: !real
  };
};

export const resolveImages = (images: SiteImage[]): ResolvedImage[] =>
  images.map(resolveImage);

/**
 * Официальный логотип лицея — `public/images/logo.png`.
 * Он выводится в шапке и подвале. Чтобы заменить знак, положите файл с тем
 * же именем (или `logo.svg`) — ничего в коде менять не нужно. Если файла
 * нет, вместо него показывается служебная монограмма из `Brand`.
 */
export const getLogo = (): string | null => {
  const candidate = ['logo.svg', 'logo.png'].find(fileExists);
  return candidate ? `/images/${candidate}` : null;
};
