import { createWheelSwipe, WHEEL_QUIET_MS } from './wheelSwipe';

const wheel = (target: EventTarget, deltaX: number, deltaY = 0, extra: WheelEventInit = {}) => {
  const e = new WheelEvent('wheel', { deltaX, deltaY, bubbles: true, ...extra });
  Object.defineProperty(e, 'target', { value: target });
  return e;
};

describe('createWheelSwipe (two fingers on a trackpad)', () => {
  let step: ReturnType<typeof vi.fn<(d: 1 | -1) => void>>;
  let swipe: ReturnType<typeof createWheelSwipe>;
  let page: HTMLElement;

  beforeEach(() => {
    vi.useFakeTimers();
    step = vi.fn<(d: 1 | -1) => void>();
    swipe = createWheelSwipe(step);
    page = document.createElement('p');
    document.body.append(page);
  });
  afterEach(() => {
    swipe.dispose();
    page.remove();
    vi.useRealTimers();
  });

  it('changes channel once per sideways swipe, momentum included', () => {
    for (let i = 0; i < 30; i++) swipe.onWheel(wheel(page, 20));
    expect(step).toHaveBeenCalledTimes(1);
    expect(step).toHaveBeenCalledWith(1);

    vi.advanceTimersByTime(WHEEL_QUIET_MS + 10);
    for (let i = 0; i < 10; i++) swipe.onWheel(wheel(page, -20));
    expect(step).toHaveBeenLastCalledWith(-1);
    expect(step).toHaveBeenCalledTimes(2);
  });

  it('takes a new swipe that starts while the last one is still fading', () => {
    for (let i = 0; i < 10; i++) swipe.onWheel(wheel(page, 20));
    // momentum fades out, with no pause long enough to end the gesture
    for (const d of [14, 9, 6, 4, 2, 1]) swipe.onWheel(wheel(page, d));
    // fingers back on the trackpad: the deltas grow again
    for (const d of [4, 9, 16, 22, 25, 25, 25, 25, 25]) swipe.onWheel(wheel(page, d));
    expect(step).toHaveBeenCalledTimes(2);
  });

  it('ignores short nudges, vertical scrolling and pinch-zoom', () => {
    swipe.onWheel(wheel(page, 40));
    for (let i = 0; i < 20; i++) swipe.onWheel(wheel(page, 8, 40));
    for (let i = 0; i < 20; i++) swipe.onWheel(wheel(page, 30, 0, { ctrlKey: true }));
    expect(step).not.toHaveBeenCalled();
  });

  it('leaves a sideways scroller alone, for the whole gesture', () => {
    const scroller = document.createElement('ul');
    scroller.style.overflowX = 'auto';
    Object.defineProperty(scroller, 'scrollWidth', { value: 900 });
    Object.defineProperty(scroller, 'clientWidth', { value: 300 });
    const shot = document.createElement('li');
    scroller.append(shot);
    document.body.append(scroller);

    for (let i = 0; i < 20; i++) swipe.onWheel(wheel(shot, 20));
    // the fingers leave the scroller mid-gesture: still no channel change
    for (let i = 0; i < 20; i++) swipe.onWheel(wheel(page, 20));
    expect(step).not.toHaveBeenCalled();
    scroller.remove();
  });

  it('respects data-swipe-ignore', () => {
    const box = document.createElement('form');
    box.setAttribute('data-swipe-ignore', '');
    document.body.append(box);
    for (let i = 0; i < 20; i++) swipe.onWheel(wheel(box, 20));
    expect(step).not.toHaveBeenCalled();
    box.remove();
  });
});
