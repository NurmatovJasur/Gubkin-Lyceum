import type { Metadata } from 'next';
import { previousEvents, upcomingEvents } from '@/data/campusPages';
import { newsMenu } from '@/data/asideMenus';
import { CampusShell } from '@/components/campus/CampusShell';
import { EventTabs } from '@/components/campus/EventTabs';

export const metadata: Metadata = {
  title: 'Мероприятия и активности',
  description: 'Мероприятия академического лицея имени И.М. Губкина в Ташкенте.',
  alternates: { canonical: '/campus/events' }
};

export default function EventsPage() {
  return (
    <CampusShell
      title="Мероприятия и активности"
      crumbs={[{ label: 'Новости и события', href: '/news' }, { label: 'Мероприятия' }]}
      menu={newsMenu}
      activeHref="/campus/events"
    >
      <EventTabs upcoming={upcomingEvents} previous={previousEvents} />
    </CampusShell>
  );
}
