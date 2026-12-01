import { Link, useLocation } from 'react-router-dom';
import ProgramCard from './ProgramCard';
import { useApiData } from '../../hooks/useApiData';
import { CURRENT_STATUSES, newestProgramsFirst, type ProgramSummary } from '../../lib/programs';

const filters = [
  { id: 'programs-list', label: 'All programs', includes: () => true },
  { id: 'current-programs', label: 'Current', includes: (program: ProgramSummary) => CURRENT_STATUSES.includes(program.status) },
  { id: 'upcoming-programs', label: 'Upcoming', includes: (program: ProgramSummary) => program.status === 'upcoming' },
  { id: 'past-programs', label: 'Past', includes: (program: ProgramSummary) => program.status === 'completed' },
];

export default function ProgramsList() {
  const { data, loading, error } = useApiData<ProgramSummary[]>('/api/programs');
  const { hash } = useLocation();
  const selected = filters.find(filter => '#' + filter.id === hash) ?? filters[0];
  const programs = newestProgramsFirst((data ?? []).filter(selected.includes));

  return (
    <section id="programs-list" aria-labelledby="browse-programs-heading" className="container mx-auto scroll-mt-24 px-6 pb-12">
      <h2 id="browse-programs-heading" className="text-center text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">Browse Programs</h2>
      <nav aria-label="Filter programs by status" className="mt-6 mb-9 flex flex-wrap justify-center gap-2">
        {filters.map(filter => (
          <Link key={filter.id} to={'#' + filter.id} id={filter === filters[0] ? undefined : filter.id}
            aria-current={selected === filter ? 'true' : undefined}
            className={`inline-flex min-h-11 scroll-mt-24 items-center rounded-full border px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brandPink ${
              selected === filter ? 'border-brandPink bg-brandPink text-white' : 'border-slate-200 bg-white text-brandSlate hover:border-brandPink dark:border-slate-700 dark:bg-slate-800'
            }`}>
            {filter.label}
          </Link>
        ))}
      </nav>
      {programs.length ? (
        <ul className="grid gap-8 md:justify-center md:[grid-template-columns:repeat(auto-fit,minmax(300px,380px))]">
          {programs.map(program => <li key={program.id}><ProgramCard program={program} /></li>)}
        </ul>
      ) : (
        <p role="status" className="text-center text-brandSlate">
          {loading ? 'Loading programs…' : error ? 'Programs could not load.' : 'No programs to show.'}
        </p>
      )}
    </section>
  );
}
