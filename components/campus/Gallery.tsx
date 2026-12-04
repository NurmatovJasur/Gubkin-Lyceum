'use client';

import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { ResolvedImage } from '@/types';
import { useDict } from '@/components/i18n/LocaleProvider';
import { fmt } from '@/lib/i18n/format';
import { Media } from '@/components/ui/Media';
import { Lightbox } from '@/components/campus/Lightbox';
import { PhotoCarousel } from '@/components/campus/PhotoCarousel';
import styles from './campus.module.css';

/** Фото без повторов и без заглушек — только то, что можно открыть крупно. */
const viewable = (photos: ResolvedImage[]) => [
  ...new Map(photos.filter((p) => !p.isPlaceholder).map((p) => [p.src, p])).values()
];

/** Состояние окна просмотра для общей группы кадров (`data-fancybox="gallery"`). */
function useLightbox(photos: ResolvedImage[]) {
  const list = viewable(photos);
  const [start, setStart] = useState<number | null>(null);

  const open = (photo: ResolvedImage) => {
    const at = list.findIndex((item) => item.src === photo.src);
    if (at !== -1) setStart(at);
  };

  const node =
    start === null ? null : (
      <Lightbox photos={list} startIndex={start} onClose={() => setStart(null)} />
    );

  return { open, node };
}

/** Миниатюра `.news-image`. Заглушку открывать нечем — это не кнопка. */
function Shot({ photo, onOpen }: { photo: ResolvedImage; onOpen: (photo: ResolvedImage) => void }) {
  const dict = useDict();
  const media = <Media image={photo} sizes="(max-width: 768px) 50vw, 300px" />;

  if (photo.isPlaceholder) {
    return (
      <div className={styles.shot} data-static="true">
        {media}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={styles.shot}
      aria-label={fmt(dict.a11y.openPhoto, { alt: photo.alt })}
      onClick={() => onOpen(photo)}
    >
      {media}
    </button>
  );
}

/** Сетка фото на странице помещения. */
export function PhotoGrid({ photos }: { photos: ResolvedImage[] }) {
  const lightbox = useLightbox(photos);

  return (
    <>
      <div className={styles.row}>
        {photos.map((photo) => (
          <div key={photo.src} className={styles.colShot}>
            <Shot photo={photo} onOpen={lightbox.open} />
          </div>
        ))}
      </div>
      {lightbox.node}
    </>
  );
}

/** Крупные кадры друг под другом — фотографии на странице спорта. */
export function PhotoStack({ photos }: { photos: ResolvedImage[] }) {
  const dict = useDict();
  const lightbox = useLightbox(photos);

  return (
    <>
      {photos.map((photo) =>
        photo.isPlaceholder ? (
          <div key={photo.src} className={styles.figure}>
            <Media image={photo} sizes="(max-width: 768px) 100vw, 1100px" />
          </div>
        ) : (
          <button
            key={photo.src}
            type="button"
            className={`${styles.shot} ${styles.figure}`}
            aria-label={fmt(dict.a11y.openPhoto, { alt: photo.alt })}
            onClick={() => lightbox.open(photo)}
          >
            <Media image={photo} sizes="(max-width: 768px) 100vw, 1100px" />
          </button>
        )
      )}
      {lightbox.node}
    </>
  );
}

/**
 * Разметка `.news-detail`: обложка, текст (children) и карусель под ним.
 * Все кадры листаются в одном окне просмотра.
 */
export function PhotoStory({
  cover,
  photos,
  children
}: {
  cover: ResolvedImage;
  photos: ResolvedImage[];
  children: ReactNode;
}) {
  const dict = useDict();
  const lightbox = useLightbox([cover, ...photos]);
  const background = (
    cover.isPlaceholder
      ? undefined
      : { backgroundImage: `url('/_next/image?url=${encodeURIComponent(cover.src)}&w=640&q=82')` }
  ) as CSSProperties | undefined;

  const coverMedia = <Media image={cover} sizes="(max-width: 768px) 100vw, 1400px" priority />;

  return (
    <>
      {cover.isPlaceholder ? (
        <div className={styles.cover} data-static="true">
          {coverMedia}
        </div>
      ) : (
        <button
          type="button"
          className={styles.cover}
          style={background}
          aria-label={fmt(dict.a11y.openPhoto, { alt: cover.alt })}
          onClick={() => lightbox.open(cover)}
        >
          {coverMedia}
        </button>
      )}

      {children}

      {photos.length > 0 ? (
        <PhotoCarousel
          slides={photos.map((photo) => (
            <Shot key={photo.src} photo={photo} onOpen={lightbox.open} />
          ))}
        />
      ) : null}

      {lightbox.node}
    </>
  );
}
