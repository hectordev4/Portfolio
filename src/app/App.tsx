import { LanguageProvider, LanguageSwitch, useLocalized, type Localized } from '@/core/i18n';
import { TvScreen } from '@/features/crt';

const placeholder: Localized<string> = { es: 'Portfolio en construcción', en: 'Portfolio under construction' };

function Shell() {
  const text = useLocalized(placeholder);
  return (
    <main className="p-3 lg:p-6">
      <TvScreen className="h-[calc(100svh-1.5rem)] lg:h-[calc(100svh-3rem)]">
        <div className="absolute top-4 right-4 lg:top-8 lg:right-8">
          <LanguageSwitch />
        </div>
        <div className="grid h-full place-items-center">
          <p className="font-mono text-phosphor-soft">{text}</p>
        </div>
      </TvScreen>
    </main>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <Shell />
    </LanguageProvider>
  );
}
