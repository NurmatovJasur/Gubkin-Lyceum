import type { Metadata } from 'next';
import { Link } from '@/components/i18n/Link';
import { getClubs } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { Media } from '@/components/ui/Media';
import { CampusShell } from '@/components/campus/CampusShell';
import styles from '@/components/campus/campus.module.css';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.club;
  return pageMetadata({ title: d.title, description: d.description, path: '/campus/club', locale });
}

export default async function ClubPage() {
  const { dict } = await getI18n();
  const clubs = await getClubs();
  const covers = await Promise.all(clubs.map((club) => resolveImage(club.cover)));

  return (
    <CampusShell
      title={dict.pages.club.banner}
      crumbs={[{ label: dict.crumbs.life }, { label: dict.pages.club.crumb }]}
      menu="life"
      activeHref="/campus/club"
    >
      <div className={styles.row}>
        {clubs.map((club, index) => (
          <div key={club.slug} className={styles.colCard}>
            <Link href={`/campus/club/${club.slug}`} className={styles.card}>
              <div className={styles.cardImage}>
                <Media
                  image={covers[index]}
                  sizes="(max-width: 575px) 100vw, (max-width: 1199px) 33vw, 300px"
                />
              </div>
              <div className={styles.cardInfo}>
                <div className={styles.cardLine} />
                <h3 className={styles.cardTitle}>{club.title}</h3>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </CampusShell>
  );
}
