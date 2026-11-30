import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { channelFromHash, hashFor, prefersReducedMotion, type ChannelId, type Direction } from './channels';
import { ChannelContext } from './context';

/** How long the slide and the static burst last, in ms. */
export const SWITCH_MS = 450;

type Props = { ids: readonly ChannelId[]; children: ReactNode };

/** Keeps the current channel in step with the address (#/projects), so links and Back work. */
export function ChannelProvider({ ids, children }: Props) {
  const [current, setCurrent] = useState<ChannelId>(() => channelFromHash(window.location.hash, ids));
  const [previous, setPrevious] = useState<ChannelId | null>(null);
  const [direction, setDirection] = useState<Direction>(1);
  const currentRef = useRef(current);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = useCallback(
    (next: ChannelId) => {
      const from = currentRef.current;
      if (next === from) return;
      setDirection(ids.indexOf(next) > ids.indexOf(from) ? 1 : -1);
      currentRef.current = next;
      setCurrent(next);
      window.scrollTo({ top: 0 });
      clearTimeout(timer.current);
      // The slide and the static only when leaving or coming back to the home channel
      if (prefersReducedMotion() || (from !== 'home' && next !== 'home')) {
        setPrevious(null);
        return;
      }
      setPrevious(from);
      timer.current = setTimeout(() => setPrevious(null), SWITCH_MS);
    },
    [ids],
  );

  useEffect(() => {
    const onHash = () => show(channelFromHash(window.location.hash, ids));
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      clearTimeout(timer.current);
    };
  }, [ids, show]);

  const goTo = useCallback(
    (id: ChannelId) => {
      if (window.location.hash !== hashFor(id)) window.location.hash = hashFor(id);
      show(id);
    },
    [show],
  );

  const step = useCallback(
    (delta: Direction) => {
      const i = ids.indexOf(currentRef.current);
      const next = ids[(i + delta + ids.length) % ids.length];
      if (next) goTo(next);
    },
    [ids, goTo],
  );

  const value = useMemo(
    () => ({ ids, current, previous, direction, goTo, step }),
    [ids, current, previous, direction, goTo, step],
  );
  return <ChannelContext.Provider value={value}>{children}</ChannelContext.Provider>;
}
