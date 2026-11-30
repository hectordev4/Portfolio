import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChannelProvider } from '@/core/channels';
import { LanguageProvider } from '@/core/i18n';
import { SiteNav } from './SiteNav';

const ids = ['home', 'projects', 'experience', 'skills', 'contact'] as const;

const renderAt = (hash: string, lang: 'es' | 'en' = 'es') => {
  window.location.hash = hash;
  return render(
    <LanguageProvider initial={lang}>
      <ChannelProvider ids={ids}>
        <SiteNav />
      </ChannelProvider>
    </LanguageProvider>,
  );
};

describe('SiteNav', () => {
  it('lists every channel in the desktop tree, numbered, in the chosen language', () => {
    renderAt('#/projects');
    const [tree] = screen.getAllByRole('navigation', { name: 'Canales' });
    const links = within(tree!).getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '#/',
      '#/',
      '#/projects',
      '#/experience',
      '#/skills',
      '#/contact',
    ]);
    expect(within(tree!).getByRole('link', { name: '01 Proyectos' })).toHaveAttribute('aria-current', 'page');
  });

  it('changes channel with the wooden remote and opens the guide', async () => {
    renderAt('#/projects', 'en');
    await userEvent.click(screen.getByRole('button', { name: 'Next channel' }));
    expect(window.location.hash).toBe('#/experience');

    await userEvent.click(screen.getByRole('button', { name: /channel guide/i }));
    const guide = screen.getByRole('list', { name: 'Channel guide' });
    expect(within(guide).getAllByRole('link')).toHaveLength(ids.length);
  });

  it('changes channel with the arrow keys, but not while typing', () => {
    renderAt('#/');
    act(() => {
      fireEvent.keyDown(window, { key: 'ArrowRight' });
    });
    expect(window.location.hash).toBe('#/projects');

    const input = document.createElement('input');
    document.body.appendChild(input);
    act(() => {
      fireEvent.keyDown(input, { key: 'ArrowLeft' });
    });
    expect(window.location.hash).toBe('#/projects');
    input.remove();
  });

  it('changes channel with a sideways swipe', () => {
    renderAt('#/skills');
    act(() => {
      fireEvent.touchStart(document.body, { touches: [{ clientX: 300, clientY: 400 }] });
      fireEvent.touchEnd(document.body, { changedTouches: [{ clientX: 120, clientY: 410 }] });
    });
    expect(window.location.hash).toBe('#/contact');
  });
});

describe('RemoteControl', () => {
  it('puts the guide first, then channel down and channel up', () => {
    renderAt('#/projects', 'en');
    const remote = screen.getByTestId('remote');
    const names = within(remote)
      .getAllByRole('button')
      .map((b) => b.getAttribute('aria-label'));
    expect(names).toEqual(['Channel guide: CH 01 Projects', 'Previous channel', 'Next channel']);
  });

  it('shows the current channel on its display', () => {
    renderAt('#/contact', 'en');
    expect(screen.getByTestId('remote')).toHaveTextContent('CH 04 · Contact');
  });

  it('buzzes on phones that can', async () => {
    const vibrate = vi.fn();
    Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true });
    renderAt('#/projects', 'en');
    await userEvent.click(screen.getByRole('button', { name: 'Previous channel' }));
    expect(vibrate).toHaveBeenCalled();
    expect(window.location.hash).toBe('#/');
  });
});
