import { channelNames } from '@/core/channels';
import { resolveCommand } from './resolveCommand';

const ids = ['home', 'projects', 'experience', 'skills', 'contact'] as const;
const names = [channelNames.es, channelNames.en];
const run = (s: string) => resolveCommand(s, ids, names);

describe('resolveCommand', () => {
  it('tunes by number, with or without "ch" and leading zeros', () => {
    expect(run('2')).toEqual({ kind: 'tune', id: 'experience' });
    expect(run('CH 04')).toEqual({ kind: 'tune', id: 'contact' });
    expect(run('canal 1')).toEqual({ kind: 'tune', id: 'projects' });
  });

  it('tunes by name in either language, ignoring accents and case', () => {
    expect(run('Proyectos')).toEqual({ kind: 'tune', id: 'projects' });
    expect(run('background')).toEqual({ kind: 'tune', id: 'experience' });
    expect(run('contact')).toEqual({ kind: 'tune', id: 'contact' });
  });

  it('knows help and clear', () => {
    expect(run('ayuda')).toEqual({ kind: 'help' });
    expect(run('help')).toEqual({ kind: 'help' });
    expect(run('cls')).toEqual({ kind: 'clear' });
  });

  it('rejects channels that are not in the line-up and anything else', () => {
    expect(run('9')).toEqual({ kind: 'unknown' });
    expect(run('Diseño')).toEqual({ kind: 'unknown' });
    expect(run('sudo rm -rf')).toEqual({ kind: 'unknown' });
  });
});

describe('resolveCommand · cv', () => {
  it('opens the CV', () => {
    expect(resolveCommand('CV', ['home'], [])).toEqual({ kind: 'cv' });
    expect(resolveCommand('currículo', ['home'], [])).toEqual({ kind: 'cv' });
  });
});
