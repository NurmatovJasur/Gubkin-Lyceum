import { Link } from '@/components/i18n/Link';
import type { CSSProperties } from 'react';
import { getSite } from '@/lib/cms';
import { getDict, getLocale } from '@/lib/i18n/server';
import { localizePath } from '@/lib/i18n/config';
import { heroImage } from '@/data/gallery';
import { resolveImage } from '@/lib/images';
import { JsonLd } from '@/components/seo/JsonLd';
import styles from './PageBanner.module.css';

export type Crumb = {
  label: string;
  /** Без `href` — просто подпись. */
  href?: string;
};

type PageBannerProps = {
  /** О чём страница — единственный h1. */
  title: string;
  /** Крошки после значка «домой»: раздел сайта и страница. */
  crumbs?: Crumb[];
};

/**
 * Шапка всех внутренних страниц (как на newuu.uz): фото здания под синим
 * градиентом, по центру крошки и название страницы. Высота постоянная и не
 * зависит от длины названия.
 *
 * Серверный компонент: путь к фото разрешается на этапе сборки.
 */
export async function PageBanner({ title, crumbs = [] }: PageBannerProps) {
  const [photo, site, dict, locale] = await Promise.all([
    resolveImage(heroImage),
    getSite(),
    getDict(),
    getLocale()
  ]);
  const bannerStyle = (
    photo.isPlaceholder
      ? undefined
      : { '--banner-image': `url('/_next/image?url=${encodeURIComponent(photo.src)}&w=1920&q=82')` }
  ) as CSSProperties | undefined;

  /* Микроразметка хлебных крошек: только звенья со ссылкой — Google требует адрес у каждого. */
  const linked = crumbs.filter((crumb) => crumb.href);
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: dict.a11y.home, item: `${site.origin}${localizePath('/', locale)}` },
      ...linked.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: crumb.label,
        item: `${site.origin}${localizePath(crumb.href ?? '/', locale)}`
      }))
    ]
  };

  return (
    <div className={styles.banner} style={bannerStyle}>
      <JsonLd data={breadcrumbs} />
      <div className={styles.inner}>
        <nav aria-label={dict.a11y.breadcrumbs}>
          <ul className={styles.crumbs}>
            <li className={styles.crumb}>
              <Link href="/" className={`${styles.crumbLink} ${styles.crumbHome}`} aria-label={dict.a11y.home}>
                <HomeIcon />
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.label} className={styles.crumb}>
                {crumb.href ? (
                  <Link href={crumb.href} className={styles.crumbLink}>
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={styles.crumbLink}>{crumb.label}</span>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <h1 className={styles.title}>{title}</h1>
      </div>
    </div>
  );
}

/** Домик из крошек оригинала (`icon-home`). */
function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3 3 10.2V20a1 1 0 0 0 1 1h5v-6h6v6h5a1 1 0 0 0 1-1v-9.8L12 3Z" />
    </svg>
  );
}
