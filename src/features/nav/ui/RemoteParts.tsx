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

/** Orange channel knob set into a carved ring. */
export function Knob({ label, sign, onPress }: { label: string; sign: string; onPress: () => void }) {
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
