import type { CollectionConfig } from 'payload';
import { editorAccess } from '../access';
import { contentHooks, slugFrom } from '../hooks';
import { articleEditor } from '../editor';

const origin = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '');

export const newsCategories = [
  'Международное сотрудничество',
  'Экскурсии',
  'Проекты',
  'Встречи',
  'Олимпиады',
  'Спорт',
  'Объявления',
  'Другое'
] as const;

/**
 * Новости и события лицея. Из них же собираются разделы «Новости» и
 * «Мероприятия» в «Жизни в лицее».
 */
export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: 'Новость', plural: 'Новости' },
  defaultSort: '-date',
  admin: {
    group: 'Новости и события',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'date', 'published'],
    description:
      'Статьи и события лицея. Текст пишется в редакторе как в Notion: в пустой строке нажмите «/» и выберите заголовок, список, цитату или картинку.',
    preview: (doc) => `${origin}/news/${(doc as { slug?: string }).slug ?? ''}`
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    {
      name: 'title',
      label: 'Заголовок',
      type: 'text',
      required: true,
      maxLength: 160,
      admin: { description: 'Коротко и по делу. В карточках показывается не больше двух строк.' }
    },
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          label: 'Рубрика',
          type: 'select',
          required: true,
          defaultValue: 'Другое',
          options: newsCategories.map((value) => ({ label: value, value }))
        },
        {
          name: 'date',
          label: 'Дата события',
          type: 'date',
          required: true,
          defaultValue: () => new Date().toISOString(),
          admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } }
        }
      ]
    },
    {
      name: 'excerpt',
      label: 'Краткое описание',
      type: 'textarea',
      required: true,
      maxLength: 400,
      admin: {
        description:
          '2–3 предложения. Показывается в списке новостей, над текстом и в результатах Google.'
      }
    },
    {
      name: 'image',
      label: 'Главное фото',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: { description: 'Горизонтальный кадр, лучше от 1600 пикселей по ширине.' }
    },
    {
      name: 'body',
      label: 'Текст новости',
      type: 'richText',
      editor: articleEditor,
      admin: {
        description:
          'Нажмите «/», чтобы вставить заголовок, список, цитату, разделитель или картинку. Выделите слово — появятся кнопки «жирный», «курсив», «ссылка».'
      }
    },
    {
      name: 'published',
      label: 'Показывать на сайте',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Снимите галочку, чтобы спрятать новость, не удаляя её.'
      }
    },
    {
      name: 'place',
      label: 'Место проведения',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Необязательно. Показывается в разделе «Мероприятия».'
      }
    },
    {
      name: 'slug',
      label: 'Адрес страницы',
      type: 'text',
      unique: true,
      index: true,
      hooks: { beforeValidate: [slugFrom('title')] },
      admin: {
        position: 'sidebar',
        description: 'Создаётся сам из заголовка. Например: /news/этот-адрес.'
      }
    }
  ]
};

/**
 * Анонсы будущих мероприятий. Они попадают во вкладку «Предстоящие» в
 * разделе «Жизнь в лицее → Мероприятия». Прошедшие события берутся из новостей.
 */
export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Анонс мероприятия', plural: 'Анонсы мероприятий' },
  defaultSort: 'date',
  admin: {
    group: 'Новости и события',
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'place'],
    description:
      'Что только предстоит: день открытых дверей, олимпиада, встреча. После даты события анонс переезжает во вкладку прошедших.'
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    { name: 'title', label: 'Название', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'date',
          label: 'Дата',
          type: 'date',
          required: true,
          admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } }
        },
        { name: 'time', label: 'Время начала', type: 'text', admin: { placeholder: '15:00' } }
      ]
    },
    { name: 'place', label: 'Где пройдёт', type: 'text' },
    {
      name: 'text',
      label: 'Описание',
      type: 'array',
      labels: { singular: 'Абзац', plural: 'Абзацы' },
      fields: [{ name: 'text', label: 'Текст', type: 'textarea', required: true }]
    },
    { name: 'image', label: 'Фото', type: 'upload', relationTo: 'media' },
    {
      name: 'slug',
      label: 'Адрес страницы',
      type: 'text',
      unique: true,
      index: true,
      hooks: { beforeValidate: [slugFrom('title')] },
      admin: { position: 'sidebar' }
    }
  ]
};
