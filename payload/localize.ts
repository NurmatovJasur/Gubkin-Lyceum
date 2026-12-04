import type { CollectionConfig, Field, GlobalConfig } from 'payload';

/**
 * Языки админки: русский и узбекский.
 *
 * Все текстовые поля (заголовки, описания, абзацы, редактор статьи) становятся
 * «двуязычными»: в админке появляется переключатель языка, и тот же материал
 * заполняется на русском и на узбекском. Если узбекский вариант не заполнен,
 * на сайте показывается русский.
 *
 * Не переводятся: адреса страниц, телефон, e-mail, ссылки, номера, значки
 * и выбор из списка — они одинаковы для обоих языков.
 */
const SAME_IN_ALL_LANGUAGES = new Set([
  'slug',
  'key',
  'phone',
  'email',
  'mapQuery',
  'telegramHref',
  'telegramLabel',
  'instagramHref',
  'instagramLabel',
  'href',
  'number',
  'count',
  'icon',
  'cabinet',
  'time',
  'students',
  'groupSize'
]);

const TRANSLATABLE = new Set(['text', 'textarea', 'richText']);

export function localizeFields(fields: Field[]): Field[] {
  return fields.map((field) => {
    if (field.type === 'tabs') {
      return { ...field, tabs: field.tabs.map((tab) => ({ ...tab, fields: localizeFields(tab.fields) })) };
    }
    if ('fields' in field && Array.isArray(field.fields)) {
      return { ...field, fields: localizeFields(field.fields) } as Field;
    }
    if (TRANSLATABLE.has(field.type) && 'name' in field && !SAME_IN_ALL_LANGUAGES.has(field.name)) {
      return { ...field, localized: true } as Field;
    }
    return field;
  });
}

/** Пользователям (сотрудникам) переводы не нужны. */
export const localizeCollection = (collection: CollectionConfig): CollectionConfig =>
  collection.slug === 'users' ? collection : { ...collection, fields: localizeFields(collection.fields) };

export const localizeGlobal = (global: GlobalConfig): GlobalConfig => ({
  ...global,
  fields: localizeFields(global.fields)
});
