import { useChannelNumber } from '@/core/channels';
import { useLocalized } from '@/core/i18n';
import { Section } from '@/shared/ui/Section';
import { skillsContent, type Level } from '../data/skills.content';
import { Fader } from './Fader';
import { LEVEL_POSITION } from './scales';
import { VuMeter } from './VuMeter';

const LEVELS: Level[] = ['daily', 'solid', 'learning'];

/** Skills as faders on a mixing desk, languages as VU meters. */
export function Skills() {
  const t = useLocalized(skillsContent);
  const index = useChannelNumber('skills');

  return (
    <Section id="skills" index={index} kicker={t.kicker} title={t.title} intro={t.intro}>
      <div
        role="group"
        aria-label={t.consoleLabel}
        className="rounded-3xl border border-black/50 bg-[linear-gradient(160deg,#2a303b,#1a1e25)] p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_20px_40px_-20px_rgb(0_0_0/0.9)] sm:p-6"
      >
        <ul
          className="mb-5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-ink-muted"
          aria-hidden="true"
        >
          {LEVELS.map((level) => (
            <li key={level} className="inline-flex items-center gap-2">
              <span className="inline-block h-1 w-6 overflow-hidden rounded-full bg-night">
                <span
                  className="block h-full bg-phosphor/70"
                  style={{ width: `${LEVEL_POSITION[level] * 100}%` }}
                />
              </span>
              {t.levels[level]}
            </li>
          ))}
        </ul>

        <div className="grid gap-4">
          {t.groups.map((g) => (
            <div key={g.title} className="min-w-0 rounded-2xl border border-black/40 bg-night/50 p-3 sm:p-4">
              <h3 className="font-mono text-xs tracking-wider text-phosphor uppercase">{g.title}</h3>
              <ul
                aria-label={g.title}
                data-swipe-ignore
                className="mt-3 flex snap-x gap-1 overflow-x-auto pb-1 [scrollbar-width:thin] lg:justify-between lg:overflow-visible"
              >
                {g.items.map((skill) => (
                  <Fader key={skill.name} skill={skill} levelLabel={t.levels[skill.level]} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-2xl border border-slate-line bg-rich-black/70 p-5">
          <h3 className="font-mono text-sm text-phosphor">{t.languagesTitle}</h3>
          <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4" aria-label={t.languagesTitle}>
            {t.languages.map((lang) => (
              <li key={lang.name} className="text-center">
                <VuMeter vu={lang.vu} label={`${lang.name}: ${lang.level}`} />
                <p className="mt-2 text-sm text-ink">{lang.name}</p>
                <p className="font-mono text-xs text-ink-muted">{lang.level}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-line bg-rich-black/70 p-5">
          <h3 className="font-mono text-sm text-phosphor">{t.softTitle}</h3>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.softTitle}>
            {t.soft.map((s) => (
              <li key={s} className="rounded-full bg-gunmetal/70 px-3 py-1 text-sm text-ink/90">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
