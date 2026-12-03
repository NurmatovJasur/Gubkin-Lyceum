import type { Metadata } from 'next';
import Link from 'next/link';
import { getClubs } from '@/lib/cms';
import { lifeMenu } from '@/data/asideMenus';
import { resolveImage } from '@/lib/images';
import { Media } from '@/components/ui/Media';
import { CampusShell } from '@/components/campus/CampusShell';
import styles from '@/components/campus/campus.module.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Клуб учеников',
  description:
    'Клубы и внеурочная жизнь лицея Губкина в Ташкенте: олимпиады, научные проекты, творческие конкурсы, международные проекты, экскурсии и встречи с гостями.',
  path: '/campus/club'
});

export default async function ClubPage() {
  const clubs = await getClubs();
  const covers = await Promise.all(clubs.map((club) => resolveImage(club.cover)));

  return (
    <CampusShell
      title="Клуб учеников"
      crumbs={[{ label: 'Жизнь в лицее' }, { label: 'Клуб учеников' }]}
      menu={lifeMenu}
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
