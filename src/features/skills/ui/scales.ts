import type { Level } from '../data/skills.content';

/** How high a fader's cap sits for each level, as a share of its travel. */
export const LEVEL_POSITION: Record<Level, number> = { daily: 0.88, solid: 0.64, learning: 0.38 };

/** VU marks and where they sit on the dial, in degrees from straight up (a real VU scale is not linear). */
export const MARKS: readonly [number, number][] = [
  [-20, -48],
  [-10, -30],
  [-7, -20],
  [-5, -12],
  [-3, -2],
  [-2, 4],
  [-1, 10],
  [0, 18],
  [1, 28],
  [2, 38],
  [3, 48],
];

export function vuToAngle(vu: number): number {
  const clamped = Math.max(-20, Math.min(3, vu));
  for (let i = 1; i < MARKS.length; i++) {
    const [v1, a1] = MARKS[i]!;
    const [v0, a0] = MARKS[i - 1]!;
    if (clamped <= v1) return a0 + ((clamped - v0) / (v1 - v0)) * (a1 - a0);
  }
  return MARKS[MARKS.length - 1]![1];
}
