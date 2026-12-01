import { useChannelNumber } from '@/core/channels';
import { useLocalized } from '@/core/i18n';
import { Section } from '@/shared/ui/Section';
import { GithubIcon } from '@/shared/ui/icons';
import { projectsContent } from '../data/projects.content';
import { FeaturedProject } from './FeaturedProject';
import { PortfolioCase } from './PortfolioCase';

export function Projects() {
  const t = useLocalized(projectsContent);
  const index = useChannelNumber('projects');

  return (
    <Section id="projects" index={index} kicker={t.kicker} title={t.title} intro={t.intro}>
      <FeaturedProject project={t.featured} labels={t} />
      <PortfolioCase study={t.portfolio} />

      <h3 className="mt-12 font-mono text-sm text-phosphor">{t.alsoTitle}</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {t.also.map((p) => (
          <li key={p.name}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="flex h-full items-start gap-4 rounded-2xl border border-slate-line bg-rich-black/60 p-5 transition hover:border-phosphor/50"
            >
              <GithubIcon size={22} className="mt-0.5 shrink-0 text-phosphor-soft" />
              <span>
                <span className="font-mono text-ink">{p.name}</span>
                <span className="mt-1 block text-sm text-ink-muted">{p.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
