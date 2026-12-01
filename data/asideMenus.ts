import type { CampusMenu } from '@/types';
import { directions } from '@/data/directions';

/**
 * Меню правой колонки (десктоп). Как на newuu.uz: у каждого раздела сайта
 * свой список страниц, текущая подсвечена, вложенные группы раскрываются.
 */

/** «О лицее»: о нас, люди, жизнь в лицее. */
export const lyceumMenu: CampusMenu = {
  title: 'О лицее',
  links: [
    { label: 'О лицее', href: '/about' },
    { label: 'Администрация', href: '/administration' },
    { label: 'Преподаватели', href: '/teachers' },
    {
      label: 'Жизнь в лицее',
      children: [
        { label: 'Клуб учеников', href: '/campus/club' },
        { label: 'Спортивные объекты', href: '/campus/sport' },
        { label: 'Инфраструктура лицея', href: '/campus/facilities' },
        { label: 'Мероприятия', href: '/campus/events' }
      ]
    },
    { label: 'Контакты', href: '/contacts' }
  ]
};

/** «Поступление»: порядок приёма и направления. */
export const admissionMenu: CampusMenu = {
  title: 'Поступление',
  links: [
    { label: 'Как поступить', href: '/admission' },
    { label: 'Все направления', href: '/directions' },
    {
      label: 'Направления',
      children: directions.map((direction) => ({
        label: direction.title,
        href: `/directions/${direction.slug}`
      }))
    },
    { label: 'Частые вопросы', href: '/admission#faq' },
    { label: 'Контакты', href: '/contacts' }
  ]
};

/** «Жизнь в лицее» — страницы, куда ведут арочные «оконца» на главной. */
export const lifeMenu: CampusMenu = {
  title: 'Жизнь в лицее',
  links: [
    { label: 'Клуб учеников', href: '/campus/club' },
    { label: 'Спортивные объекты', href: '/campus/sport' },
    { label: 'Инфраструктура лицея', href: '/campus/facilities' },
    { label: 'Мероприятия', href: '/campus/events' }
  ]
};

export const newsMenu: CampusMenu = {
  title: 'Новости и события',
  links: [
    { label: 'Новости', href: '/news' },
    { label: 'Мероприятия', href: '/campus/events' }
  ]
};
