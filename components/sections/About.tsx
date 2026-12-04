import { Link } from '@/components/i18n/Link';
import { getSiteContent } from '@/lib/cms';
import { aboutGallery } from '@/data/gallery';
import { resolveImages } from '@/lib/images';
import { getDict } from '@/lib/i18n/server';
import { AboutPhotoSlider } from '@/components/ui/AboutPhotoSlider';
import { StatCards } from '@/components/ui/StatCards';
import styles from './About.module.css';

/**
 * «О лицее» — вёрстка секции `.about-section` с newuu.uz/en/,
 * наполненная материалами лицея.
 *
 * Разметка повторяет оригинал узел в узел: три колонки (текст 33.3333% /
 * фотография 29.1667% / плитка счётчиков 37.5%), плитка — вложенный `.row`
 * с градиентной подложкой и белыми перемычками из border + ::after.
 *
 * Отличие одно и оно заказано: вместо единственного статичного снимка в
 * средней колонке стоит карусель (AboutPhotoSlider) — листается руками и
 * сама меняет кадр каждые 5 секунд. Рамка под неё сохраняет геометрию
 * `.about-image` без изменений.
 *
 * Стили — About.module.css, счётчики — AboutCounters (скрипт оригинала).
 */
export async function About() {
  const [gallery, content, dict] = await Promise.all([
    resolveImages(aboutGallery),
    getSiteContent(),
    getDict()
  ]);
  const text = dict.sections.about;

  return (
    <section id="about" className={styles.section}>
      <div className={styles.row}>
        <div className={styles.colInfo}>
          <div className={styles.info}>
            <h2 className={styles.title}>
              {text.heading} <span>{text.accent}</span>
            </h2>
            <p className={styles.text}>{content.aboutShort}</p>
            <Link href="/about" className={styles.btn}>
              {text.more}
              <i className={styles.btnIcon} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.colImage}>
          <div className={styles.image}>
            <AboutPhotoSlider images={gallery} label={text.photos} />
          </div>
        </div>

        <StatCards className={styles.colCards} />
      </div>
    </section>
  );
}
