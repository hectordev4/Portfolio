import { channelNames, channelNumber, useChannels } from '@/core/channels';
import { useLang, useLocalized } from '@/core/i18n';
import { PROFILE } from '@/shared/data/profile';
import { guideContent } from '../data/guide.content';

/** A terminal on the TV that lists the channels: tap one to go there. */
export function ChannelGuide({ className = '' }: { className?: string }) {
  const t = useLocalized(guideContent);
  const { lang } = useLang();
  const { ids, goTo } = useChannels();
  const names = channelNames[lang];
  const channels = ids.filter((id) => id !== 'home');

  return (
    <section
      aria-label={t.title}
      className={`flex flex-col overflow-hidden rounded-2xl border border-phosphor/25 bg-night/75 font-mono text-[13px] shadow-[0_0_40px_-12px_rgb(51_231_39/0.35)] backdrop-blur-sm xl:text-sm ${className}`}
    >
      <div
        className="flex shrink-0 items-center gap-2 border-b border-phosphor/20 px-4 py-2.5"
        aria-hidden="true"
      >
        <span className="size-3 rounded-full bg-slate-line" />
        <span className="size-3 rounded-full bg-slate-line" />
        <span className="size-3 rounded-full bg-phosphor/70" />
        <span className="ml-3 text-xs text-ink-muted">
          ~/{PROFILE.handle} · {t.title}
        </span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4 [scrollbar-width:thin]">
        <p className="flex items-center gap-2.5 text-phosphor-soft">
          {/* a pulsing point: the channels below can be tapped or clicked */}
          <span aria-hidden="true" className="tap-hint relative size-2.5 shrink-0 rounded-full bg-phosphor" />
          {t.hint}
        </p>
        <ul className="mt-2 space-y-1.5">
          {channels.map((id) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => goTo(id)}
                className="group grid min-h-11 w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 rounded-lg border border-phosphor/20 bg-phosphor/[0.04] px-3 text-left transition hover:bg-phosphor/10 focus-visible:bg-phosphor/10 active:bg-phosphor/15"
              >
                <span className="text-violet-soft">CH {channelNumber(id, ids)}</span>{' '}
                <span className="truncate">
                  <span className="text-phosphor group-hover:crt-glow">{names[id].toLowerCase()}</span>
                  {t.descriptions[id] && <span className="text-ink-muted"> · {t.descriptions[id]}</span>}
                </span>
                <span aria-hidden="true" className="text-phosphor/70">
                  ›
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
