import type { Decision } from '../models/project';

type Props = {
  title: string;
  intro: string;
  whyLabel: string;
  droppedLabel: string;
  decisions: readonly Decision[];
};

/** How the project was built: each decision with its reason and what was turned down. */
export function Decisions({ title, intro, whyLabel, droppedLabel, decisions }: Props) {
  return (
    <div className="mt-12">
      <h4 className="font-mono text-sm text-phosphor">{title}</h4>
      <p className="mt-1 text-sm text-ink-muted">{intro}</p>
      <ol className="mt-5 grid gap-4 lg:grid-cols-2">
        {decisions.map((d, i) => (
          <li key={d.title} className="rounded-2xl border border-slate-line bg-gunmetal/30 p-5">
            <p className="flex gap-3 font-medium text-ink">
              <span className="font-mono text-sm text-violet-soft">{String(i + 1).padStart(2, '0')}</span>
              {d.title}
            </p>
            <dl className="mt-3 space-y-2 text-sm leading-relaxed">
              <div>
                <dt className="inline font-mono text-xs text-phosphor">{whyLabel} </dt>
                <dd className="inline text-ink/85">{d.why}</dd>
              </div>
              <div>
                <dt className="inline font-mono text-xs text-[#f0907e]">{droppedLabel} </dt>
                <dd className="inline text-ink-muted">{d.dropped}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}
