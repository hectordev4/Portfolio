import { useChannelNumber } from '@/core/channels';
import { useLocalized } from '@/core/i18n';
import { Section } from '@/shared/ui/Section';
import { experienceContent } from '../data/experience.content';
import { Timeline } from './Timeline';

export function Experience() {
  const t = useLocalized(experienceContent);
  const index = useChannelNumber('experience');

  return (
    <Section id="experience" index={index} kicker={t.kicker} title={t.title}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Timeline label={t.educationTitle} entries={t.education} currentLabel={t.currentLabel} />
        <Timeline label={t.workTitle} entries={t.work} currentLabel={t.currentLabel} />
      </div>
    </Section>
  );
}
