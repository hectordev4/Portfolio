import { PROFILE } from '@/shared/data/profile';
import { STACK } from '../data/stack';

/** Desktop-only terminal window with the stack written as code. */
export function StackTerminal({ className = '' }: { className?: string }) {
  return (
    <figure
      aria-label="stack.ts"
      className={`overflow-hidden rounded-2xl border border-phosphor/25 bg-night/70 shadow-[0_0_40px_-12px_rgb(51_231_39/0.35)] backdrop-blur-sm ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-phosphor/20 px-4 py-3" aria-hidden="true">
        <span className="size-3 rounded-full bg-slate-line" />
        <span className="size-3 rounded-full bg-slate-line" />
        <span className="size-3 rounded-full bg-phosphor/70" />
        <span className="ml-3 font-mono text-xs text-ink-muted">~/{PROFILE.handle}</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-ink/90 xl:text-sm">
        <code>
          <span className="text-phosphor-soft">$</span> cat stack.ts{'\n'}
          <span className="text-[#c792ea]">export const</span> stack = {'{'}
          {'\n'}
          {STACK.map(({ key, items }) => (
            <span key={key}>
              {'  '}
              <span className="text-phosphor">{key}</span>: [
              {items.map((item, i) => (
                <span key={item}>
                  <span className="text-[#f2c879]">'{item}'</span>
                  {i < items.length - 1 ? ', ' : ''}
                </span>
              ))}
              ],{'\n'}
            </span>
          ))}
          {'};'}
          {'\n'}
          <span className="text-phosphor-soft">$</span> <span className="crt-caret" aria-hidden="true" />
        </code>
      </pre>
    </figure>
  );
}
