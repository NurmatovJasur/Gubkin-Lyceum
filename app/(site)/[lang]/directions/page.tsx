import type { Metadata } from 'next';
import { Directions } from '@/components/sections/Directions';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.directions;
  return pageMetadata({
    title: d.title,
    description: d.description,
    path: '/directions',
    keywords: d.keywords,
    locale
  });
}

export default async function DirectionsPage() {
  const { dict } = await getI18n();
  return (
    <>
      <PageBanner
        title={dict.pages.directions.banner}
        crumbs={[
          { label: dict.crumbs.admission, href: '/admission' },
          { label: dict.pages.directions.crumb }
        ]}
      />
      <PageWithAside menu="admission" activeHref="/directions">
        <Directions />
      </PageWithAside>
    </>
  );
}
