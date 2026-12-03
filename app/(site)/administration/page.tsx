import type { Metadata } from 'next';
import { getAdministration } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { AdminChart, type ChartLevel } from '@/components/sections/AdminChart';
import { Container, Section } from '@/components/ui/Container';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { lyceumMenu } from '@/data/asideMenus';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Администрация лицея',
  description:
    'Руководство академического лицея Губкина в Ташкенте: директор, заместители, бухгалтерия, отдел кадров, психолог и специалисты. Кабинеты и вопросы.',
  path: '/administration',
  keywords: ['директор лицея Губкина', 'администрация лицея Ташкент']
});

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
  const { director, levels: administrationLevels } = await getAdministration();
  const levels: ChartLevel[] = await Promise.all(
    [
      { id: 'director', number: '01', title: 'Директор', caption: 'Руководство лицеем', members: [director] },
      ...administrationLevels
    ].map(async (level) => ({
      ...level,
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
        title="Руководство лицея"
        crumbs={[{ label: 'О лицее', href: '/about' }, { label: 'Администрация' }]}
      />

      <PageWithAside menu={lyceumMenu} activeHref="/administration">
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
