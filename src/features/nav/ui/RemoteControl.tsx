import { useEffect, useRef, useState } from 'react';
import { channelNumber, hashFor, useChannels } from '@/core/channels';
import type { NavContent } from '../data/nav.content';
import { ALUMINIUM, CARVED, GRAIN, ROSEWOOD, tap } from './remoteFinish';
import { CarvedLines, Knob } from './RemoteParts';

/**
 * Phone controls: a slim Indian-rosewood panel with a brushed-aluminium edge. From the left: the
 * guide (a square with three carved lines), a small display with the channel, channel back (<) and
 * channel forward (>).
 */
export function RemoteControl({ t }: { t: NavContent }) {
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

  const number = channelNumber(current, ids);

  return (
    <nav aria-label={t.label} className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      {open && (
        <ul
          id="channel-guide"
          ref={panel}
          aria-label={t.guide}
          className="mx-3 mb-2 rounded-2xl border border-slate-line bg-night/95 px-2 py-2 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.9)] backdrop-blur-md"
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

      {/* brushed-aluminium edge: 2 px on the top and the sides */}
      <div
        className={`rounded-t-[14px] ${ALUMINIUM} px-[2px] pt-[2px] shadow-[0_-10px_24px_-10px_rgb(0_0_0/0.8)]`}
      >
        <div
          data-testid="remote"
          className={`relative flex items-center gap-3 overflow-hidden rounded-t-xl ${ROSEWOOD} px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]`}
        >
          {/* rosewood grain */}
          <div aria-hidden="true" className={GRAIN} />
          <button
            type="button"
            aria-label={`${t.guide}: CH ${number} ${t.channels[current]}`}
            aria-expanded={open}
            aria-controls="channel-guide"
            onClick={() => {
              tap();
              setOpen((o) => !o);
            }}
            className={`relative grid size-11 shrink-0 place-items-center rounded-md bg-[#2a130b] ${CARVED} transition ${
              open ? 'shadow-[inset_0_3px_6px_rgb(0_0_0/0.95)]' : ''
            }`}
          >
            <CarvedLines />
          </button>
          <p
            aria-hidden="true"
            className="relative min-w-0 flex-1 truncate rounded-md bg-[#0d1a0f] px-3 py-1.5 text-center font-mono text-xs text-phosphor shadow-[inset_0_1px_3px_rgb(0_0_0/0.9)]"
          >
            <span className="crt-glow">
              CH {number} · {t.channels[current]}
            </span>
          </p>
          <div className="relative flex gap-2">
            <Knob
              label={t.previous}
              way="back"
              onPress={() => {
                setOpen(false);
                step(-1);
              }}
            />
            <Knob
              label={t.next}
              way="forward"
              onPress={() => {
                setOpen(false);
                step(1);
              }}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
