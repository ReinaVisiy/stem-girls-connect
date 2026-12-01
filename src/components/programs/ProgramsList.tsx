import React from 'react';
import ScrollReveal from '../ScrollReveal';
import ProgramCard from './ProgramCard';
import { useApiData } from '../../hooks/useApiData';
import { newestFirst, type ProgramSummary } from '../../lib/programs';

/**
 * Every published programme in one list, newest first. Renders nothing
 * while loading, on error, or when there are no published programmes.
 */
const ProgramsList: React.FC = () => {
  const { data } = useApiData<ProgramSummary[]>('/api/programs');
  if (!data || data.length === 0) return null;

  return (
    <section id="programs-list" aria-labelledby="programs-list-heading" className="container mx-auto scroll-mt-24 px-6 pb-12">
      <ScrollReveal className="text-center mb-12">
        <h2 id="programs-list-heading" className="text-3xl font-bold text-brandInk tracking-tight">Browse Programs</h2>
      </ScrollReveal>
      <div className="grid md:[grid-template-columns:repeat(auto-fit,minmax(300px,380px))] md:justify-center gap-8">
        {newestFirst(data).map((program, i) => (
          <ScrollReveal key={program.id} delay={i * 100}>
            <ProgramCard program={program} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default ProgramsList;
