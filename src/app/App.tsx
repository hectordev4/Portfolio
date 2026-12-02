import type { MouseEvent } from 'react';
import { ChannelDeck, ChannelProvider, useChannels } from '@/core/channels';
import { LanguageProvider } from '@/core/i18n';
import { Footer } from '@/features/contact';
import { SiteNav } from '@/features/nav';
import { CHANNEL_IDS, renderChannel } from './channels';

function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  document.getElementById('content')?.focus();
}

/**
 * Phones: the footer sits under every channel except home, which fits the window on its own.
 * Desktop: it lives at the foot of the sidebar, under the remote, on every channel.
 */
function PageFooter() {
  const { current } = useChannels();
  return (
    <>
      {current !== 'home' && (
        <div className="lg:hidden">
          <Footer />
        </div>
      )}
      <div className="fixed bottom-0 left-0 z-40 hidden w-60 lg:block">
        <Footer variant="sidebar" />
      </div>
    </>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <ChannelProvider ids={CHANNEL_IDS}>
        <a
          href="#content"
          onClick={skipToContent}
          className="sr-only z-50 rounded-full bg-phosphor px-4 py-2 text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteNav />
        <main
          id="content"
          tabIndex={-1}
          className="pt-[calc(3.75rem+env(safe-area-inset-top))] outline-none lg:pt-0 lg:pl-60"
        >
          <ChannelDeck render={renderChannel} />
        </main>
        <PageFooter />
      </ChannelProvider>
    </LanguageProvider>
  );
}
