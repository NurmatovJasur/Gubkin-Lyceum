import type { Metadata } from 'next';
import { getAdministration } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { AdminChart, type ChartLevel } from '@/components/sections/AdminChart';
import { Container, Section } from '@/components/ui/Container';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.administration;
  return pageMetadata({
    title: d.title,
    description: d.description,
    path: '/administration',
    keywords: d.keywords,
    locale
  });
}

/**
 * Страница «Администрация».
 *
 * Схема подчинения сверху вниз: директор, под ним заместители, ниже —
 * административные службы и специалисты лицея (психолог, руководитель
 * физического воспитания, руководитель информационно-ресурсного центра).
 * Связи между уровнями прочерчиваются по мере прокрутки
 * (см. components/sections/AdminChart.tsx).
 *
 * Фотографии из `public/images/admin-NN.jpg` — печатные карточки, поэтому
 * здесь выводится только кадр портрета, а ФИО и должность набираются
 * вёрсткой из data/administration.ts: такой текст переводится,
 * индексируется и читается экранными дикторами.
 */
export default async function AdministrationPage() {
  const { dict } = await getI18n();
  const { director, levels: administrationLevels } = await getAdministration();
  const levels: ChartLevel[] = await Promise.all(
    [
      {
        id: 'director',
        number: '01',
        title: dict.adminLevels.director.title,
        caption: dict.adminLevels.director.caption,
        members: [director]
      },
      ...administrationLevels
    ].map(async (level) => ({
      ...level,
      title: dict.adminLevels[level.id as keyof typeof dict.adminLevels]?.title ?? level.title,
      caption: dict.adminLevels[level.id as keyof typeof dict.adminLevels]?.caption ?? level.caption,
      members: await Promise.all(
        level.members.map(async (member) => ({
          ...member,
          image: await resolveImage(member.photo)
        }))
      )
    }))
  );

  return (
    <>
      <PageBanner
        title={dict.pages.administration.banner}
        crumbs={[
          { label: dict.crumbs.about, href: '/about' },
          { label: dict.pages.administration.crumb }
        ]}
      />

      <PageWithAside menu="lyceum" activeHref="/administration">
        <Section className="relative overflow-hidden bg-mist">
          {/* Фон схемы: сетка точек, растворяющаяся к краям. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-line-strong"
            style={{
              backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              opacity: 0.45,
              maskImage: 'radial-gradient(68% 52% at 50% 38%, #000, transparent)',
              WebkitMaskImage: 'radial-gradient(68% 52% at 50% 38%, #000, transparent)'
            }}
          />

          <Container className="relative">
            <AdminChart levels={levels} />
          </Container>
        </Section>
      </PageWithAside>

    </>
  );
}
