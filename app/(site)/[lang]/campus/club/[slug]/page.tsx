import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getClub, getClubs } from '@/lib/cms';
import { resolveImage, resolveImages } from '@/lib/images';
import { CampusShell } from '@/components/campus/CampusShell';
import { PhotoStory } from '@/components/campus/Gallery';
import styles from '@/components/campus/campus.module.css';
import { fmt } from '@/lib/i18n/format';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata, snippet } from '@/lib/seo';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const clubs = await getClubs();
  return clubs.map((club) => ({ slug: club.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const club = await getClub((await params).slug);
  if (!club) return {};
  const d = dict.pages.club;

  return pageMetadata({
    title: fmt(d.itemTitle, { title: club.title }),
    description: snippet(fmt(d.itemDescription, { title: club.title, text: club.text.join(' ') })),
    path: `/campus/club/${club.slug}`,
    locale
  });
}

export default async function ClubDetailPage({ params }: PageProps) {
  const { dict } = await getI18n();
  const club = await getClub((await params).slug);
  if (!club) notFound();

  const [cover, photos] = await Promise.all([resolveImage(club.cover), resolveImages(club.photos)]);

  return (
    <CampusShell
      title={club.title}
      crumbs={[{ label: dict.crumbs.life }, { label: dict.pages.club.crumb, href: '/campus/club' }]}
      menu="life"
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
