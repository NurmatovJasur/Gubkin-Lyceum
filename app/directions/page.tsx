import type { Metadata } from 'next';
import { site } from '@/site.config';
import { Directions } from '@/components/sections/Directions';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { admissionMenu } from '@/data/asideMenus';

export const metadata: Metadata = {
  title: 'Направления обучения',
  description:
    'Четыре направления обучения академического лицея имени И.М. Губкина в Ташкенте: экономика, техника, финансы и IT.',
  alternates: { canonical: '/directions' },
  openGraph: {
    title: `Направления обучения | ${site.name}`,
    description:
      'Экономика, техника, финансы и IT — направления подготовки академического лицея имени И.М. Губкина.',
    url: '/directions'
  }
};

export default function DirectionsPage() {
  return (
    <>
      <PageBanner
        title="Направления и программы"
        crumbs={[{ label: 'Поступление', href: '/admission' }, { label: 'Направления' }]}
      />
      <PageWithAside menu={admissionMenu} activeHref="/directions">
        <Directions />
      </PageWithAside>
    </>
  );
}
