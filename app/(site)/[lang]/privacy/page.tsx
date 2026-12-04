import type { Metadata } from 'next';
import { getSite } from '@/lib/cms';
import { PageBanner } from '@/components/layout/PageBanner';
import { Container, Section } from '@/components/ui/Container';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { fmt } from '@/lib/i18n/format';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.privacy;
  return pageMetadata({ title: d.title, description: d.description, path: '/privacy', noindex: true, locale });
}

/**
 * Политика конфиденциальности.
 *
 * Текст описывает фактическое поведение сайта: форм, регистрации,
 * аналитики и рекламных cookie на нём нет. Если появятся форма заявки или
 * счётчики (Яндекс.Метрика, Google Analytics), раздел нужно дополнить.
 * Перед публикацией текст стоит показать юристу лицея.
 */
export default async function PrivacyPage() {
  const { dict } = await getI18n();
  const d = dict.pages.privacy;
  const { contacts } = await getSite();

  return (
    <>
      <PageBanner
        title={d.banner}
        crumbs={[{ label: dict.crumbs.about, href: '/about' }, { label: d.crumb }]}
      />

      <PageWithAside menu="lyceum">
        <Section>
          <Container>
            <div className="grid max-w-[64ch] gap-7 text-base leading-[1.75] text-muted">
              <p className="text-ink">{d.intro}</p>

              {d.sections.map((section) => (
                <div key={section.title}>
                  <h2 className="mb-2 text-[clamp(17px,1.4vw,21px)] font-bold tracking-[-0.015em] text-ink">
                    {section.title}
                  </h2>
                  <p>{section.text}</p>
                </div>
              ))}

              <p>
                {d.contactLead}{' '}
                <a href={contacts.phoneHref} className="border-b border-current text-blue">
                  {contacts.phone}
                </a>{' '}
                {fmt(d.contactTail, { address: contacts.addressFull })}
              </p>
            </div>
          </Container>
        </Section>
      </PageWithAside>
    </>
  );
}
