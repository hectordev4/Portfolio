import { render, screen } from '@testing-library/react';
import { ChannelProvider } from '@/core/channels';
import { LanguageProvider } from '@/core/i18n';
import { navContent } from '../data/nav.content';
import { ChannelOsd } from './ChannelOsd';

const ids = ['home', 'projects', 'contact'] as const;

const renderAt = (hash: string) => {
  window.location.hash = hash;
  return render(
    <LanguageProvider initial="en">
      <ChannelProvider ids={ids}>
        <ChannelOsd t={navContent.en} />
      </ChannelProvider>
    </LanguageProvider>,
  );
};

describe('ChannelOsd', () => {
  it('leaves the handle to the TV on the home channel', () => {
    renderAt('#/');
    expect(screen.queryByRole('link', { name: './hectordev4' })).not.toBeInTheDocument();
  });

  it('links the handle to GitHub on the other channels', () => {
    renderAt('#/projects');
    const link = screen.getByRole('link', { name: './hectordev4' });
    expect(link).toHaveAttribute('href', 'https://github.com/hectordev4');
    expect(link).toHaveAttribute('target', '_blank');
  });
});
