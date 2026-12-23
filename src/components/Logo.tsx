import { useSyncExternalStore } from 'react';

const onResize = (update: () => void) => {
  window.addEventListener('resize', update); // also fires when the zoom level changes
  return () => window.removeEventListener('resize', update);
};

interface LogoProps {
  /** Wanted height in pixels. The real height can differ by a pixel or two, to stay sharp. */
  height: number;
  /** Write the letters stroke by stroke when the logo appears. */
  writing?: boolean;
  className?: string;
}

type Box = [x: number, y: number, width: number, height: number];
type Point = [x: number, y: number];
type Stroke = { shape: Box | Point[]; pen: 'right' | 'left' | 'up' | 'down'; length: number };

// The three letters, measured in strokes and listed in the order a pen would write them.
// Slanted strokes reach a little under the straight ones, so no seam shows.
const letters: Stroke[][] = [
  [
    { shape: [0, 1, 1, 4], pen: 'up', length: 4 },
    { shape: [0, 1, 5, 1], pen: 'right', length: 5 },
  ],
  [
    { shape: [0, 0, 1, 5], pen: 'down', length: 5 },
    { shape: [0, 1, 5, 1], pen: 'right', length: 5 },
    { shape: [[0.8, 2], [1, 2], [5, 4], [5, 5], [1, 3], [0.8, 3]], pen: 'right', length: 5 },
  ],
  [
    { shape: [0, 1, 5, 1], pen: 'right', length: 5 },
    { shape: [4, 1, 1, 4], pen: 'down', length: 4 },
    { shape: [0, 4, 5, 1], pen: 'left', length: 5 },
    {
      shape: [[0, 4.2], [0, 3.75], [3.25, 2.125], [3.25, 1.8], [4.2, 1.8], [4.2, 2.75], [4, 2.75], [1.5, 4], [1.5, 4.2]],
      pen: 'right',
      length: 5,
    },
  ],
];

const isBox = (shape: Box | Point[]): shape is Box => typeof shape[0] === 'number';

const PEN_SPEED = 34; // milliseconds for one stroke width

/**
 * The firm's "rka" logo. It takes the text colour, so it works in light and dark mode.
 *
 * Every stroke is a fifth of the height. At a fixed size the edges fall between two screen
 * pixels and look blurred, so the logo is drawn in whole screen pixels (`stroke` and `gap`)
 * and the straight strokes are locked to the pixels with crispEdges. "overflow" keeps the
 * outermost pixels from being cut off when the logo starts between two pixels.
 */
const Logo = ({ height, writing = false, className }: LogoProps) => {
  const density = useSyncExternalStore(onResize, () => window.devicePixelRatio || 1, () => 1);
  const stroke = Math.max(1, Math.round((height * density) / 5));
  const gap = Math.max(1, Math.round(stroke / 4));
  const w = 15 * stroke + 2 * gap;
  const h = 5 * stroke;
  let written = 0;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w / density} height={h / density} fill="currentColor" overflow="visible" aria-hidden="true" className={className}>
      {letters.map((strokes, i) => {
        const left = i * (5 * stroke + gap);
        return (
          <g key={i}>
            {strokes.map(({ shape, pen, length }, n) => {
              const style = writing
                ? { animation: `write-${pen} ${length * PEN_SPEED}ms ease-in-out ${written * PEN_SPEED}ms backwards` }
                : undefined;
              written += length;
              if (isBox(shape)) {
                const [x, y, bw, bh] = shape;
                return (
                  <rect key={n} x={left + x * stroke} y={y * stroke} width={bw * stroke} height={bh * stroke} shapeRendering="crispEdges" style={style} />
                );
              }
              return <polygon key={n} points={shape.map(([x, y]) => `${left + x * stroke},${y * stroke}`).join(' ')} style={style} />;
            })}
          </g>
        );
      })}
    </svg>
  );
};

export default Logo;
