import Image from 'next/image';
import { BASE } from '@/lib/base';

// Small pieces of the game's own UI for the feature cards, drawn the way the app draws them
// (AnotadorTruco components/Tally.tsx and Rules.tsx), in its Papel colours.
const PALO = '#b88a4f';
const CABEZA = '#b3362a';
const TINTA = '#2a2018';

// The order a box is built at the table: left, top, right, bottom, then the diagonal.
// Each stick: [x1, y1, x2, y2, tilt] with the head at (x2, y2).
const STICKS: [number, number, number, number, number][] = [
  [14, 88, 14, 14, -1.5],
  [12, 13, 86, 13, 1],
  [87, 12, 87, 86, -1],
  [86, 87, 13, 87, 1.5],
  [20, 81, 80, 20, 0],
];

const STROKES = [
  'M22 14 Q19 50 23 86',
  'M40 13 Q43 50 39 87',
  'M58 14 Q55 50 59 86',
  'M76 13 Q79 50 75 87',
  'M10 70 Q50 52 90 30',
];

function MatchBox({ count = 5 }: { count?: number }) {
  return (
    <svg viewBox="0 0 100 100" className="size-12 overflow-visible" aria-hidden>
      {STICKS.slice(0, count).map(([x1, y1, x2, y2, tilt], i) => (
        <g key={i} transform={`rotate(${tilt} 50 50)`}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={PALO} strokeWidth={7} strokeLinecap="round" />
          <ellipse
            cx={x2}
            cy={y2}
            rx={6}
            ry={7.4}
            fill={CABEZA}
            transform={`rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI + 90} ${x2} ${y2})`}
          />
        </g>
      ))}
    </svg>
  );
}

function TallyBox() {
  return (
    <svg viewBox="0 0 100 100" className="size-12 overflow-visible" aria-hidden>
      {STROKES.map((d) => (
        <path key={d} d={d} fill="none" stroke={TINTA} strokeWidth={7} strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** Fósforos, palitos and número: the three ways the app writes five points. */
export function ScoreStyles() {
  return (
    <div className="flex items-center gap-5" aria-hidden>
      <MatchBox />
      <TallyBox />
      <span className="font-display text-5xl leading-none">5</span>
    </div>
  );
}

/** Three full boxes, the line where the malas end, then the first buenas. */
export function MalasBuenas() {
  return (
    <div className="flex items-center gap-3" aria-hidden>
      <MatchBox />
      <MatchBox />
      <MatchBox />
      <span className="flex h-12 flex-col items-center justify-center gap-1 px-1">
        <span className="h-4 border-l border-papel-veta" />
        <span className="text-xs text-papel-apagado">buenas</span>
        <span className="h-4 border-l border-papel-veta" />
      </span>
      <MatchBox count={2} />
    </div>
  );
}

/** The rulebook's tab row, on Envido. */
export function RuleTabs() {
  return (
    <div className="flex items-center gap-1 text-sm" aria-hidden>
      {['Básico', 'Cartas', 'Envido', 'Truco'].map((tab) => (
        <span
          key={tab}
          className={`rounded-full px-3.5 py-2 ${tab === 'Envido' ? 'bg-papel-texto text-papel-fondo' : 'text-papel-apagado'}`}
        >
          {tab}
        </span>
      ))}
    </div>
  );
}

/** The game's icon as it sits on a home screen, with the name it installs under. */
export function HomeIcon() {
  return (
    <div className="flex items-center gap-3" aria-hidden>
      <Image src={`${BASE}/icon.svg`} alt="" width={48} height={48} className="rounded-xl" />
      <span className="text-sm text-papel-apagado">Truco</span>
    </div>
  );
}
