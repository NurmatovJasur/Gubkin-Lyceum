import type { Metadata } from 'next';
import Link from 'next/link';
import { clubs } from '@/data/campusPages';
import { lifeMenu } from '@/data/asideMenus';
import { resolveImage } from '@/lib/images';
import { Media } from '@/components/ui/Media';
import { CampusShell } from '@/components/campus/CampusShell';
import styles from '@/components/campus/campus.module.css';

export const metadata: Metadata = {
  title: 'Клуб учеников',
  description: 'Клубы и внеурочная жизнь академического лицея имени И.М. Губкина в Ташкенте.',
  alternates: { canonical: '/campus/club' }
};

export default function ClubPage() {
  return (
    <CampusShell
      title="Клуб учеников"
      crumbs={[{ label: 'Жизнь в лицее' }, { label: 'Клуб учеников' }]}
      menu={lifeMenu}
      activeHref="/campus/club"
    >
      <div className={styles.row}>
        {clubs.map((club) => (
          <div key={club.slug} className={styles.colCard}>
            <Link href={`/campus/club/${club.slug}`} className={styles.card}>
              <div className={styles.cardImage}>
                <Media
                  image={resolveImage(club.cover)}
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
