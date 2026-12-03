import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articleParagraphs, getArticle, getNews, getSite } from '@/lib/cms';
import { pageMetadata, snippet } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { resolveImage } from '@/lib/images';
import { Container, Section } from '@/components/ui/Container';
import { TextLink } from '@/components/ui/Button';
import { NewsCard } from '@/components/ui/NewsCard';
import { Media } from '@/components/ui/Media';
import { RichText } from '@/components/ui/RichText';
import { Reveal } from '@/components/animations/Reveal';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { newsMenu } from '@/data/asideMenus';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getNews()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) return {};

  return pageMetadata({
    title: article.title,
    description: snippet(`${article.excerpt} ${articleParagraphs(article)[0] ?? ''}`),
    path: `/news/${article.slug}`,
    type: 'article',
    publishedTime: article.date ?? undefined
  });
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const [article, news, site] = await Promise.all([getArticle(slug), getNews(), getSite()]);

  if (!article) notFound();

  const image = await resolveImage(article.image);
  const related = news.filter((item) => item.slug !== article.slug).slice(0, 3);
  const relatedImages = await Promise.all(related.map((item) => resolveImage(item.image)));
  const pending = article.title.startsWith('[');

  return (
    <>
      <PageBanner
        title={article.title}
        crumbs={[{ label: 'Новости и события', href: '/news' }, { label: 'Новости', href: '/news' }]}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.excerpt,
          articleSection: article.category,
          inLanguage: 'ru',
          ...(article.date ? { datePublished: article.date, dateModified: article.date } : {}),
          image: `${site.origin}${image.src}`,
          mainEntityOfPage: `${site.origin}/news/${article.slug}`,
          author: { '@type': 'Organization', name: site.name, url: site.origin },
          publisher: { '@type': 'Organization', name: site.fullName, url: site.origin }
        }}
      />

      <PageWithAside menu={newsMenu} activeHref="/news">
        <Section className="pb-0">
          <Container>
            <Reveal>
              <p className="mb-4 text-label text-blue uppercase">{article.category}</p>
              {/* h1 стоит в баннере и обрезан двумя строками — здесь название целиком. */}
              <h2 className={`text-h3 wrap-anywhere hyphens-auto ${pending ? 'text-subtle' : ''}`}>
                {article.title}
              </h2>
            </Reveal>

            <ImageReveal className="mt-10 aspect-16/9">
              <Media image={image} sizes="(max-width: 1440px) 100vw, 1440px" priority quality={85} />
            </ImageReveal>
          </Container>
        </Section>

        <Section>
          <Container>
            <Reveal className="grid max-w-[64ch] gap-5 text-[clamp(16px,1.15vw,18px)] leading-[1.75] text-muted">
              <p className="text-[clamp(19px,1.6vw,24px)] leading-[1.5] text-ink">
                {article.excerpt}
              </p>
              {article.richBody ? null : article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>

            {article.richBody ? (
              <Reveal className="mt-5 max-w-[64ch]">
                <RichText data={article.richBody} />
              </Reveal>
            ) : null}

            <Reveal className="mt-12 border-t border-line pt-6">
              <TextLink href="/news">Все новости</TextLink>
            </Reveal>
          </Container>
        </Section>

        <Section className="pt-0">
          <Container>
            <h2 className="mb-6 text-label font-normal text-subtle uppercase">Читайте также</h2>
            <Reveal
              stagger={0.09}
              childSelector=":scope > div"
              className="grid gap-x-[clamp(18px,2vw,34px)] gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {related.map((item, index) => (
                <div key={item.id}>
                  <NewsCard
                    article={item}
                    image={relatedImages[index]}
                    sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 30vw"
                  />
                </div>
              ))}
            </Reveal>
          </Container>
        </Section>
      </PageWithAside>
    </>
  );
}
