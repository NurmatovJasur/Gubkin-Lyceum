import type { CampusMenu } from '@/types';
import { getDirections } from '@/lib/cms';
import { getDict } from '@/lib/i18n/server';

/**
 * Меню правой колонки (десктоп): у каждого раздела сайта свой список
 * страниц, текущая подсвечена, вложенные группы раскрываются.
 * Подписи — на языке страницы, направления — из админки.
 */
export type MenuName = 'lyceum' | 'admission' | 'life' | 'news';

export async function getMenu(name: MenuName): Promise<CampusMenu> {
  const dict = await getDict();
  const m = dict.menus;

  const life = [
    { label: m.club, href: '/campus/club' },
    { label: m.sport, href: '/campus/sport' },
    { label: m.facilities, href: '/campus/facilities' },
    { label: m.events, href: '/campus/events' }
  ];

  switch (name) {
    case 'lyceum':
      return {
        title: m.lyceum,
        links: [
          { label: m.about, href: '/about' },
          { label: m.administration, href: '/administration' },
          { label: m.teachers, href: '/teachers' },
          { label: m.life, children: life },
          { label: m.contacts, href: '/contacts' }
        ]
      };
    case 'admission': {
      const directions = await getDirections();
      return {
        title: m.admission,
        links: [
          { label: m.howToApply, href: '/admission' },
          { label: m.allDirections, href: '/directions' },
          {
            label: m.directions,
            children: directions.map((direction) => ({
              label: direction.title,
              href: `/directions/${direction.slug}`
            }))
          },
          { label: m.faq, href: '/admission#faq' },
          { label: m.contacts, href: '/contacts' }
        ]
      };
    }
    case 'life':
      return { title: m.life, links: life };
    case 'news':
      return {
        title: m.newsSection,
        links: [
          { label: m.news, href: '/news' },
          { label: m.events, href: '/campus/events' }
        ]
      };
  }
}
