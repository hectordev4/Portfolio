import { useChannelNumber } from '@/core/channels';
import { useLocalized } from '@/core/i18n';
import { Section } from '@/shared/ui/Section';
import { Tag } from '@/shared/ui/Tag';
import { skillsContent } from '../data/skills.content';

export function Skills() {
  const t = useLocalized(skillsContent);
  const index = useChannelNumber('skills');

  return (
    <Section id="skills" index={index} kicker={t.kicker} title={t.title} intro={t.intro}>
      <div className="grid gap-5 md:grid-cols-3">
        {t.groups.map((g) => (
          <div key={g.title} className="rounded-2xl border border-slate-line bg-rich-black/70 p-5">
            <p className="font-mono text-xs text-ink-muted">
              <span className="text-phosphor">$</span> {g.prompt}
            </p>
            <h3 className="mt-2 text-lg font-medium text-ink">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={g.title}>
              {g.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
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

        <div className="rounded-2xl border border-slate-line bg-rich-black/70 p-5">
          <h3 className="font-mono text-sm text-phosphor">{t.languagesTitle}</h3>
          <ul className="mt-4 space-y-3" aria-label={t.languagesTitle}>
            {t.languages.map((l) => (
              <li key={l.name}>
                <div className="flex justify-between text-sm">
                  <span className="text-ink">{l.name}</span>
                  <span className="font-mono text-xs text-ink-muted">{l.level}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gunmetal" aria-hidden="true">
                  <div className="h-full rounded-full bg-phosphor/80" style={{ width: `${l.value}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
