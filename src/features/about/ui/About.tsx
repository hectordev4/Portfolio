import { useChannelNumber } from '@/core/channels';
import { useLocalized } from '@/core/i18n';
import { Section } from '@/shared/ui/Section';
import { aboutContent } from '../data/about.content';

/** The career as a signal chain: each stage a module, patched to the next with a cable. */
export function About() {
  const t = useLocalized(aboutContent);
  const index = useChannelNumber('about');

  return (
    <Section id="about" index={index} kicker={t.kicker} title={t.title} intro={t.intro}>
      <ol aria-label={t.chainLabel} className="relative grid gap-6 lg:grid-cols-5 lg:gap-4">
        {t.stages.map((stage, i) => (
          <li key={stage.id} className="relative">
            {i < t.stages.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-full left-7 h-6 w-0.5 bg-violet shadow-[0_0_8px_var(--color-violet)] lg:top-9 lg:left-full lg:h-0.5 lg:w-4"
              />
            )}
            <article className="flex h-full flex-col rounded-2xl border border-slate-line bg-rich-black/80 p-5">
              <header className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`size-2.5 rounded-full ${
                    i === t.stages.length - 1
                      ? 'bg-phosphor shadow-[0_0_10px_var(--color-phosphor)]'
                      : 'bg-violet shadow-[0_0_8px_var(--color-violet)]'
                  }`}
                />
                <h3 className="font-mono text-sm tracking-wide text-phosphor uppercase">{stage.label}</h3>
              </header>
              <p className="mt-1 font-mono text-xs text-ink-muted">{stage.period}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">{stage.what}</p>
              <p className="mt-auto border-t border-slate-line/70 pt-3 text-sm leading-relaxed text-phosphor-soft">
                <span className="font-mono text-xs text-violet-soft">{t.todayLabel} → </span>
                {stage.today}
              </p>
            </article>
          </li>
        ))}
      </ol>

      <h3 className="mt-14 font-mono text-sm text-phosphor">{t.bringTitle}</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {t.bring.map((b) => (
          <li key={b.skill} className="rounded-2xl border border-phosphor/30 bg-rich-black/60 p-5">
            <p className="text-lg font-medium text-ink">{b.skill}</p>
            <p className="mt-1 text-sm text-ink-muted">{b.proof}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
