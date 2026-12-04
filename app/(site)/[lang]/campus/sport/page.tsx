import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/components/i18n/Link';
import {
  ArrowRight,
  Brain,
  Dumbbell,
  HeartPulse,
  Medal,
  Phone,
  Target,
  Trophy,
  Users,
  type LucideIcon
} from 'lucide-react';
import { getAdministration, getPartners, getSite, getSiteContent } from '@/lib/cms';
import { fmt } from '@/lib/i18n/format';
import { getI18n } from '@/lib/i18n/server';
import { resolveImage, resolveImages } from '@/lib/images';
import type { SportPageContent } from '@/lib/cms';
import { pageMetadata } from '@/lib/seo';
import { CampusShell } from '@/components/campus/CampusShell';
import { PhotoGrid } from '@/components/campus/Gallery';
import { TeacherPortrait } from '@/components/ui/TeacherPortrait';
import { Button } from '@/components/ui/Button';
import styles from '@/components/campus/campus.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.sport;
  return pageMetadata({
    title: d.title,
    description: d.description,
    path: '/campus/sport',
    keywords: d.keywords,
    locale
  });
}

const factIcons: Record<SportPageContent['facts'][number]['icon'], LucideIcon> = {
  gym: Dumbbell,
  medal: Medal,
  trophy: Trophy
};

const benefitIcons: Record<SportPageContent['benefits'][number]['icon'], LucideIcon> = {
  heart: HeartPulse,
  focus: Brain,
  team: Users,
  target: Target
};

export default async function SportPage() {
  const { dict } = await getI18n();
  const d = dict.pages.sport;
  const [content, administration, partners, site, ruAdministration, ruPartners] = await Promise.all([
    getSiteContent(),
    getAdministration(),
    getPartners(),
    getSite(),
    getAdministration('ru'),
    getPartners('ru')
  ]);
  const sportPage = content.sport;

  /*
   * Руководитель физвоспитания и заместитель по работе с молодёжью.
   * Ищем по русским данным (порядок записей одинаков во всех языках),
   * а показываем перевод — так поиск не ломается при смене языка.
   */
  const coachIndex = ruAdministration.all.findIndex((member) => member.surname === 'Киршин');
  const youthIndex = ruAdministration.all.findIndex((member) =>
    member.position.includes('по работе с молодёжью')
  );
  const coach = coachIndex >= 0 ? administration.all[coachIndex] : undefined;
  const youthDeputy = youthIndex >= 0 ? administration.all[youthIndex] : undefined;
  const sportSchools = partners.filter((_, index) =>
    ruPartners[index]?.name.startsWith('Спортивная школа')
  );

  /* Заглушки без файлов не показываем: серые прямоугольники выглядят как поломка. */
  const [resolvedPhotos, coachPhoto] = await Promise.all([
    resolveImages([...sportPage.photos]),
    coach ? resolveImage(coach.photo) : Promise.resolve(null)
  ]);
  const photos = resolvedPhotos.filter((photo) => !photo.isPlaceholder);

  return (
    <CampusShell
      title={sportPage.title}
      crumbs={[{ label: dict.crumbs.life }, { label: sportPage.menuLabel }]}
      menu="life"
      activeHref="/campus/sport"
    >
      {/* 1. Вступление и фото */}
      <section className={styles.block} aria-labelledby="sport-intro">
        <h2 id="sport-intro" className={styles.blockTitle}>
          {d.movement}
        </h2>
        <div className={`${styles.content} mb-4 max-w-[68ch]`}>
          <p className="!text-ink">{sportPage.lead}</p>
          <p>{sportPage.text}</p>
        </div>
        {photos.length > 0 ? <PhotoGrid photos={photos} /> : null}
      </section>

      {/* 2. Плитки-факты */}
      <section className={styles.block} aria-label={d.facts}>
        <ul className="grid gap-3 sm:grid-cols-3">
          {sportPage.facts.map((fact) => {
            const Icon = factIcons[fact.icon];
            return (
              <li key={fact.id}>
                <div className={styles.groundTile}>
                  <div className={styles.statInfo}>
                    <span className={styles.statCount}>{fact.count}</span>
                    <h3 className={styles.statLabel}>{fact.label}</h3>
                  </div>
                  <div className={styles.groundIcon}>
                    <Icon aria-hidden="true" strokeWidth={1.4} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 3. Наставник */}
      {coach && coachPhoto ? (
        <section className={styles.block} aria-labelledby="sport-coach">
          <h2 id="sport-coach" className={styles.blockTitle}>
            {d.coachTitle}
          </h2>
          <div className="grid items-center gap-5 sm:grid-cols-[168px_minmax(0,1fr)] sm:gap-7">
            <TeacherPortrait
              photo={coachPhoto}
              sizes="(max-width: 575px) 100vw, 168px"
              className="aspect-4/5 w-full max-w-[220px] rounded-[12px] sm:max-w-none"
            />
            <div className="min-w-0">
              <p className="text-[clamp(20px,2vw,26px)] leading-tight font-bold tracking-[-0.02em] wrap-anywhere">
                {coach.surname} {coach.givenNames}
              </p>
              <p className="mt-2 text-[15px] text-muted">{coach.position}</p>
              {coach.degree ? (
                <p className="mt-1 text-[15px] font-bold text-blue">{coach.degree}</p>
              ) : null}
              <ul className="mt-4 flex flex-wrap gap-2">
                {coach.scope.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-mist px-3.5 py-1.5 text-[13.5px] text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {/* 4. Зачем спорт */}
      <section className={styles.block} aria-labelledby="sport-benefits">
        <h2 id="sport-benefits" className={styles.blockTitle}>
          {sportPage.benefitsTitle}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {sportPage.benefits.map((item) => {
            const Icon = benefitIcons[item.icon];
            return (
              <li
                key={item.title}
                className="grid h-[148px] grid-cols-[48px_minmax(0,1fr)] content-start gap-x-4 rounded-[12px] border border-line bg-mist p-4"
              >
                <span className="flex size-12 items-center justify-center rounded-[10px] bg-white text-blue">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-[17px] leading-tight font-bold tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-4 text-[14.5px] leading-snug text-muted">
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 5. Партнёры */}
      <section className={styles.block} aria-labelledby="sport-partners">
        <h2 id="sport-partners" className={styles.blockTitle}>
          {sportPage.partnersTitle}
        </h2>
        <p className="mb-4 max-w-[64ch] text-[15px] leading-snug text-muted">
          {sportPage.partnersText}
        </p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {sportSchools.map((school) => (
            <li
              key={school.name}
              className="grid h-[176px] grid-rows-[minmax(0,1fr)_auto] rounded-[12px] border border-line bg-white p-4"
            >
              <div className="relative">
                {school.logo ? (
                  <Image
                    src={school.logo}
                    alt=""
                    fill
                    sizes="(max-width: 575px) 100vw, 220px"
                    className="object-contain"
                  />
                ) : (
                  <span className="flex h-full items-center justify-center text-blue">
                    <Trophy aria-hidden="true" className="size-12" strokeWidth={1.2} />
                  </span>
                )}
              </div>
              <p className="mt-3 line-clamp-2 min-h-[2.7em] text-center text-[13.5px] leading-snug text-muted">
                {school.name}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Как записаться */}
      <section className={styles.block} aria-labelledby="sport-join">
        <h2 id="sport-join" className={styles.blockTitle}>
          {sportPage.joinTitle}
        </h2>
        <p className="mb-4 max-w-[64ch] text-[15px] leading-snug text-muted">
          {sportPage.joinText}
        </p>

        {youthDeputy ? (
          <div className="mb-5 rounded-[12px] border border-line bg-mist p-4">
            <p className="text-[17px] leading-tight font-bold wrap-anywhere">
              {youthDeputy.surname} {youthDeputy.givenNames}
            </p>
            <p className="mt-1.5 text-[14.5px] text-muted">
              {youthDeputy.position}
              {youthDeputy.cabinet ? fmt(d.cabinet, { n: youthDeputy.cabinet }) : ''}
            </p>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Button href={site.contacts.phoneHref} arrow={false} className="max-sm:w-full">
            <span className="inline-flex items-center gap-2">
              <Phone aria-hidden="true" className="size-4" />
              {site.contacts.phone}
            </span>
          </Button>
          <Button href="/campus/club" variant="ghost" className="max-sm:w-full">
            {d.clubs}
          </Button>
        </div>

        <p className="mt-5 text-[14.5px] text-muted">
          {d.gymHint}{' '}
          <Link
            href="/campus/facilities/gym"
            className="inline-flex items-center gap-1 border-b border-current font-bold text-blue"
          >
            {d.gymLink}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          .
        </p>
      </section>
    </CampusShell>
  );
}
