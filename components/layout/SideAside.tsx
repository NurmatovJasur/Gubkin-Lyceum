import Image from 'next/image';
import { Link } from '@/components/i18n/Link';
import type { CampusMenu } from '@/types';
import { getSite } from '@/lib/cms';
import { getDict } from '@/lib/i18n/server';
import { heroImage } from '@/data/gallery';
import { resolveImage } from '@/lib/images';
import { CampusSidebar } from '@/components/campus/CampusSidebar';
import styles from '@/components/campus/campus.module.css';

/**
 * Правая колонка внутренних страниц (`.aside` newuu.uz): меню раздела и
 * плашка обращения под ним. Колонка липкая.
 */
export async function SideAside({ menu, activeHref }: { menu: CampusMenu; activeHref?: string }) {
  const [photo, site, dict] = await Promise.all([resolveImage(heroImage), getSite(), getDict()]);
  /* На самой странице контактов плашка ведёт не на себя, а сразу на звонок. */
  const onContacts = activeHref === '/contacts';

  const banner = (
    <>
      <span className={styles.asideBannerTitle}>
        {dict.aside.questionsLine1}
        <br />
        {dict.aside.questionsLine2}
      </span>
      <span className={styles.asideBannerButton}>{onContacts ? dict.aside.call : dict.aside.writeUs}</span>
      {photo.isPlaceholder ? null : (
        <Image
          src={photo.src}
          alt=""
          width={320}
          height={240}
          sizes="180px"
          className={styles.asideBannerImage}
        />
      )}
    </>
  );

  return (
    <div className={styles.aside}>
      {/* key: при переходе между страницами открытая группа пересчитывается. */}
      <CampusSidebar key={activeHref ?? menu.title} menu={menu} activeHref={activeHref} />

      {onContacts ? (
        <a href={site.contacts.phoneHref} className={styles.asideBanner}>
          {banner}
        </a>
      ) : (
        <Link href="/contacts" className={styles.asideBanner}>
          {banner}
        </Link>
      )}
    </div>
  );
}
