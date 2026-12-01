import { tap } from './remoteFinish';

/** Three lines cut into the wood: the guide button. */
export function CarvedLines() {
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

/** A chevron pointing the way the channel moves: < goes back, > goes forward. */
function Arrow({ way }: { way: 'back' | 'forward' }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        d={way === 'back' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Orange channel knob set into a carved ring, with an arrow showing which way it changes channel. */
export function Knob({
  label,
  way,
  onPress,
}: {
  label: string;
  way: 'back' | 'forward';
  onPress: () => void;
}) {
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
      <span className="grid size-8 place-items-center rounded-full border border-black/40 bg-[radial-gradient(circle_at_40%_35%,#f39a52,#d46a1b_55%,#9c4a14)] text-[#4a1f06] shadow-[inset_0_-2px_4px_rgb(0_0_0/0.35),inset_0_2px_4px_rgb(255_255_255/0.35),0_2px_3px_rgb(0_0_0/0.5)]">
        <Arrow way={way} />
      </span>
    </button>
  );
}
