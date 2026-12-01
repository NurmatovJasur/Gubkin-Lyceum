'use client';

import { useLayoutEffect, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Единая точка входа в GSAP.
 *
 * Плагины регистрируются один раз и только в браузере — на сервере GSAP
 * не выполняется. Все анимации создаются внутри `gsap.context()` и
 * уничтожаются в cleanup, поэтому memory leaks и «залипшие» ScrollTrigger
 * при навигации App Router не появляются.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  /* На телефоне панель адреса меняет высоту окна прямо во время прокрутки —
     пересчёт порогов в этот момент сбивал бы появление блоков. */
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** На сервере useLayoutEffect предупреждает — подменяем на useEffect. */
export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** Пользователь попросил уменьшить движение. */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Точка, с которой включаются «тяжёлые» эффекты (parallax, magnetic). */
export const DESKTOP_QUERY = '(min-width: 900px)';

/** Телефоны: у них свои пороги и шаг появления блоков. */
export const MOBILE_QUERY = '(max-width: 766px)';

export const isMobile = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches;

/**
 * Появление списка на телефоне. В одну колонку список выше экрана, поэтому
 * общий триггер на контейнер отыгрывал бы нижние карточки за кадром. Здесь
 * у каждого элемента свой порог, а въехавшие одновременно идут по очереди.
 */
export const revealInBatches = (
  targets: Element[],
  from: gsap.TweenVars,
  to: gsap.TweenVars,
  delay = 0
) => {
  if (!targets.length) return;
  gsap.set(targets, from);

  ScrollTrigger.batch(targets, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { ...to, delay, stagger: 0.1, overwrite: true })
  });
};

/*
 * Пересчёт порогов, когда высота документа меняется.
 *
 * ScrollTrigger считает `start` только на refresh, а он по умолчанию
 * случается на `load` и `resize`. Картинки грузятся лениво и уже после
 * `load`, поэтому высота блоков выше секции меняется позже — и порог
 * устаревает: на «Партнёрах» он уезжал почти на 2500px, и цепочка не
 * стартовала вообще.
 *
 * Наблюдатель один на всех подписчиков: `ScrollTrigger.refresh()` глобальный.
 */
let layoutWatchers = 0;
let layoutObserver: ResizeObserver | null = null;
let layoutTimer: ReturnType<typeof setTimeout> | undefined;
let lastDocHeight = 0;

/** Подписка на изменение высоты документа. Возвращает функцию отписки. */
export const watchLayout = (): (() => void) => {
  layoutWatchers += 1;

  if (!layoutObserver) {
    lastDocHeight = document.documentElement.scrollHeight;
    layoutObserver = new ResizeObserver(() => {
      const height = document.documentElement.scrollHeight;
      if (height === lastDocHeight) return;
      lastDocHeight = height;
      clearTimeout(layoutTimer);
      layoutTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
    });

    layoutObserver.observe(document.documentElement);
  }

  return () => {
    layoutWatchers = Math.max(0, layoutWatchers - 1);
    if (layoutWatchers > 0 || !layoutObserver) return;

    clearTimeout(layoutTimer);
    layoutObserver.disconnect();
    layoutObserver = null;
  };
};

export { gsap, ScrollTrigger };
