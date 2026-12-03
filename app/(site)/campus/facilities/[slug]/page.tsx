import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getFacilities, getFacility } from '@/lib/cms';
import { lifeMenu } from '@/data/asideMenus';
import { resolveImages } from '@/lib/images';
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
  const facility = await getFacility((await params).slug);
  if (!facility) return {};

  return pageMetadata({
    title: `${facility.title} — инфраструктура лицея`,
    description: snippet(
      `${facility.title} в академическом лицее имени И.М. Губкина в Ташкенте. ${facility.text ?? ''}`
    ),
    path: `/campus/facilities/${facility.slug}`
  });
}

export default async function FacilityPage({ params }: PageProps) {
  const facility = await getFacility((await params).slug);
  if (!facility) notFound();

  const photos = await resolveImages(facility.photos);

  return (
    <CampusShell
      title={facility.title}
      crumbs={[{ label: 'Жизнь в лицее' }, { label: 'Инфраструктура', href: '/campus/facilities' }]}
      menu={lifeMenu}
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
          <p className={styles.note}>Фотографии этого помещения готовятся к публикации.</p>
        )}
      </div>
    </CampusShell>
  );
}
