import type { Metadata } from 'next';
import { Link } from '@/components/i18n/Link';
import { ArrowRight } from 'lucide-react';
import { getFacilityGroups, getSiteContent } from '@/lib/cms';
import { CampusShell } from '@/components/campus/CampusShell';
import { facilityIcons, groundIcons } from '@/components/campus/icons';
import styles from '@/components/campus/campus.module.css';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.facilities;
  return pageMetadata({ title: d.title, description: d.description, path: '/campus/facilities', locale });
}

/** Прочерк вместо неподтверждённой цифры. */
function Count({ value, pending }: { value: string | null; pending: string }) {
  return value ? (
    <span className={styles.statCount}>{value}</span>
  ) : (
    <span className={styles.statCount} role="img" aria-label={pending}>
      —
    </span>
  );
}

function SeeGallery({ label }: { label: string }) {
  return (
    <>
      {label} <ArrowRight aria-hidden="true" strokeWidth={1.8} />
    </>
  );
}

export default async function FacilitiesPage() {
  const { dict } = await getI18n();
  const [facilityGroups, { grounds }] = await Promise.all([getFacilityGroups(), getSiteContent()]);
  const viewPhotos = dict.pages.facilities.viewPhotos;
  const pending = dict.a11y.countPending;

  return (
    <CampusShell
      title={dict.pages.facilities.banner}
      crumbs={[{ label: dict.crumbs.life }, { label: dict.pages.facilities.crumb }]}
      menu="life"
      activeHref="/campus/facilities"
    >
      {facilityGroups.map((group) => (
        <section
          key={group.id}
          className={`${styles.block} ${styles[`tone${group.tone}`]}`}
          aria-labelledby={`facility-${group.id}`}
        >
          <h2 id={`facility-${group.id}`} className={styles.blockTitle}>
            {group.title}
          </h2>
          <div className={styles.row}>
            {group.stats.map((item) => {
              const Icon = facilityIcons[item.icon];

              return (
                <div key={item.slug} className={styles.colStat}>
                  <Link href={`/campus/facilities/${item.slug}`} className={styles.stat}>
                    <div className={styles.statTop}>
                      <div className={styles.statInfo}>
                        <Count value={item.count} pending={pending} />
                        <h4 className={styles.statLabel}>{item.title}</h4>
                      </div>
                      <div className={styles.statIcon}>
                        <Icon aria-hidden="true" strokeWidth={1.2} />
                      </div>
                    </div>
                    <div className={styles.statDivider} />
                    <span className={styles.statButton}>
                      <SeeGallery label={viewPhotos} />
                    </span>
                  </Link>
                </div>
              );
            })}

            {group.items.map((item) => {
              const Icon = facilityIcons[item.icon];

              return (
                <div key={item.slug} className={styles.colItem}>
                  <Link href={`/campus/facilities/${item.slug}`} className={styles.item}>
                    <div className={styles.itemTop}>
                      <h4 className={styles.itemTitle}>{item.title}</h4>
                      <div className={styles.itemIcon}>
                        <Icon aria-hidden="true" strokeWidth={1.4} />
                      </div>
                    </div>
                    <div className={styles.itemDivider} />
                    <span className={styles.itemButton}>
                      <SeeGallery label={viewPhotos} />
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <section className={styles.block} aria-labelledby="facility-grounds">
        <h2 id="facility-grounds" className={styles.blockTitle}>
          {grounds.title}
        </h2>
        <div className={`${styles.content} ${styles.grounds}`}>
          {grounds.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <div className={styles.row}>
          {grounds.stats.map((stat) => {
            const Icon = groundIcons[stat.icon];

            return (
              <div key={stat.id} className={styles.colStat}>
                <div className={styles.groundTile}>
                  <div className={styles.statInfo}>
                    <Count value={stat.count} pending={pending} />
                    <h4 className={styles.statLabel}>{stat.label}</h4>
                  </div>
                  <div className={styles.groundIcon}>
                    <Icon aria-hidden="true" strokeWidth={1.4} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </CampusShell>
  );
}
