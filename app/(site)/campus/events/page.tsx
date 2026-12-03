import type { Metadata } from 'next';
import { getEvents } from '@/lib/cms';
import { newsMenu } from '@/data/asideMenus';
import { CampusShell } from '@/components/campus/CampusShell';
import { EventTabs } from '@/components/campus/EventTabs';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Мероприятия и активности',
  description:
    'Мероприятия академического лицея Губкина в Ташкенте: международные лагеря, экскурсии на предприятия, научные проекты и встречи с учёными.',
  path: '/campus/events'
});

export default async function EventsPage() {
  const { upcoming, previous } = await getEvents();

  return (
    <CampusShell
      title="Мероприятия и активности"
      crumbs={[{ label: 'Новости и события', href: '/news' }, { label: 'Мероприятия' }]}
      menu={newsMenu}
      activeHref="/campus/events"
    >
      <EventTabs upcoming={upcoming} previous={previous} />
    </CampusShell>
  );
}
