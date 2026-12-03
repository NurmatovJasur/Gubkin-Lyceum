import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getDirection, getDirections, getSite } from '@/lib/cms';
import { pageMetadata, snippet } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container, Section } from '@/components/ui/Container';
import { Button, TextLink } from '@/components/ui/Button';
import { PageBanner } from '@/components/layout/PageBanner';
import { Reveal } from '@/components/animations/Reveal';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { cn } from '@/lib/utils';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { admissionMenu } from '@/data/asideMenus';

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
  const direction = await getDirection(slug);

  if (!direction) return {};

  return pageMetadata({
    title: `Направление «${direction.title}»`,
    description: snippet(
      `Направление «${direction.title}» в лицее Губкина (Ташкент): ${direction.description} Предметы: ${direction.subjects.join(', ').toLowerCase()}. Небольшие группы, подготовка к вузу.`
    ),
    path: `/directions/${direction.slug}`,
    keywords: [
      `${direction.title} лицей Ташкент`,
      `направление ${direction.title} академический лицей`
    ]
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
  const [direction, directions, site] = await Promise.all([getDirection(slug), getDirections(), getSite()]);

  if (!direction) notFound();

  const others = directions.filter((item) => item.slug !== direction.slug);

  return (
    <>
      <PageBanner
        title={`Направление «${direction.title}» в лицее Губкина`}
        crumbs={[{ label: 'Поступление', href: '/admission' }, { label: 'Направления', href: '/directions' }]}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: `Направление «${direction.title}»`,
          description: direction.intro,
          url: `${site.origin}/directions/${direction.slug}`,
          inLanguage: 'ru',
          provider: {
            '@type': 'EducationalOrganization',
            name: site.fullName,
            url: site.origin
          }
        }}
      />

      <PageWithAside menu={admissionMenu} activeHref={`/directions/${direction.slug}`}>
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
                  Занятия ведут опытные преподаватели лицея, а подготовка к поступлению в вуз
                  начинается с первых уроков. Подробности учебного плана расскажут в приёмной
                  комиссии.
                </p>
                <p>
                  <TextLink href="/admission">Узнать о поступлении</TextLink>
                </p>
              </Reveal>
            </div>
          </Container>
        </Section>

        <Section className="pt-0">
          <Container>
            <div className="border-b border-line">
              <Spec label="Что изучают" items={direction.study} />
              <Spec
                label="Основные предметы"
                items={direction.subjects}
                note="Профильные дисциплины направления. Полный учебный план — в приёмной комиссии лицея."
              />
              <Spec label="Какие навыки получают учащиеся" items={direction.skills} />
              <Spec
                label="Проекты, олимпиады, мероприятия"
                items={direction.activities}
                note="Состав мероприятий обновляется каждый учебный год — свежие новости смотрите в разделе «Новости»."
              />
              <Spec
                label="Куда можно поступать дальше"
                items={direction.next}
                note="Вузы-партнёры лицея и филиал РГУ нефти и газа имени И.М. Губкина. Выбор специальности остаётся за выпускником."
              />
            </div>
          </Container>
        </Section>

        <Section className="pt-0">
          <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-line py-[var(--spacing-section)]">
              <h2 className="max-w-[18ch] text-[clamp(25px,3.2vw,46px)] leading-[1.04] font-bold tracking-[-0.032em]">
                <span className="block">Хотите учиться{' '}</span>
                <span className="block">на направлении «{direction.title}»?</span>
              </h2>

              <div className="flex flex-wrap gap-3.5 max-sm:w-full">
                <MagneticButton className="max-sm:w-full">
                  <Button href="/admission" size="lg" className="max-sm:w-full">
                    Узнать о поступлении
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
            <h2 className="mb-6 text-label font-normal text-subtle uppercase">Другие направления</h2>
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
