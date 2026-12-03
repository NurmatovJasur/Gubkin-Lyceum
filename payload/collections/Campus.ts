import type { CollectionConfig } from 'payload';
import { editorAccess } from '../access';
import { contentHooks, slugFrom } from '../hooks';
import { paragraphsField, photoField, textField } from '../fields';

const photosField = (label = 'Фотографии') => ({
  name: 'photos',
  label,
  type: 'array' as const,
  labels: { singular: 'Фото', plural: 'Фотографии' },
  admin: { description: 'Можно добавить сколько угодно. Порядок меняется перетаскиванием.' },
  fields: [photoField('photo', 'Фото', { required: true })]
});

/** Клубы и внеурочная жизнь: олимпиады, научные проекты, конкурсы… */
export const Clubs: CollectionConfig = {
  slug: 'clubs',
  labels: { singular: 'Клуб / направление внеурочной жизни', plural: 'Клубы и внеурочная жизнь' },
  orderable: true,
  admin: {
    group: 'Жизнь в лицее',
    useAsTitle: 'title',
    description: 'Раздел «Жизнь в лицее → Клуб учеников»: олимпиады, проекты, конкурсы, экскурсии.'
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    textField('title', 'Название', { required: true }),
    photoField('cover', 'Обложка', { description: 'Фото на карточке в списке.' }),
    paragraphsField('text', 'Описание', 'Лучше 200–400 знаков в абзаце.'),
    photosField('Фотографии для карусели'),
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

export const facilityIcons = [
  { label: 'Аудитория', value: 'classroom' },
  { label: 'Компьютер', value: 'computer' },
  { label: 'Лаборатория', value: 'lab' },
  { label: 'Зал', value: 'hall' },
  { label: 'Библиотека', value: 'library' },
  { label: 'Столовая', value: 'canteen' },
  { label: 'Спортзал', value: 'gym' },
  { label: 'Медицинский кабинет', value: 'medical' },
  { label: 'Кабинет / офис', value: 'office' }
];

/** Помещения лицея: аудитории, лаборатории, библиотека, столовая… */
export const Facilities: CollectionConfig = {
  slug: 'facilities',
  labels: { singular: 'Помещение', plural: 'Инфраструктура (помещения)' },
  orderable: true,
  admin: {
    group: 'Жизнь в лицее',
    useAsTitle: 'title',
    defaultColumns: ['title', 'tile'],
    description: 'Раздел «Жизнь в лицее → Инфраструктура»: у каждого помещения своя страница с фото.'
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    textField('title', 'Название', { required: true }),
    {
      type: 'row',
      fields: [
        {
          name: 'icon',
          label: 'Значок',
          type: 'select',
          required: true,
          defaultValue: 'classroom',
          options: facilityIcons
        },
        {
          name: 'tile',
          label: 'Как показать плитку',
          type: 'select',
          required: true,
          defaultValue: 'small',
          options: [
            { label: 'Крупная цветная плитка с цифрой', value: 'big' },
            { label: 'Обычная белая плитка', value: 'small' }
          ]
        }
      ]
    },
    textField('count', 'Количество', {
      description: 'Только для крупных плиток: сколько таких помещений. Если не знаете — оставьте пустым, будет прочерк.'
    }),
    {
      name: 'text',
      label: 'Описание',
      type: 'textarea',
      admin: { description: 'Показывается над галереей на странице помещения.' }
    },
    photosField(),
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

/** Партнёры лицея: вузы, центры, спортивные школы. */
export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: 'Партнёр', plural: 'Партнёры' },
  orderable: true,
  admin: {
    group: 'Люди',
    useAsTitle: 'name',
    description: 'Логотипы партнёров — бегущая лента на главной. Порядок меняется перетаскиванием.'
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    textField('name', 'Название организации', { required: true }),
    photoField('logo', 'Логотип', {
      description: 'Если логотипа нет, на плитке будет написано название.'
    }),
    {
      name: 'onDark',
      label: 'Логотип белый (нужен тёмный фон плитки)',
      type: 'checkbox',
      defaultValue: false
    }
  ]
};
