import type { Metadata } from 'next';
import { Link } from '@/components/i18n/Link';
import { notFound } from 'next/navigation';
import { pageMetadata, snippet } from '@/lib/seo';
import { fmt } from '@/lib/i18n/format';
import { localizePath } from '@/lib/i18n/config';
import { getI18n } from '@/lib/i18n/server';
import { JsonLd } from '@/components/seo/JsonLd';
import { getSite, getTeachers, getTeacher } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { Container, Section } from '@/components/ui/Container';
import { TextLink } from '@/components/ui/Button';
import { TeacherCard } from '@/components/ui/TeacherCard';
import { TeacherPortrait } from '@/components/ui/TeacherPortrait';
import { Reveal } from '@/components/animations/Reveal';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageWithAside } from '@/components/layout/PageWithAside';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const teachers = await getTeachers();
  return teachers.map((teacher) => ({ slug: teacher.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { locale, dict } = await getI18n();
  const teacher = await getTeacher(slug);

  if (!teacher) return {};

  const d = dict.pages.teacher;
  const lead = fmt(d.lead, {
    name: teacher.name,
    role: teacher.role.toLowerCase(),
    subject: teacher.subject.toLowerCase()
  });

  return pageMetadata({
    title: fmt(d.title, { name: teacher.name }),
    description: snippet(teacher.bio ? `${lead} ${teacher.bio}` : lead),
    path: `/teachers/${teacher.slug}`,
    type: 'profile',
    locale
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
  const { locale, dict } = await getI18n();
  const d = dict.pages.teacher;
  const [site, teacher, teachers] = await Promise.all([getSite(), getTeacher(slug), getTeachers()]);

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
        crumbs={[
          { label: dict.crumbs.about, href: '/about' },
          { label: dict.pages.teachers.crumb, href: '/teachers' }
        ]}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: teacher.name,
          jobTitle: teacher.role,
          knowsAbout: teacher.subject,
          description: teacher.bio ?? undefined,
          url: `${site.origin}${localizePath(`/teachers/${teacher.slug}`, locale)}`,
          worksFor: {
            '@type': 'EducationalOrganization',
            name: site.fullName,
            url: site.origin
          }
        }}
      />

      <PageWithAside menu="lyceum" activeHref="/teachers">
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
                <p className="mb-4 text-label text-blue uppercase">{dict.ranks[teacher.rank]}</p>
                <dl className="grid gap-px border-t border-line bg-line sm:grid-cols-2">
                  <div className="bg-white py-5 pr-5">
                    <dt className="mb-1.5 text-[12.5px] text-subtle">{d.subject}</dt>
                    <dd className="text-[17px] font-bold">{teacher.subject}</dd>
                  </div>
                  <div className="bg-white py-5 pr-5 sm:pl-5">
                    <dt className="mb-1.5 text-[12.5px] text-subtle">{d.position}</dt>
                    <dd className="text-[17px] font-bold">{teacher.role}</dd>
                  </div>
                </dl>

                {teacher.bio ? (
                  <div className="mt-8 border-t border-line pt-8">
                    <h2 className="mb-4 text-label font-normal text-subtle uppercase">
                      {d.about}
                    </h2>
                    <p className="max-w-[56ch] text-[clamp(16px,1.15vw,18px)] leading-[1.75] text-muted">
                      {teacher.bio}
                    </p>
                  </div>
                ) : null}

                <div className="mt-10">
                  <TextLink href="/teachers">{d.all}</TextLink>
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>

        {others.length > 0 ? (
          <Section>
            <Container>
              <h2 className="mb-6 text-label font-normal text-subtle uppercase">
                {d.others}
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
