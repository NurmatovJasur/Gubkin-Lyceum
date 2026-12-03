import type { Field } from 'payload';

/**
 * Короткие конструкторы полей, чтобы схема админки читалась как список
 * «что редактирует человек», а не как набор настроек Payload.
 * Все подписи — по-русски и понятным языком.
 */

type Opts = { description?: string; required?: boolean; maxLength?: number };

export const textField = (name: string, label: string, o: Opts = {}): Field => ({
  name,
  label,
  type: 'text',
  required: o.required ?? false,
  maxLength: o.maxLength,
  admin: { description: o.description }
});

export const areaField = (name: string, label: string, o: Opts = {}): Field => ({
  name,
  label,
  type: 'textarea',
  required: o.required ?? false,
  maxLength: o.maxLength,
  admin: { description: o.description }
});

/** Фотография из библиотеки: можно выбрать готовую или загрузить новую. */
export const photoField = (name: string, label: string, o: Opts = {}): Field => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  required: o.required ?? false,
  admin: { description: o.description }
});

/** Список коротких строк. В базе — массив объектов, на сайте — string[]. */
export const listField = (
  name: string,
  label: string,
  o: { item?: string; description?: string; area?: boolean; min?: number; max?: number } = {}
): Field => ({
  name,
  label,
  type: 'array',
  minRows: o.min,
  maxRows: o.max,
  labels: { singular: o.item ?? 'Пункт', plural: 'Пункты' },
  admin: { description: o.description, initCollapsed: false },
  fields: [
    o.area
      ? { name: 'text', label: o.item ?? 'Текст', type: 'textarea', required: true }
      : { name: 'text', label: o.item ?? 'Текст', type: 'text', required: true }
  ]
});

/** Абзацы текста. */
export const paragraphsField = (name: string, label: string, description?: string): Field =>
  listField(name, label, { item: 'Абзац', area: true, description });

/** Достаёт строки из массива `{ text }[]`. */
export const strings = (value: unknown): string[] =>
  Array.isArray(value)
    ? value
        .map((item) => (item as { text?: string } | null)?.text)
        .filter((text): text is string => typeof text === 'string' && text.length > 0)
    : [];

/** Строки → массив `{ text }[]` для записи в базу. */
export const toItems = (values: readonly string[]) => values.map((text) => ({ text }));
