'use client';

import { useRef, type ElementType, type ReactNode } from 'react';
import type { PolymorphicTag } from '@/types';
import {
  gsap,
  useIsomorphicLayoutEffect,
  isMobile,
  revealInBatches,
  watchLayout
} from '@/lib/gsap';

type RevealProps = {
  children: ReactNode;
  /** HTML-тег обёртки: чтобы не ломать семантику списков и секций. */
  as?: ElementType;
  className?: string;
  /** Задержка появления, мс. */
  delay?: number;
  /** Появление дочерних элементов по очереди (stagger), сек. */
  stagger?: number;
  /** Селектор дочерних элементов для stagger. По умолчанию — прямые дети. */
  childSelector?: string;
  /** Смещение снизу, px. */
  y?: number;
};

/**
 * Спокойное появление блока при скролле.
 *
 * Заменяет прежний IntersectionObserver: та же сдержанная анимация,
 * но на ScrollTrigger — с общим таймлайном и корректным cleanup.
 * Стартовое `opacity: 0` задано в CSS (`[data-reveal]`), поэтому вспышки
 * контента до инициализации GSAP не происходит.
 */
export function Reveal({
  children,
  as = 'div',
  className,
  delay = 0,
  stagger,
  childSelector,
  y = 18
}: RevealProps) {
  const root = useRef<HTMLDivElement>(null);
  const Tag = as as PolymorphicTag<HTMLDivElement>;

  useIsomorphicLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    const mobile = isMobile();
    /* На телефоне сдвиг крупнее: 18px на маленьком экране почти не видны. */
    const shift = mobile ? Math.max(y, 32) : y;

    const context = gsap.context(() => {
      const targets = stagger
        ? gsap.utils.toArray<HTMLElement>(childSelector ?? ':scope > *', element)
        : [element];

      if (!targets.length) {
        gsap.set(element, { opacity: 1 });
        return;
      }

      // При stagger анимируются дети — саму обёртку показываем сразу.
      if (stagger) gsap.set(element, { opacity: 1 });

      if (mobile && stagger) {
        revealInBatches(
          targets,
          { opacity: 0, y: shift },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          delay / 1000
        );
        return;
      }

      gsap.fromTo(
        targets,
        { opacity: 0, y: shift },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: delay / 1000,
          stagger: stagger ?? 0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: mobile ? 'top 90%' : 'top 88%',
            once: true
          }
        }
      );
    }, root);

    const unwatch = mobile ? watchLayout() : undefined;

    return () => {
      unwatch?.();
      context.revert();
    };
  }, [delay, stagger, childSelector, y]);

  return (
    <Tag ref={root} data-reveal className={className}>
      {children}
    </Tag>
  );
}
