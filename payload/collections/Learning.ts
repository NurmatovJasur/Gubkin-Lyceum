import type { CollectionConfig } from 'payload';
import { editorAccess } from '../access';
import { contentHooks, slugFrom } from '../hooks';
import { areaField, listField, photoField, textField } from '../fields';

/**
 * Направления обучения. Порядок можно менять перетаскиванием в списке:
 * в этом же порядке направления идут на сайте, а номера 01, 02… ставятся сами.
 */
export const Directions: CollectionConfig = {
  slug: 'directions',
  labels: { singular: 'Направление', plural: 'Направления обучения' },
  orderable: true,
  admin: {
    group: 'Обучение',
    useAsTitle: 'title',
    defaultColumns: ['title', 'description'],
    description:
      'Экономика, техника, финансы, IT, биоинженерия… Каждое направление — отдельная страница на сайте и карточка на главной. Порядок меняется перетаскиванием.'
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Основное',
          fields: [
            textField('title', 'Название направления', {
              required: true,
              description: 'Например: «Экономика». На сайте оно же показывается заглавными буквами.'
            }),
            textField('description', 'Короткое описание для карточки', {
              required: true,
              maxLength: 120,
              description: 'Одна фраза: показывается на карточке на главной и в списке направлений.'
            }),
            areaField('intro', 'Вводный абзац', {
              required: true,
              description: 'Показывается вверху страницы направления: для кого оно и чему учит.'
            }),
            photoField('image', 'Фото для карточки', {
              description: 'Кадр 4:3 — показывается на карточке направления.'
            })
          ]
        },
        {
          label: 'Содержание',
          fields: [
            listField('study', 'Чему учатся', { item: 'Пункт', description: '3–5 коротких пунктов.' }),
            listField('subjects', 'Профильные предметы', { item: 'Предмет' }),
            listField('skills', 'Какие навыки получают', { item: 'Навык' }),
            listField('activities', 'Олимпиады, проекты, экскурсии', { item: 'Пункт' }),
            listField('next', 'Куда поступают выпускники', { item: 'Вуз' })
          ]
        }
      ]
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
        description: 'Создаётся сам из названия. После публикации лучше не менять.'
      }
    }
  ]
};

/** Частые вопросы поступающих. Те же вопросы уходят в Google как «FAQ». */
export const Faq: CollectionConfig = {
  slug: 'faq',
  labels: { singular: 'Вопрос и ответ', plural: 'Частые вопросы' },
  orderable: true,
  admin: {
    group: 'Обучение',
    useAsTitle: 'question',
    description:
      'Вопросы поступающих и их родителей — раскрывающиеся блоки на странице «Поступление». Порядок меняется перетаскиванием.'
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    textField('question', 'Вопрос', { required: true }),
    areaField('answer', 'Ответ', {
      required: true,
      description:
        'Лучше 300–450 знаков. Ответ должен быть понятен сам по себе, без слов «см. выше».'
    })
  ]
};
