import { useEffect, useRef, useState } from 'react';
import { channelNumber, hashFor, useChannels } from '@/core/channels';
import type { NavContent } from '../data/nav.content';

const Chevron = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className={flip ? 'rotate-180' : ''}>
    <path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** Phone controls: channel down, the guide (current channel; opens the list), channel up. */
export function ChannelBar({ t }: { t: NavContent }) {
  const { ids, current, step } = useChannels();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>('[aria-current]')?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const button =
    'grid min-h-14 min-w-14 place-items-center text-phosphor-soft transition active:text-phosphor';

  return (
    <nav
      aria-label={t.label}
      className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-slate-line bg-night/90 pb-[env(safe-area-inset-bottom)] shadow-[0_10px_40px_-10px_rgb(0_0_0/0.9)] backdrop-blur-md lg:hidden"
    >
      {open && (
        <ul
          id="channel-guide"
          ref={panel}
          className="border-b border-slate-line px-2 py-2"
          aria-label={t.guide}
        >
          {ids.map((id) => (
            <li key={id}>
              <a
                href={hashFor(id)}
                onClick={() => setOpen(false)}
                aria-current={current === id ? 'page' : undefined}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-ink/90 aria-[current]:bg-phosphor/10 aria-[current]:text-phosphor"
              >
                <span className="font-mono text-xs text-violet-soft">CH {channelNumber(id, ids)}</span>
                {t.channels[id]}
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          aria-label={t.previous}
          onClick={() => {
            setOpen(false);
            step(-1);
          }}
          className={button}
        >
          <Chevron />
        </button>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="channel-guide"
          aria-label={`${t.guide}: CH ${channelNumber(current, ids)} ${t.channels[current]}`}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-14 flex-1 items-center justify-center gap-2 font-mono text-sm text-phosphor"
        >
          <span className="text-violet-soft">CH {channelNumber(current, ids)}</span>
          <span className="crt-glow">{t.channels[current]}</span>
          <span
            aria-hidden="true"
            className={`text-xs text-ink-muted transition ${open ? 'rotate-180' : ''}`}
          >
            ▴
          </span>
        </button>
        <button
          type="button"
          aria-label={t.next}
          onClick={() => {
            setOpen(false);
            step(1);
          }}
          className={button}
        >
          <Chevron flip />
        </button>
      </div>
    </nav>
  );
}
