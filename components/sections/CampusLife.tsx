import { getSiteContent } from '@/lib/cms';
import { getLogo, resolveImage } from '@/lib/images';
import { CampusWindows } from '@/components/ui/CampusWindows';
import styles from './CampusLife.module.css';

/**
 * «Жизнь в лицее».
 *
 * Разметка и оформление повторяют секцию `.campus-section` с newuu.uz/en/:
 * силуэт здания фоном, логотип, заголовок с градиентным окончанием,
 * подпись и карусель «оконец» с арочными рамками. Все числа — в
 * CampusLife.module.css, там же ссылки на исходные правила оригинала.
 */
export async function CampusLife() {
  const { campusIntro, campusWindows } = await getSiteContent();
  const logo = await getLogo();
  const items = await Promise.all(
    campusWindows.map(async (item) => ({ ...item, photo: await resolveImage(item.image) }))
  );

  return (
    <section id="campus-life" aria-label={campusIntro.heading} className={styles.section}>
      <div className={styles.header}>
        {logo ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img className={styles.logo} src={logo} alt="" width={70} height={70} />
        ) : null}

        <h2 className={styles.title}>
          {campusIntro.lead}
          <span>{campusIntro.accent}</span>
        </h2>

        <p className={styles.text}>{campusIntro.text}</p>
      </div>

      <CampusWindows items={items} />
    </section>
  );
}
