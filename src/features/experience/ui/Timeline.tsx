import type { TimelineEntry } from '../models/timeline';

type Props = { label: string; entries: readonly TimelineEntry[]; currentLabel: string };

export function Timeline({ label, entries, currentLabel }: Props) {
  return (
    <div>
      <h3 className="font-mono text-sm text-phosphor">{label}</h3>
      <ol className="mt-5 border-l border-slate-line" aria-label={label}>
        {entries.map((e) => (
          <li key={e.title} className="relative pb-7 pl-6 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[5px] size-2.5 rounded-full ${
                e.current ? 'bg-phosphor shadow-[0_0_10px_var(--color-phosphor)]' : 'bg-slate-line'
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-medium text-ink">{e.title}</p>
              {e.current && (
                <span className="rounded-full border border-phosphor/50 px-2 py-0.5 font-mono text-[11px] text-phosphor">
                  {currentLabel}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-sm text-phosphor-soft/90">
              {e.place}
              {e.period && <span className="font-mono text-xs text-ink-muted"> · {e.period}</span>}
            </p>
            {e.text && <p className="mt-2 text-sm leading-relaxed text-ink-muted">{e.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
