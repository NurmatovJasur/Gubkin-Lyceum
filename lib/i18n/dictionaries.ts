import type { Locale } from './config';
import { ru, type Dictionary } from './ru';
import { uz } from './uz';

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { ru, uz };
