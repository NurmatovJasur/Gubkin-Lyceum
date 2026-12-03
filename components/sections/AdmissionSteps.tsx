import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getDirections, getSite, getSiteContent } from '@/lib/cms';
import { Container, Section } from '@/components/ui/Container';
import { Lines } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

/**
 * «Как поступить в лицей» — единственный блок страницы поступления.
 *
 * Пять шагов в editorial-строках: номер, заголовок с подводкой и пояснение.
 * В первом шаге сразу под текстом стоят карточки направлений — ссылки на их
 * страницы (так выбор направления и список направлений не дублируются в двух
 * секциях). Карточка имеет фиксированную высоту, заголовок и описание
 * обрезаются, поэтому сетка не меняется от длины текста.
 */
export async function AdmissionSteps() {
  const [site, directions, content] = await Promise.all([getSite(), getDirections(), getSiteContent()]);
  const { admissionIntro, admissionSteps } = content;

  return (
    <Section id="steps" className="bg-cloud">
      <Container>
        <Reveal className="mb-[var(--spacing-heading)] grid items-end gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[clamp(28px,5vw,110px)]">
          <h2 className="text-h2">
            <Lines lines={admissionIntro.heading} />
          </h2>
          <p className="max-w-[48ch] text-body text-muted">{admissionIntro.text}</p>
        </Reveal>

        <ol className="border-b border-line-strong">
          {admissionSteps.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-x-4 gap-y-3 border-t border-line-strong py-[var(--spacing-section-sm)] sm:grid-cols-[52px_minmax(0,1fr)] sm:gap-x-5 lg:grid-cols-[72px_minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-x-[clamp(16px,3vw,64px)]"
            >
              <span
                aria-hidden="true"
                className="pt-1.5 text-[13px] font-bold tracking-[0.12em] text-blue"
              >
                {step.number}
              </span>

              <div className="min-w-0">
                <h3 className="mb-3 text-h3 wrap-anywhere">{step.title}</h3>
                <p className="max-w-[38ch] text-body text-ink wrap-anywhere">{step.lead}</p>
              </div>

              <p className="col-start-2 max-w-[52ch] text-body text-muted wrap-anywhere lg:col-start-3 lg:max-w-[46ch] lg:pt-1.5">
                {step.text}
              </p>

              {index === 0 ? (
                <ul className="col-span-2 mt-3 grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:col-start-2 lg:mt-4 [&>li:last-child:nth-child(odd)]:sm:col-span-2">
                  {directions.map((direction) => (
                    <li key={direction.id}>
                      <Link
                        href={`/directions/${direction.slug}`}
                        className="group grid h-[112px] grid-cols-[32px_minmax(0,1fr)_24px] items-start gap-x-3 pt-5 rounded-edge border border-line bg-white px-4 transition-colors duration-200 ease-brand hover:border-blue sm:h-[104px] sm:px-5"
                      >
                        <span aria-hidden="true" className="pt-1 text-label text-subtle">
                          {direction.number}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[clamp(18px,1.5vw,22px)] leading-tight font-bold tracking-[-0.02em] transition-colors duration-200 group-hover:text-blue">
                            {direction.title}
                          </span>
                          <span className="mt-1 line-clamp-2 block text-[14.5px] leading-snug text-muted">
                            {direction.description}
                          </span>
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-5 self-center justify-self-end transition-transform duration-500 ease-out-brand group-hover:translate-x-[4px]"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-[var(--spacing-heading)]">
          <p className="max-w-[62ch] text-body text-muted">
            Сроки приёма, перечень документов и формат вступительных испытаний уточняются на
            каждый учебный год. Актуальную информацию даёт приёмная комиссия:{' '}
            <a
              href={site.contacts.phoneHref}
              className="border-b border-current font-bold whitespace-nowrap text-blue"
            >
              {site.contacts.phone}
            </a>
            {content.phoneNote ? ` (${content.phoneNote})` : null}
            .
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
