import type { Metadata } from 'next';
import { localizePath, locales, ogLocale, type Locale } from '@/lib/i18n/config';
import { dictionaries } from '@/lib/i18n/dictionaries';

/**
 * Единая сборка метаданных страницы.
 *
 * Зачем отдельная функция: в Next.js `openGraph` дочерней страницы целиком
 * заменяет `openGraph` из layout, и без повтора теряются картинка, язык и
 * название сайта — ссылка в Telegram превращается в голый текст. Здесь всё
 * это подставляется каждый раз, а страница задаёт только то, что у неё своё.
 */

/** Картинка для превью ссылки (1200×630): главное фото лицея. */
export const ogImage = {
  url: '/images/og.jpg',
  width: 1200,
  height: 630,
  alt: 'Академический лицей при филиале РГУ нефти и газа имени И.М. Губкина в Ташкенте'
};

type PageMeta = {
  /** Заголовок без хвоста — «| Академический лицей Губкина» добавит шаблон. */
  title: string;
  description: string;
  /** Путь страницы: `/about`. Из него строятся canonical и og:url. */
  path: string;
  /** Язык страницы. */
  locale: Locale;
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

/**
 * Канонический адрес страницы и ссылки на её языковые версии (hreflang):
 * поисковики показывают узбекам узбекскую версию, русскоязычным — русскую.
 */
export function alternatesFor(path: string, locale: Locale, canonical?: string): Metadata['alternates'] {
  const base = canonical ?? path;
  return {
    canonical: localizePath(base, locale),
    languages: {
      ru: localizePath(base, 'ru'),
      uz: localizePath(base, 'uz'),
      'x-default': localizePath(base, 'ru')
    }
  };
}

export function pageMetadata({
  title,
  description,
  path,
  locale,
  type = 'website',
  canonical,
  absoluteTitle,
  noindex,
  keywords,
  publishedTime
}: PageMeta): Metadata {
  const d = dictionaries[locale].site;
  const url = localizePath(canonical ?? path, locale);
  const shareTitle = absoluteTitle ? title : `${title} | ${d.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords, ...d.keywords] : undefined,
    alternates: alternatesFor(path, locale, canonical),
    openGraph: {
      type,
      siteName: d.name,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((item) => item !== locale).map((item) => ogLocale[item]),
      title: shareTitle,
      description,
      url,
      images: [{ ...ogImage, alt: d.ogAlt }],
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
