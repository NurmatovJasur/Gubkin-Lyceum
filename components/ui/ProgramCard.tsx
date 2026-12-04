import { Link } from '@/components/i18n/Link';
import type { Direction } from '@/types';
import { resolveImage } from '@/lib/images';
import { getDict } from '@/lib/i18n/server';
import { Media } from '@/components/ui/Media';
import { ProgramIcon } from '@/components/ui/ProgramIcon';
import styles from '@/components/sections/Programs.module.css';

/**
 * Карточка направления — единственная реализация на весь сайт: фотография,
 * название с иконкой, разделитель и «Подробнее».
 *
 * Размер задаёт родитель: на главной — ряд `.row` секции Programs, на
 * странице «Направления» — сетка с классом `.large`.
 */
export async function ProgramCard({
  direction,
  sizes = '(max-width: 767px) 100vw, 410px'
}: {
  direction: Direction;
  sizes?: string;
}) {
  const [image, dict] = await Promise.all([resolveImage(direction.image), getDict()]);

  return (
    <Link href={`/directions/${direction.slug}`} className={styles.card}>
      <div className={styles.cardImage}>
        <Media image={image} sizes={sizes} />
      </div>

      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>{direction.title}</h3>
        <div className={styles.cardIcon}>
          <ProgramIcon id={direction.id} />
        </div>
      </div>

      <div className={styles.cardDivider} />

      <span className={styles.cardLink}>
        {dict.common.details}
        <i className={`${styles.icon} ${styles.iconArrowRight}`} aria-hidden="true" />
      </span>
    </Link>
  );
}
