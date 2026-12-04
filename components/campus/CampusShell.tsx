import type { ReactNode } from 'react';
import { getMenu, type MenuName } from '@/lib/menus';
import { PageBanner, type Crumb } from '@/components/layout/PageBanner';
import { SideAside } from '@/components/layout/SideAside';
import styles from './campus.module.css';

type CampusShellProps = {
  title: string;
  crumbs?: Crumb[];
  menu: MenuName;
  activeHref?: string;
  children: ReactNode;
};

/**
 * Каркас внутренней страницы newuu.uz: баннер с крошками по центру,
 * слева контент, справа липкая колонка с меню и плашкой обращения.
 */
export async function CampusShell({ title, crumbs = [], menu, activeHref, children }: CampusShellProps) {
  const menuData = await getMenu(menu);
  return (
    <div className={styles.page}>
      <PageBanner title={title} crumbs={crumbs} />

      <div className={`${styles.container} ${styles.body}`}>
        <div className={`${styles.row} ${styles.pageRow}`}>
          <div className={styles.mainCol}>{children}</div>

          <div className={styles.asideCol}>
            <SideAside menu={menuData} activeHref={activeHref} />
          </div>
        </div>
      </div>
    </div>
  );
}
