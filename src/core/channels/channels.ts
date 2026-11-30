/** Every page of the site is a TV channel, addressed as #/<id>; "home" is #/. */
export type ChannelId = 'home' | 'about' | 'projects' | 'design' | 'experience' | 'skills' | 'contact';

export type Direction = 1 | -1;

export function channelFromHash(hash: string, ids: readonly ChannelId[]): ChannelId {
  const id = hash.replace(/^#\/?/, '').split(/[/?]/)[0] ?? '';
  const match = ids.find((c) => c === id);
  return match ?? ids[0] ?? 'home';
}

export function hashFor(id: ChannelId): string {
  return id === 'home' ? '#/' : `#/${id}`;
}

/** Channel number shown on screen: 00 for home, then 01, 02... */
export function channelNumber(id: ChannelId, ids: readonly ChannelId[]): string {
  return String(Math.max(0, ids.indexOf(id))).padStart(2, '0');
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}
