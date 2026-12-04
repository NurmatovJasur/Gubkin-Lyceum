import type { Metadata } from 'next';
import { getSite } from '@/lib/cms';
import { PageBanner } from '@/components/layout/PageBanner';
import { Contacts } from '@/components/sections/Contacts';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { fmt } from '@/lib/i18n/format';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const { contacts } = await getSite();
  const d = dict.pages.contacts;
  return pageMetadata({
    title: d.title,
    description: fmt(d.description, { address: contacts.addressFull, phone: contacts.phone }),
    path: '/contacts',
    keywords: d.keywords,
    locale
  });
}

export default async function ContactsPage() {
  const { dict } = await getI18n();
  const d = dict.pages.contacts;
  return (
    <>
      <PageBanner
        title={d.banner}
        crumbs={[{ label: dict.crumbs.about, href: '/about' }, { label: d.crumb }]}
      />
      <PageWithAside menu="lyceum" activeHref="/contacts">
        <Contacts heading={d.heading} />
      </PageWithAside>
    </>
  );
}
