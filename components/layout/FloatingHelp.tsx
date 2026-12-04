'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from '@/components/i18n/Link';
import { HelpCircle, X } from 'lucide-react';
import type { Contact } from '@/types';
import { useDict } from '@/components/i18n/LocaleProvider';
import { cn } from '@/lib/utils';

/**
 * Плавающая кнопка помощи: телефон, Telegram, переход к контактам.
 * Закрывается по Esc и по клику вне меню, фокус возвращается на кнопку.
 */
export function FloatingHelp({ contacts }: { contacts: Contact }) {
  const dict = useDict().sections.help;
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onClick = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };

    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom,0px))] z-120 flex flex-col items-end gap-3 sm:right-8 sm:bottom-8"
    >
      <div
        id="help-menu"
        hidden={!open}
        className="w-[min(280px,calc(100vw-32px))] border border-line bg-white shadow-[0_18px_50px_rgba(10,22,51,0.14)]"
      >
        <a
          href={contacts.phoneHref}
          className="grid gap-[3px] border-b border-line p-4 transition-colors duration-200 hover:bg-cloud"
        >
          <span className="text-label text-subtle uppercase">{dict.call}</span>
          <span className="text-[15px] font-bold tracking-[-0.01em]">{contacts.phone}</span>
        </a>

        {contacts.telegram ? (
          <a
            href={contacts.telegram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="grid gap-[3px] border-b border-line p-4 transition-colors duration-200 hover:bg-cloud"
          >
            <span className="text-label text-subtle uppercase">Telegram</span>
            <span className="text-[15px] font-bold tracking-[-0.01em]">
              {contacts.telegram.label}
            </span>
          </a>
        ) : null}

        <Link
          href="/contacts"
          className="grid gap-[3px] p-4 transition-colors duration-200 hover:bg-cloud"
        >
          <span className="text-label text-subtle uppercase">{dict.ask}</span>
          <span className="text-[15px] font-bold tracking-[-0.01em]">{dict.contacts}</span>
        </Link>
      </div>

      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="help-menu"
        aria-label={open ? dict.close : dict.open}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'flex size-[50px] items-center justify-center rounded-edge text-white shadow-[0_10px_30px_rgba(10,22,51,0.18)] transition-colors duration-200 ease-brand sm:size-14',
          open ? 'bg-blue' : 'bg-navy hover:bg-blue'
        )}
      >
        {open ? (
          <X aria-hidden="true" strokeWidth={1.5} className="size-5" />
        ) : (
          <HelpCircle aria-hidden="true" strokeWidth={1.5} className="size-6" />
        )}
      </button>
    </div>
  );
}
