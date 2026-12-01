import { useChannelNumber } from '@/core/channels';
import { useLocalized } from '@/core/i18n';
import { ExternalIcon } from '@/shared/ui/icons';
import { Section } from '@/shared/ui/Section';
import { designContent } from '../data/design.content';

/** Design process from Figma: each case as a row of steps (sideways scroll on phones). */
export function Design() {
  const t = useLocalized(designContent);
  const index = useChannelNumber('design');

  return (
    <Section id="design" index={index} kicker={t.kicker} title={t.title} intro={t.intro}>
      <div className="space-y-14">
        {t.cases.map((c) => (
          <article key={c.id} aria-labelledby={`design-${c.id}`}>
            <h3 id={`design-${c.id}`} className="text-2xl font-bold text-ink">
              {c.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-violet-soft">{c.tools}</p>
            <p className="mt-3 max-w-2xl text-ink/85">{c.summary}</p>

            <ol
              data-swipe-ignore
              className="-mx-5 mt-6 flex items-start snap-x snap-mandatory scroll-px-5 sm:scroll-px-8 lg:scroll-px-0 gap-4 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
            >
              {c.shots.map((s) => (
                <li
                  key={s.src + s.caption}
                  className="shrink-0 snap-start"
                  style={{ width: `min(${s.width > s.height ? 34 : 15}rem, 78vw)` }}
                >
                  <figure className="flex flex-col rounded-2xl border border-slate-line bg-rich-black/70 p-3">
                    <div className="overflow-hidden rounded-xl bg-night">
                      <img
                        src={s.src}
                        alt={s.alt}
                        width={s.width}
                        height={s.height}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-3 flex flex-1 flex-col gap-1 px-1">
                      <span className="font-mono text-xs text-phosphor">{s.step}</span>
                      <span className="text-sm text-ink-muted">{s.caption}</span>
                      <a
                        href={s.src}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 pt-1 font-mono text-xs text-phosphor-soft hover:text-phosphor"
                      >
                        {t.openLabel}
                        <ExternalIcon size={13} />
                      </a>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </Section>
  );
}
