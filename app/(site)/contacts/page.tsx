import type { Metadata } from 'next';
import { getSite } from '@/lib/cms';
import { PageBanner } from '@/components/layout/PageBanner';
import { Contacts } from '@/components/sections/Contacts';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { lyceumMenu } from '@/data/asideMenus';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { contacts } = await getSite();
  return pageMetadata({
    title: 'Контакты и адрес лицея',
    description: `Академический лицей Губкина в Ташкенте: ${contacts.addressFull}. Телефон приёмной комиссии ${contacts.phone}, Telegram и карта проезда.`,
    path: '/contacts',
    keywords: ['адрес лицея Губкина', 'телефон приёмной комиссии лицея', 'лицей Бектемирский район']
  });
}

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
