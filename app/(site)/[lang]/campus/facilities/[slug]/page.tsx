import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getFacilities, getFacility } from '@/lib/cms';
import { resolveImages } from '@/lib/images';
import { fmt } from '@/lib/i18n/format';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata, snippet } from '@/lib/seo';
import { CampusShell } from '@/components/campus/CampusShell';
import { PhotoGrid } from '@/components/campus/Gallery';
import styles from '@/components/campus/campus.module.css';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const facilities = await getFacilities();
  return facilities.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const facility = await getFacility((await params).slug);
  if (!facility) return {};
  const d = dict.pages.facilities;

  return pageMetadata({
    title: fmt(d.itemTitle, { title: facility.title }),
    description: snippet(fmt(d.itemDescription, { title: facility.title, text: facility.text ?? '' })),
    path: `/campus/facilities/${facility.slug}`,
    locale
  });
}

export default async function FacilityPage({ params }: PageProps) {
  const { dict } = await getI18n();
  const facility = await getFacility((await params).slug);
  if (!facility) notFound();

  const photos = await resolveImages(facility.photos);

  return (
    <CampusShell
      title={facility.title}
      crumbs={[
        { label: dict.crumbs.life },
        { label: dict.pages.facilities.crumb, href: '/campus/facilities' }
      ]}
      menu="life"
      activeHref="/campus/facilities"
    >
      <div className={styles.block}>
        <h2 className={styles.blockTitle}>{facility.title}</h2>
        {facility.text ? (
          <div className={`${styles.content} mb-5 max-w-[64ch]`}>
            <p>{facility.text}</p>
          </div>
        ) : null}
        {photos.length > 0 ? (
          <PhotoGrid photos={photos} />
        ) : (
          <p className={styles.note}>{dict.pages.facilities.photosSoon}</p>
        )}
      </div>
    </CampusShell>
  );
}
