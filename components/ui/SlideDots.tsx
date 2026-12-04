'use client';

import { useDict } from '@/components/i18n/LocaleProvider';
import { fmt } from '@/lib/i18n/format';
import { cn } from '@/lib/utils';

type SlideDotsProps = {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  /** Существительное для aria-label: «Фотография 2 из 6», «Раздел 2 из 5». */
  item?: string;
  /** 'pill' — активная точка вытягивается в полоску (макет «Жизнь в лицее»). */
  variant?: 'dot' | 'pill';
  className?: string;
};

/**
 * Точки-индикатор под каруселью, как в Instagram: сколько всего фото и на
 * каком ты сейчас. Активная точка — синяя и чуть крупнее. Каждая точка —
 * кнопка с увеличенной зоной нажатия для пальца.
 */
export function SlideDots({
  count,
  active,
  onSelect,
  item,
  variant = 'dot',
  className
}: SlideDotsProps) {
  const dict = useDict();
  const noun = item ?? dict.a11y.photoItem;
  return (
    <div className={cn('flex items-center justify-center', className)}>
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-label={fmt(dict.a11y.itemOf, { item: noun, n: index + 1, total: count })}
          aria-current={index === active}
          onClick={() => onSelect(index)}
          className="flex h-6 min-w-6 items-center justify-center px-[3px]"
        >
          <span
            aria-hidden="true"
            className={cn(
              'block rounded-full transition-all duration-300 ease-brand',
              index === active
                ? variant === 'pill'
                  ? 'h-[6px] w-[22px] bg-navy'
                  : 'size-[7px] bg-blue'
                : 'size-[6px] bg-line-strong'
            )}
          />
        </button>
      ))}
    </div>
  );
}
