import { getSiteContent, getTeachers } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TeachersMarquee } from '@/components/sections/TeachersMarquee';

/**
 * Секция «Преподаватели» — бегущая лента портретов (см. TeachersMarquee):
 * едет сама, останавливается и раскрывает карточку преподавателя по клику.
 */
export async function Teachers() {
  const [teachers, { teachersIntro }] = await Promise.all([getTeachers(), getSiteContent()]);
  const cards = await Promise.all(
    teachers.map(async (teacher) => ({
      teacher,
      photo: await resolveImage(teacher.photo)
    }))
  );

  return (
    <Section id="teachers">
      <Container>
        <SectionHeading
          heading={teachersIntro.heading}
          text={teachersIntro.text}
          split
        />
      </Container>

      <TeachersMarquee cards={cards} />
    </Section>
  );
}
