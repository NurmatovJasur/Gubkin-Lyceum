'use client';

import { useDict } from '@/components/i18n/LocaleProvider';
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import type { ResolvedImage } from '@/types';
import styles from '@/components/sections/PhotoGallery.module.css';

type PhotoLightboxProps = {
  photos: ResolvedImage[];
  /** С какого кадра открыть. */
  startIndex: number;
  onClose: () => void;
};

/** Кадр через оптимизатор next/image: нужен «живой» размер, а не `fill`. */
const largeSrc = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1920&q=82`;

const stop = (event: MouseEvent) => event.stopPropagation();

/**
 * Полноэкранный просмотр фотографий — клон StudentWorksSlider с proweb.uz:
 * кадры лежат стопкой и переключаются без анимации, клик по фону или
 * крестику закрывает окно.
 *
 * Сверх оригинала — только клавиатура: Esc, стрелки, удержание фокуса
 * внутри окна и возврат фокуса после закрытия.
 */
export function PhotoLightbox({ photos, startIndex, onClose }: PhotoLightboxProps) {
  const { a11y } = useDict();
  const [index, setIndex] = useState(startIndex);
  const dialog = useRef<HTMLDivElement>(null);
  const total = photos.length;

  const showPrev = () => setIndex((current) => (current - 1 + total) % total);
  const showNext = () => setIndex((current) => (current + 1) % total);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    dialog.current?.focus({ preventScroll: true });
    return () => opener?.focus({ preventScroll: true });
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') onClose();
    if (event.key === 'ArrowLeft') showPrev();
    if (event.key === 'ArrowRight') showNext();
    if (event.key !== 'Tab') return;

    // Кнопки скрытых кадров фокус не получают — берём только видимые.
    const buttons = Array.from(dialog.current?.querySelectorAll('button') ?? []).filter(
      (button) => getComputedStyle(button).visibility !== 'hidden'
    );
    const position = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.shiftKey ? -1 : 1;
    const from = position === -1 && event.shiftKey ? 0 : position;
    event.preventDefault();
    buttons[(from + step + buttons.length) % buttons.length]?.focus();
  };

  const caption = photos[index]?.caption;

  return createPortal(
    <div
      ref={dialog}
      className={styles.slider}
      role="dialog"
      aria-modal="true"
      aria-label={a11y.viewer}
      tabIndex={-1}
      onClick={onClose}
      onKeyDown={onKeyDown}
    >
      <div className={styles.sliderContent}>
        <div className={styles.list}>
          {photos.map((photo, position) => (
            <div
              key={photo.src}
              className={
                position === index ? `${styles.slide} ${styles.slideActive}` : styles.slide
              }
              onClick={stop}
            >
              <button type="button" className={styles.close} onClick={onClose} aria-label={a11y.close}>
                <svg viewBox="0 0 45 45" fill="none" aria-hidden="true">
                  <circle cx="22.5" cy="22.5" r="22.5" fill="#D9D9D9" />
                  <path d="M15 14L29.5 31.5" stroke="black" strokeWidth="2" strokeLinecap="round" />
                  <path d="M29.5 14L15 31.5" stroke="black" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={largeSrc(photo.src)}
                alt={photo.alt}
                className={styles.slideImg}
                draggable={false}
              />
              <p className={styles.count}>
                {index + 1} / {total}
              </p>
            </div>
          ))}
        </div>

        {caption ? (
          <div className={styles.bar} onClick={stop}>
            <p className={styles.barName} aria-live="polite">
              {caption}
            </p>
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.prev}
                onClick={showPrev}
                aria-label={a11y.previous}
              >
                <svg width="12" height="19" viewBox="0 0 12 19" fill="none" aria-hidden="true">
                  <path
                    d="M10.1914 1L2.20408 9.5L10.1914 18"
                    stroke="#F6F9FF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className={styles.next}
                onClick={showNext}
                aria-label={a11y.next}
              >
                <svg width="11" height="19" viewBox="0 0 11 19" fill="none" aria-hidden="true">
                  <path
                    d="M1.08984 1L9.07717 9.5L1.08984 18"
                    stroke="#F6F9FF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>,
    document.body
  );
}
