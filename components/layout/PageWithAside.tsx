import type { ReactNode } from 'react';
import type { CampusMenu } from '@/types';
import { SideAside } from '@/components/layout/SideAside';
import { cn } from '@/lib/utils';
import styles from './PageWithAside.module.css';

type PageWithAsideProps = {
  menu: CampusMenu;
  activeHref?: string;
  /** true — над колонками нет hero, и нужен отступ под фиксированную шапку. */
  underNav?: boolean;
  children: ReactNode;
};

/**
 * Две колонки на компьютере: секции страницы — белыми блоками слева,
 * справа липкое меню раздела. Уже 1180px обёртка не влияет на страницу
 * вообще: секции идут во всю ширину, колонки нет.
 */
export function PageWithAside({ menu, activeHref, underNav, children }: PageWithAsideProps) {
  return (
    <div className={cn(styles.layout, underNav && styles.underNav)}>
      <div className={styles.inner}>
        <div className={styles.main}>{children}</div>
        <aside className={styles.side} aria-label="Раздел сайта">
          <SideAside menu={menu} activeHref={activeHref} />
        </aside>
      </div>
    </div>
  );
}
