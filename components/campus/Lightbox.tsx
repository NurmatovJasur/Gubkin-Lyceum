'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, LayoutGrid, Pause, Play, X, ZoomIn } from 'lucide-react';
import { useDict } from '@/components/i18n/LocaleProvider';
import { fmt } from '@/lib/i18n/format';
import type { ResolvedImage } from '@/types';
import styles from './Lightbox.module.css';

/** Fancybox: `slideShow.speed`. */
const SLIDE_TIME = 3000;
/** Минимальная длина свайпа, px. */
const SWIPE = 50;

const sized = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=82`;

type LightboxProps = {
  photos: ResolvedImage[];
  startIndex: number;
  onClose: () => void;
};

export function Lightbox({ photos, startIndex, onClose }: LightboxProps) {
  const dict = useDict();
  const a11y = dict.a11y;
  const [index, setIndex] = useState(startIndex);
  const [zoomed, setZoomed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [thumbs, setThumbs] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const swiped = useRef(false);
  const total = photos.length;

  const show = useCallback(
    (next: number) => {
      setZoomed(false);
      setIndex((next + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.current?.focus({ preventScroll: true });

    return () => {
      document.documentElement.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => show(index + 1), SLIDE_TIME);
    return () => window.clearTimeout(timer);
  }, [playing, index, show]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') onClose();
    if (event.key === 'ArrowLeft' && total > 1) show(index - 1);
    if (event.key === 'ArrowRight' && total > 1) show(index + 1);
    if (event.key !== 'Tab') return;

    /* Фокус не выходит из окна. */
    const buttons = Array.from(dialog.current?.querySelectorAll('button') ?? []);
    const position = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.shiftKey ? -1 : 1;
    const from = position === -1 && event.shiftKey ? 0 : position;
    event.preventDefault();
    buttons[(from + step + buttons.length) % buttons.length]?.focus();
  };

  const onPointerDown = (event: ReactPointerEvent) => {
    swipe.current = event.clientX;
    swiped.current = false;
  };

  const onPointerUp = (event: ReactPointerEvent) => {
    if (swipe.current === null) return;
    const dx = event.clientX - swipe.current;
    swipe.current = null;
    if (zoomed || total < 2 || Math.abs(dx) < SWIPE) return;
    swiped.current = true;
    show(index + (dx < 0 ? 1 : -1));
  };

  const photo = photos[index];

  return createPortal(
    <div
      ref={dialog}
      className={thumbs ? `${styles.root} ${styles.withThumbs}` : styles.root}
      role="dialog"
      aria-modal="true"
      aria-label={a11y.viewer}
      tabIndex={-1}
      onKeyDown={onKeyDown}
    >
      <div className={styles.backdrop} />

      <div
        className={styles.stage}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onClick={(event) => {
          if (event.target === event.currentTarget && !swiped.current) onClose();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={photo.src}
          src={sized(photo.src, 1920)}
          alt={photo.alt}
          className={styles.image}
          data-zoomed={zoomed}
          draggable={false}
          onClick={() => {
            if (!swiped.current) setZoomed((value) => !value);
          }}
        />
      </div>

      {playing ? <div key={index} className={styles.progress} /> : null}

      <div className={styles.counter} aria-live="polite">
        {index + 1} / {total}
      </div>

      {thumbs ? (
        <div className={styles.thumbs}>
          {photos.map((item, at) => (
            <button
              key={item.src}
              type="button"
              className={styles.thumb}
              aria-current={at === index || undefined}
              aria-label={fmt(a11y.photoNumber, { n: at + 1 })}
              onClick={() => show(at)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sized(item.src, 240)} alt="" />
            </button>
          ))}
        </div>
      ) : null}

      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.button}
          aria-label={a11y.zoom}
          aria-pressed={zoomed}
          onClick={() => setZoomed((value) => !value)}
        >
          <ZoomIn aria-hidden="true" />
        </button>
        {total > 1 ? (
          <>
            <button
              type="button"
              className={styles.button}
              aria-label={playing ? a11y.slideshowStop : a11y.slideshowStart}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
            <button
              type="button"
              className={styles.button}
              aria-label={a11y.thumbnails}
              aria-pressed={thumbs}
              onClick={() => setThumbs((value) => !value)}
            >
              <LayoutGrid aria-hidden="true" />
            </button>
          </>
        ) : null}
        <button type="button" className={styles.button} aria-label={a11y.close} onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      </div>

      {total > 1 ? (
        <>
          <button
            type="button"
            className={`${styles.button} ${styles.arrow} ${styles.prev}`}
            aria-label={a11y.previous}
            onClick={() => show(index - 1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.arrow} ${styles.next}`}
            aria-label={a11y.next}
            onClick={() => show(index + 1)}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </>
      ) : null}
    </div>,
    document.body
  );
}
