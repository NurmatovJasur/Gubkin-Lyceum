import { getDict } from '@/lib/i18n/server';
import { getSiteContent } from '@/lib/cms';
import { AboutCardIcon, AboutCardBack } from '@/components/sections/AboutIcons';
import { AboutCounters } from '@/components/sections/AboutCounters';
import { cn } from '@/lib/utils';
import styles from './StatCards.module.css';

/**
 * Плитки «Лицей в цифрах» — единственная реализация на весь сайт.
 *
 * `compact` — колонка 2 × 2 в секции «О лицее» на главной.
 * `large` — крупный ряд на странице «О лицее».
 * Отличаются только размеры; цвета, иконки, шрифты и данные общие.
 *
 * Неподтверждённая цифра (value === null) выводится как «[УТОЧНИТЬ]».
 * [ЗАМЕНИТЬ НА ФАКТИЧЕСКИЕ ДАННЫЕ] — data/statistics.ts
 */
export async function StatCards({
  size = 'compact',
  className
}: {
  size?: 'compact' | 'large';
  className?: string;
}) {
  const [{ stats: aboutCards }, dict] = await Promise.all([getSiteContent(), getDict()]);

  return (
    <AboutCounters className={className}>
      <ul className={cn(styles.cards, size === 'large' ? styles.large : styles.compact)}>
        {aboutCards.map((card) => {
          const gradientId = `stat-card-${card.id}`;
          return (
            <li key={card.id} className={styles.card}>
              <div className={styles.icon}>
                <AboutCardIcon icon={card.icon} gradientId={gradientId} />
              </div>
              {card.value ? (
                <span className={styles.count}>
                  {card.approx ? <span className={styles.approx}>~</span> : null}
                  <span data-count={card.value}>{card.value}</span>
                </span>
              ) : (
                <span className={styles.count} data-pending="true">
                  {dict.common.pending}
                </span>
              )}
              <h3 className={styles.label}>{card.label}</h3>
              <div className={styles.back}>
                <AboutCardBack icon={card.icon} gradientId={gradientId} />
              </div>
            </li>
          );
        })}
      </ul>
    </AboutCounters>
  );
}
