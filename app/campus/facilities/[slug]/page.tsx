import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { facilities, getFacility } from '@/data/campusPages';
import { lifeMenu } from '@/data/asideMenus';
import { resolveImages } from '@/lib/images';
import { CampusShell } from '@/components/campus/CampusShell';
import { PhotoGrid } from '@/components/campus/Gallery';
import styles from '@/components/campus/campus.module.css';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return facilities.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const facility = getFacility((await params).slug);
  if (!facility) return {};

  return {
    title: `${facility.title} — инфраструктура лицея`,
    alternates: { canonical: `/campus/facilities/${facility.slug}` }
  };
}

export default async function FacilityPage({ params }: PageProps) {
  const facility = getFacility((await params).slug);
  if (!facility) notFound();

  const photos = resolveImages(facility.photos);

  return (
    <CampusShell
      title={facility.title}
      crumbs={[{ label: 'Жизнь в лицее' }, { label: 'Инфраструктура', href: '/campus/facilities' }]}
      menu={lifeMenu}
      activeHref="/campus/facilities"
    >
      <div className={styles.block}>
        <h2 className={styles.blockTitle}>{facility.title}</h2>
        {photos.length > 0 ? (
          <PhotoGrid photos={photos} />
        ) : (
          <p className={styles.note}>Фотографии появятся позже.</p>
        )}
      </div>
    </CampusShell>
  );
}
