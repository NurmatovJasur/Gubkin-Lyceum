'use client';

import { Link } from '@/components/i18n/Link';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { CampusMenu } from '@/types';
import styles from './campus.module.css';

/**
 * Боковое меню оригинала (`.sidebar`). Пункты со списком раскрываются как
 * Bootstrap collapse с `data-bs-parent`: открыт не больше одного.
 */
export function CampusSidebar({ menu, activeHref }: { menu: CampusMenu; activeHref?: string }) {
  /* Группа с текущей страницей открыта сразу. */
  const [open, setOpen] = useState<string | null>(
    () =>
      menu.links.find((link) => link.children?.some((child) => child.href === activeHref))?.label ??
      null
  );

  return (
    <nav className={styles.sidebar} aria-label={menu.title}>
      <h3 className={styles.sidebarTitle}>{menu.title}</h3>
      <ul>
        {menu.links.map((link, at) => {
          if (link.children) {
            const expanded = open === link.label;
            const id = `campus-submenu-${at}`;

            return (
              <li key={link.label} className={styles.menuItem}>
                <button
                  type="button"
                  className={`${styles.menuLink} ${styles.menuToggle}`}
                  aria-expanded={expanded}
                  aria-controls={id}
                  onClick={() => setOpen(expanded ? null : link.label)}
                >
                  {link.label}
                  <ChevronDown aria-hidden="true" strokeWidth={1.8} />
                </button>
                <div id={id} className={styles.submenu} data-open={expanded}>
                  <ul>
                    {link.children.map((child) => (
                      <li key={child.label} className={styles.menuItem}>
                        <Link
                          href={child.href}
                          className={styles.menuLink}
                          aria-current={child.href === activeHref ? 'page' : undefined}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          }

          return (
            <li key={link.label} className={styles.menuItem}>
              <Link
                href={link.href}
                className={styles.menuLink}
                aria-current={link.href === activeHref ? 'page' : undefined}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
