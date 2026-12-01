import type { Metadata } from 'next';
import { sportPage } from '@/data/campusPages';
import { lifeMenu } from '@/data/asideMenus';
import { resolveImages } from '@/lib/images';
import { CampusShell } from '@/components/campus/CampusShell';
import { PhotoStack } from '@/components/campus/Gallery';
import styles from '@/components/campus/campus.module.css';

export const metadata: Metadata = {
  title: sportPage.title,
  description: 'Спорт в академическом лицее имени И.М. Губкина в Ташкенте.',
  alternates: { canonical: '/campus/sport' }
};

export default function SportPage() {
  return (
    <CampusShell
      title={sportPage.title}
      crumbs={[{ label: 'Жизнь в лицее' }, { label: sportPage.title }]}
      menu={lifeMenu}
      activeHref="/campus/sport"
    >
      <div className={`${styles.block} ${styles.content}`}>
        <p>{sportPage.intro}</p>
        <p>{sportPage.listTitle}</p>
        <p>
          {sportPage.items.map((item) => (
            <span key={item.text}>
              <strong>{item.name}</strong> — {item.text}
              <br />
            </span>
          ))}
        </p>
        <PhotoStack photos={resolveImages([...sportPage.photos])} />
      </div>
    </CampusShell>
  );
}
