import type { Metadata } from 'next';
import { getNews } from '@/lib/cms';
import { resolveImage } from '@/lib/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { Container, Section } from '@/components/ui/Container';
import { NewsCard } from '@/components/ui/NewsCard';
import { Reveal } from '@/components/animations/Reveal';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { getI18n } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  const d = dict.pages.news;
  return pageMetadata({
    title: d.title,
    description: d.description,
    path: '/news',
    keywords: d.keywords,
    locale
  });
}

export default async function NewsPage() {
  const { dict } = await getI18n();
  const news = await getNews();
  const images = await Promise.all(news.map((article) => resolveImage(article.image)));

  return (
    <>
      <PageBanner
        title={dict.pages.news.banner}
        crumbs={[{ label: dict.crumbs.newsEvents }, { label: dict.pages.news.crumb }]}
      />

      <PageWithAside menu="news" activeHref="/news">
        <Section>
          <Container>
            <Reveal
              stagger={0.09}
              childSelector=":scope > div"
              className="grid gap-x-[clamp(18px,2vw,34px)] gap-y-[clamp(26px,3vw,52px)] sm:grid-cols-2 lg:grid-cols-3"
            >
              {news.map((article, index) => (
                <div key={article.id}>
                  <NewsCard
                    article={article}
                    image={images[index]}
                    priority={index === 0}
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
