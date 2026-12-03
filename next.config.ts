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
    // Админку и её API не должны находить поисковики и сохранять кэши.
    const hidden = [
      { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
      { key: 'Cache-Control', value: 'no-store' }
    ];
    return [
      { source: `${ADMIN_PATH}/:path*`, headers: hidden },
      // Файлы фотографий (/api/media/file/…) закрывать не нужно: их показывает сам сайт.
      { source: '/api/:path((?!media/file/|site-images/file/).*)', headers: hidden }
    ];
  }
};

export default withPayload(nextConfig);
