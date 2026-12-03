import type { Metadata } from 'next';
import { getSiteContent } from '@/lib/cms';
import { aboutImage, aboutGallery, lifeGallery } from '@/data/gallery';
import { resolveImage, resolveImages } from '@/lib/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { Container, Section } from '@/components/ui/Container';
import { Media } from '@/components/ui/Media';
import { Reveal } from '@/components/animations/Reveal';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { Gallery } from '@/components/sections/Gallery';
import { Statistics } from '@/components/sections/Statistics';
import { Advantages } from '@/components/sections/Advantages';
import { PhotoGallery } from '@/components/sections/PhotoGallery';
import { WhyGubkin } from '@/components/sections/WhyGubkin';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { lyceumMenu } from '@/data/asideMenus';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'О лицее в Ташкенте',
  description:
    'Академический лицей при филиале РГУ нефти и газа имени И.М. Губкина в Ташкенте: пять направлений, опытные педагоги, международные проекты и вузы-партнёры.',
  path: '/about'
});

export default async function AboutPage() {
  const [portrait, gallery, photos, { about, flightGalleryIntro }] = await Promise.all([
    resolveImage(aboutImage),
    resolveImages(aboutGallery),
    resolveImages(lifeGallery),
    getSiteContent()
  ]);

  return (
    <>
      <PageBanner
        title="Академический лицей Губкина в Ташкенте"
        crumbs={[{ label: 'О лицее' }, { label: 'О нас' }]}
      />

      <PageWithAside menu={lyceumMenu} activeHref="/about">
        <Section>
          <Container>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[clamp(32px,5vw,110px)]">
              <Reveal className="grid max-w-[60ch] gap-5">
                {about.paragraphs.map((text, index) => (
                  <p
                    key={text}
                    className={
                      index === 0
                        ? 'text-[clamp(19px,1.85vw,28px)] leading-[1.4] tracking-[-0.015em]'
                        : 'text-[clamp(15px,1.1vw,17.5px)] leading-[1.7] text-muted'
                    }
                  >
                    {text}
                  </p>
                ))}
              </Reveal>

              <ImageReveal className="aspect-4/3 lg:aspect-4/5">
                <Media image={portrait} sizes="(max-width: 900px) 100vw, 45vw" />
              </ImageReveal>
            </div>

            <Reveal className="mt-[var(--spacing-section)]">
              <Gallery images={gallery} label="Фотографии лицея" sizes="(max-width: 900px) 100vw, 90vw" />
            </Reveal>
          </Container>
        </Section>

        <Statistics />
        <WhyGubkin />
        <Advantages />
      </PageWithAside>
      <PhotoGallery images={photos} intro={flightGalleryIntro} />
    </>
  );
}
