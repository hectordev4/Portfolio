import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChannelProvider } from '@/core/channels';
import { LanguageProvider } from '@/core/i18n';
import { ChannelGuide } from './ChannelGuide';

const ids = ['home', 'projects', 'experience', 'skills', 'contact'] as const;

function setup() {
  window.location.hash = '#/';
  return render(
    <LanguageProvider initial="en">
      <ChannelProvider ids={ids}>
        <ChannelGuide />
      </ChannelProvider>
    </LanguageProvider>,
  );
}

describe('ChannelGuide', () => {
  it('lists every channel but home and tunes in on click', async () => {
    setup();
    const guide = screen.getByRole('region', { name: 'channel guide' });
    expect(within(guide).getAllByRole('button')).toHaveLength(ids.length - 1);
    await userEvent.click(within(guide).getByRole('button', { name: /CH 03 skills/ }));
    expect(window.location.hash).toBe('#/skills');
  });

  it('has no prompt to type in: the hint asks to tap a channel', () => {
    setup();
    const guide = screen.getByRole('region', { name: 'channel guide' });
    expect(within(guide).queryByRole('textbox')).not.toBeInTheDocument();
    expect(guide).toHaveTextContent('Tap a channel to see more!');
  });

  it('shows every channel as a row to tap, with a chevron', () => {
    setup();
    const rows = within(screen.getByRole('region', { name: 'channel guide' })).getAllByRole('button');
    for (const row of rows) {
      expect(row).toHaveClass('min-h-11');
      expect(row).toHaveTextContent('›');
    }
  });
});
