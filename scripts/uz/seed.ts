/**
 * Добавляет в базу узбекский перевод: русские записи остаются как есть,
 * а узбекский вариант каждого текста сохраняется рядом (locale: 'uz').
 * Вызывается в конце `npm run seed` или отдельно: `npm run seed:uz`.
 */
import type { Payload } from 'payload';
import { teachers } from '../../data/teachers';
import { paragraphsToLexical } from '../../lib/cms/richtext';
import { clubsUz, facilitiesUz } from './campus';
import { directionsUz, faqUz } from './directions';
import { newsUz } from './news';
import { aboutUz, admissionPageUz, campusPagesUz, homeUz, partnersUz, siteSettingsUz } from './pages';
import {
  degreeUz,
  positionUz,
  scopeUz,
  teacherBioUz,
  teacherRoleUz,
  teacherSubjectUz,
  translit
} from './people';

type Json = Record<string, unknown>;

/** Эти поля заменяются целиком, а не по частям (редактор статьи). */
const REPLACE = new Set(['body']);

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Накладывает узбекские тексты на русскую запись: строки-«ряды» (`id`),
 * значки и числа берутся из русской записи, поэтому структура не ломается.
 */
function merge(base: unknown, patch: unknown): unknown {
  if (Array.isArray(patch)) {
    const rows = Array.isArray(base) ? base : [];
    return patch.map((item, index) => merge(rows[index], item));
  }
  if (isObject(patch)) {
    const source = isObject(base) ? base : {};
    const out: Json = { ...source };
    for (const [key, value] of Object.entries(patch)) {
      out[key] = REPLACE.has(key) ? value : merge(source[key], value);
    }
    return out;
  }
  return patch;
}

const clean = (doc: Json): Json => {
  const { id: _id, createdAt: _created, updatedAt: _updated, ...rest } = doc;
  void _id;
  void _created;
  void _updated;
  return rest;
};

const items = (values: readonly string[]) => values.map((text) => ({ text }));

export async function seedUzbek(payload: Payload) {
  const all = async (collection: string): Promise<Json[]> =>
    (
      await payload.find({
        collection: collection as never,
        locale: 'ru' as never,
        fallbackLocale: null,
        sort: '_order',
        limit: 500,
        depth: 0,
        overrideAccess: true
      })
    ).docs as unknown as Json[];

  const save = async (collection: string, doc: Json, patch: Json) => {
    await payload.update({
      collection: collection as never,
      id: doc.id as never,
      locale: 'uz' as never,
      data: merge(clean(doc), patch) as never,
      overrideAccess: true
    });
  };

  console.log('Узбекский перевод…');

  for (const doc of await all('directions')) {
    const t = directionsUz[String(doc.slug)];
    if (!t) continue;
    await save('directions', doc, {
      title: t.title,
      description: t.description,
      intro: t.intro,
      study: items(t.study),
      subjects: items(t.subjects),
      skills: items(t.skills),
      activities: items(t.activities),
      next: items(t.next)
    });
  }

  const faqDocs = await all('faq');
  for (const [index, doc] of faqDocs.entries()) {
    const t = faqUz[index];
    if (t) await save('faq', doc, { question: t.question, answer: t.answer });
  }

  for (const doc of await all('news')) {
    const t = newsUz[String(doc.slug)];
    if (!t) continue;
    await save('news', doc, {
      title: t.title,
      excerpt: t.excerpt,
      body: paragraphsToLexical(t.body)
    });
  }

  const byName = new Map(teachers.map((teacher) => [teacher.name, teacher]));
  for (const doc of await all('teachers')) {
    const teacher = byName.get(String(doc.name));
    if (!teacher) continue;
    await save('teachers', doc, {
      name: translit(teacher.name),
      subject: teacherSubjectUz(teacher.subject) ?? teacher.subject,
      role: teacherRoleUz(teacher.role) ?? teacher.role,
      bio: teacherBioUz[teacher.id] ?? teacher.bio ?? undefined
    });
  }

  for (const doc of await all('staff')) {
    const position = String(doc.position ?? '');
    const degree = doc.degree ? String(doc.degree) : undefined;
    const scope = Array.isArray(doc.scope) ? (doc.scope as { text?: string }[]) : [];
    await save('staff', doc, {
      surname: translit(String(doc.surname)),
      givenNames: translit(String(doc.givenNames)),
      position: positionUz[position] ?? position,
      degree: degree ? (degreeUz[degree] ?? degree) : undefined,
      scope: scope.map((row) => ({ text: scopeUz[row.text ?? ''] ?? row.text }))
    });
  }

  /* В названиях бывают неразрывные пробелы — сравниваем без них. */
  const norm = (text: string) => text.replace(/\s+/g, ' ').trim();
  const partnerNames = new Map(Object.entries(partnersUz).map(([ru, uzName]) => [norm(ru), uzName]));
  for (const doc of await all('partners')) {
    const name = partnerNames.get(norm(String(doc.name)));
    if (name) await save('partners', doc, { name });
  }

  for (const doc of await all('clubs')) {
    const t = clubsUz[String(doc.slug)];
    if (t) await save('clubs', doc, { title: t.title, text: items(t.text) });
  }

  for (const doc of await all('facilities')) {
    const t = facilitiesUz[String(doc.slug)];
    if (t) await save('facilities', doc, { title: t.title, text: t.text });
  }

  const global = async (slug: string, patch: Json) => {
    const doc = (await payload.findGlobal({
      slug: slug as never,
      locale: 'ru' as never,
      fallbackLocale: null,
      depth: 0,
      overrideAccess: true
    })) as unknown as Json;
    await payload.updateGlobal({
      slug: slug as never,
      locale: 'uz' as never,
      data: merge(clean(doc), patch) as never,
      overrideAccess: true
    });
  };

  await global('home-page', homeUz as unknown as Json);
  await global('about-page', aboutUz as unknown as Json);
  await global('admission-page', admissionPageUz as unknown as Json);
  await global('campus-pages', campusPagesUz as unknown as Json);
  await global('site-settings', siteSettingsUz as unknown as Json);

  console.log('Узбекский перевод готов.');
}
