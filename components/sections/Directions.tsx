import { directions } from '@/data/directions';
import { Container, Section } from '@/components/ui/Container';
import { ProgramCard } from '@/components/ui/ProgramCard';
import { Reveal } from '@/components/animations/Reveal';
import styles from './Programs.module.css';

/** Крупная сетка направлений на странице «Направления». */
export function Directions() {
  return (
    <Section id="directions">
      <Container>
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
