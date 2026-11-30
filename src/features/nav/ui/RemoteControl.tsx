import { useEffect, useRef, useState } from 'react';
import { channelNumber, hashFor, useChannels } from '@/core/channels';
import type { NavContent } from '../data/nav.content';

/** A short buzz on phones that support it, like pressing a real button. */
const tap = () => navigator.vibrate?.(8);

/** Three lines cut into the wood: the guide button. */
function CarvedLines() {
  return (
    <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-[3px] rounded-full bg-[#170a05] shadow-[inset_0_1px_1px_rgb(0_0_0/0.9),0_1px_0_rgb(255_235_215/0.14)]"
        />
      ))}
    </span>
  );
}

function Knob({ label, sign, onPress }: { label: string; sign: string; onPress: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        tap();
        onPress();
      }}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-[#1c0d07] shadow-[inset_0_2px_3px_rgb(0_0_0/0.8),0_1px_0_rgb(255_235_215/0.12)] transition active:scale-95"
    >
      <span className="grid size-8 place-items-center rounded-full border border-black/40 bg-[radial-gradient(circle_at_40%_35%,#f39a52,#d46a1b_55%,#9c4a14)] font-mono text-base leading-none text-[#4a1f06] shadow-[inset_0_-2px_4px_rgb(0_0_0/0.35),inset_0_2px_4px_rgb(255_255_255/0.35),0_2px_3px_rgb(0_0_0/0.5)]">
        <span aria-hidden="true">{sign}</span>
      </span>
    </button>
  );
}

/**
 * Phone controls: a slim Indian-rosewood panel with a brushed-aluminium edge. From the left: the
 * guide (a square with three carved lines), a small display with the channel, channel down and
 * channel up.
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
      <div className="rounded-t-[14px] bg-[linear-gradient(90deg,#9aa1a9,#e9ecef_20%,#b3b9c0_45%,#eef0f2_70%,#a2a8b0)] px-[2px] pt-[2px] shadow-[0_-10px_24px_-10px_rgb(0_0_0/0.8)]">
        <div
          data-testid="remote"
          className="relative flex items-center gap-3 overflow-hidden rounded-t-xl bg-[linear-gradient(100deg,#2b140c,#43201a_22%,#331810_40%,#4a2419_62%,#2e150d_80%,#3d1d14)] px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
        >
          {/* rosewood grain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 [background:repeating-linear-gradient(94deg,transparent_0_5px,rgb(0_0_0/0.28)_5px_6px,transparent_6px_13px,rgb(120_55_40/0.18)_13px_14px,transparent_14px_23px)]"
          />
          <button
            type="button"
            aria-label={`${t.guide}: CH ${number} ${t.channels[current]}`}
            aria-expanded={open}
            aria-controls="channel-guide"
            onClick={() => {
              tap();
              setOpen((o) => !o);
            }}
            className={`relative grid size-11 shrink-0 place-items-center rounded-md bg-[#2a130b] shadow-[inset_0_2px_4px_rgb(0_0_0/0.85),inset_0_-1px_0_rgb(255_235_215/0.1),0_1px_0_rgb(255_235_215/0.12)] transition ${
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
              sign="−"
              onPress={() => {
                setOpen(false);
                step(-1);
              }}
            />
            <Knob
              label={t.next}
              sign="+"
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
