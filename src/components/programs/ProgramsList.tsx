import React from 'react';
import ScrollReveal from '../ScrollReveal';
import ProgramCard from './ProgramCard';
import HviStemFeature from './HviStemFeature';
import { HVI_STEM_SLUG } from '../../../shared/hviStem';
import { useApiData } from '../../hooks/useApiData';
import { CURRENT_STATUSES, type ProgramSummary } from '../../lib/programs';

const Group: React.FC<{ id: string; heading: string; programs: ProgramSummary[]; pinned?: ProgramSummary }> = ({ id, heading, programs, pinned }) => (
  <div id={id} className="mb-20 last:mb-0">
    <ScrollReveal className="text-center mb-12">
      <h2 className="text-3xl font-extrabold text-[#1d7448] dark:text-emerald-400 uppercase tracking-tighter">{heading}</h2>
    </ScrollReveal>
    {pinned && <HviStemFeature program={pinned} listing />}
    {programs.length > 0 && <div className="grid md:[grid-template-columns:repeat(auto-fit,minmax(300px,380px))] md:justify-center gap-8">
      {programs.map((program, i) => (
        <ScrollReveal key={program.id} delay={i * 100}>
          <ProgramCard program={program} />
        </ScrollReveal>
      ))}
    </div>}
  </div>
);

/**
 * Renders nothing at all while loading, on error, or when there are no
 * published programs: no headings, no "coming soon" text. A group
 * heading only appears when that group has at least one program.
 */
const ProgramsList: React.FC = () => {
  const { data } = useApiData<ProgramSummary[]>('/api/programs');
  if (!data || data.length === 0) return null;

  const pinned = data.find(p => p.slug === HVI_STEM_SLUG);
  // Program IDs are database-generated in insertion order.
  const current = data.filter(p => p.slug !== HVI_STEM_SLUG && CURRENT_STATUSES.includes(p.status)).sort((a,b) => b.id - a.id);
  const past = data.filter(p => p.slug !== HVI_STEM_SLUG && p.status === 'completed');
  if (!pinned && current.length === 0 && past.length === 0) return null;

  return (
    <section id="programs-list" className="container mx-auto px-6 pb-12">
      {(pinned || current.length > 0) && <Group id="current-programs" heading="Current & Upcoming Programs" programs={current} pinned={pinned} />}
      {past.length > 0 && <Group id="past-programs" heading="Past Programs" programs={past} />}
    </section>
  );
};

export default ProgramsList;
