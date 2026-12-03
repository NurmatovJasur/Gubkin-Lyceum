import type { Metadata } from 'next';
import { site } from '@/site.config';
import { PageBanner } from '@/components/layout/PageBanner';
import { Contacts } from '@/components/sections/Contacts';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { lyceumMenu } from '@/data/asideMenus';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Контакты и адрес лицея',
  description: `Академический лицей Губкина в Ташкенте: ${site.contacts.addressFull}. Телефон приёмной комиссии ${site.contacts.phone}, Telegram и карта проезда.`,
  path: '/contacts',
  keywords: ['адрес лицея Губкина', 'телефон приёмной комиссии лицея', 'лицей Бектемирский район']
});

export default function ContactsPage() {
  return (
    <>
      <PageBanner
        title="Контакты и приёмная комиссия"
        crumbs={[{ label: 'О лицее', href: '/about' }, { label: 'Контакты' }]}
      />
      <PageWithAside menu={lyceumMenu} activeHref="/contacts">
        <Contacts heading="Свяжитесь с нами" />
      </PageWithAside>
    </>
  );
}
