import { getDirections, getSiteContent } from '@/lib/cms';
import { Container, Section } from '@/components/ui/Container';
import { ProgramCard } from '@/components/ui/ProgramCard';
import { Reveal } from '@/components/animations/Reveal';
import styles from './Programs.module.css';

/** Крупная сетка направлений на странице «Направления». */
export async function Directions() {
  const [directions, { directionsPageIntro }] = await Promise.all([getDirections(), getSiteContent()]);

  return (
    <Section id="directions">
      <Container>
        <Reveal className="mb-[var(--spacing-heading)] grid max-w-[64ch] gap-3">
          <p className="text-[clamp(19px,1.85vw,28px)] leading-[1.4] tracking-[-0.015em]">
            {directionsPageIntro.lead}
          </p>
          <p className="text-[clamp(15px,1.1vw,17.5px)] leading-[1.7] text-muted">
            {directionsPageIntro.text}
          </p>
        </Reveal>

        <Reveal
          stagger={0.09}
          childSelector=":scope > div"
          className={`${styles.large} grid gap-3 lg:grid-cols-2 lg:gap-[clamp(12px,1.5vw,26px)] xl:gap-3.5 xl:[&>div:last-child:nth-child(odd)]:col-span-2 xl:[&>div:last-child:nth-child(odd)]:aspect-[8/3]`}
        >
          {directions.map((direction) => (
            <div key={direction.id} className="aspect-[4/5] sm:aspect-[3/2] lg:aspect-[4/3]">
              <ProgramCard direction={direction} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
