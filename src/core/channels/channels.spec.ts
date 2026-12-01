import { channelFromHash, channelNumber, hashFor } from './channels';

const ids = ['home', 'projects', 'contact'] as const;

describe('channels', () => {
  it('reads the channel from the address', () => {
    expect(channelFromHash('#/projects', ids)).toBe('projects');
    expect(channelFromHash('#projects', ids)).toBe('projects');
  });

  it('falls back to home for an empty or unknown address', () => {
    expect(channelFromHash('', ids)).toBe('home');
    expect(channelFromHash('#/nope', ids)).toBe('home');
  });

  it('writes home as #/ and the rest as #/<id>', () => {
    expect(hashFor('home')).toBe('#/');
    expect(hashFor('contact')).toBe('#/contact');
  });

  it('numbers channels from 00', () => {
    expect(channelNumber('home', ids)).toBe('00');
    expect(channelNumber('contact', ids)).toBe('02');
  });
});
