import type { Metadata } from 'next';
import { site } from '@/site.config';

/**
 * Единая сборка метаданных страницы.
 *
 * Зачем отдельная функция: в Next.js `openGraph` дочерней страницы целиком
 * заменяет `openGraph` из layout, и без повтора теряются картинка, язык и
 * название сайта — ссылка в Telegram превращается в голый текст. Здесь всё
 * это подставляется каждый раз, а страница задаёт только то, что у неё своё.
 */

/** Картинка для превью ссылки: главное фото лицея. */
export const ogImage = {
  url: '/images/hero.jpg',
  alt: 'Академический лицей при филиале РГУ нефти и газа имени И.М. Губкина в Ташкенте'
};

type PageMeta = {
  /** Заголовок без хвоста — «| Академический лицей Губкина» добавит шаблон. */
  title: string;
  description: string;
  /** Путь страницы: `/about`. Из него строятся canonical и og:url. */
  path: string;
  /** Тип в Open Graph. */
  type?: 'website' | 'article' | 'profile';
  /** Другая каноническая страница (например, у дублей материалов). */
  canonical?: string;
  /** Заголовок целиком, без хвоста шаблона: для главной. */
  absoluteTitle?: boolean;
  /** Не показывать страницу в поиске. */
  noindex?: boolean;
  /** Ключевые слова именно этой страницы — добавятся к общим. */
  keywords?: string[];
  /** ISO-дата публикации — для статей. */
  publishedTime?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  canonical,
  absoluteTitle,
  noindex,
  keywords,
  publishedTime
}: PageMeta): Metadata {
  const url = canonical ?? path;
  const shareTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords, ...site.seo.keywords] : undefined,
    alternates: { canonical: url },
    openGraph: {
      type,
      siteName: site.name,
      locale: site.seo.locale,
      title: shareTitle,
      description,
      url,
      images: [ogImage],
      ...(publishedTime ? { publishedTime } : {})
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
      images: [ogImage.url]
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {})
  };
}

/** Обрезка описания до длины сниппета без разрыва слова. */
export function snippet(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length).replace(/[\s,;:—-]+$/, '')}…`;
}
