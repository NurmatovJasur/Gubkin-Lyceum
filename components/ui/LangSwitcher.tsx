'use client';

import { useEffect, useRef, useState } from 'react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { localeNames, localizePath, locales, splitLocale, type Locale } from '@/lib/i18n/config';
import { fmt } from '@/lib/i18n/format';
import { useDict, useLocale } from '@/components/i18n/LocaleProvider';
import { cn } from '@/lib/utils';

type Tone = 'dark' | 'light';

const trigger: Record<Tone, string> = {
  dark: 'border-line text-ink hover:border-navy',
  light: 'border-white/30 text-white hover:border-white'
};

const panel: Record<Tone, string> = {
  dark: 'border-line bg-white text-ink',
  light: 'border-white/15 bg-navy/85 text-white backdrop-blur-md'
};

const option: Record<Tone, string> = {
  dark: 'hover:bg-cloud',
  light: 'hover:bg-white/10'
};

/**
 * Переключатель языка в шапке: русский и узбекский.
 *
 * Каждый язык — обычная ссылка на ту же страницу на другом языке
 * (`/about` ↔ `/uz/about`). Так работает и без JavaScript, и для поисковиков.
 *
 * Client Component: нужны открытие списка, клавиатура и клик вне меню.
 */
export function LangSwitcher({ tone = 'dark', className }: { tone?: Tone; className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const dict = useDict();
  const current: Locale = useLocale();
  const { path } = splitLocale(pathname);

  // Клик вне меню и Esc закрывают список, фокус возвращается на кнопку.
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={fmt(dict.a11y.languageCurrent, { short: localeNames[current].short, label: localeNames[current].label })}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'flex h-9 items-center gap-1.5 rounded-full border pr-2 pl-2.5',
          'text-[12px] font-bold tracking-[0.08em] uppercase',
          'transition-[background-color,border-color,color] duration-200 ease-brand',
          trigger[tone]
        )}
      >
        <Globe aria-hidden="true" strokeWidth={1.6} className="size-[15px] opacity-80" />
        <span>{localeNames[current].short}</span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2}
          className={cn(
            'size-3.5 opacity-70 transition-transform duration-300 ease-brand',
            open && 'rotate-180'
          )}
        />
      </button>

      <div
        role="menu"
        aria-label={dict.a11y.language}
        hidden={!open}
        className={cn(
          'absolute top-[calc(100%+10px)] right-0 z-10 min-w-[168px] overflow-hidden',
          'rounded-xl border py-1 shadow-[0_20px_44px_rgba(10,22,51,0.18)]',
          panel[tone]
        )}
      >
        {locales.map((code) => {
          const active = code === current;

          return (
            <NextLink
              key={code}
              href={localizePath(path, code)}
              hrefLang={code}
              lang={code}
              role="menuitemradio"
              aria-checked={active}
              onClick={() => setOpen(false)}
              className={cn(
                'flex w-full items-center justify-between gap-5 px-3.5 py-2.5 text-left text-[14px]',
                'transition-colors duration-200 ease-brand',
                option[tone],
                active && 'font-bold'
              )}
            >
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-[30px] shrink-0 text-[11px] tracking-[0.1em] uppercase opacity-55"
                >
                  {localeNames[code].short}
                </span>
                {localeNames[code].label}
              </span>
              {active ? (
                <Check
                  aria-hidden="true"
                  strokeWidth={2}
                  className={cn('size-4', tone === 'dark' ? 'text-blue' : 'text-blue-light')}
                />
              ) : null}
            </NextLink>
          );
        })}
      </div>
    </div>
  );
}
