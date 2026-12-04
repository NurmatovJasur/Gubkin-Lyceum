'use client';

import { useDict } from '@/components/i18n/LocaleProvider';
import { fmt } from '@/lib/i18n/format';
import { useEffect, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import type { ResolvedImage } from '@/types';
import { PhotoLightbox } from '@/components/ui/PhotoLightbox';
import styles from './PhotoGallery.module.css';

/** Тайминги оригинала: пауза между сменами и время на затухание, мс. */
const HOLD_MS = 6000;
const SWAP_MS = 1500;
/**
 * Кадров на экране. На телефоне тоже пять: мобильная сетка высотой 935px
 * рассчитана на пять плиток по 175px.
 */
const PER_PAGE = 5;

/** Делит кадры на экраны; неполный последний добирается из начала списка. */
function toPages(photos: ResolvedImage[], size: number): ResolvedImage[][] {
  const pages: ResolvedImage[][] = [];
  for (let start = 0; start < photos.length; start += size) {
    const page = photos.slice(start, start + size);
    pages.push(page.concat(photos.slice(0, size - page.length)));
  }
  return pages;
}

/**
 * «Лицей в кадре» — фотогалерея на странице «О лицее», клон секции
 * «Фотогалерея» с proweb.uz/ru/courses/ai.
 *
 * Сетка из пяти кадров раз в несколько секунд плавно сменяется следующей
 * порцией. Клик по кадру или по кнопке открывает полноэкранный просмотр,
 * на это время смена останавливается.
 *
 * Фотографии приходят уже разрешёнными со страницы (resolveImages —
 * серверный модуль); заглушки в галерею не попадают.
 */
export function PhotoGallery({
  images,
  intro: flightGalleryIntro
}: {
  images: ResolvedImage[];
  intro: { heading: string; text: string };
}) {
  const { a11y, sections } = useDict();
  const photos = images.filter((image) => !image.isPlaceholder);

  // Подпись кнопки, как в оригинале, следит за шириной окна.
  const [wide, setWide] = useState(true);
  const [page, setPage] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [opened, setOpened] = useState<number | null>(null);

  const pages = toPages(photos, PER_PAGE);
  const pageCount = pages.length;

  useEffect(() => {
    const onResize = () => setWide(window.innerWidth > 1024);
    // Ширину окна узнаём только в браузере, уже после гидратации.
    const frame = window.requestAnimationFrame(onResize);
    window.addEventListener('resize', onResize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (leaving || opened !== null || pageCount < 2) return;
    // Тем, кто отключил анимации, кадры сами не меняются.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setTimeout(() => setLeaving(true), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [leaving, opened, page, pageCount]);

  useEffect(() => {
    if (!leaving) return;

    const timer = window.setTimeout(() => {
      setPage((current) => (current + 1) % pageCount);
      setLeaving(false);
    }, SWAP_MS);
    return () => window.clearTimeout(timer);
  }, [leaving, pageCount]);

  if (photos.length === 0) return null;

  const open = (photo: ResolvedImage) => setOpened(photos.indexOf(photo));

  const onItemKeyDown = (event: KeyboardEvent, photo: ResolvedImage) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    open(photo);
  };

  return (
    <section id="photos" aria-labelledby="photos-title" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 id="photos-title" className={styles.title}>
            {flightGalleryIntro.heading}
          </h2>

          <div className={styles.box}>
            {pages[page]?.map((photo, position) => (
              <div
                key={`${photo.src}-${position}`}
                className={`${styles.item} ${leaving ? styles.leave : styles.enter}`}
                role="button"
                tabIndex={0}
                aria-label={fmt(a11y.openPhoto, { alt: photo.alt })}
                onClick={() => open(photo)}
                onKeyDown={(event) => onItemKeyDown(event, photo)}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={1280}
                  height={850}
                  sizes={
                    position === 1
                      ? '(max-width: 768px) 90vw, (max-width: 1375px) 66vw, 850px'
                      : '(max-width: 768px) 90vw, (max-width: 1375px) 33vw, 420px'
                  }
                  quality={82}
                  loading="lazy"
                  draggable={false}
                  className={styles.itemImg}
                />
              </div>
            ))}
          </div>

          <button type="button" className={styles.button} onClick={() => setOpened(0)}>
            {wide ? sections.gallery.all : sections.gallery.allShort}
          </button>
        </div>
      </div>

      {opened !== null ? (
        <PhotoLightbox photos={photos} startIndex={opened} onClose={() => setOpened(null)} />
      ) : null}
    </section>
  );
}
