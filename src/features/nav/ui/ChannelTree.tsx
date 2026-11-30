import { channelNumber, hashFor, useChannels } from '@/core/channels';
import { LanguageSwitch } from '@/core/i18n';
import type { NavContent } from '../data/nav.content';

/** Desktop menu from the Mockup-Portfolio design: ".dev |" with purple branches to each channel. */
export function ChannelTree({ t }: { t: NavContent }) {
  const { ids, current } = useChannels();

  return (
    <nav
      aria-label={t.label}
      className="fixed top-0 bottom-0 left-0 z-40 hidden w-60 flex-col justify-between px-8 py-10 lg:flex"
    >
      <div>
        <a href={hashFor('home')} className="crt-glow font-mono text-2xl text-phosphor">
          .dev <span className="crt-caret" aria-hidden="true" />
        </a>
        <div className="mt-3 h-px w-32 bg-violet shadow-[0_0_8px_var(--color-violet)]" aria-hidden="true" />
        <ul className="mt-2 border-l border-dotted border-violet/70">
          {ids.map((id) => (
            <li key={id} className="relative py-2.5 pl-10">
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-0 h-0.5 w-8 bg-violet/80 shadow-[0_0_6px_var(--color-violet)]"
              />
              <a
                href={hashFor(id)}
                aria-current={current === id ? 'page' : undefined}
                className="group flex items-baseline gap-2 text-sm text-phosphor-soft/80 transition hover:text-phosphor aria-[current]:text-phosphor"
              >
                <span className="font-mono text-[11px] text-violet-soft/70 group-aria-[current]:text-violet-soft">
                  {channelNumber(id, ids)}
                </span>{' '}
                <span className="group-aria-[current]:crt-glow">{t.channels[id]}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <LanguageSwitch className="self-start" />
    </nav>
  );
}
