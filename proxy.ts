import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_PATH } from './admin.config';

/**
 * Языки в адресе сайта.
 *
 *   /about      — русская версия (без приставки, внутри сайта это /ru/about);
 *   /uz/about   — узбекская версия.
 *
 * Страницы лежат в `app/(site)/[lang]/…`, поэтому для русских адресов
 * мы тихо подставляем `/ru` (rewrite — адрес в браузере не меняется).
 * Старый вид `/ru/about` переводим на `/about`, чтобы у страницы был один адрес.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Админка и её API живут вне языков.
  if (pathname === ADMIN_PATH || pathname.startsWith(`${ADMIN_PATH}/`)) return NextResponse.next();

  if (pathname === '/uz' || pathname.startsWith('/uz/')) return NextResponse.next();

  if (pathname === '/ru' || pathname.startsWith('/ru/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/ru${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Не трогаем API, служебные файлы Next и любые файлы с расширением (фото, шрифты, robots.txt, sitemap.xml).
  matcher: ['/((?!api|_next|.*\\..*).*)']
};
