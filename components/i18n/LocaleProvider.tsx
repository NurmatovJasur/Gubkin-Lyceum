'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionaries';

type Value = { locale: Locale; dict: Dictionary };

const LocaleContext = createContext<Value | null>(null);

/** Передаёт язык и словарь интерфейса клиентским компонентам. */
export function LocaleProvider({
  locale,
  dict,
  children
}: Value & { children: ReactNode }) {
  return <LocaleContext value={{ locale, dict }}>{children}</LocaleContext>;
}

function useLocaleValue(): Value {
  const value = useContext(LocaleContext);
  if (!value) throw new Error('LocaleProvider не найден: оберните страницу в layout [lang].');
  return value;
}

export const useLocale = (): Locale => useLocaleValue().locale;
export const useDict = (): Dictionary => useLocaleValue().dict;
