'use client';

import { cloneElement, useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactElement } from 'react';
import { useDict } from '@/components/i18n/LocaleProvider';
import { fmt } from '@/lib/i18n/format';
import styles from './campus.module.css';

/**
 * `.news-carousel` оригинала — настройки сняты с живого Owl Carousel:
 *   items 4, margin 16, loop, autoplay (4000ms), smartSpeed 800,
 *   nav false, dots true, responsive: 0 → 2, 768 → 3, 1200 → 4.
 *
 * Отличие: если все кадры помещаются сразу, лента стоит на месте, а не
 * показывает копии одних и тех же фото, как это делает Owl в режиме loop.
 */
const AUTOPLAY = 4000;
const SPEED = 800;

const perViewFor = (width: number) => (width >= 1200 ? 4 : width >= 768 ? 3 : 2);

export function PhotoCarousel({ slides }: { slides: ReactElement[] }) {
  const dict = useDict();
  const [perView, setPerView] = useState(4);
  /* Может на мгновение выйти за [0, count): после перехода возвращается. */
  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);
  const [drag, setDrag] = useState(0);
  const dragRef = useRef<{ id: number; x: number } | null>(null);
  const movedRef = useRef(false);
  const timers = useRef<number[]>([]);

  const count = slides.length;
  const loop = count > perView;
  const position = loop ? index : 0;
  const pages = loop ? Math.ceil(count / perView) : 0;
  const real = ((position % count) + count) % count;
  const activePage = Math.min(Math.floor(real / perView), pages - 1);

  useEffect(() => {
    const sync = () => {
      setPerView(perViewFor(window.innerWidth));
      setIndex(0);
    };
    sync();

    const queries = [window.matchMedia('(min-width: 768px)'), window.matchMedia('(min-width: 1200px)')];
    queries.forEach((query) => query.addEventListener('change', sync));
    return () => queries.forEach((query) => query.removeEventListener('change', sync));
  }, []);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  /* Дошли до копий — мгновенно переставляем ленту на настоящий кадр. */
  useEffect(() => {
    if (!loop || (index >= 0 && index < count)) return;
    const timer = window.setTimeout(() => {
      setInstant(true);
      setIndex(((index % count) + count) % count);
      timers.current.push(window.setTimeout(() => setInstant(false), 50));
    }, SPEED);
    return () => window.clearTimeout(timer);
  }, [index, count, loop]);

  const step = useCallback(
    (by: number) => setIndex((value) => Math.max(-1, Math.min(value + by, count))),
    [count]
  );

  useEffect(() => {
    if (!loop) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !dragRef.current) step(1);
    }, AUTOPLAY);
    return () => window.clearInterval(timer);
  }, [loop, step]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!loop || (event.pointerType === 'mouse' && event.button !== 0)) return;
    dragRef.current = { id: event.pointerId, x: event.clientX };
    movedRef.current = false;
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.id !== event.pointerId) return;

    const dx = event.clientX - state.x;
    if (!movedRef.current) {
      if (Math.abs(dx) <= 3) return;
      movedRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setInstant(true);
    setDrag(dx);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    dragRef.current = null;
    setDrag(0);
    setInstant(false);
    if (movedRef.current && Math.abs(dx) > 30) step(dx < 0 ? 1 : -1);
  };

  const copy = (slide: ReactElement, key: string) => cloneElement(slide, { key });
  const track = loop
    ? [
        ...slides.slice(-perView).map((slide, at) => copy(slide, `before-${at}`)),
        ...slides.map((slide, at) => copy(slide, `slide-${at}`)),
        ...slides.slice(0, perView).map((slide, at) => copy(slide, `after-${at}`))
      ]
    : slides.map((slide, at) => copy(slide, `slide-${at}`));
  const offset = loop ? position + perView : 0;

  return (
    <div className={styles.slider} style={{ '--per-view': perView } as CSSProperties}>
      <div
        className={styles.sliderViewport}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          /* После протяжки клик не должен открывать фото. */
          if (movedRef.current) {
            event.preventDefault();
            event.stopPropagation();
            movedRef.current = false;
          }
        }}
      >
        <div
          className={styles.sliderTrack}
          data-instant={instant || undefined}
          style={{
            /* Готовое значение, а не var(): иначе Chrome не перезапускает переход. */
            transform: `translate3d(calc((100% + 16px) / ${perView} * ${-offset} + ${drag}px), 0, 0)`
          }}
        >
          {track.map((slide, at) => (
            <div
              key={slide.key}
              className={styles.sliderSlide}
              inert={loop && (at < offset || at >= offset + perView)}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {pages > 1 ? (
        <div className={styles.dots}>
          {Array.from({ length: pages }, (_, page) => (
            <button
              key={page}
              type="button"
              className={styles.dot}
              aria-label={fmt(dict.a11y.photoPage, { n: page + 1 })}
              aria-current={page === activePage || undefined}
              onClick={() => setIndex(page * perView)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
