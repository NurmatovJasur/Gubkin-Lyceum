import type { Metadata } from 'next';
import { Directions } from '@/components/sections/Directions';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { admissionMenu } from '@/data/asideMenus';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Направления обучения лицея',
  description:
    'Пять направлений лицея Губкина в Ташкенте: экономика, техника, финансы, IT и биоинженерия. Предметы, навыки, проекты и вузы для продолжения обучения.',
  path: '/directions',
  keywords: ['направления лицея', 'профили обучения лицей Ташкент']
});

export default function DirectionsPage() {
  return (
    <>
      <PageBanner
        title="Направления обучения в лицее Губкина"
        crumbs={[{ label: 'Поступление', href: '/admission' }, { label: 'Направления' }]}
      />
      <PageWithAside menu={admissionMenu} activeHref="/directions">
        <Directions />
      </PageWithAside>
    </>
  );
}
