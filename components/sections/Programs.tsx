import { getDirections, getSiteContent } from '@/lib/cms';
import { ProgramCard } from '@/components/ui/ProgramCard';
import { AosReveal } from '@/components/animations/AosReveal';
import styles from './Programs.module.css';

/**
 * «Направления и программы» — вёрстка секции `#program-section`
 * с newuu.uz/en/, наполненная направлениями лицея из data/directions.ts.
 *
 * Разметка повторяет оригинал узел в узел: заголовок с градиентным вторым
 * словом, ряд карточек, внутри каждой — подложка-фотография, шапка
 * (заголовок + иконка), разделитель и ссылка «Подробнее».
 *
 * Стили — Programs.module.css (там же перечислены отличия от оригинала).
 *
 * Появление при прокрутке — AOS-поведение оригинала: `fade-right`, то есть
 * карточка выезжает слева (`translate3d(-100px, 0, 0)` → 0) и при прокрутке
 * назад уезжает обратно влево (`once: false`). Карточки идут цепочкой —
 * `data-aos-delay` с шагом 100мс, так что вторая строка подхватывает первую.
 * Воспроизведено на GSAP ScrollTrigger — components/animations/AosReveal.tsx.
 */
export async function Programs() {
  const [directions, { programsIntro }] = await Promise.all([getDirections(), getSiteContent()]);

  return (
    <section id="directions" className={styles.section}>
      <h2 className={styles.sectionTitle}>
        {programsIntro.heading} <span>{programsIntro.headingAccent}</span>
      </h2>

      <AosReveal className={styles.row}>
        {directions.map((direction, index) => (
          <div
            key={direction.id}
            data-aos="fade-right"
            data-aos-duration="500"
            data-aos-delay={String(index * 100)}
          >
            <ProgramCard direction={direction} />
          </div>
        ))}
      </AosReveal>
    </section>
  );
}
