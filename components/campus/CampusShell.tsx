import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import type { CampusMenu } from '@/types';
import { heroImage } from '@/data/gallery';
import { resolveImage } from '@/lib/images';
import { SideAside } from '@/components/layout/SideAside';
import styles from './campus.module.css';

type CampusShellProps = {
  title: string;
  /** Крошки после значка «домой». Без `href` — просто подпись. */
  crumbs?: { label: string; href?: string }[];
  menu: CampusMenu;
  activeHref?: string;
  children: ReactNode;
};

/**
 * Каркас внутренней страницы newuu.uz: баннер с крошками по центру,
 * слева контент, справа липкая колонка с меню и плашкой обращения.
 */
export function CampusShell({ title, crumbs = [], menu, activeHref, children }: CampusShellProps) {
  const photo = resolveImage(heroImage);
  const bannerStyle = (
    photo.isPlaceholder
      ? undefined
      : { '--banner-image': `url('/_next/image?url=${encodeURIComponent(photo.src)}&w=1920&q=82')` }
  ) as CSSProperties | undefined;

  return (
    <div className={styles.page}>
      <div className={styles.banner} style={bannerStyle}>
        <div className={styles.container}>
          <div className={styles.bannerInner}>
            <nav aria-label="Хлебные крошки">
              <ul className={styles.crumbs}>
                <li className={styles.crumb}>
                  <Link href="/" className={`${styles.crumbLink} ${styles.crumbHome}`} aria-label="Главная">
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
            <h1 className={styles.bannerTitle}>{title}</h1>
          </div>
        </div>
      </div>

      <div className={`${styles.container} ${styles.body}`}>
        <div className={`${styles.row} ${styles.pageRow}`}>
          <div className={styles.mainCol}>{children}</div>

          <div className={styles.asideCol}>
            <SideAside menu={menu} activeHref={activeHref} />
          </div>
        </div>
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
