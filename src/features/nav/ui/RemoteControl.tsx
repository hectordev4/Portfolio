import { useEffect, useRef, useState } from 'react';
import { channelNumber, hashFor, useChannels } from '@/core/channels';
import type { NavContent } from '../data/nav.content';

/** A short buzz on phones that support it, like pressing a real button. */
const tap = () => navigator.vibrate?.(8);

function Knob({
  label,
  caption,
  big = false,
  onPress,
  ...aria
}: {
  label: string;
  caption: string;
  big?: boolean;
  onPress: () => void;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        aria-label={label}
        onClick={() => {
          tap();
          onPress();
        }}
        {...aria}
        className={`grid place-items-center rounded-full bg-[#3b2410] shadow-[inset_0_2px_4px_rgb(0_0_0/0.7),0_1px_0_rgb(255_255_255/0.15)] transition active:scale-95 ${
          big ? 'size-[4.5rem]' : 'size-16'
        }`}
      >
        <span
          className={`block rounded-full border border-black/40 shadow-[inset_0_-3px_6px_rgb(0_0_0/0.35),inset_0_3px_6px_rgb(255_255_255/0.35),0_2px_3px_rgb(0_0_0/0.5)] ${
            big
              ? 'size-[3.4rem] bg-[radial-gradient(circle_at_40%_35%,#ffb169,#f07d22_55%,#b9561a)]'
              : 'size-12 bg-[radial-gradient(circle_at_40%_35%,#f39a52,#d46a1b_55%,#9c4a14)]'
          }`}
        />
      </button>
      <span aria-hidden="true" className="font-mono text-[10px] tracking-widest text-[#f3d9b8]/80 uppercase">
        {caption}
      </span>
    </div>
  );
}

/**
 * Phone controls as the wooden three-knob panel from the Mockup-Portfolio design:
 * channel down, the guide, channel up, with a small display showing the channel.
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

      <div
        data-testid="remote"
        className="relative rounded-t-2xl border-x-[6px] border-t border-x-[#b9bcc2] border-t-[#d7a36a]/40 bg-[linear-gradient(100deg,#7a3f12,#a3601f_35%,#8a4a17_60%,#c2803e)] px-6 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-10px_rgb(0_0_0/0.8)]"
      >
        {/* wood grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-t-2xl opacity-25 [background:repeating-linear-gradient(97deg,transparent_0_7px,rgb(0_0_0/0.25)_7px_8px,transparent_8px_19px)]"
        />
        <p
          aria-hidden="true"
          className="relative mx-auto w-fit rounded-md bg-[#0d1a0f] px-3 py-0.5 font-mono text-xs text-phosphor shadow-[inset_0_1px_3px_rgb(0_0_0/0.9)]"
        >
          <span className="crt-glow">
            CH {number} · {t.channels[current]}
          </span>
        </p>
        <div className="relative mt-2 flex items-start justify-between">
          <Knob
            label={t.previous}
            caption="CH −"
            onPress={() => {
              setOpen(false);
              step(-1);
            }}
          />
          <Knob
            big
            label={`${t.guide}: CH ${number} ${t.channels[current]}`}
            caption={t.guideShort}
            aria-expanded={open}
            aria-controls="channel-guide"
            onPress={() => setOpen((o) => !o)}
          />
          <Knob
            label={t.next}
            caption="CH +"
            onPress={() => {
              setOpen(false);
              step(1);
            }}
          />
        </div>
      </div>
    </nav>
  );
}
