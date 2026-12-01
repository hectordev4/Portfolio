import { useId, useState, type FormEvent } from 'react';
import { channelNames, channelNumber, useChannels } from '@/core/channels';
import { useLang, useLocalized } from '@/core/i18n';
import { PROFILE } from '@/shared/data/profile';
import { guideContent } from '../data/guide.content';
import { resolveCommand } from './resolveCommand';

type Line = { id: number; text: string; tone: 'in' | 'out' | 'error' };

/** A terminal on the TV that lists the channels: click one, or type its number or name. */
export function ChannelGuide({ className = '' }: { className?: string }) {
  const t = useLocalized(guideContent);
  const { lang } = useLang();
  const { ids, goTo } = useChannels();
  const [value, setValue] = useState('');
  const [lines, setLines] = useState<Line[]>([]);
  const inputId = useId();
  const names = channelNames[lang];
  const channels = ids.filter((id) => id !== 'home');

  const print = (...next: Omit<Line, 'id'>[]) =>
    setLines((prev) => [...prev, ...next.map((l, i) => ({ ...l, id: Date.now() + i }))].slice(-6));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const typed = value.trim();
    setValue('');
    if (!typed) return;
    const command = resolveCommand(typed, ids, [channelNames.es, channelNames.en]);
    const echo = { text: `$ ${typed}`, tone: 'in' as const };
    if (command.kind === 'clear') return setLines([]);
    if (command.kind === 'help')
      return print(echo, ...t.help.map((text) => ({ text, tone: 'out' as const })));
    if (command.kind === 'unknown') return print(echo, { text: t.unknown(typed), tone: 'error' });
    if (command.kind === 'cv') {
      print(echo, { text: t.cv, tone: 'out' });
      window.open(PROFILE.cv[lang], '_blank', 'noopener');
      return;
    }
    print(echo, { text: t.tuning(`CH ${channelNumber(command.id, ids)} ${names[command.id]}`), tone: 'out' });
    goTo(command.id);
  };

  return (
    <section
      aria-label={t.title}
      className={`flex flex-col overflow-hidden rounded-2xl border border-phosphor/25 bg-night/75 font-mono text-[13px] shadow-[0_0_40px_-12px_rgb(51_231_39/0.35)] backdrop-blur-sm xl:text-sm ${className}`}
    >
      <div
        className="flex shrink-0 items-center gap-2 border-b border-phosphor/20 px-4 py-2.5"
        aria-hidden="true"
      >
        <span className="size-3 rounded-full bg-slate-line" />
        <span className="size-3 rounded-full bg-slate-line" />
        <span className="size-3 rounded-full bg-phosphor/70" />
        <span className="ml-3 text-xs text-ink-muted">
          ~/{PROFILE.handle} · {t.title}
        </span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4 [scrollbar-width:thin]">
        <p className="text-ink-muted [@media(max-height:700px)]:sr-only">{t.hint}</p>
        <ul className="mt-2 space-y-0.5">
          {channels.map((id) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => goTo(id)}
                className="group grid w-full grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 rounded-md px-2 py-[clamp(0.125rem,0.6vh,0.375rem)] text-left transition hover:bg-phosphor/10 focus-visible:bg-phosphor/10"
              >
                <span className="text-violet-soft">CH {channelNumber(id, ids)}</span>{' '}
                <span className="truncate">
                  <span className="text-phosphor group-hover:crt-glow">{names[id].toLowerCase()}</span>
                  {t.descriptions[id] && <span className="text-ink-muted"> · {t.descriptions[id]}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div aria-live="polite" className="mt-3 space-y-0.5">
          {lines.map((l) => (
            <p
              key={l.id}
              className={
                l.tone === 'error' ? 'text-[#f0907e]' : l.tone === 'in' ? 'text-ink/90' : 'text-phosphor-soft'
              }
            >
              {l.text}
            </p>
          ))}
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex shrink-0 items-center gap-2 border-t border-phosphor/15 px-4 sm:px-5"
        data-swipe-ignore
      >
        <label htmlFor={inputId} className="sr-only">
          {t.inputLabel}
        </label>
        <span aria-hidden="true" className="text-phosphor">
          $
        </span>
        <input
          id={inputId}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t.placeholder}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="go"
          className="min-h-11 w-full bg-transparent text-phosphor caret-phosphor placeholder:text-ink-muted/50 focus:outline-none"
        />
      </form>
    </section>
  );
}
