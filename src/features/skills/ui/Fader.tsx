import type { CSSProperties } from 'react';
import type { Level, Skill } from '../data/skills.content';
import { LEVEL_POSITION } from './scales';

const LED: Record<Level, string> = {
  daily: 'bg-phosphor shadow-[0_0_6px_var(--color-phosphor)]',
  solid: 'bg-[#e8b84a] shadow-[0_0_6px_#e8b84a]',
  learning: 'bg-violet shadow-[0_0_6px_var(--color-violet)]',
};

/**
 * One channel strip laid flat: the skill's name and level on top, read left to right, and a
 * horizontal fader below with its cap at the level. No sideways scrolling on any screen.
 */
export function Fader({ skill, levelLabel }: { skill: Skill; levelLabel: string }) {
  const style = { '--fader-pos': LEVEL_POSITION[skill.level] } as CSSProperties;

  return (
    <li className="grid gap-1" style={style} title={`${skill.name}: ${levelLabel}`}>
      <p className="flex items-baseline justify-between gap-3">
        <span className="truncate text-sm text-ink/90">{skill.name}</span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-ink-muted">
          <span className="sr-only">: </span>
          <span aria-hidden="true" className={`size-1.5 rounded-full ${LED[skill.level]}`} />
          {levelLabel}
        </span>
      </p>
      <div aria-hidden="true" className="relative mx-2 h-6">
        {/* scale marks */}
        <div className="absolute inset-x-0 bottom-0 flex justify-between">
          {Array.from({ length: 11 }, (_, i) => (
            <span key={i} className={`w-px ${i % 5 ? 'h-1' : 'h-1.5'} bg-slate-line`} />
          ))}
        </div>
        {/* slot */}
        <div className="absolute inset-x-0 top-2 h-1 rounded-full bg-night shadow-[inset_0_1px_2px_rgb(0_0_0/0.9)]" />
        {/* lit part of the slot */}
        <div className="fader-fill absolute inset-x-0 top-2 h-1 rounded-full bg-phosphor/60" />
        {/* the rail carries the cap to its level */}
        <div className="fader-rail absolute inset-x-0 top-0 h-5">
          <div className="absolute top-0 right-0 h-5 w-3.5 translate-x-1/2 rounded-[3px] border border-black/60 bg-[linear-gradient(90deg,#5a6170,#2b303a_45%,#1b1f26_55%,#3a404c)] shadow-[0_3px_6px_rgb(0_0_0/0.6)]">
            <span className="absolute inset-y-1 left-1/2 w-0.5 -translate-x-1/2 bg-phosphor shadow-[0_0_6px_var(--color-phosphor)]" />
          </div>
        </div>
      </div>
    </li>
  );
}
