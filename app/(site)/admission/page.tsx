import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { FAQ } from '@/components/sections/FAQ';
import { AdmissionSteps } from '@/components/sections/AdmissionSteps';
import { JsonLd } from '@/components/seo/JsonLd';
import { getFaq } from '@/lib/cms';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { admissionMenu } from '@/data/asideMenus';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Поступление в лицей',
  description:
    'Как поступить в академический лицей Губкина в Ташкенте: выбор направления, документы, вступительные испытания, ответы на частые вопросы и контакты приёмной комиссии.',
  path: '/admission',
  keywords: ['как поступить в лицей', 'документы для поступления в лицей', 'приёмная комиссия лицея Ташкент']
});

/**
 * Страница «Поступление»: пять шагов (в первом — карточки направлений) и частые вопросы.
 *
 * Сроки и перечень документов на конкретный год здесь не фиксируются
 * (см. data/admission.ts) — страница ведёт к приёмной комиссии. Ответы на
 * частые вопросы дублируются в микроразметке FAQPage.
 */
export default async function AdmissionPage() {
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
        title="Поступление в академический лицей"
        crumbs={[{ label: 'Поступление' }, { label: 'Как поступить' }]}
      />

      <JsonLd data={faqJsonLd} />

      <PageWithAside menu={admissionMenu} activeHref="/admission">
        <AdmissionSteps />
        <FAQ faq={faq} />
      </PageWithAside>
    </>
  );
}
