import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { teacherRanks } from '@/data/teachers';
import { getTeachers } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { Container, Section } from '@/components/ui/Container';
import { TeachersByRank } from '@/components/sections/TeachersByRank';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { lyceumMenu } from '@/data/asideMenus';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Преподаватели лицея',
  description:
    'Педагоги академического лицея Губкина в Ташкенте: профессора, кандидаты наук, авторы научных статей и учебных программ. Предметы, должности и достижения.',
  path: '/teachers',
  keywords: ['преподаватели лицея Губкина', 'учителя академического лицея Ташкент']
});

export default async function TeachersPage() {
  const teachers = await getTeachers();
  const cards = await Promise.all(
    teachers.map(async (teacher) => ({ teacher, photo: await resolveImage(teacher.photo) }))
  );
  const groups = teacherRanks
    .map((rank) => ({
      ...rank,
      cards: cards.filter((card) => card.teacher.rank === rank.id)
    }))
    .filter((group) => group.cards.length > 0);

  return (
    <>
      <PageBanner
        title="Преподаватели и наставники"
        crumbs={[{ label: 'О лицее', href: '/about' }, { label: 'Преподаватели' }]}
      />
      <PageWithAside menu={lyceumMenu} activeHref="/teachers">
        <Section id="teachers">
          <Container>
            <TeachersByRank groups={groups} />
          </Container>
        </Section>
      </PageWithAside>
    </>
  );
}
