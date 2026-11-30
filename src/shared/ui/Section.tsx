import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

/** Page section with a terminal-style kicker ("02 / projects") above its heading. */
export function Section({ id, index, kicker, title, intro, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-6 px-5 lg:scroll-mt-16 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm text-phosphor">
          <span className="text-ink-muted">{index} /</span> {kicker}
        </p>
        <h2 id={headingId} className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-2xl text-ink-muted lg:text-lg">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
