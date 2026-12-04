import { notFound } from 'next/navigation';

/**
 * Любой неизвестный адрес внутри языка (`/uz/xyz`, а для русского — `/xyz`)
 * показывает страницу 404 в оформлении сайта, а не стандартную заглушку Next.js.
 */
export default function UnknownPage() {
  notFound();
}
