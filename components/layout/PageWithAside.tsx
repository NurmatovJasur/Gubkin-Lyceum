import type { ReactNode } from 'react';
import { getMenu, type MenuName } from '@/lib/menus';
import { getDict } from '@/lib/i18n/server';
import { SideAside } from '@/components/layout/SideAside';
import styles from './PageWithAside.module.css';

type PageWithAsideProps = {
  menu: MenuName;
  activeHref?: string;
  children: ReactNode;
};

/**
 * Две колонки на компьютере: секции страницы — белыми блоками слева,
 * справа липкое меню раздела. Уже 1180px обёртка не влияет на страницу
 * вообще: секции идут во всю ширину, колонки нет.
 */
export async function PageWithAside({ menu, activeHref, children }: PageWithAsideProps) {
  const [menuData, dict] = await Promise.all([getMenu(menu), getDict()]);
  return (
    <div className={styles.layout}>
      <div className={styles.inner}>
        <div className={styles.main}>{children}</div>
        <aside className={styles.side} aria-label={dict.a11y.section}>
          <SideAside menu={menuData} activeHref={activeHref} />
        </aside>
      </div>
    </div>
  );
}
