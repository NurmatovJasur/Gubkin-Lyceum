import type { Advantage, CampusWindow, SiteImage } from '@/types';
import { site } from '@/site.config';
import {
  about,
  advantages as staticAdvantages,
  directionsPageIntro,
  directorWord,
  flightGalleryIntro,
  lifeFrames,
  manifesto,
  partnersIntro,
  programsIntro,
  socialsIntro,
  teachersIntro,
  why
} from '@/data/content';
import { campusIntro, campusWindows as staticWindows } from '@/data/campus';
import { admissionIntro, admissionSteps, type AdmissionStep } from '@/data/admission';
import { grounds, sportPage } from '@/data/campusPages';
import { aboutCards, type AboutCard } from '@/data/statistics';
import { ogLocale, type Locale } from '@/lib/i18n/config';
import { dictionaries } from '@/lib/i18n/dictionaries';
import { isSeeded, localized, readGlobal, safe } from './client';
import { blankImage, imageFrom } from './site-images';
import { getDirections } from './collections';
import { getTeachers } from './collections';

/**
 * Тексты страниц и контакты в тех же формах, что и `data/content.ts` и
 * `site.config.ts`. Пустое поле в админке = остаётся прежний текст.
 */

type Row = Record<string, unknown>;
type Doc = Record<string, unknown> | undefined | null;

const text = (value: unknown, fallback: string): string =>
  typeof value === 'string' && value.length > 0 ? value : fallback;

const maybe = (value: unknown): string | null =>
  typeof value === 'string' && value.length > 0 ? value : null;

const strings = (value: unknown, fallback: readonly string[]): string[] => {
  if (!Array.isArray(value)) return [...fallback];
  const items = (value as Row[])
    .map((item) => item?.text)
    .filter((entry): entry is string => typeof entry === 'string' && entry.length > 0);
  return items.length > 0 ? items : [...fallback];
};

const rowsOf = (value: unknown): Row[] => (Array.isArray(value) ? (value as Row[]) : []);

const group = (doc: Doc, key: string): Doc => (doc?.[key] as Doc) ?? null;

/* --- Типы ------------------------------------------------------------------ */

type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? Widen<U>[]
        : T extends object
          ? { -readonly [K in keyof T]: Widen<T[K]> }
          : T;

export type Site = Widen<typeof site>;

export type SiteContent = {
  /** Короткий текст «О лицее» на главной. */
  aboutShort: string;
  about: { heading: string[]; paragraphs: string[] };
  why: { heading: string; paragraphs: string[]; closing: string[] };
  manifesto: {
    lines: { text: string; accent: string | null }[];
    caption: { label: string; place: string; source: string };
  };
  programsIntro: { heading: string; headingAccent: string };
  directionsPageIntro: { lead: string; text: string };
  teachersIntro: { heading: string[]; text: string };
  lifeFrames: { text: string; overlay: number }[];
  advantages: Advantage[];
  directorWord: { title: string; quote: string; background: SiteImage };
  partnersIntro: { heading: string; headingAccent: string };
  socialsIntro: { headingLine1: string; headingLine2: string; headingAccent: string; text: string };
  flightGalleryIntro: { heading: string; text: string };
  campusIntro: { lead: string; accent: string; heading: string; text: string };
  campusWindows: CampusWindow[];
  admissionIntro: { heading: string[]; text: string };
  admissionSteps: AdmissionStep[];
  stats: AboutCard[];
  sport: SportPageContent;
  grounds: GroundsContent;
  phoneNote: string | null;
};

export type SportPageContent = {
  title: string;
  menuLabel: string;
  lead: string;
  text: string;
  photos: SiteImage[];
  facts: { id: string; count: string; label: string; icon: 'gym' | 'medal' | 'trophy' }[];
  benefitsTitle: string;
  benefits: { icon: 'heart' | 'focus' | 'team' | 'target'; title: string; text: string }[];
  partnersTitle: string;
  partnersText: string;
  joinTitle: string;
  joinText: string;
};

export type GroundsContent = {
  title: string;
  paragraphs: string[];
  stats: { id: string; label: string; count: string | null; icon: 'tree' | 'flower' | 'fruit' | 'fir' }[];
};

/* --- Запасные значения -------------------------------------------------------- */

const defaults = (): SiteContent => ({
  aboutShort: about.short,
  about: { heading: [...about.heading], paragraphs: [...about.paragraphs] },
  why: { heading: why.heading, paragraphs: [...why.paragraphs], closing: [...why.closing] },
  manifesto: {
    lines: manifesto.lines.map((line) => ({ text: line.text, accent: line.accent })),
    caption: { ...manifesto.caption }
  },
  programsIntro: { ...programsIntro },
  directionsPageIntro: { ...directionsPageIntro },
  teachersIntro: { heading: [...teachersIntro.heading], text: teachersIntro.text },
  lifeFrames: lifeFrames.map((frame) => ({ ...frame })),
  advantages: staticAdvantages.map((item) => ({ ...item })),
  directorWord: {
    title: directorWord.title,
    quote: directorWord.quote,
    background: { ...directorWord.background }
  },
  partnersIntro: { ...partnersIntro },
  socialsIntro: { ...socialsIntro },
  flightGalleryIntro: { ...flightGalleryIntro },
  campusIntro: { ...campusIntro },
  campusWindows: staticWindows,
  admissionIntro: { heading: [...admissionIntro.heading], text: admissionIntro.text },
  admissionSteps: admissionSteps.map((step) => ({ ...step })),
  stats: aboutCards,
  sport: {
    title: sportPage.title,
    menuLabel: sportPage.menuLabel,
    lead: sportPage.lead,
    text: sportPage.text,
    photos: [...sportPage.photos],
    facts: sportPage.facts.map((fact) => ({ ...fact })),
    benefitsTitle: sportPage.benefitsTitle,
    benefits: sportPage.benefits.map((item) => ({ ...item })),
    partnersTitle: sportPage.partnersTitle,
    partnersText: sportPage.partnersText,
    joinTitle: sportPage.joinTitle,
    joinText: sportPage.joinText
  },
  grounds: {
    title: grounds.title,
    paragraphs: [...grounds.paragraphs],
    stats: grounds.stats.map((stat) => ({ ...stat }))
  },
  phoneNote: null
});

/* --- Чтение из админки ------------------------------------------------------- */

const merge = async (locale: Locale): Promise<SiteContent> => {
  const base = defaults();
  const [home, aboutDoc, admission, campus, directions, teachers] = await Promise.all([
    readGlobal<Doc>('home-page', locale),
    readGlobal<Doc>('about-page', locale),
    readGlobal<Doc>('admission-page', locale),
    readGlobal<Doc>('campus-pages', locale),
    getDirections(locale),
    getTeachers(locale)
  ]);

  const whyDoc = group(home, 'why');
  const manifestoDoc = group(home, 'manifesto');
  const programs = group(home, 'programsIntro');
  const teachersDoc = group(home, 'teachersIntro');
  const partners = group(home, 'partnersIntro');
  const socials = group(home, 'socialsIntro');
  const directorDoc = group(home, 'directorWord');
  const campusDoc = group(home, 'campusIntro');
  const flight = group(aboutDoc, 'flightGalleryIntro');
  const statsDoc = group(aboutDoc, 'stats');
  const admissionIntroDoc = group(admission, 'intro');
  const directionsIntroDoc = group(admission, 'directionsPageIntro');
  const sportDoc = group(campus, 'sport');
  const groundsDoc = group(campus, 'grounds');

  const manifestoLines = rowsOf(manifestoDoc?.lines)
    .map((line) => ({ text: text(line.text, ''), accent: maybe(line.accent) }))
    .filter((line) => line.text || line.accent);

  const frames = rowsOf(home?.lifeFrames).map((frame, index) => ({
    text: text(frame.text, base.lifeFrames[index]?.text ?? ''),
    overlay: typeof frame.overlay === 'number' ? frame.overlay : (base.lifeFrames[index]?.overlay ?? 0.5)
  }));

  const advantageRows = rowsOf(home?.advantages).map((item, index) => ({
    number: text(item.number, String(index + 1).padStart(2, '0')),
    title: text(item.title, ''),
    lead: text(item.lead, ''),
    text: text(item.text, '')
  }));

  const windowRows = rowsOf(home?.campusWindows).map((row, index): CampusWindow => ({
    id: `window-${index + 1}`,
    title: text(row.title, ''),
    href: maybe(row.href),
    image: imageFrom(
      row.image as never,
      staticWindows[index]?.image ?? blankImage(text(row.title, 'Жизнь в лицее'), '4/5')
    )
  }));

  const stepRows = rowsOf(admission?.steps).map((step, index): AdmissionStep => ({
    number: text(step.number, String(index + 1).padStart(2, '0')),
    title: text(step.title, ''),
    lead: text(step.lead, ''),
    text: text(step.text, '')
  }));

  const stats: AboutCard[] = [
    {
      id: 'students',
      icon: 'students',
      value: text(statsDoc?.students, '500'),
      approx: statsDoc?.studentsApprox !== false,
      label: text(statsDoc?.studentsLabel, 'учащихся')
    },
    {
      id: 'directions',
      icon: 'schools',
      value: String(directions.length),
      label: text(statsDoc?.directionsLabel, 'направлений')
    },
    {
      id: 'teachers',
      icon: 'staff',
      value: String(teachers.length),
      label: text(statsDoc?.teachersLabel, 'преподавателей')
    },
    {
      id: 'group-size',
      icon: 'faculty',
      value: text(statsDoc?.groupSize, '26'),
      label: text(statsDoc?.groupSizeLabel, 'учеников в группе')
    }
  ];

  const sportFacts = rowsOf(group(sportDoc, 'facts')?.items).map((fact, index) => ({
    id: `fact-${index + 1}`,
    count: text(fact.count, ''),
    label: text(fact.label, ''),
    icon: (fact.icon as SportPageContent['facts'][number]['icon']) ?? 'gym'
  }));

  const sportBenefits = rowsOf(sportDoc?.benefits).map((item) => ({
    icon: (item.icon as SportPageContent['benefits'][number]['icon']) ?? 'heart',
    title: text(item.title, ''),
    text: text(item.text, '')
  }));

  const groundStats = rowsOf(groundsDoc?.stats).map((item, index) => ({
    id: `ground-${index + 1}`,
    label: text(item.label, ''),
    count: maybe(item.count),
    icon: (item.icon as GroundsContent['stats'][number]['icon']) ?? 'tree'
  }));

  return {
    aboutShort: text(home?.aboutShort, base.aboutShort),
    about: {
      heading: strings(aboutDoc?.heading, base.about.heading),
      paragraphs: strings(aboutDoc?.paragraphs, base.about.paragraphs)
    },
    why: {
      heading: text(whyDoc?.heading, base.why.heading),
      paragraphs: strings(whyDoc?.paragraphs, base.why.paragraphs),
      closing: strings(whyDoc?.closing, base.why.closing)
    },
    manifesto: {
      lines: manifestoLines.length > 0 ? manifestoLines : base.manifesto.lines,
      caption: {
        label: text(manifestoDoc?.label, base.manifesto.caption.label),
        place: text(manifestoDoc?.place, base.manifesto.caption.place),
        source: text(manifestoDoc?.source, base.manifesto.caption.source)
      }
    },
    programsIntro: {
      heading: text(programs?.heading, base.programsIntro.heading),
      headingAccent: text(programs?.headingAccent, base.programsIntro.headingAccent)
    },
    directionsPageIntro: {
      lead: text(directionsIntroDoc?.lead, base.directionsPageIntro.lead),
      text: text(directionsIntroDoc?.text, base.directionsPageIntro.text)
    },
    teachersIntro: {
      heading: strings(teachersDoc?.heading, base.teachersIntro.heading),
      text: text(teachersDoc?.text, base.teachersIntro.text)
    },
    lifeFrames: frames.length > 0 ? frames : base.lifeFrames,
    advantages: advantageRows.length > 0 ? advantageRows : base.advantages,
    directorWord: {
      title: text(directorDoc?.title, base.directorWord.title),
      quote: text(directorDoc?.quote, base.directorWord.quote),
      background: base.directorWord.background
    },
    partnersIntro: {
      heading: text(partners?.heading, base.partnersIntro.heading),
      headingAccent: text(partners?.headingAccent, base.partnersIntro.headingAccent)
    },
    socialsIntro: {
      headingLine1: text(socials?.headingLine1, base.socialsIntro.headingLine1),
      headingLine2: text(socials?.headingLine2, base.socialsIntro.headingLine2),
      headingAccent: text(socials?.headingAccent, base.socialsIntro.headingAccent),
      text: text(socials?.text, base.socialsIntro.text)
    },
    flightGalleryIntro: {
      heading: text(flight?.heading, base.flightGalleryIntro.heading),
      text: text(flight?.text, base.flightGalleryIntro.text)
    },
    campusIntro: {
      lead: text(campusDoc?.lead, base.campusIntro.lead),
      accent: text(campusDoc?.accent, base.campusIntro.accent),
      heading: `${text(campusDoc?.lead, base.campusIntro.lead)}${text(campusDoc?.accent, base.campusIntro.accent)}`,
      text: text(campusDoc?.text, base.campusIntro.text)
    },
    campusWindows: windowRows.length > 0 ? windowRows : base.campusWindows,
    admissionIntro: {
      heading: strings(admissionIntroDoc?.heading, base.admissionIntro.heading),
      text: text(admissionIntroDoc?.text, base.admissionIntro.text)
    },
    admissionSteps: stepRows.length > 0 ? stepRows : base.admissionSteps,
    stats,
    sport: {
      ...base.sport,
      title: text(sportDoc?.title, base.sport.title),
      menuLabel: text(sportDoc?.menuLabel, base.sport.menuLabel),
      lead: text(sportDoc?.lead, base.sport.lead),
      text: text(sportDoc?.text, base.sport.text),
      facts: sportFacts.length > 0 ? sportFacts : base.sport.facts,
      benefitsTitle: text(sportDoc?.benefitsTitle, base.sport.benefitsTitle),
      benefits: sportBenefits.length > 0 ? sportBenefits : base.sport.benefits,
      partnersTitle: text(sportDoc?.partnersTitle, base.sport.partnersTitle),
      partnersText: text(sportDoc?.partnersText, base.sport.partnersText),
      joinTitle: text(sportDoc?.joinTitle, base.sport.joinTitle),
      joinText: text(sportDoc?.joinText, base.sport.joinText)
    },
    grounds: {
      title: text(groundsDoc?.title, base.grounds.title),
      paragraphs: strings(groundsDoc?.paragraphs, base.grounds.paragraphs),
      stats: groundStats.length > 0 ? groundStats : base.grounds.stats
    },
    phoneNote: maybe(admission?.phoneNote)
  };
};

export const getSiteContent = localized(async (locale): Promise<SiteContent> => {
  if (!(await isSeeded())) return defaults();
  return safe('content', () => merge(locale), defaults());
});

/* --- Контакты и настройки ------------------------------------------------------ */

/** Название лицея, родительский вуз и ключевые слова — на языке страницы. */
const withLanguage = (base: Site, locale: Locale): Site => {
  const d = dictionaries[locale].site;
  return {
    ...base,
    name: d.name,
    fullName: d.fullName,
    nameLines: d.nameLines as unknown as Site['nameLines'],
    shortName: d.shortName,
    parent: { name: d.parentName, shortName: d.parentShort },
    seo: {
      ...base.seo,
      title: d.seoTitle,
      description: d.seoDescription,
      locale: ogLocale[locale],
      keywords: [...d.keywords] as unknown as Site['seo']['keywords'],
      alternateNames: [...d.alternateNames] as unknown as Site['seo']['alternateNames']
    }
  };
};

export const getSite = localized(async (locale): Promise<Site> => {
  const fallback = withLanguage(site as unknown as Site, locale);
  if (!(await isSeeded())) return fallback;

  return safe(
    'site-settings',
    async () => {
      const doc = await readGlobal<Doc>('site-settings', locale);
      const contactsDoc = group(doc, 'contacts');
      const socialsDoc = group(doc, 'socials');
      const seoDoc = group(doc, 'seo');
      const base = site.contacts;

      const phone = text(contactsDoc?.phone, base.phone);
      const digits = phone.replace(/\D/g, '');
      const telegramHref = maybe(socialsDoc?.telegramHref);
      const instagramHref = maybe(socialsDoc?.instagramHref);

      return {
        ...fallback,
        contacts: {
          addressLines: strings(contactsDoc?.addressLines, base.addressLines),
          addressFull: text(contactsDoc?.addressFull, base.addressFull),
          city: text(contactsDoc?.city, base.city),
          phone,
          phoneHref: `tel:${phone.trim().startsWith('+') ? '+' : ''}${digits}`,
          telegram: telegramHref
            ? { label: text(socialsDoc?.telegramLabel, telegramHref), href: telegramHref }
            : null,
          instagram: instagramHref
            ? { label: text(socialsDoc?.instagramLabel, instagramHref), href: instagramHref }
            : null,
          email: maybe(contactsDoc?.email),
          mapQuery: text(contactsDoc?.mapQuery, base.mapQuery)
        },
        seo: {
          ...fallback.seo,
          title: text(seoDoc?.title, fallback.seo.title),
          description: text(seoDoc?.description, fallback.seo.description)
        }
      } satisfies Site;
    },
    fallback
  );
});
