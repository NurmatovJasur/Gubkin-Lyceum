import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/cms';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();

  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/privacy', '/api/'] },
    sitemap: `${site.origin}/sitemap.xml`,
    host: site.origin
  };
}
