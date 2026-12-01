'use client';

import { useRef, type CSSProperties } from 'react';
import type { AdminMember, ResolvedImage } from '@/types';
import {
  gsap,
  useIsomorphicLayoutEffect,
  prefersReducedMotion,
  isMobile,
  revealInBatches,
  watchLayout
} from '@/lib/gsap';
import { PersonCard } from '@/components/ui/PersonCard';
import { cn } from '@/lib/utils';
import styles from './AdminChart.module.css';

/** За столько секунд свет проходит один отрезок (см. AdminChart.module.css). */
const STEP = 0.4;
/** Сдвиг волны между уровнями: четыре отрезка — от ствола до карточек. */
const LEVEL_STEPS = 4;

/** Момент, когда свет входит в отрезок: `level` — номер связи (с 1). */
const flowDelay = (level: number, step: number): number =>
  ((level - 1) * LEVEL_STEPS + step) * STEP;

/** Сотрудник с уже разрешённым путём к фотографии (resolveImage — серверный). */
export type ChartMember = AdminMember & { image: ResolvedImage };

export type ChartLevel = {
  id: string;
  number: string;
  title: string;
  caption?: string;
  members: ChartMember[];
};

/**
 * Схема руководства лицея.
 *
 * Страница устроена как настоящая организационная диаграмма: директор, под
 * ним заместители, ниже — административные службы и специалисты лицея.
 * Уровень вмещает до трёх карточек (см. `gridFor`). Связи между уровнями не
 * нарисованы заранее — они **прочерчиваются по мере прокрутки** (scrub),
 * поэтому структура собирается у читателя на глазах, а не просто всплывает.
 *
 * Сами карточки — общий для сайта `PersonCard`: сотрудник администрации
 * выглядит ровно так же, как преподаватель на /teachers, и имеет те же
 * размеры. Шире только карточка директора (см. `gridFor`).
 *
 * Все движения живут в одном `gsap.context` и снимаются в cleanup, чтобы
 * ScrollTrigger не «залипал» при навигации App Router.
 *
 * По прочерченным линиям непрерывно бежит свет: от директора вниз, расходясь
 * по ветвям к карточкам (`Flow`, стили — AdminChart.module.css). Чтобы линии
 * доходили до карточек и не обрывались между уровнями, за заголовком уровня
 * идут отводы (`Tails`), а между двумя карточками — центральный ствол. Они
 * лежат поверх раскладки (`absolute`) и карточки не сдвигают.
 *
 * Движение:
 *   1. номер уровня (фоновая цифра)  — медленный parallax;
 *   2. заголовок уровня               — короткое появление, один раз;
 *   3. линии схемы                    — рисуются scrub'ом вслед за скроллом;
 *   4. карточки                       — поднимаются из плоскости (rotateX).
 *
 * Наведение на карточку — такое же, как у преподавателей, и живёт в CSS
 * внутри `PersonCard`, поэтому здесь его нет.
 *
 * При `prefers-reduced-motion` не навешивается ничего: стартовое
 * `opacity: 0` снимается правилом `[data-reveal]` в globals.css.
 */
export function AdminChart({ levels }: { levels: ChartLevel[] }) {
  const root = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const element = root.current;
    if (!element || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      /* --- 1–2. Заголовки уровней ------------------------------------- */
      gsap.utils.toArray<HTMLElement>('[data-level-head]').forEach((head) => {
        gsap.fromTo(
          head.querySelectorAll('[data-reveal]'),
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: head, start: 'top 88%', once: true }
          }
        );

        const ghost = head.querySelector('[data-ghost]');
        if (ghost) {
          gsap.fromTo(
            ghost,
            { yPercent: 14 },
            {
              yPercent: -14,
              ease: 'none',
              scrollTrigger: {
                trigger: head,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
              }
            }
          );
        }
      });

      /* --- 3. Линии схемы --------------------------------------------- */
      gsap.utils.toArray<HTMLElement>('[data-connector]').forEach((node) => {
        const stem = node.querySelector('[data-line="stem"]');
        const dot = node.querySelector('[data-node]');
        const bars = node.querySelectorAll('[data-line="bar"]');
        const drops = node.querySelectorAll('[data-line="drop"]');
        // Отводы к карточкам и ствол лежат уже в блоке уровня, рядом со связью.
        const tails = node.parentElement?.querySelectorAll('[data-line="tail"]') ?? [];

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: node,
            start: 'top 92%',
            end: 'bottom 60%',
            scrub: 0.5
          }
        });

        timeline
          .fromTo(stem, { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 1 })
          .fromTo(dot, { scale: 0 }, { scale: 1, ease: 'back.out(2.4)', duration: 0.35 })
          .fromTo(bars, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.5 }, '<')
          .fromTo(drops, { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 0.9 }, '>-0.1')
          .fromTo(tails, { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 0.9 });
      });

      /* --- 4. Карточки ------------------------------------------------- */
      gsap.utils.toArray<HTMLElement>('[data-cards]').forEach((group) => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', group);

        if (isMobile()) {
          revealInBatches(
            cards,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
          );
          return;
        }

        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 46,
            rotateX: -9,
            transformOrigin: 'center bottom',
            transformPerspective: 900
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.95,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 85%', once: true }
          }
        );
      });
    }, root);

    const unwatch = isMobile() ? watchLayout() : undefined;

    return () => {
      unwatch?.();
      context.revert();
    };
  }, []);

  return (
    <div ref={root} className="relative [--admin-card:317px] [--admin-gap:14px]">
      <ol className="grid justify-items-center">
        {levels.map((level, index) => {
          const columns = level.members.length;
          // Между двумя карточками есть зазор по центру — там ствол идёт дальше вниз.
          const trunk = index > 0 && columns === 2 && index < levels.length - 1;

          return (
            <li key={level.id} className="grid w-full justify-items-center">
              {index > 0 ? <Connector columns={columns} level={index} trunk={trunk} /> : null}

              <div className="relative grid w-full justify-items-center">
                {trunk ? (
                  <span
                    data-line="tail"
                    aria-hidden="true"
                    className="absolute inset-y-0 left-1/2 -ml-[0.5px] block w-px origin-top bg-line-strong"
                  >
                    <Flow direction="down" delay={flowDelay(index, 3)} />
                  </span>
                ) : null}

                <div className="relative grid w-full">
                  {index > 0 ? <Tails columns={columns} level={index} /> : null}
                  <LevelHead level={level} />
                </div>

                <ul
                  data-cards
                  className={cn(
                    'relative grid w-full justify-center gap-[var(--admin-gap)]',
                    gridFor(columns)
                  )}
                >
                  {level.members.map((member) => (
                    <li key={member.id} className="min-w-0">
                      <AdminCard member={member} lead={index === 0} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Сетка уровня.
 *
 * Ширина карточки и зазор повторяют сетку преподавателей на /teachers
 * (`--admin-card` и `--admin-gap` заданы в корне компонента): на мобильных —
 * две колонки, на десктопе карточка той же ширины, что и у преподавателя.
 * Исключение — директор: единственная карточка уровня в полтора раза шире
 * остальных, а на узких экранах занимает всю ширину.
 *
 * Колонки объявлены через `minmax(0, …)`, поэтому ряд сжимается по ширине
 * контейнера, а не вылезает за него. Классы перечислены статически:
 * Tailwind собирает только то, что видит в коде.
 *
 * Эту же сетку берёт ветвление (`Connector`) — число колонок и контрольная
 * точка обязаны совпадать, иначе линии разъедутся с карточками.
 */
const gridFor = (count: number): string => {
  if (count === 1) {
    return 'grid-cols-[minmax(0,calc(var(--admin-card)*1.5))]';
  }

  if (count === 2) {
    return 'grid-cols-[repeat(2,minmax(0,var(--admin-card)))]';
  }

  return 'grid-cols-[repeat(2,minmax(0,var(--admin-card)))] sm:grid-cols-[repeat(3,minmax(0,var(--admin-card)))]';
};

/** Заголовок уровня: крупный номер фоном и подпись поверх него. */
function LevelHead({ level }: { level: ChartLevel }) {
  return (
    <header
      data-level-head
      className="relative mb-[clamp(26px,3vw,44px)] grid w-full justify-items-center pt-[clamp(14px,2.4vw,34px)]"
    >
      <span
        data-ghost
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[clamp(14px,2.6vw,38px)] z-[1] block text-center text-[clamp(76px,11vw,168px)] leading-none font-bold tracking-[-0.05em] text-ink/[0.045] select-none"
      >
        {level.number}
      </span>

      <h2 data-reveal className="relative bg-mist px-3 text-center text-eyebrow text-muted uppercase">
        {level.title}
      </h2>

      {level.caption ? (
        <p data-reveal className="relative mt-2.5 bg-mist px-3 text-center text-[13px] text-subtle">
          {level.caption}
        </p>
      ) : null}
    </header>
  );
}

/**
 * Связь между уровнями схемы.
 *
 * Ветвление собрано на той же сетке, что и карточки: каждая колонка рисует
 * свою половину горизонтальной перекладины (до середины зазора) и вертикаль
 * вниз. Поэтому линии всегда попадают ровно в центры карточек при любой
 * ширине экрана — без замеров в JavaScript.
 *
 * Уровень из трёх карточек ниже `sm` переносится в две колонки — ветвиться
 * там не на что, поэтому такой уровень получает один вертикальный отвод по
 * центру, а перекладина появляется только с `sm`.
 *
 * Трансформации здесь задаёт GSAP, поэтому на анимируемых элементах нет
 * ни одной Tailwind-утилиты трансформации: GSAP переписывает `transform`
 * целиком и класс вроде `-translate-x-1/2` был бы потерян. Центрирование
 * сделано отрицательными отступами и `mx-auto`.
 */
function Connector({
  columns,
  level,
  trunk
}: {
  columns: number;
  level: number;
  trunk: boolean;
}) {
  const branch = 'h-[clamp(32px,3.6vw,58px)]';
  const wraps = columns > 2;

  return (
    <div data-connector aria-hidden="true" className="w-full">
      {/* Ствол от предыдущего уровня. */}
      <div className="relative mx-auto h-[clamp(28px,3.2vw,52px)] w-px">
        <span
          data-line="stem"
          className="absolute inset-x-0 top-0 block h-full origin-top bg-line-strong"
        >
          <Flow direction="down" delay={flowDelay(level, 0)} />
        </span>
      </div>

      {/* Узел ветвления — на стыке ствола и перекладины. */}
      <div className="relative mx-auto h-0 w-px">
        <span
          data-node
          className="absolute top-0 left-0 -mt-[4.5px] -ml-[4px] block size-[9px] rounded-full border-2 border-mist bg-blue"
        />
      </div>

      {columns > 1 ? (
        <>
          <div
            className={cn(
              'relative w-full justify-center gap-[var(--admin-gap)]',
              wraps ? 'hidden sm:grid' : 'grid',
              branch,
              gridFor(columns)
            )}
          >
            {Array.from({ length: columns }, (_, column) => {
              // Положение колонки относительно центра: минус — левее, плюс — правее.
              const side = column - (columns - 1) / 2;
              // Сколько отрезков перекладины свет проходит до этой колонки.
              const reach = Math.ceil(Math.abs(side));

              return (
                <span key={column} className="relative block min-w-0">
                  {column > 0 ? (
                    <span
                      data-line="bar"
                      className="absolute top-0 right-1/2 block h-px w-[calc(50%+var(--admin-gap)/2)] origin-right bg-line-strong"
                    >
                      {/* Левая половина колонки светится, если свет здесь идёт от центра. */}
                      {side >= 0 ? (
                        <Flow
                          direction={side === 0 ? 'left' : 'right'}
                          delay={flowDelay(level, side === 0 ? 1 : reach)}
                        />
                      ) : null}
                    </span>
                  ) : null}

                  {column < columns - 1 ? (
                    <span
                      data-line="bar"
                      className="absolute top-0 left-1/2 block h-px w-[calc(50%+var(--admin-gap)/2)] origin-left bg-line-strong"
                    >
                      {side <= 0 ? (
                        <Flow
                          direction={side === 0 ? 'right' : 'left'}
                          delay={flowDelay(level, side === 0 ? 1 : reach)}
                        />
                      ) : null}
                    </span>
                  ) : null}

                  <span
                    data-line="drop"
                    className="absolute top-0 left-1/2 -ml-[0.5px] block h-full w-px origin-top bg-line-strong"
                  >
                    <Flow direction="down" delay={flowDelay(level, reach + 1)} />
                  </span>
                </span>
              );
            })}

            {/* Начало центрального ствола: от узла прямо вниз, мимо двух карточек. */}
            {trunk ? (
              <span
                data-line="drop"
                className="absolute top-0 left-1/2 -ml-[0.5px] block h-full w-px origin-top bg-line-strong"
              >
                <Flow direction="down" delay={flowDelay(level, 2)} />
              </span>
            ) : null}
          </div>

          {/* Мобильные: три карточки переносятся в две колонки — ветвиться некуда. */}
          {wraps ? (
            <div className={cn('relative mx-auto w-px sm:hidden', branch)}>
              <span
                data-line="drop"
                className="absolute inset-x-0 top-0 block h-full origin-top bg-line-strong"
              >
                <Flow direction="down" delay={flowDelay(level, 1)} />
              </span>
            </div>
          ) : null}
        </>
      ) : (
        <div className={cn('relative mx-auto w-px', branch)}>
          <span
            data-line="drop"
            className="absolute inset-x-0 top-0 block h-full origin-top bg-line-strong"
          >
            <Flow direction="down" delay={flowDelay(level, 1)} />
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Отводы от ветвления до карточек — за заголовком уровня.
 *
 * Лежат абсолютным слоем на всю высоту заголовка вместе с его нижним отступом
 * (контейнер обнимает `LevelHead`, а `mb` у того не схлопывается внутри grid),
 * поэтому высоту блока не меняют. Сетка та же, что у карточек, — отвод
 * попадает ровно в центр карточки.
 */
function Tails({ columns, level }: { columns: number; level: number }) {
  const wraps = columns > 2;
  const line = 'block w-px origin-top bg-line-strong';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className={cn(
          'h-full w-full justify-center gap-[var(--admin-gap)]',
          wraps ? 'hidden sm:grid' : 'grid',
          gridFor(columns)
        )}
      >
        {Array.from({ length: columns }, (_, column) => {
          const reach = Math.ceil(Math.abs(column - (columns - 1) / 2));

          return (
            <span key={column} className="relative block min-w-0">
              <span data-line="tail" className={cn(line, 'absolute inset-y-0 left-1/2 -ml-[0.5px]')}>
                <Flow direction="down" delay={flowDelay(level, reach + 2)} />
              </span>
            </span>
          );
        })}
      </div>

      {wraps ? (
        <span
          data-line="tail"
          className={cn(line, 'absolute inset-y-0 left-1/2 -ml-[0.5px] sm:hidden')}
        >
          <Flow direction="down" delay={flowDelay(level, 2)} />
        </span>
      ) : null}
    </div>
  );
}

/** Искра, бегущая по отрезку схемы. Кладётся внутрь самой линии. */
function Flow({
  direction,
  delay
}: {
  direction: 'down' | 'left' | 'right';
  delay: number;
}) {
  return (
    <span
      className={cn(styles.flow, styles[direction])}
      style={{ '--delay': `${delay.toFixed(1)}s` } as CSSProperties}
    />
  );
}

/**
 * Карточка сотрудника — тот же `PersonCard`, что и у преподавателей.
 *
 * Поля ложатся на общий дизайн так: справка — учёная степень, а если её нет,
 * круг вопросов сотрудника; ФИО; должность строкой градиентом.
 *
 * `data-card` — цель появления при скролле, `data-reveal` снимает стартовую
 * прозрачность при `prefers-reduced-motion`.
 */
function AdminCard({ member, lead = false }: { member: ChartMember; lead?: boolean }) {
  const sizes = lead
    ? '(max-width: 640px) 100vw, 480px'
    : '(max-width: 640px) 50vw, 320px';

  return (
    <article data-card data-reveal className="group h-full">
      <PersonCard
        photo={member.image}
        sizes={sizes}
        priority={lead}
        note={member.degree ?? member.scope.join(' · ')}
        name={`${member.surname} ${member.givenNames}`}
        meta={member.position}
      />
    </article>
  );
}
