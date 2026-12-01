'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

/** Сколько «рисуется» схема, прежде чем уступить место настоящей карте. */
const INTRO_MS = 1800;
/** Если карта так и не ответила, схему всё равно убираем. */
const LOAD_TIMEOUT_MS = 8000;

/**
 * Анимация открытия карты: пока грузится настоящая карта, поверх неё рисуется
 * схема. Занимает весь родительский блок — размеры задаёт он.
 */
export function ExpandMap({ src, title }: { src: string; title: string }) {
  const reduceMotion = useReducedMotion() ?? false;
  const [introDone, setIntroDone] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const intro = window.setTimeout(() => setIntroDone(true), reduceMotion ? 0 : INTRO_MS);
    const fallback = window.setTimeout(() => setTimedOut(true), LOAD_TIMEOUT_MS);

    return () => {
      window.clearTimeout(intro);
      window.clearTimeout(fallback);
    };
  }, [reduceMotion]);

  const showSketch = !(introDone && (loaded || timedOut));

  return (
    <>
      <iframe
        src={src}
        title={title}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 size-full border-0"
      />

      <AnimatePresence>
        {showSketch ? (
          <motion.div
            key="sketch"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden bg-cloud"
            initial={false}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.12 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeInOut' }}
          >
            <MapSketch />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

type Road = { at: number; width: number; tone: string; duration: number; delay: number };

const HORIZONTAL_ROADS: Road[] = [
  { at: 35, width: 4, tone: 'stroke-navy/25', duration: 0.8, delay: 0.2 },
  { at: 65, width: 4, tone: 'stroke-navy/25', duration: 0.8, delay: 0.3 },
  ...[20, 50, 80].map((at, i) => ({
    at,
    width: 1.5,
    tone: 'stroke-navy/10',
    duration: 0.5,
    delay: 0.6 + i * 0.1
  }))
];

const VERTICAL_ROADS: Road[] = [
  { at: 30, width: 3, tone: 'stroke-navy/20', duration: 0.6, delay: 0.4 },
  { at: 70, width: 3, tone: 'stroke-navy/20', duration: 0.6, delay: 0.5 },
  ...[15, 45, 55, 85].map((at, i) => ({
    at,
    width: 1.5,
    tone: 'stroke-navy/10',
    duration: 0.5,
    delay: 0.7 + i * 0.1
  }))
];

const BUILDINGS = [
  { box: 'top-[40%] left-[10%] h-[20%] w-[15%]', delay: 0.5 },
  { box: 'top-[15%] left-[35%] h-[15%] w-[12%]', delay: 0.6 },
  { box: 'top-[70%] left-[75%] h-[18%] w-[18%]', delay: 0.7 },
  { box: 'top-[20%] right-[10%] h-[25%] w-[10%]', delay: 0.55 },
  { box: 'top-[55%] left-[5%] h-[12%] w-[8%]', delay: 0.65 },
  { box: 'top-[8%] left-[75%] h-[10%] w-[14%]', delay: 0.75 }
];

/** Декоративная схема: дороги прочерчиваются, затем встают здания и метка. */
function MapSketch() {
  return (
    <>
      <svg className="absolute inset-0 size-full" preserveAspectRatio="none">
        {HORIZONTAL_ROADS.map((road) => (
          <motion.line
            key={`h-${road.at}`}
            x1="0%"
            y1={`${road.at}%`}
            x2="100%"
            y2={`${road.at}%`}
            className={road.tone}
            strokeWidth={road.width}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: road.duration, delay: road.delay }}
          />
        ))}
        {VERTICAL_ROADS.map((road) => (
          <motion.line
            key={`v-${road.at}`}
            x1={`${road.at}%`}
            y1="0%"
            x2={`${road.at}%`}
            y2="100%"
            className={road.tone}
            strokeWidth={road.width}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: road.duration, delay: road.delay }}
          />
        ))}
      </svg>

      {BUILDINGS.map((building) => (
        <motion.div
          key={building.box}
          className={cn('absolute rounded-sm border border-subtle/25 bg-subtle/25', building.box)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: building.delay }}
        />
      ))}

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, y: -20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.9 }}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 24 24"
          fill="none"
          className="drop-shadow-[0_0_10px_rgba(31,82,204,0.55)]"
        >
          <path
            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
            className="fill-blue"
          />
          <circle cx="12" cy="9" r="2.5" className="fill-white" />
        </svg>
      </motion.div>

      <div className="absolute inset-0 bg-linear-to-t from-white via-transparent to-transparent opacity-60" />
    </>
  );
}
