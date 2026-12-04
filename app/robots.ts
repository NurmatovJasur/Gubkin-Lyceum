import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/cms';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();

  return {
    rules: {
      userAgent: '*',
      // Фото, загруженные через админку (/api/media/file/…), поисковикам нужны.
      allow: ['/', '/api/media/file/', '/api/site-images/file/'],
      disallow: ['/privacy', '/api/']
    },
    sitemap: `${site.origin}/sitemap.xml`,
    host: site.origin
  };
}
