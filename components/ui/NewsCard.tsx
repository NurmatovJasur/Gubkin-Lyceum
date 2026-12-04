import { Link } from '@/components/i18n/Link';
import type { NewsArticle, ResolvedImage } from '@/types';
import { formatDate } from '@/lib/i18n/format';
import { getLocale } from '@/lib/i18n/server';
import { Media } from '@/components/ui/Media';
import styles from '@/components/sections/NewsFeed.module.css';

type NewsCardProps = {
  article: NewsArticle;
  image: ResolvedImage;
  sizes?: string;
  priority?: boolean;
};

/**
 * Карточка новости в сетке (страница «Новости» и «Читайте также»).
 *
 * Вид тот же, что у карточек секции новостей на главной: общие стили из
 * NewsFeed.module.css, свои только размеры (`.tile`).
 */
export async function NewsCard({
  article,
  image,
  sizes = '(max-width: 900px) 100vw, 30vw',
  priority = false
}: NewsCardProps) {
  const locale = await getLocale();
  return (
    <article>
      <Link
        href={`/news/${article.slug}`}
        className={`${styles.tile} ${styles.card} ${styles.card2}`}
      >
        <div className={styles.tileImage}>
          <Media image={image} sizes={sizes} priority={priority} imageClassName="object-top" />
        </div>

        <div className={styles.cardInfo}>
          <div className={styles.cardNav}>
            <span className={styles.cardNavItem}>
              <i className={`${styles.icon} ${styles.iconCalendarClock}`} aria-hidden="true" />
              {formatDate(article.date, locale)}
            </span>
          </div>
          <h3 className={styles.cardTitle}>{article.title}</h3>
        </div>
      </Link>
    </article>
  );
}
