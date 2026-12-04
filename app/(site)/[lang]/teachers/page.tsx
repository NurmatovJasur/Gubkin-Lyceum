import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { teacherRanks } from '@/data/teachers';
import { getTeachers } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { Container, Section } from '@/components/ui/Container';
import { TeachersByRank } from '@/components/sections/TeachersByRank';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.teachers;
  return pageMetadata({
    title: d.title,
    description: d.description,
    path: '/teachers',
    keywords: d.keywords,
    locale
  });
}

export default async function TeachersPage() {
  const { dict } = await getI18n();
  const teachers = await getTeachers();
  const cards = await Promise.all(
    teachers.map(async (teacher) => ({ teacher, photo: await resolveImage(teacher.photo) }))
  );
  const groups = teacherRanks
    .map((rank) => ({
      ...rank,
      label: dict.ranks[rank.id],
      cards: cards.filter((card) => card.teacher.rank === rank.id)
    }))
    .filter((group) => group.cards.length > 0);

  return (
    <>
      <PageBanner
        title={dict.pages.teachers.banner}
        crumbs={[
          { label: dict.crumbs.about, href: '/about' },
          { label: dict.pages.teachers.crumb }
        ]}
      />
      <PageWithAside menu="lyceum" activeHref="/teachers">
        <Section id="teachers">
          <Container>
            <TeachersByRank groups={groups} />
          </Container>
        </Section>
      </PageWithAside>
    </>
  );
}
