import { mapLink } from '@/site.config';
import { getSite } from '@/lib/cms';
import { Container, Section } from '@/components/ui/Container';
import { Lines } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/animations/Reveal';
import { MapEmbed } from '@/components/sections/MapEmbed';

/** Контакты + карта (подгружается по клику). */
export async function Contacts({ heading = 'Контакты' }: { heading?: string }) {
  const site = await getSite();

  return (
    <Section id="contacts">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-[clamp(32px,4.5vw,90px)] xl:gap-8">
          <Reveal>
            <h2 className="mb-4 text-h2">{heading}</h2>

            <p className="mb-8 max-w-[34ch] text-[clamp(16px,1.25vw,19px)] leading-normal text-ink">
              <Lines
                lines={[
                  'Академический лицей при филиале',
                  'РГУ нефти и газа имени И.М. Губкина',
                  'в Ташкенте'
                ]}
              />
            </p>

            <p className="mb-8 max-w-[48ch] text-[15px] leading-[1.7] text-muted">
              Лицей находится в Бектемирском районе Ташкента, в массиве Водник. По вопросам
              поступления звоните в приёмную комиссию, пишите в Telegram или приезжайте лично —
              мы всегда рады познакомиться.
            </p>

            <dl className="mb-8 border-t border-line">
              <div className="grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-4 border-b border-line py-5 lg:grid-cols-[120px_minmax(0,1fr)] xl:grid-cols-[88px_minmax(0,1fr)] xl:gap-3">
                <dt className="text-label text-subtle uppercase">Адрес</dt>
                <dd className="text-[clamp(15px,1.2vw,18px)] leading-normal font-bold tracking-[-0.01em]">
                  <Lines lines={[...site.contacts.addressLines, site.contacts.city]} />
                </dd>
              </div>

              <div className="grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-4 border-b border-line py-5 lg:grid-cols-[120px_minmax(0,1fr)] xl:grid-cols-[88px_minmax(0,1fr)] xl:gap-3">
                <dt className="text-label text-subtle uppercase">Телефон</dt>
                <dd className="text-[clamp(15px,1.2vw,18px)] font-bold tracking-[-0.01em]">
                  <a
                    href={site.contacts.phoneHref}
                    className="border-b border-transparent transition-colors duration-200 ease-brand hover:border-blue hover:text-blue"
                  >
                    {site.contacts.phone}
                  </a>
                </dd>
              </div>

              <div className="grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-4 border-b border-line py-5 lg:grid-cols-[120px_minmax(0,1fr)] xl:grid-cols-[88px_minmax(0,1fr)] xl:gap-3">
                <dt className="text-label text-subtle uppercase">Telegram</dt>
                <dd className="text-[clamp(15px,1.2vw,18px)] font-bold tracking-[-0.01em]">
                  {site.contacts.telegram ? (
                    <a
                      href={site.contacts.telegram.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-transparent transition-colors duration-200 ease-brand hover:border-blue hover:text-blue"
                    >
                      {site.contacts.telegram.label}
                    </a>
                  ) : null}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3.5">
              <Button href={site.contacts.phoneHref} arrow={false} className="max-sm:w-full">
                Позвонить
              </Button>
              <Button href={mapLink(site.contacts.mapQuery)} variant="ghost" className="max-sm:w-full">
                Открыть карту
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <MapEmbed address={site.contacts.addressFull} mapQuery={site.contacts.mapQuery} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
