import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig } from 'payload';
import { sqliteAdapter } from '@payloadcms/db-sqlite';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { ru } from '@payloadcms/translations/languages/ru';
import sharp from 'sharp';
import { ADMIN_PATH, ADMIN_SEGMENT } from './admin.config';
import { Users } from './payload/collections/Users';
import { Media, SiteImages } from './payload/collections/Media';
import { Events, News } from './payload/collections/News';
import { Directions, Faq } from './payload/collections/Learning';
import { Staff, Teachers } from './payload/collections/People';
import { Clubs, Facilities, Partners } from './payload/collections/Campus';
import { globals } from './payload/globals';
import { localizeCollection, localizeGlobal } from './payload/localize';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';

const clean = (value?: string) => (value ?? '').trim().replace(/\/+$/, '');
/* Домен сайта: свой (NEXT_PUBLIC_SITE_URL) или адрес проекта на Vercel — чтобы вход
   в админку работал сразу после первого деплоя, до подключения своего домена. */
const vercelHost = clean(process.env.VERCEL_PROJECT_PRODUCTION_URL);
const siteOrigin = clean(process.env.NEXT_PUBLIC_SITE_URL);
const origins = [siteOrigin, vercelHost ? `https://${vercelHost}` : ''];
/* При разработке Next может занять не 3000-й, а соседний порт — пускаем и их. */
const devOrigins = isProd
  ? []
  : [3000, 3001, 3002, 3003, 3100].flatMap((port) => [`http://localhost:${port}`, `http://127.0.0.1:${port}`]);
const allowedOrigins = [...origins, ...devOrigins].filter(Boolean);

const secret = process.env.PAYLOAD_SECRET;
if (isProd && !secret && process.env.NEXT_PHASE !== 'phase-production-build') {
  throw new Error('Не задана переменная PAYLOAD_SECRET (длинная случайная строка).');
}

/**
 * Админка сайта лицея.
 *
 *  • Адрес — секретный (см. admin.config.ts), а не /admin.
 *  • Данные: SQLite-файл локально, а на хостинге — любая база libSQL
 *    (например, Turso): достаточно задать DATABASE_URL и DATABASE_AUTH_TOKEN.
 *  • Фото: папка `media/` локально, Vercel Blob на хостинге
 *    (если задан BLOB_READ_WRITE_TOKEN).
 *  • Публичного API у контента нет: сайт читает данные на сервере, а через
 *    HTTP их отдаёт только вошедшим сотрудникам.
 */
export default buildConfig({
  secret: secret ?? 'dev-only-secret-change-me-before-production',
  routes: { admin: ADMIN_PATH },
  graphQL: { disable: true },
  cors: allowedOrigins,
  csrf: allowedOrigins,

  admin: {
    user: Users.slug,
    dateFormat: 'dd.MM.yyyy HH:mm',
    importMap: {
      baseDir: dirname,
      importMapFile: path.resolve(dirname, 'app', '(payload)', ADMIN_SEGMENT, 'importMap.js')
    },
    meta: {
      titleSuffix: ' — управление сайтом лицея',
      description: 'Редактирование сайта Академического лицея имени И.М. Губкина',
      robots: 'noindex, nofollow'
    },
    components: {
      graphics: {
        Logo: '/payload/components/Logo#Logo',
        Icon: '/payload/components/Icon#Icon'
      },
      beforeDashboard: ['/payload/components/Welcome#Welcome']
    }
  },

  i18n: {
    supportedLanguages: { ru },
    fallbackLanguage: 'ru'
  },

  localization: {
    locales: [
      { code: 'ru', label: 'Русский' },
      { code: 'uz', label: 'Oʻzbekcha' }
    ],
    defaultLocale: 'ru',
    // Нет узбекского текста — показываем русский.
    fallback: true
  },

  collections: [
    News,
    Events,
    Directions,
    Faq,
    Teachers,
    Staff,
    Partners,
    Clubs,
    Facilities,
    SiteImages,
    Media,
    Users
  ].map(localizeCollection),
  globals: globals.map(localizeGlobal),

  editor: lexicalEditor(),

  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || 'file:./payload.db',
      authToken: process.env.DATABASE_AUTH_TOKEN || undefined
    }
  }),

  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Фото открываются прямо с CDN Vercel Blob, а не через наш сервер: быстрее и дешевле.
      collections: {
        media: { disablePayloadAccessControl: true },
        'site-images': { disablePayloadAccessControl: true }
      },
      token: process.env.BLOB_READ_WRITE_TOKEN ?? '',
      // Загрузка прямо из браузера: на Vercel тело запроса ограничено 4,5 МБ.
      clientUploads: true
    })
  ],

  sharp,

  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') }
});
