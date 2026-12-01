import type { ReactNode } from 'react';
import type { ChannelId } from '@/core/channels';
import { About } from '@/features/about';
import { Contact } from '@/features/contact';
import { Design } from '@/features/design';
import { Experience } from '@/features/experience';
import { Hero } from '@/features/hero';
import { Projects } from '@/features/projects';
import { Skills } from '@/features/skills';

/** The channel line-up, in order: the order decides the numbers and the slide direction. */
export const LINEUP: readonly { id: ChannelId; render: () => ReactNode }[] = [
  { id: 'home', render: () => <Hero /> },
  { id: 'about', render: () => <About /> },
  { id: 'projects', render: () => <Projects /> },
  { id: 'design', render: () => <Design /> },
  { id: 'experience', render: () => <Experience /> },
  { id: 'skills', render: () => <Skills /> },
  { id: 'contact', render: () => <Contact /> },
];

export const CHANNEL_IDS = LINEUP.map((c) => c.id);

export function renderChannel(id: ChannelId): ReactNode {
  return (LINEUP.find((c) => c.id === id) ?? LINEUP[0])?.render();
}
