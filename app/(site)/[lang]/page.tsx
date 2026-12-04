import type { Metadata } from 'next';
import { getLocale } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { getSite } from '@/lib/cms';
import { heroImage } from '@/data/gallery';
import { resolveImage, getLogo } from '@/lib/images';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { DirectorWord } from '@/components/sections/DirectorWord';
import { Programs } from '@/components/sections/Programs';
import { ParallaxGallery } from '@/components/sections/ParallaxGallery';
import { CampusLife } from '@/components/sections/CampusLife';
import { NewsFeed } from '@/components/sections/NewsFeed';
import { Teachers } from '@/components/sections/Teachers';
import { Partners } from '@/components/sections/Partners';

export async function generateMetadata(): Promise<Metadata> {
  const [locale, site] = await Promise.all([getLocale(), getSite()]);
  return pageMetadata({
    title: site.seo.title,
    description: site.seo.description,
    path: '/',
    absoluteTitle: true,
    locale
  });
}

export default async function HomePage() {
  const [site, image, logo] = await Promise.all([getSite(), resolveImage(heroImage), getLogo()]);

  return (
    <>
      <Hero image={image} logo={logo} city={site.contacts.city} />
      <DirectorWord />
      <NewsFeed />
      <Programs />
      <About />
      <CampusLife />
      <ParallaxGallery />
      <Teachers />
      <Partners />
    </>
  );
}
