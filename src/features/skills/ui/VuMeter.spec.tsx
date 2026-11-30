import { render, screen } from '@testing-library/react';
import { vuToAngle } from './scales';
import { VuMeter } from './VuMeter';

describe('VuMeter', () => {
  it('maps VU to the dial like a real meter', () => {
    expect(vuToAngle(-20)).toBe(-48);
    expect(vuToAngle(0)).toBe(18);
    expect(vuToAngle(3)).toBe(48);
    expect(vuToAngle(-4)).toBeCloseTo(-7);
  });

  it('keeps the needle on the scale', () => {
    expect(vuToAngle(-60)).toBe(-48);
    expect(vuToAngle(12)).toBe(48);
  });

  it('is an image named by its language and level', () => {
    render(<VuMeter vu={-3} label="English: B2–C1" />);
    expect(screen.getByRole('img', { name: 'English: B2–C1' })).toBeInTheDocument();
  });
});
