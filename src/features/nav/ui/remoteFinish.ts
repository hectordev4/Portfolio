/** Shared finish for both remotes: brushed aluminium edge and dark Indian rosewood. */
export const ALUMINIUM = 'bg-[linear-gradient(90deg,#9aa1a9,#e9ecef_20%,#b3b9c0_45%,#eef0f2_70%,#a2a8b0)]';
export const ROSEWOOD =
  'bg-[linear-gradient(100deg,#2b140c,#43201a_22%,#331810_40%,#4a2419_62%,#2e150d_80%,#3d1d14)]';
export const GRAIN =
  'pointer-events-none absolute inset-0 opacity-40 [background:repeating-linear-gradient(94deg,transparent_0_5px,rgb(0_0_0/0.28)_5px_6px,transparent_6px_13px,rgb(120_55_40/0.18)_13px_14px,transparent_14px_23px)]';
/** A pocket cut into the wood, for keys and the display. */
export const CARVED =
  'shadow-[inset_0_2px_4px_rgb(0_0_0/0.85),inset_0_-1px_0_rgb(255_235_215/0.1),0_1px_0_rgb(255_235_215/0.12)]';

/** Black/charcoal cap with a soft top light, for the link keys and the channel switches. */
export const CHARCOAL =
  'bg-[radial-gradient(circle_at_40%_30%,#2c2c30,#141416_60%,#0a0a0b)] text-white shadow-[inset_0_-2px_3px_rgb(0_0_0/0.5),0_2px_3px_rgb(0_0_0/0.55),0_0_0_1px_rgb(0_0_0/0.6)]';

/** A short buzz on phones that support it, like pressing a real button. */
export const tap = () => navigator.vibrate?.(8);
