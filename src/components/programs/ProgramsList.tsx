import React from 'react';
import ScrollReveal from '../ScrollReveal';
import ProgramCard from './ProgramCard';
import { useApiData } from '../../hooks/useApiData';
import type { ProgramSummary } from '../../lib/programs';

/** Newest first: latest start date on top, undated programs last, ties broken by newest record. */
function newestFirst(a: ProgramSummary, b: ProgramSummary): number {
  const aTime = a.start_date ? Date.parse(a.start_date) : NaN;
  const bTime = b.start_date ? Date.parse(b.start_date) : NaN;
  const aHas = !Number.isNaN(aTime);
  const bHas = !Number.isNaN(bTime);
  if (aHas && bHas && aTime !== bTime) return bTime - aTime;
  if (aHas !== bHas) return aHas ? -1 : 1;
  return b.id - a.id;
}

/**
 * One list of every published program, newest first. Renders nothing while
 * loading, on error, or when there are no published programs.
 */
const ProgramsList: React.FC = () => {
  const { data } = useApiData<ProgramSummary[]>('/api/programs');
  if (!data || data.length === 0) return null;

  const programs = [...data].sort(newestFirst);

  return (
    <section id="programs-list" className="container mx-auto px-6 pb-12">
      <div id="browse-programs">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-tighter">Browse Programs</h2>
        </ScrollReveal>
        <div className="grid md:[grid-template-columns:repeat(auto-fit,minmax(300px,380px))] md:justify-center gap-8">
          {programs.map((program, i) => (
            <ScrollReveal key={program.id} delay={i * 100}>
              <ProgramCard program={program} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsList;
