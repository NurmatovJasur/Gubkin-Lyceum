import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';
import { ADMIN_PATH } from './admin.config';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Доступ к dev-серверу с телефона по локальной сети (иначе JS блокируется).
  allowedDevOrigins: ['192.168.*.*'],
  images: {
    // Локальные фотографии лицея — только современные форматы.
    formats: ['image/avif', 'image/webp'],
    // Ширины подобраны под реальные точки сетки сайта (карточки → полноэкранные кадры).
    deviceSizes: [375, 640, 828, 1080, 1280, 1600, 1920, 2400],
    imageSizes: [160, 240, 320, 420, 560, 768],
    // 82 — карточки и портреты, 85 — hero и полноширинные кадры.
    qualities: [75, 82, 85],
    // Фотографии, загруженные через админку: на хостинге они лежат в Vercel Blob.
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }]
  },
  experimental: {
    optimizePackageImports: ['lucide-react']
  },
  async headers() {
    const security = [
      // Запрет встраивать сайт и админку в чужие страницы (кликджекинг).
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
      // Только https на 2 года (браузер сам не пойдёт по http).
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }
    ];
    // Админку и её API не должны находить поисковики и сохранять кэши.
    const hidden = [
      { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
      { key: 'Cache-Control', value: 'no-store' }
    ];
    return [
      // Базовая защита всех страниц и ответов API.
      { source: '/:path*', headers: security },
      // Шрифты и логотипы не меняются — кэшируем на год (повторные визиты без запросов).
      { source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      // Фото лежат под постоянными именами, поэтому неделя + фоновое обновление.
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }]
      },
      { source: `${ADMIN_PATH}/:path*`, headers: hidden },
      // Файлы фотографий (/api/media/file/…) закрывать не нужно: их показывает сам сайт.
      { source: '/api/:path((?!media/file/|site-images/file/).*)', headers: hidden }
    ];
  }
};

export default withPayload(nextConfig);
