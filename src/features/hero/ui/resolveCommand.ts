import type { ChannelId } from '@/core/channels';

export type Command =
  | { kind: 'tune'; id: ChannelId }
  | { kind: 'help' }
  | { kind: 'clear' }
  | { kind: 'cv' }
  | { kind: 'unknown' };

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** Turns what the visitor typed into a command. Names match in any language, accents ignored. */
export function resolveCommand(
  input: string,
  ids: readonly ChannelId[],
  names: readonly Record<ChannelId, string>[],
): Command {
  const text = fold(input).replace(/^(ch|canal|channel)\s*/, '');
  if (!text) return { kind: 'unknown' };
  if (['help', 'ayuda', '?', 'ls'].includes(text)) return { kind: 'help' };
  if (['clear', 'cls', 'limpiar'].includes(text)) return { kind: 'clear' };
  if (['cv', 'resume', 'curriculum', 'curriculo'].includes(text)) return { kind: 'cv' };

  if (/^\d{1,2}$/.test(text)) {
    const id = ids[Number(text)];
    return id ? { kind: 'tune', id } : { kind: 'unknown' };
  }
  const id = ids.find((c) => c === text || names.some((n) => fold(n[c]) === text));
  return id ? { kind: 'tune', id } : { kind: 'unknown' };
}
