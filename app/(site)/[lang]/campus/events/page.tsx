import type { Metadata } from 'next';
import { getEvents } from '@/lib/cms';
import { CampusShell } from '@/components/campus/CampusShell';
import { EventTabs } from '@/components/campus/EventTabs';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.events;
  return pageMetadata({ title: d.title, description: d.description, path: '/campus/events', locale });
}

export default async function EventsPage() {
  const { dict } = await getI18n();
  const { upcoming, previous } = await getEvents();

  return (
    <CampusShell
      title={dict.pages.events.banner}
      crumbs={[{ label: dict.crumbs.newsEvents, href: '/news' }, { label: dict.pages.events.crumb }]}
      menu="news"
      activeHref="/campus/events"
    >
      <EventTabs upcoming={upcoming} previous={previous} />
    </CampusShell>
  );
}
