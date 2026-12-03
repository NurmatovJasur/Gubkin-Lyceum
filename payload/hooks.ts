import { revalidatePath } from 'next/cache';
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  FieldHook,
  GlobalAfterChangeHook
} from 'payload';
import { slugify } from '../lib/slug';

/**
 * После любой правки обновляем весь сайт: страницы пересоберутся при
 * следующем заходе, и изменения появятся сразу, без переразвёртывания.
 *
 * Вне Next.js (скрипт начального наполнения) `revalidatePath` недоступен —
 * это не ошибка, поэтому просто пропускаем.
 */
const refreshSite = () => {
  try {
    revalidatePath('/', 'layout');
  } catch {
    /* скрипт вне Next.js */
  }
};

export const afterChangeRefresh: CollectionAfterChangeHook = ({ doc }) => {
  refreshSite();
  return doc;
};

export const afterDeleteRefresh: CollectionAfterDeleteHook = ({ doc }) => {
  refreshSite();
  return doc;
};

export const afterGlobalChangeRefresh: GlobalAfterChangeHook = ({ doc }) => {
  refreshSite();
  return doc;
};

/** Адрес страницы — из названия, если редактор его не задал. */
export const slugFrom =
  (source: string): FieldHook =>
  ({ value, data, originalDoc }) => {
    if (typeof value === 'string' && value.trim()) return slugify(value);
    const title = (data?.[source] ?? originalDoc?.[source]) as string | undefined;
    return title ? slugify(title) : value;
  };

export const contentHooks = {
  afterChange: [afterChangeRefresh],
  afterDelete: [afterDeleteRefresh]
};
