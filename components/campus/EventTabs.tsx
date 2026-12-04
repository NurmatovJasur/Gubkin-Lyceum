'use client';

import { Link } from '@/components/i18n/Link';
import { useDict, useLocale } from '@/components/i18n/LocaleProvider';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ChevronRight, MapPin } from 'lucide-react';
import type { CampusEvent } from '@/types';
import { formatEventDate } from '@/lib/campus';
import styles from './campus.module.css';

/** Сколько карточек на странице — как на newuu.uz/en/events. */
const PAGE_SIZE = 15;
/** `.fade` у Bootstrap: 150ms на скрытие и столько же на появление. */
const FADE = 150;

type TabId = 'upcoming' | 'previous';

export function EventTabs({ upcoming, previous }: Record<TabId, CampusEvent[]>) {
  const dict = useDict();
  const text = dict.sections.events;
  const tabs = [
    { id: 'upcoming', label: text.upcoming, empty: text.upcomingEmpty },
    { id: 'previous', label: text.previous, empty: text.previousEmpty }
  ] as const;

  /* Пока анонсов нет, открываем «Прошедшие»: пустая первая вкладка выглядит как поломка. */
  const initial: TabId = upcoming.length > 0 ? 'upcoming' : 'previous';
  const [active, setActive] = useState<TabId>(initial);
  const [visible, setVisible] = useState<TabId>(initial);
  const [shown, setShown] = useState(true);
  const [page, setPage] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => clear, []);

  const choose = (id: TabId) => {
    if (id === active) return;
    clear();
    setActive(id);
    setShown(false);
    timers.current.push(
      window.setTimeout(() => {
        setVisible(id);
        setPage(0);
        timers.current.push(window.setTimeout(() => setShown(true), 20));
      }, FADE)
    );
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const next = active === 'upcoming' ? 'previous' : 'upcoming';
    choose(next);
    document.getElementById(`events-tab-${next}`)?.focus();
  };

  const events = { upcoming, previous }[visible];
  const pages = Math.ceil(events.length / PAGE_SIZE);
  const current = events.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label={dict.a11y.events} onKeyDown={onKeyDown}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`events-tab-${tab.id}`}
            type="button"
            role="tab"
            className={styles.tab}
            aria-selected={active === tab.id}
            aria-controls="events-panel"
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => choose(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id="events-panel"
        role="tabpanel"
        aria-labelledby={`events-tab-${visible}`}
        className={styles.panel}
        data-shown={shown}
      >
        {current.length === 0 ? (
          <p className={`${styles.note} ${styles.empty}`}>
            {tabs.find((tab) => tab.id === visible)?.empty}
          </p>
        ) : (
          <div className={styles.eventGrid}>
            {current.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        )}

        {pages > 1 ? (
          <nav className={styles.pagination} aria-label={dict.a11y.pages}>
            {Array.from({ length: pages }, (_, at) => (
              <button
                key={at}
                type="button"
                className={styles.pageButton}
                aria-current={at === page ? 'page' : undefined}
                onClick={() => setPage(at)}
              >
                {at + 1}
              </button>
            ))}
            {page < pages - 1 ? (
              <button
                type="button"
                className={styles.pageButton}
                aria-label={dict.a11y.nextPage}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight aria-hidden="true" size={18} />
              </button>
            ) : null}
          </nav>
        ) : null}
      </div>
    </>
  );
}

function EventCard({ event }: { event: CampusEvent }) {
  const locale = useLocale();
  const date = formatEventDate(event.date, locale);

  return (
    <Link href={`/campus/events/${event.slug}`} className={styles.eventCard}>
      <div className={styles.eventInfo}>
        <h3 className={styles.eventTitle}>{event.title}</h3>
        {/* Линия и блок места есть всегда — иначе карточки разной высоты. */}
        <div className={styles.eventDivider} />
        <span className={styles.eventPlace}>
          {event.place ? (
            <>
              <MapPin aria-hidden="true" strokeWidth={1.8} />
              <span className={styles.eventPlaceText}>{event.place}</span>
            </>
          ) : null}
        </span>
      </div>
      <div className={styles.eventDate}>
        <span className={styles.eventDay}>{date.day}</span>
        {date.year ? <span className={styles.eventYear}>{date.year}</span> : null}
        {event.time ? <span className={styles.eventTime}>{event.time}</span> : null}
      </div>
    </Link>
  );
}
