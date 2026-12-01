import React from 'react';
import ScrollReveal from '../ScrollReveal';
import ProgramCard from './ProgramCard';
import { useApiData } from '../../hooks/useApiData';
import { CURRENT_STATUSES, type ProgramSummary } from '../../lib/programs';

const Group: React.FC<{ id: string; heading: string; programs: ProgramSummary[] }> = ({ id, heading, programs }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="mb-20 scroll-mt-24 last:mb-0">
    <ScrollReveal className="text-center mb-12">
      <h2 id={`${id}-heading`} className="text-3xl font-extrabold text-[#1d7448] dark:text-emerald-400 uppercase tracking-tighter">{heading}</h2>
    </ScrollReveal>
    <div className="grid md:[grid-template-columns:repeat(auto-fit,minmax(300px,380px))] md:justify-center gap-8">
      {programs.map((program, i) => (
        <ScrollReveal key={program.id} delay={i * 100}>
          <ProgramCard program={program} />
        </ScrollReveal>
      ))}
    </div>
  </section>
);

/**
 * Renders nothing at all while loading, on error, or when there are no
 * published programs: no headings, no "coming soon" text. A group
 * heading only appears when that group has at least one program.
 */
const ProgramsList: React.FC = () => {
  const { data } = useApiData<ProgramSummary[]>('/api/programs');
  if (!data || data.length === 0) return null;

  const current = data.filter(p => CURRENT_STATUSES.includes(p.status));
  const upcoming = data.filter(p => p.status === 'upcoming');
  const past = data.filter(p => p.status === 'completed');

  return (
    <div id="programs-list" className="container mx-auto scroll-mt-24 px-6 pb-12">
      {current.length > 0 && <Group id="current-programs" heading="Current Programs" programs={current} />}
      {upcoming.length > 0 && <Group id="upcoming-programs" heading="Upcoming Programs" programs={upcoming} />}
      {past.length > 0 && <Group id="past-programs" heading="Past Programs" programs={past} />}
    </div>
  );
};

export default ProgramsList;
