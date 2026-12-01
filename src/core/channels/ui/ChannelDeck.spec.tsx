import { act, render, screen } from '@testing-library/react';
import { ChannelProvider, SWITCH_MS } from '../ChannelProvider';
import { useChannels } from '../hooks';
import { ChannelDeck } from './ChannelDeck';

const ids = ['home', 'projects', 'contact'] as const;

function Remote() {
  const { goTo, step } = useChannels();
  return (
    <>
      <button onClick={() => goTo('contact')}>contact</button>
      <button onClick={() => step(-1)}>down</button>
    </>
  );
}

function setup() {
  return render(
    <ChannelProvider ids={ids}>
      <Remote />
      <ChannelDeck render={(id) => <h2>{id}</h2>} />
    </ChannelProvider>,
  );
}

describe('ChannelDeck', () => {
  beforeEach(() => {
    window.location.hash = '';
    vi.useFakeTimers();
  });
  afterEach(() => vi.useRealTimers());

  it('shows only the channel in the address', () => {
    window.location.hash = '#/projects';
    setup();
    expect(screen.getByRole('heading', { name: 'projects' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'home' })).not.toBeInTheDocument();
  });

  it('switches with a burst of static, then keeps only the new channel', () => {
    setup();
    act(() => screen.getByRole('button', { name: 'contact' }).click());

    expect(window.location.hash).toBe('#/contact');
    expect(screen.getByTestId('channel-static')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'contact' })).toHaveFocus();

    act(() => vi.advanceTimersByTime(SWITCH_MS));
    expect(screen.queryByTestId('channel-static')).not.toBeInTheDocument();
    expect(screen.getAllByRole('heading')).toHaveLength(1);
  });

  it('slides between two channels other than home, without static', () => {
    window.location.hash = '#/projects';
    setup();
    act(() => screen.getByRole('button', { name: 'contact' }).click());
    expect(screen.queryByTestId('channel-static')).not.toBeInTheDocument();
    expect(screen.getAllByRole('heading', { hidden: true })).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'contact' })).toHaveFocus();

    act(() => vi.advanceTimersByTime(SWITCH_MS));
    expect(screen.getAllByRole('heading')).toHaveLength(1);
  });

  it('keeps a visited channel in the page, hidden, so its elements never disappear', () => {
    window.location.hash = '#/projects';
    setup();
    const projects = screen.getByRole('heading', { name: 'projects' });
    act(() => screen.getByRole('button', { name: 'contact' }).click());
    act(() => vi.advanceTimersByTime(SWITCH_MS));

    expect(projects).toBeInTheDocument();
    expect(projects.closest('[hidden]')).not.toBeNull();
    expect(screen.queryByRole('heading', { name: 'projects' })).not.toBeInTheDocument();

    act(() => screen.getByRole('button', { name: 'down' }).click());
    expect(screen.getByRole('heading', { name: 'projects' })).toBe(projects);
  });

  it('wraps around when stepping down from the first channel', () => {
    setup();
    act(() => screen.getByRole('button', { name: 'down' }).click());
    expect(window.location.hash).toBe('#/contact');
  });

  it('follows Back and Forward through hashchange', () => {
    setup();
    act(() => {
      window.location.hash = '#/projects';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getByRole('heading', { name: 'projects' })).toBeInTheDocument();
  });
});
