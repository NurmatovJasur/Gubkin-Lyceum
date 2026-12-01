/**
 * Бесцветный 2D-макет карты, который виден до загрузки настоящей.
 *
 * Это просто рисунок: он не двигается, не нажимается и ничего не запрашивает
 * у сторонних сервисов. Названий и точной геометрии здесь намеренно нет.
 *
 * Весь «город» нарисован по прямой сетке и повёрнут целиком, поэтому дома
 * стоят ровно вдоль улиц.
 */

/** Улицы: горизонтальные (y) и вертикальные (x). */
const STREETS_Y = [-110, 70, 265, 455, 650];
const STREETS_X = [-190, 10, 205, 385, 800, 985];
const AVENUE_X = 575;

/** Кварталы с рядами длинных жилых домов. */
const SLAB_BLOCKS = [
  { x: -170, y: -90 },
  { x: 30, y: -90 },
  { x: -170, y: 90 },
  { x: 30, y: 90 },
  { x: 225, y: 90 },
  { x: -170, y: 285 },
  { x: 30, y: 285 },
  { x: -170, y: 475 },
  { x: 225, y: 475 }
];

/** Кварталы с мелкой застройкой. */
const SMALL_BLOCKS = [
  { x: 225, y: -90 },
  { x: 405, y: 475 },
  { x: 30, y: 475 },
  { x: 825, y: 285 }
];

const SMALL_HOUSES = [
  [0, 0, 44, 32],
  [58, 0, 30, 54],
  [102, 6, 40, 28],
  [0, 48, 30, 40],
  [44, 70, 54, 30],
  [112, 52, 28, 62],
  [0, 104, 34, 36],
  [52, 114, 46, 26]
] as const;

/** Крупные корпуса по правую сторону проспекта. */
const HALLS = [
  [625, -85, 150, 48],
  [625, -20, 70, 62],
  [712, -20, 62, 62],
  [630, 290, 135, 62],
  [630, 372, 56, 60],
  [704, 372, 64, 60],
  [628, 482, 142, 38],
  [628, 538, 96, 86],
  [828, -85, 128, 52],
  [828, 482, 90, 130]
] as const;

/** Деревья в парке: ряды со смещением. */
const TREES = Array.from({ length: 30 }, (_, i) => {
  const column = i % 6;
  const row = Math.floor(i / 6);

  return { x: 622 + column * 28 + (row % 2) * 13, y: 98 + row * 33 };
});

export function MapPreview({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className ?? ''}`}
    >
      <rect width="800" height="600" className="fill-cloud" />

      <g transform="rotate(-34 400 300)">
        {/* Парк */}
        <rect x="605" y="82" width="178" height="171" rx="10" className="fill-line" />
        {TREES.map((tree) => (
          <circle
            key={`${tree.x}-${tree.y}`}
            cx={tree.x}
            cy={tree.y}
            r="8"
            className="fill-line-strong/70"
          />
        ))}

        {/* Улицы: сначала кромки, затем полотно — так перекрёстки получаются чистыми */}
        <g className="stroke-line-strong" strokeWidth="19">
          {STREETS_Y.map((y) => (
            <line key={y} x1="-320" y1={y} x2="1120" y2={y} />
          ))}
          {STREETS_X.map((x) => (
            <line key={x} x1={x} y1="-320" x2={x} y2="920" />
          ))}
        </g>
        <g className="stroke-white" strokeWidth="15">
          {STREETS_Y.map((y) => (
            <line key={y} x1="-320" y1={y} x2="1120" y2={y} />
          ))}
          {STREETS_X.map((x) => (
            <line key={x} x1={x} y1="-320" x2={x} y2="920" />
          ))}
        </g>

        {/* Проспект */}
        <line x1={AVENUE_X} y1="-320" x2={AVENUE_X} y2="920" className="stroke-subtle/45" strokeWidth="54" />
        <line x1={AVENUE_X} y1="-320" x2={AVENUE_X} y2="920" className="stroke-line-strong" strokeWidth="50" />
        <line
          x1={AVENUE_X}
          y1="-320"
          x2={AVENUE_X}
          y2="920"
          className="stroke-white"
          strokeWidth="2.5"
          strokeDasharray="16 12"
        />

        {/* Жилые дома */}
        <g className="fill-line-strong">
          {SLAB_BLOCKS.map((block) =>
            [8, 46, 84, 122].map((offset) => (
              <rect
                key={`${block.x}-${block.y}-${offset}`}
                x={block.x + 6}
                y={block.y + offset}
                width={offset === 84 ? 104 : 138}
                height="17"
                rx="2"
              />
            ))
          )}

          {SMALL_BLOCKS.map((block) =>
            SMALL_HOUSES.map(([x, y, width, height]) => (
              <rect
                key={`${block.x}-${block.y}-${x}-${y}`}
                x={block.x + 8 + x}
                y={block.y + 8 + y}
                width={width}
                height={height}
                rx="2"
              />
            ))
          )}
        </g>

        <g className="fill-line-strong stroke-subtle/30">
          {HALLS.map(([x, y, width, height]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx="3" />
          ))}

          {/* П-образные здания с внутренним двором */}
          <path d="M240 290h130v140h-34V326h-62v104h-34z" />
          <path d="M405 92h125v36h-89v62h89v36H405z" />
          <path d="M405 290h125v135h-36v-99h-53v99h-36z" />
        </g>

        {/* Дворовые проезды */}
        <g className="stroke-white" strokeWidth="5" fill="none">
          <path d="M-190 168H10M10 362h195M385 160h190M300 455v195M800 190h185" />
        </g>
      </g>
    </svg>
  );
}
