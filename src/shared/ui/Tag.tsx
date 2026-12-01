import type { ReactNode } from 'react';

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-slate-line bg-gunmetal/60 px-2.5 py-1 font-mono text-xs text-ink/90">
      {children}
    </li>
  );
}
