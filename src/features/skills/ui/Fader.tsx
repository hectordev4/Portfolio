import type { CSSProperties } from 'react';
import type { Skill } from '../data/skills.content';
import { LEVEL_POSITION } from './scales';

/** One channel strip: a fader at the skill's level, with its LED and name. */
export function Fader({ skill, levelLabel }: { skill: Skill; levelLabel: string }) {
  const pos = LEVEL_POSITION[skill.level];
  const style = { '--fader-pos': pos } as CSSProperties;

  return (
    <li className="flex w-14 shrink-0 snap-start flex-col items-center gap-2" style={style}>
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${
          skill.level === 'daily'
            ? 'bg-phosphor shadow-[0_0_6px_var(--color-phosphor)]'
            : skill.level === 'solid'
              ? 'bg-[#e8b84a] shadow-[0_0_6px_#e8b84a]'
              : 'bg-violet shadow-[0_0_6px_var(--color-violet)]'
        }`}
      />
      <div aria-hidden="true" className="relative h-40 w-full">
        {/* scale marks */}
        <div className="absolute inset-y-2 left-1 flex flex-col justify-between">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={`h-px ${i % 2 ? 'w-1.5' : 'w-2.5'} bg-slate-line`} />
          ))}
        </div>
        {/* slot */}
        <div className="absolute inset-y-2 left-1/2 w-1 -translate-x-1/2 rounded-full bg-night shadow-[inset_0_1px_2px_rgb(0_0_0/0.9)]" />
        {/* lit part of the slot */}
        <div className="fader-fill absolute bottom-2 left-1/2 w-1 -translate-x-1/2 rounded-full bg-phosphor/60" />
        {/* cap */}
        <div className="fader-cap absolute left-1/2 h-6 w-9 -translate-x-1/2 rounded-[3px] border border-black/60 bg-[linear-gradient(#5a6170,#2b303a_45%,#1b1f26_55%,#3a404c)] shadow-[0_3px_6px_rgb(0_0_0/0.6)]">
          <span className="absolute inset-x-1 top-1/2 h-0.5 -translate-y-1/2 bg-phosphor shadow-[0_0_6px_var(--color-phosphor)]" />
        </div>
      </div>
      <span
        className="h-28 font-mono text-[11px] leading-none whitespace-nowrap text-ink/85 [writing-mode:vertical-rl] rotate-180"
        title={`${skill.name}: ${levelLabel}`}
      >
        {skill.name}
        <span className="sr-only">: {levelLabel}</span>
      </span>
    </li>
  );
}
