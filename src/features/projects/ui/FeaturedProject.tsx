import { ExternalIcon, GithubIcon } from '@/shared/ui/icons';
import { Tag } from '@/shared/ui/Tag';
import type { Project } from '../models/project';
import { Decisions } from './Decisions';
import lavrelDesktop from '../assets/lavrel-desktop.webp';
import lavrelPhone from '../assets/lavrel-phone.webp';
import { ProjectMedia } from './ProjectMedia';

type Labels = {
  highlightsTitle: string;
  stackTitle: string;
  decisionsTitle: string;
  decisionsIntro: string;
  whyLabel: string;
  droppedLabel: string;
};
type Props = { project: Project; labels: Labels };

export function FeaturedProject({ project, labels }: Props) {
  const { highlightsTitle, stackTitle } = labels;
  const [live, ...code] = project.links;

  return (
    <article
      aria-labelledby={`${project.slug}-name`}
      className="rounded-3xl border border-slate-line bg-rich-black/80 p-5 sm:p-8 lg:p-10"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="lg:order-2">
          <ProjectMedia
            name={project.name}
            url="lavrel.vercel.app/home"
            desktop={{ src: lavrelDesktop, alt: project.media.desktop }}
            phone={{ src: lavrelPhone, alt: project.media.phone }}
          />
        </div>

        <div>
          <p className="font-mono text-xs text-ink-muted">{project.meta}</p>
          <h3 id={`${project.slug}-name`} className="mt-2 text-4xl font-bold text-ink">
            {project.name}
          </h3>
          <p className="mt-2 text-lg text-phosphor-soft">{project.tagline}</p>
          <p className="mt-4 leading-relaxed text-ink/85">{project.summary}</p>

          <dl className="mt-6 grid grid-cols-3 gap-3">
            {project.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-slate-line bg-gunmetal/40 px-3 py-3 text-center"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-mono text-2xl text-phosphor">{s.value}</dd>
                <dd aria-hidden="true" className="text-xs text-ink-muted">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {live && (
              <a
                href={live.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-phosphor px-6 font-medium text-night transition hover:bg-phosphor-soft"
              >
                {live.label}
                <ExternalIcon size={16} />
              </a>
            )}
            {code.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-line px-5 text-ink transition hover:border-phosphor/60 hover:text-phosphor"
              >
                <GithubIcon size={18} />
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h4 className="font-mono text-sm text-phosphor">{highlightsTitle}</h4>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h.title} className="rounded-2xl border border-slate-line bg-gunmetal/30 p-4">
                <p className="font-medium text-ink">{h.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-sm text-phosphor">{stackTitle}</h4>
          <div className="mt-4 space-y-5">
            {project.stack.map((g) => (
              <div key={g.label}>
                <p className="text-sm text-ink-muted">{g.label}</p>
                <ul className="mt-2 flex flex-wrap gap-2" aria-label={g.label}>
                  {g.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Decisions
        title={labels.decisionsTitle}
        intro={labels.decisionsIntro}
        whyLabel={labels.whyLabel}
        droppedLabel={labels.droppedLabel}
        decisions={project.decisions}
      />
    </article>
  );
}
