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

  it('tunes in to what is typed', async () => {
    setup();
    await userEvent.type(screen.getByLabelText('Type a channel or a command'), 'contacto{Enter}');
    expect(window.location.hash).toBe('#/contact');
    expect(screen.getByText(/tuning to CH 04 Contact/)).toBeInTheDocument();
  });

  it('answers help and unknown commands, and clears', async () => {
    setup();
    const input = screen.getByLabelText('Type a channel or a command');
    await userEvent.type(input, 'help{Enter}');
    expect(screen.getByText(/clear → clear the screen/)).toBeInTheDocument();
    await userEvent.type(input, 'hack{Enter}');
    expect(screen.getByText('command not found: hack · try "help"')).toBeInTheDocument();
    await userEvent.type(input, 'clear{Enter}');
    expect(screen.queryByText(/command not found/)).not.toBeInTheDocument();
    expect(window.location.hash).toBe('#/');
  });

  it('keeps the prompt outside the scrolling list, so it is always there to type in', () => {
    setup();
    const guide = screen.getByRole('region', { name: 'channel guide' });
    const list = guide.querySelector('.overflow-y-auto');
    expect(list).toContainElement(within(guide).getAllByRole('button')[0] ?? null);
    expect(list).not.toContainElement(within(guide).getByRole('textbox'));
  });
});
