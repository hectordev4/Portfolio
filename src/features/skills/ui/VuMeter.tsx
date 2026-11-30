import type { CSSProperties } from 'react';
import { MARKS, vuToAngle } from './scales';

const CX = 100;
const CY = 118;
const R = 86;
const point = (angle: number, r: number) => {
  const rad = (angle * Math.PI) / 180;
  return [CX + r * Math.sin(rad), CY - r * Math.cos(rad)] as const;
};
const arc = (from: number, to: number, r: number) => {
  const [x0, y0] = point(from, r);
  const [x1, y1] = point(to, r);
  return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
};

/** An analog VU meter: cream face, black scale, red zone above 0, a needle that swings in. */
export function VuMeter({ vu, label }: { vu: number; label: string }) {
  const style = { '--needle': `${vuToAngle(vu)}deg` } as CSSProperties;

  return (
    <svg viewBox="0 0 200 128" role="img" aria-label={label} className="block w-full" style={style}>
      <defs>
        <linearGradient id="vu-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6ecc9" />
          <stop offset="1" stopColor="#e5d6a4" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="196"
        height="124"
        rx="10"
        fill="url(#vu-face)"
        stroke="#2b303a"
        strokeWidth="3"
      />
      <path d={arc(-48, 18, R)} fill="none" stroke="#1d1d1d" strokeWidth="1.5" />
      <path d={arc(18, 48, R)} fill="none" stroke="#c8352b" strokeWidth="4" />
      {MARKS.map(([v, a]) => {
        const [x0, y0] = point(a, R);
        const [x1, y1] = point(a, R + (v % 5 === 0 || v >= 0 ? 9 : 6));
        const [tx, ty] = point(a, R + 18);
        return (
          <g key={v}>
            <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={v > 0 ? '#c8352b' : '#1d1d1d'} strokeWidth="1.4" />
            {[-20, -10, -5, -3, 0, 3].includes(v) && (
              <text
                x={tx}
                y={ty + 3}
                textAnchor="middle"
                fontSize="9"
                fontFamily="Oxygen Mono, monospace"
                fill={v > 0 ? '#c8352b' : '#1d1d1d'}
              >
                {v > 0 ? `+${v}` : v}
              </text>
            )}
          </g>
        );
      })}
      <text
        x="100"
        y="92"
        textAnchor="middle"
        fontSize="16"
        fontFamily="Oxygen Mono, monospace"
        fill="#1d1d1d"
      >
        VU
      </text>
      <g className="vu-needle" style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <line
          x1={CX}
          y1={CY}
          x2={CX}
          y2={CY - R - 6}
          stroke="#1d1d1d"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <circle cx={CX} cy={CY} r="7" fill="#2b303a" />
    </svg>
  );
}
