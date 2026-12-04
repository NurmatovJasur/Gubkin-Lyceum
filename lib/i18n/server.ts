import { lang } from 'next/root-params';
import { defaultLocale, isLocale, type Locale } from './config';
import { dictionaries, type Dictionary } from './dictionaries';

/**
 * Язык текущей страницы для серверных компонентов — без передачи пропсов.
 * Для routes вне `[lang]` (sitemap, robots) язык передаётся явно.
 */
export async function getLocale(): Promise<Locale> {
  try {
    const value = await lang();
    return isLocale(value) ? value : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

export async function getDict(locale?: Locale): Promise<Dictionary> {
  return dictionaries[locale ?? (await getLocale())];
}

/** Язык и словарь сразу — для generateMetadata и страниц. */
export async function getI18n(): Promise<{ locale: Locale; dict: Dictionary }> {
  const locale = await getLocale();
  return { locale, dict: dictionaries[locale] };
}
