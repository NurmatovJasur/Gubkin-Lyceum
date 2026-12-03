import type { CollectionConfig } from 'payload';
import { mediaAccess } from '../access';

const upload = {
  mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml'],
  imageSizes: [{ name: 'thumbnail', width: 420 }],
  adminThumbnail: 'thumbnail'
};

/**
 * Библиотека фотографий: сюда попадает всё, что загружают в новости,
 * к преподавателям, направлениям и так далее. Одну фотографию можно
 * использовать в нескольких местах.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Фотография', plural: 'Библиотека фотографий' },
  admin: {
    group: 'Файлы',
    useAsTitle: 'filename',
    description:
      'Все загруженные фотографии. Перетащите файл в окно — он загрузится. Лучше JPG или PNG, не тяжелее 10 МБ.'
  },
  access: mediaAccess,
  upload,
  fields: [
    {
      name: 'alt',
      label: 'Что на фото (кратко)',
      type: 'text',
      admin: {
        description:
          'Подпись для поисковиков и незрячих посетителей, например: «Лицеисты на экскурсии». Если оставить пустой, на сайте будет название раздела.'
      }
    }
  ]
};

/**
 * Фотографии, которые уже стоят на страницах сайта (главное фото, фоны
 * секций, галереи). Нужно заменить кадр — откройте его и загрузите новый
 * файл. Место на странице остаётся прежним.
 */
export const SiteImages: CollectionConfig = {
  slug: 'site-images',
  labels: { singular: 'Фото на странице', plural: 'Фото и фоны на страницах' },
  admin: {
    group: 'Файлы',
    useAsTitle: 'label',
    defaultColumns: ['filename', 'label', 'key'],
    description:
      'Главное фото, фоновые картинки и галереи на страницах сайта. Откройте нужную и нажмите «Загрузить новый файл» — старое фото заменится.'
  },
  access: {
    ...mediaAccess,
    // Нельзя добавлять и удалять «места» вручную: они привязаны к страницам в коде.
    create: ({ req }) => Boolean(req.user),
    delete: () => false
  },
  upload,
  fields: [
    {
      name: 'label',
      label: 'Где стоит это фото',
      type: 'text',
      required: true,
      admin: { description: 'Например: «Главное фото на первой странице».' }
    },
    {
      name: 'key',
      label: 'Служебное имя места',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Менять не нужно: по этому имени сайт находит фото.'
      }
    },
    {
      name: 'alt',
      label: 'Что на фото (кратко)',
      type: 'text',
      admin: { description: 'Если оставить пустой, будет прежняя подпись.' }
    }
  ]
};
