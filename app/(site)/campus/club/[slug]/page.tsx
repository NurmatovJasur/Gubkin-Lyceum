import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getClub, getClubs } from '@/lib/cms';
import { lifeMenu } from '@/data/asideMenus';
import { resolveImage, resolveImages } from '@/lib/images';
import { CampusShell } from '@/components/campus/CampusShell';
import { PhotoStory } from '@/components/campus/Gallery';
import styles from '@/components/campus/campus.module.css';
import { pageMetadata, snippet } from '@/lib/seo';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const clubs = await getClubs();
  return clubs.map((club) => ({ slug: club.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const club = await getClub((await params).slug);
  if (!club) return {};

  return pageMetadata({
    title: `${club.title} — клуб учеников`,
    description: snippet(`${club.title} в академическом лицее Губкина (Ташкент). ${club.text.join(' ')}`),
    path: `/campus/club/${club.slug}`
  });
}

export default async function ClubDetailPage({ params }: PageProps) {
  const club = await getClub((await params).slug);
  if (!club) notFound();

  const [cover, photos] = await Promise.all([resolveImage(club.cover), resolveImages(club.photos)]);

  return (
    <CampusShell
      title={club.title}
      crumbs={[{ label: 'Жизнь в лицее' }, { label: 'Клуб учеников', href: '/campus/club' }]}
      menu={lifeMenu}
      activeHref="/campus/club"
    >
      <PhotoStory cover={cover} photos={photos}>
        <div className={styles.article}>
          {club.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </PhotoStory>
    </CampusShell>
  );
}
