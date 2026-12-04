import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { FAQ } from '@/components/sections/FAQ';
import { AdmissionSteps } from '@/components/sections/AdmissionSteps';
import { JsonLd } from '@/components/seo/JsonLd';
import { getFaq } from '@/lib/cms';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.admission;
  return pageMetadata({
    title: d.title,
    description: d.description,
    path: '/admission',
    keywords: d.keywords,
    locale
  });
}

/**
 * Страница «Поступление»: пять шагов (в первом — карточки направлений) и частые вопросы.
 *
 * Сроки и перечень документов на конкретный год здесь не фиксируются
 * (см. data/admission.ts) — страница ведёт к приёмной комиссии. Ответы на
 * частые вопросы дублируются в микроразметке FAQPage.
 */
export default async function AdmissionPage() {
  const { dict } = await getI18n();
  const faq = await getFaq();
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
  };

  return (
    <>
      <PageBanner
        title={dict.pages.admission.banner}
        crumbs={[{ label: dict.crumbs.admission }, { label: dict.pages.admission.crumb }]}
      />

      <JsonLd data={faqJsonLd} />

      <PageWithAside menu="admission" activeHref="/admission">
        <AdmissionSteps />
        <FAQ faq={faq} />
      </PageWithAside>
    </>
  );
}
