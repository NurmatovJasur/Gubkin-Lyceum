import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MapPin, Send } from 'lucide-react';
import { getEvent, getEvents } from '@/lib/cms';
import { getSite } from '@/lib/cms';
import { localizePath } from '@/lib/i18n/config';
import { getI18n } from '@/lib/i18n/server';
import { formatEventDate } from '@/lib/campus';
import { resolveImage } from '@/lib/images';
import { Media } from '@/components/ui/Media';
import { CampusShell } from '@/components/campus/CampusShell';
import styles from '@/components/campus/campus.module.css';
import { pageMetadata, snippet } from '@/lib/seo';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const { upcoming, previous } = await getEvents();
  return [...upcoming, ...previous].map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await getI18n();
  const event = await getEvent((await params).slug);
  if (!event) return {};

  return pageMetadata({
    title: event.title,
    description: snippet(event.text.join(' ')),
    path: `/campus/events/${event.slug}`,
    /* Тот же материал есть в новостях — он и остаётся основным адресом. */
    canonical: `/news/${event.slug}`,
    locale
  });
}

export default async function EventPage({ params }: PageProps) {
  const { locale, dict } = await getI18n();
  const [event, site] = await Promise.all([getEvent((await params).slug), getSite()]);
  if (!event) notFound();

  const date = formatEventDate(event.date, locale);
  const url = encodeURIComponent(`${site.origin}${localizePath(`/campus/events/${event.slug}`, locale)}`);
  const title = encodeURIComponent(event.title);
  const image = await resolveImage(event.image);

  return (
    <CampusShell
      title={event.title}
      crumbs={[
        { label: dict.crumbs.newsEvents, href: '/news' },
        { label: dict.pages.events.crumb, href: '/campus/events' }
      ]}
      menu="news"
      activeHref="/campus/events"
    >
      <div className={styles.eventHead}>
        <div className={styles.eventHeadInfo}>
          <h2 className={styles.eventHeadTitle}>{event.title}</h2>
          <div className={styles.share}>
            <a
              className={styles.shareItem}
              href={`https://t.me/share/url?url=${url}&text=${title}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Send aria-hidden="true" size={16} />
              {dict.pages.events.share}
            </a>
            <a
              className={styles.shareItem}
              href={`https://wa.me/?text=${title}%20${url}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <div className={styles.eventHeadRight}>
          <div className={styles.eventBox}>
            <span>
              {date.day}
              {date.year ? `, ${date.year}` : ''}
            </span>
            {event.time ? <span>{event.time}</span> : null}
          </div>
          {event.place ? (
            <span className={styles.eventBoxPlace}>
              <MapPin aria-hidden="true" strokeWidth={1.8} />
              {event.place}
            </span>
          ) : null}
        </div>
      </div>

      <div className={styles.content}>
        {event.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className={styles.figure}>
          <Media image={image} sizes="(max-width: 768px) 100vw, 1100px" />
        </div>
      </div>
    </CampusShell>
  );
}
