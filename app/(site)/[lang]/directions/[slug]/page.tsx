import type { Metadata } from 'next';
import { Link } from '@/components/i18n/Link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getDirection, getDirections, getSite } from '@/lib/cms';
import { pageMetadata, snippet } from '@/lib/seo';
import { fmt } from '@/lib/i18n/format';
import { htmlLang, localizePath } from '@/lib/i18n/config';
import { getI18n } from '@/lib/i18n/server';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container, Section } from '@/components/ui/Container';
import { Button, TextLink } from '@/components/ui/Button';
import { PageBanner } from '@/components/layout/PageBanner';
import { Reveal } from '@/components/animations/Reveal';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { cn } from '@/lib/utils';
import { PageWithAside } from '@/components/layout/PageWithAside';

type PageProps = { params: Promise<{ slug: string }> };

/**
 * Страницы направлений строятся из данных (data/directions.ts) —
 * один шаблон вместо пяти почти одинаковых файлов. Все URL
 * (/directions/economics, /technology, /finance, /it, /bioengineering)
 * генерируются статически на этапе сборки.
 */
export async function generateStaticParams() {
  return (await getDirections()).map((direction) => ({ slug: direction.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { locale, dict } = await getI18n();
  const direction = await getDirection(slug);

  if (!direction) return {};

  const d = dict.pages.direction;

  return pageMetadata({
    title: fmt(d.title, { title: direction.title }),
    description: snippet(
      fmt(d.description, {
        title: direction.title,
        description: direction.description,
        subjects: direction.subjects.join(', ').toLowerCase()
      })
    ),
    path: `/directions/${direction.slug}`,
    keywords: [fmt(d.keywordA, { title: direction.title }), fmt(d.keywordB, { title: direction.title })],
    locale
  });
}

/** Блок «характеристики направления»: подпись слева, список справа. */
function Spec({
  label,
  items,
  note
}: {
  label: string;
  items: string[];
  note?: string;
}) {
  return (
    <Reveal className="grid items-start gap-4 border-t border-line py-[clamp(28px,3.4vw,52px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[clamp(14px,3vw,70px)]">
      <h2 className="text-[clamp(17px,1.5vw,23px)] leading-tight font-bold tracking-[-0.02em]">
        {label}
      </h2>

      <div>
        <ul className="grid max-w-[56ch] gap-3">
          {items.map((item) => (
            <li
              key={item}
              className={cn(
                'relative pl-[26px] text-[clamp(15px,1.1vw,17px)] leading-relaxed',
                item.startsWith('[') ? 'text-subtle' : 'text-muted',
                'before:absolute before:top-[0.75em] before:left-0 before:h-px before:w-3 before:bg-blue before:content-[""]'
              )}
            >
              {item}
            </li>
          ))}
        </ul>
        {note ? <p className="mt-4 max-w-[48ch] text-[13.5px] text-subtle">{note}</p> : null}
      </div>
    </Reveal>
  );
}

export default async function DirectionPage({ params }: PageProps) {
  const { slug } = await params;
  const { locale, dict } = await getI18n();
  const d = dict.pages.direction;
  const [direction, directions, site] = await Promise.all([getDirection(slug), getDirections(), getSite()]);

  if (!direction) notFound();

  const others = directions.filter((item) => item.slug !== direction.slug);

  return (
    <>
      <PageBanner
        title={fmt(d.banner, { title: direction.title })}
        crumbs={[
          { label: dict.crumbs.admission, href: '/admission' },
          { label: dict.pages.directions.crumb, href: '/directions' }
        ]}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: fmt(dict.site.directionName, { title: direction.title }),
          description: direction.intro,
          url: `${site.origin}${localizePath(`/directions/${direction.slug}`, locale)}`,
          inLanguage: htmlLang[locale],
          provider: {
            '@type': 'EducationalOrganization',
            name: site.fullName,
            url: site.origin
          }
        }}
      />

      <PageWithAside menu="admission" activeHref={`/directions/${direction.slug}`}>
        <Section>
          <Container>
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-[clamp(28px,4vw,90px)]">
              <Reveal>
                <p className="max-w-[24ch] text-[clamp(20px,2.2vw,34px)] leading-[1.34] tracking-[-0.022em]">
                  {direction.intro}
                </p>
              </Reveal>

              <Reveal delay={120} className="grid gap-4.5 lg:pt-2">
                <p className="max-w-[38ch] text-[15px] text-muted">
                  {d.intro}
                </p>
                <p>
                  <TextLink href="/admission">{d.learnAdmission}</TextLink>
                </p>
              </Reveal>
            </div>
          </Container>
        </Section>

        <Section className="pt-0">
          <Container>
            <div className="border-b border-line">
              <Spec label={d.study} items={direction.study} />
              <Spec
                label={d.subjects}
                items={direction.subjects}
                note={d.subjectsNote}
              />
              <Spec label={d.skills} items={direction.skills} />
              <Spec
                label={d.activities}
                items={direction.activities}
                note={d.activitiesNote}
              />
              <Spec
                label={d.next}
                items={direction.next}
                note={d.nextNote}
              />
            </div>
          </Container>
        </Section>

        <Section className="pt-0">
          <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-line py-[var(--spacing-section)]">
              <h2 className="max-w-[18ch] text-[clamp(25px,3.2vw,46px)] leading-[1.04] font-bold tracking-[-0.032em]">
                <span className="block">{d.ctaLine1}{' '}</span>
                <span className="block">{fmt(d.ctaLine2, { title: direction.title })}</span>
              </h2>

              <div className="flex flex-wrap gap-3.5 max-sm:w-full">
                <MagneticButton className="max-sm:w-full">
                  <Button href="/admission" size="lg" className="max-sm:w-full">
                    {d.learnAdmission}
                  </Button>
                </MagneticButton>
                <Button
                  href={site.contacts.phoneHref}
                  variant="ghost"
                  size="lg"
                  arrow={false}
                  className="max-sm:w-full"
                >
                  {site.contacts.phone}
                </Button>
              </div>
            </Reveal>
          </Container>
        </Section>

        <Section className="pt-0">
          <Container>
            <h2 className="mb-6 text-label font-normal text-subtle uppercase">{d.others}</h2>
            <ul className="border-t border-line">
              {others.map((other) => (
                <Reveal as="li" key={other.id}>
                  <Link
                    href={`/directions/${other.slug}`}
                    className="group grid grid-cols-[44px_minmax(0,1fr)_30px] items-center gap-x-3 gap-y-1 border-b border-line py-[clamp(20px,2.2vw,30px)] transition-colors duration-200 ease-brand hover:text-blue lg:grid-cols-[56px_minmax(0,0.6fr)_minmax(0,1fr)_40px] lg:gap-[clamp(12px,2vw,32px)]"
                  >
                    <span aria-hidden="true" className="text-label text-subtle">
                      {other.number}
                    </span>
                    <span className="text-[clamp(18px,1.8vw,26px)] font-bold tracking-[0.01em]">
                      {other.titleUpper}
                    </span>
                    <span className="col-start-2 text-sm text-muted lg:col-start-3 lg:text-[15px]">
                      {other.description}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="col-start-3 size-5 justify-self-end transition-transform duration-500 ease-out-brand group-hover:translate-x-[5px] lg:col-start-4"
                    />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      </PageWithAside>
    </>
  );
}
