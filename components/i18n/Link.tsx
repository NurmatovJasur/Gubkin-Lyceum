'use client';

import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { localizePath } from '@/lib/i18n/config';
import { useLocale } from './LocaleProvider';

type Props = ComponentProps<typeof NextLink>;

/**
 * Ссылка на страницу сайта с учётом языка: на узбекской версии
 * `/about` превращается в `/uz/about`. Внешние ссылки и якоря не меняются.
 */
export function Link({ href, ...props }: Props) {
  const locale = useLocale();
  const target = typeof href === 'string' ? localizePath(href, locale) : href;
  return <NextLink href={target} {...props} />;
}
