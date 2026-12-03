import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/site.config';
import { pageMetadata, snippet } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { rankLabel } from '@/data/teachers';
import { getTeachers, getTeacher } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { Container, Section } from '@/components/ui/Container';
import { TextLink } from '@/components/ui/Button';
import { TeacherCard } from '@/components/ui/TeacherCard';
import { TeacherPortrait } from '@/components/ui/TeacherPortrait';
import { Reveal } from '@/components/animations/Reveal';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { lyceumMenu } from '@/data/asideMenus';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const teachers = await getTeachers();
  return teachers.map((teacher) => ({ slug: teacher.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const teacher = await getTeacher(slug);

  if (!teacher) return {};

  const lead = `${teacher.name} — ${teacher.role.toLowerCase()}, ${teacher.subject.toLowerCase()}. Академический лицей Губкина, Ташкент.`;

  return pageMetadata({
    title: `${teacher.name} — преподаватель`,
    description: snippet(teacher.bio ? `${lead} ${teacher.bio}` : lead),
    path: `/teachers/${teacher.slug}`,
    type: 'profile'
  });
}

/**
 * Персональная страница преподавателя: портрет без печатного текста с
 * плаката, должность, предмет и полная справка. Сюда ведёт карточка — из
 * ленты на главной и из сетки /teachers, где справка обрезана многоточием.
 * Внизу — коллеги по предмету, чтобы страница не была тупиком.
 */
export default async function TeacherPage({ params }: PageProps) {
  const { slug } = await params;
  const [teacher, teachers] = await Promise.all([getTeacher(slug), getTeachers()]);

  if (!teacher) notFound();

  const photo = await resolveImage(teacher.photo);

  // Сначала коллеги по предмету, затем по званию — чтобы ряд не пустовал.
  const others = [
    ...teachers.filter((item) => item.slug !== teacher.slug && item.subject === teacher.subject),
    ...teachers.filter((item) => item.slug !== teacher.slug && item.subject !== teacher.subject && item.rank === teacher.rank)
  ].slice(0, 4);
  const otherPhotos = await Promise.all(others.map((item) => resolveImage(item.photo)));

  return (
    <>
      <PageBanner
        title={teacher.name}
        crumbs={[{ label: 'О лицее', href: '/about' }, { label: 'Преподаватели', href: '/teachers' }]}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: teacher.name,
          jobTitle: teacher.role,
          knowsAbout: teacher.subject,
          description: teacher.bio ?? undefined,
          url: `${site.origin}/teachers/${teacher.slug}`,
          worksFor: {
            '@type': 'EducationalOrganization',
            name: site.fullName,
            url: site.origin
          }
        }}
      />

      <PageWithAside menu={lyceumMenu} activeHref="/teachers">
        <Section className="pb-0">
          <Container>
            <div className="grid gap-[clamp(28px,4vw,64px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
              <Reveal>
                <TeacherPortrait
                  photo={photo}
                  sizes="(max-width: 900px) 100vw, 460px"
                  className="aspect-4/5 rounded-media"
                  priority
                  quality={88}
                />
              </Reveal>

              <Reveal className="min-w-0 lg:pt-4">
                <p className="mb-4 text-label text-blue uppercase">{rankLabel(teacher.rank)}</p>
                <dl className="grid gap-px border-t border-line bg-line sm:grid-cols-2">
                  <div className="bg-white py-5 pr-5">
                    <dt className="mb-1.5 text-[12.5px] text-subtle">Предмет</dt>
                    <dd className="text-[17px] font-bold">{teacher.subject}</dd>
                  </div>
                  <div className="bg-white py-5 pr-5 sm:pl-5">
                    <dt className="mb-1.5 text-[12.5px] text-subtle">Должность</dt>
                    <dd className="text-[17px] font-bold">{teacher.role}</dd>
                  </div>
                </dl>

                {teacher.bio ? (
                  <div className="mt-8 border-t border-line pt-8">
                    <h2 className="mb-4 text-label font-normal text-subtle uppercase">
                      О преподавателе
                    </h2>
                    <p className="max-w-[56ch] text-[clamp(16px,1.15vw,18px)] leading-[1.75] text-muted">
                      {teacher.bio}
                    </p>
                  </div>
                ) : null}

                <div className="mt-10">
                  <TextLink href="/teachers">Все преподаватели</TextLink>
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>

        {others.length > 0 ? (
          <Section>
            <Container>
              <h2 className="mb-6 text-label font-normal text-subtle uppercase">
                Другие преподаватели
              </h2>
              <Reveal
                stagger={0.09}
                childSelector=":scope > a"
                className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4"
              >
                {others.map((item, index) => (
                  <Link
                    key={item.id}
                    href={`/teachers/${item.slug}`}
                    aria-label={item.name}
                    className="group block h-full outline-offset-4"
                  >
                    <TeacherCard
                      teacher={item}
                      photo={otherPhotos[index]}
                      sizes="(max-width: 560px) 50vw, (max-width: 900px) 33vw, 300px"
                    />
                  </Link>
                ))}
              </Reveal>
            </Container>
          </Section>
        ) : null}
      </PageWithAside>

    </>
  );
}
