/**
 * Языки сайта: русский (основной, без приставки в адресе) и узбекский (/uz).
 * Английского на сайте нет и не планируется.
 */
export const locales = ['ru', 'uz'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ru';

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (locales as readonly string[]).includes(value);

/** Подписи для переключателя языка. */
export const localeNames: Record<Locale, { short: string; label: string }> = {
  ru: { short: 'RU', label: 'Русский' },
  uz: { short: 'UZ', label: 'Oʻzbekcha' }
};

/** Значения для <html lang> и Open Graph. */
export const htmlLang: Record<Locale, string> = { ru: 'ru', uz: 'uz' };
export const ogLocale: Record<Locale, string> = { ru: 'ru_RU', uz: 'uz_UZ' };

/** Внешний адрес или якорь менять не нужно. */
const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//');

/**
 * Адрес страницы на нужном языке: `/about` → `/uz/about`.
 * Русский остаётся без приставки. Якоря (`#faq`) и внешние ссылки не трогаем.
 */
export function localizePath(href: string, locale: Locale): string {
  if (!isInternal(href)) return href;
  const { path } = splitLocale(href);
  if (locale === defaultLocale) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/** Разбор адреса: какой язык в нём указан и какой путь остался. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const match = pathname.match(/^\/(ru|uz)(?=[/?#]|$)/);
  if (!match) return { locale: defaultLocale, path: pathname || '/' };
  const rest = pathname.slice(match[0].length);
  const path = rest === '' ? '/' : rest.startsWith('/') ? rest : `/${rest}`;
  return { locale: match[1] as Locale, path };
}
