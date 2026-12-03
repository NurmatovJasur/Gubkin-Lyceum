import type { CollectionConfig, Field } from 'payload';
import { editorAccess } from '../access';
import { contentHooks, slugFrom } from '../hooks';
import { areaField, listField, photoField, textField } from '../fields';

/**
 * Тип фотографии. Старые снимки лицея — это печатные карточки-плакаты, из
 * которых сайт вырезает лицо. Новые фото человека — обычные портреты.
 */
const photoKind: Field = {
  name: 'photoKind',
  label: 'Какое это фото',
  type: 'select',
  required: true,
  defaultValue: 'portrait',
  options: [
    { label: 'Обычное фото человека (вертикальное)', value: 'portrait' },
    { label: 'Печатная карточка-плакат (старый формат)', value: 'poster' }
  ],
  admin: {
    description:
      'Загружаете новое фото — оставьте «Обычное фото». «Печатная карточка» нужна только для старых снимков, где внизу напечатаны имя и должность.'
  }
};

export const teacherRankOptions = [
  { label: 'Профессор', value: 'professor' },
  { label: 'Главный преподаватель', value: 'chief' },
  { label: 'Старший преподаватель', value: 'senior' },
  { label: 'Ведущий преподаватель', value: 'leading' }
];

export const Teachers: CollectionConfig = {
  slug: 'teachers',
  labels: { singular: 'Преподаватель', plural: 'Преподаватели' },
  orderable: true,
  admin: {
    group: 'Люди',
    useAsTitle: 'name',
    defaultColumns: ['name', 'subject', 'rank'],
    description:
      'Преподаватели лицея: карточка на сайте и личная страница. Порядок внутри звания меняется перетаскиванием.'
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    textField('name', 'ФИО', { required: true, description: 'Например: «Пак Элвира Васильевна».' }),
    {
      type: 'row',
      fields: [
        textField('subject', 'Предмет', { required: true }),
        {
          name: 'rank',
          label: 'Звание (группа на странице)',
          type: 'select',
          required: true,
          defaultValue: 'leading',
          options: teacherRankOptions
        }
      ]
    },
    textField('role', 'Должность полностью', {
      required: true,
      description: 'Как написать под фото, например: «Главный преподаватель кафедры математики».'
    }),
    areaField('bio', 'Справка о преподавателе', {
      description: 'Необязательно. Если пусто — на личной странице справка не показывается.'
    }),
    photoField('photo', 'Фото'),
    photoKind,
    {
      name: 'slug',
      label: 'Адрес страницы',
      type: 'text',
      unique: true,
      index: true,
      hooks: { beforeValidate: [slugFrom('name')] },
      admin: { position: 'sidebar', description: 'Создаётся сам из ФИО.' }
    }
  ]
};

export const staffLevels = [
  { label: 'Директор', value: 'director' },
  { label: 'Заместители директора', value: 'deputies' },
  { label: 'Административные службы', value: 'services' },
  { label: 'Специалисты лицея', value: 'specialists' }
];

export const Staff: CollectionConfig = {
  slug: 'staff',
  labels: { singular: 'Сотрудник администрации', plural: 'Администрация' },
  orderable: true,
  admin: {
    group: 'Люди',
    useAsTitle: 'surname',
    defaultColumns: ['surname', 'givenNames', 'position', 'level'],
    description:
      'Директор, заместители, бухгалтерия, специалисты. Показываются на странице «Администрация» и в справочнике кабинетов.'
  },
  access: editorAccess,
  hooks: contentHooks,
  fields: [
    {
      name: 'level',
      label: 'Раздел на странице',
      type: 'select',
      required: true,
      defaultValue: 'services',
      options: staffLevels,
      admin: { description: 'В каком блоке показывать сотрудника.' }
    },
    {
      type: 'row',
      fields: [
        textField('surname', 'Фамилия', { required: true }),
        textField('givenNames', 'Имя и отчество', { required: true })
      ]
    },
    textField('position', 'Должность', { required: true }),
    {
      type: 'row',
      fields: [
        textField('degree', 'Учёная степень или звание', { description: 'Необязательно.' }),
        textField('cabinet', 'Кабинет', { description: 'Номер кабинета. Необязательно.' })
      ]
    },
    listField('scope', 'С какими вопросами обращаться', {
      item: 'Вопрос',
      max: 4,
      description: '2–4 коротких пункта, например: «Расписание занятий».'
    }),
    photoField('photo', 'Фото'),
    photoKind
  ]
};
