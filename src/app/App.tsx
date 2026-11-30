import { TvScreen } from '@/features/crt';

export function App() {
  return (
    <main className="p-3 lg:p-6">
      <TvScreen className="h-[calc(100svh-1.5rem)] lg:h-[calc(100svh-3rem)]">
        <div className="grid h-full place-items-center">
          <p className="font-mono text-6xl lg:text-8xl">💻</p>
        </div>
      </TvScreen>
    </main>
  );
}
