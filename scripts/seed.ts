/**
 * Первое наполнение админки: переносит в базу тексты и фотографии, которые
 * раньше жили в `data/` и `public/images/`, и создаёт первого администратора.
 *
 *   npm run seed
 *
 * Нужны переменные окружения (см. .env.example): ADMIN_EMAIL, ADMIN_PASSWORD,
 * ADMIN_NAME. Скрипт запускается один раз: если база уже наполнена, он
 * ничего не трогает (чтобы не затереть правки редакторов). Повторный запуск
 * с нуля: `SEED_FORCE=1 npm run seed` — только на пустой базе!
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { getPayload, type Payload } from 'payload';
import config from '../payload.config';

import { site } from '../site.config';
import { directions } from '../data/directions';
import { teachers } from '../data/teachers';
import { administrationLevels, director } from '../data/administration';
import { news } from '../data/news';
import { faq } from '../data/faq';
import { partners } from '../data/partners';
import { clubs, facilityGroups, grounds, sportPage } from '../data/campusPages';
import { campusIntro, campusWindows } from '../data/campus';
import { admissionIntro, admissionSteps } from '../data/admission';
import { aboutCards } from '../data/statistics';
import {
  about,
  advantages,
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
} from '../data/content';
import {
  aboutGallery,
  aboutImage,
  flightGallery,
  heroImage,
  lifeGallery,
  parallaxGallery
} from '../data/gallery';
import type { SiteImage } from '../types';
import { paragraphsToLexical } from '../lib/cms/richtext';
import { seedUzbek } from './uz/seed';

const root = process.cwd();
const imagesDir = path.join(root, 'public', 'images');

const toItems = (values: readonly string[]) => values.map((text) => ({ text }));
const exists = (file: string) => {
  try {
    return fs.statSync(file).isFile();
  } catch {
    return false;
  }
};

type Id = number | string;

async function main() {
  console.log('Подключаюсь к админке…');
  const payload: Payload = await getPayload({ config });
  console.log('Подключено.');

  const settings = (await payload.findGlobal({ slug: 'site-settings', depth: 0 })) as { seeded?: boolean };
  if (settings.seeded && process.env.SEED_FORCE !== '1') {
    console.log('База уже наполнена — ничего не делаю. (Повторить с нуля: SEED_FORCE=1 npm run seed.)');
    process.exit(0);
  }

  /* --- 1. Первый администратор --------------------------------------------- */

  const { totalDocs: users } = await payload.count({ collection: 'users', overrideAccess: true });
  if (users === 0) {
    const email = process.env.ADMIN_EMAIL?.trim();
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME?.trim() || 'Администратор';
    if (!email || !password) {
      throw new Error('Задайте ADMIN_EMAIL и ADMIN_PASSWORD в .env — это вход первого администратора.');
    }
    await payload.create({
      collection: 'users',
      data: { email, password, name, role: 'admin' },
      overrideAccess: true
    });
    console.log(`Создан администратор: ${email}`);
  }

  /* --- 2. Фотографии --------------------------------------------------------- */

  const mediaCache = new Map<string, Id>();

  /** Загружает файл из public в библиотеку один раз. */
  const upload = async (relative: string, alt: string): Promise<Id | undefined> => {
    const absolute = path.join(root, 'public', relative.replace(/^\/+/, ''));
    if (!exists(absolute)) return undefined;
    const cached = mediaCache.get(absolute);
    if (cached) return cached;

    /* SVG в библиотеку не принимается (в нём может быть скрипт), поэтому логотип-вектор
       переводим в PNG: для знака на странице партнёров этого достаточно. */
    let file = absolute;
    if (absolute.toLowerCase().endsWith('.svg')) {
      file = path.join(os.tmpdir(), `${path.basename(absolute, '.svg')}.png`);
      await sharp(absolute, { density: 300 }).resize({ width: 720 }).png().toFile(file);
    }

    const doc = await payload.create({
      collection: 'media',
      data: { alt },
      filePath: file,
      overrideAccess: true
    });
    mediaCache.set(absolute, doc.id);
    return doc.id;
  };

  /** Фото из описания SiteImage: сам файл или его замена. */
  const photoOf = async (image: SiteImage | undefined): Promise<Id | undefined> => {
    if (!image) return undefined;
    const own = await upload(`images/${image.file}`, image.alt);
    if (own) return own;
    if (image.fallback) return upload(`images/${image.fallback.file}`, image.fallback.alt);
    return undefined;
  };

  /* «Места» на страницах: заменяются по имени файла. */
  const slots = new Map<string, SiteImage>();
  const addSlot = (image: SiteImage) => {
    if (!slots.has(image.file) && exists(path.join(imagesDir, image.file))) slots.set(image.file, image);
  };
  [heroImage, aboutImage, directorWord.background, ...aboutGallery, ...parallaxGallery, ...flightGallery, ...lifeGallery]
    .forEach(addSlot);
  sportPage.photos.forEach(addSlot);

  console.log(`Фото на страницах: ${slots.size}…`);
  for (const image of slots.values()) {
    await payload.create({
      collection: 'site-images',
      data: { key: image.file, label: image.note.replace(/^[А-ЯЁ ]+:\s*/, '').slice(0, 140), alt: image.alt },
      filePath: path.join(imagesDir, image.file),
      overrideAccess: true
    });
  }
  if (exists(path.join(imagesDir, 'logo.png'))) {
    await payload.create({
      collection: 'site-images',
      data: { key: 'logo.png', label: 'Логотип лицея', alt: 'Логотип академического лицея имени И.М. Губкина' },
      filePath: path.join(imagesDir, 'logo.png'),
      overrideAccess: true
    });
  }

  /* --- 3. Записи ------------------------------------------------------------- */

  const make = async (collection: string, data: Record<string, unknown>) =>
    payload.create({ collection: collection as never, data: data as never, overrideAccess: true });

  console.log('Направления…');
  for (const item of directions) {
    await make('directions', {
      title: item.title,
      description: item.description,
      intro: item.intro,
      image: await photoOf(item.image),
      study: toItems(item.study),
      subjects: toItems(item.subjects),
      skills: toItems(item.skills),
      activities: toItems(item.activities),
      next: toItems(item.next),
      slug: item.slug
    });
  }

  console.log('Частые вопросы…');
  for (const item of faq) await make('faq', { question: item.question, answer: item.answer });

  console.log('Новости…');
  for (const item of news) {
    await make('news', {
      title: item.title,
      category: item.category,
      // Временные даты помечены в data/news.ts — их нужно поправить в админке.
      date: item.date ?? '2026-09-01',
      excerpt: item.excerpt,
      image: await photoOf(item.image),
      body: paragraphsToLexical(item.body),
      published: true,
      slug: item.slug
    });
  }

  console.log('Преподаватели…');
  for (const item of teachers) {
    await make('teachers', {
      name: item.name,
      subject: item.subject,
      role: item.role,
      rank: item.rank,
      bio: item.bio ?? undefined,
      photo: await photoOf(item.photo),
      photoKind: 'poster',
      slug: item.slug
    });
  }

  console.log('Администрация…');
  const staff = [
    { level: 'director', member: director },
    ...administrationLevels.flatMap((level) => level.members.map((member) => ({ level: level.id, member })))
  ];
  for (const { level, member } of staff) {
    await make('staff', {
      level,
      surname: member.surname,
      givenNames: member.givenNames,
      position: member.position,
      degree: member.degree ?? undefined,
      cabinet: member.cabinet ?? undefined,
      scope: toItems(member.scope),
      photo: await photoOf(member.photo),
      photoKind: 'poster'
    });
  }

  console.log('Партнёры…');
  for (const item of partners) {
    await make('partners', {
      name: item.name,
      logo: item.logo ? await upload(item.logo, item.name) : undefined,
      onDark: Boolean(item.onDark)
    });
  }

  console.log('Клубы…');
  for (const club of clubs) {
    const photos: { photo: Id }[] = [];
    for (const image of club.photos) {
      const id = await photoOf(image);
      if (id) photos.push({ photo: id });
    }
    await make('clubs', {
      title: club.title,
      cover: await photoOf(club.cover),
      text: toItems(club.text),
      photos,
      slug: club.slug
    });
  }

  console.log('Инфраструктура…');
  for (const group of facilityGroups) {
    for (const [tile, list] of [['big', group.stats], ['small', group.items]] as const) {
      for (const item of list) {
        const photos: { photo: Id }[] = [];
        for (const image of item.photos) {
          const id = await photoOf(image);
          if (id) photos.push({ photo: id });
        }
        await make('facilities', {
          title: item.title,
          icon: item.icon,
          tile,
          count: 'count' in item ? (item.count ?? undefined) : undefined,
          text: item.text,
          photos,
          slug: item.slug
        });
      }
    }
  }

  /* --- 4. Тексты страниц ------------------------------------------------------ */

  console.log('Тексты страниц…');
  const global = (slug: string, data: Record<string, unknown>) =>
    payload.updateGlobal({ slug: slug as never, data: data as never, overrideAccess: true });

  const windows = [];
  for (const item of campusWindows) {
    windows.push({ title: item.title, href: item.href ?? undefined, image: await photoOf(item.image) });
  }

  await global('home-page', {
    aboutShort: about.short,
    why: { heading: why.heading, paragraphs: toItems(why.paragraphs), closing: toItems(why.closing) },
    manifesto: {
      lines: manifesto.lines.map((line) => ({ text: line.text, accent: line.accent ?? undefined })),
      label: manifesto.caption.label,
      place: manifesto.caption.place,
      source: manifesto.caption.source
    },
    programsIntro: { ...programsIntro },
    teachersIntro: { heading: toItems(teachersIntro.heading), text: teachersIntro.text },
    partnersIntro: { ...partnersIntro },
    socialsIntro: { ...socialsIntro },
    directorWord: { title: directorWord.title, quote: directorWord.quote },
    advantages: advantages.map((item) => ({ ...item })),
    lifeFrames: lifeFrames.map((frame) => ({ text: frame.text, overlay: frame.overlay })),
    campusIntro: { lead: campusIntro.lead, accent: campusIntro.accent, text: campusIntro.text },
    campusWindows: windows
  });

  const card = (id: string) => aboutCards.find((item) => item.id === id);
  await global('about-page', {
    heading: toItems(about.heading),
    paragraphs: toItems(about.paragraphs),
    flightGalleryIntro: { ...flightGalleryIntro },
    stats: {
      students: card('students')?.value ?? '500',
      studentsApprox: card('students')?.approx !== false,
      studentsLabel: card('students')?.label,
      directionsLabel: card('directions')?.label,
      teachersLabel: card('teachers')?.label,
      groupSize: card('group-size')?.value ?? '26',
      groupSizeLabel: card('group-size')?.label
    }
  });

  await global('admission-page', {
    intro: { heading: toItems(admissionIntro.heading), text: admissionIntro.text },
    steps: admissionSteps.map((step) => ({ ...step })),
    directionsPageIntro: { ...directionsPageIntro }
  });

  await global('campus-pages', {
    sport: {
      title: sportPage.title,
      menuLabel: sportPage.menuLabel,
      lead: sportPage.lead,
      text: sportPage.text,
      facts: { items: sportPage.facts.map((fact) => ({ count: fact.count, label: fact.label, icon: fact.icon })) },
      benefitsTitle: sportPage.benefitsTitle,
      benefits: sportPage.benefits.map((item) => ({ ...item })),
      partnersTitle: sportPage.partnersTitle,
      partnersText: sportPage.partnersText,
      joinTitle: sportPage.joinTitle,
      joinText: sportPage.joinText
    },
    grounds: {
      title: grounds.title,
      paragraphs: toItems(grounds.paragraphs),
      stats: grounds.stats.map((stat) => ({
        label: stat.label,
        count: stat.count ?? undefined,
        icon: stat.icon
      }))
    },
    facilitiesGroupTitle: facilityGroups[0]?.title
  });

  const c = site.contacts;
  await global('site-settings', {
    contacts: {
      phone: c.phone,
      addressFull: c.addressFull,
      addressLines: toItems(c.addressLines),
      city: c.city,
      email: c.email ?? undefined,
      mapQuery: c.mapQuery
    },
    socials: {
      telegramLabel: c.telegram?.label,
      telegramHref: c.telegram?.href,
      instagramLabel: c.instagram?.label,
      instagramHref: c.instagram?.href
    },
    seo: { title: site.seo.title, description: site.seo.description },
    seeded: true
  });

  await seedUzbek(payload);

  console.log('\nГотово. Откройте админку и войдите под созданным администратором.');
  process.exit(0);
}

/* Держит процесс живым, пока база отвечает: иначе Node может выйти посреди работы. */
const keepAlive = setInterval(() => undefined, 1000);

await main().catch((error) => {
  console.error(error);
  clearInterval(keepAlive);
  process.exit(1);
});
