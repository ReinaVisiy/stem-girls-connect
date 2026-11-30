import { Link } from 'react-router-dom';
import type { SpecialProgramPageProps } from '../../pages/programs/specialProgramTemplates';
import StandardProgramPage from '../../pages/programs/StandardProgramPage';
import NotFound from '../../pages/NotFound';
import { cohortSlugFromPath, secureWebUrl } from '../../../shared/hviStem';
import { activities, applicationInstructions, benefits, eligibility, programmeOverview } from './content';
import HviCohortPage from './HviCohortPage';

export default function HviStemProgram({ program, subPath, preview = false }: SpecialProgramPageProps & { preview?: boolean }) {
  const cohorts = (program.cohorts ?? []).filter((cohort) => preview || cohort.published);
  if (subPath) {
    const cohort = cohorts.find((item) => item.slug === cohortSlugFromPath(subPath));
    return cohort ? <HviCohortPage program={program} cohort={cohort} preview={preview} /> : <NotFound />;
  }

  const content = program.content ?? {};
  const overview = {
    ...program,
    application_url: secureWebUrl(program.application_url),
    application_button_text: program.application_button_text || 'Apply',
    content: {
      ...content,
      overview: content.overview?.trim() || programmeOverview,
      phases: content.phases?.length ? content.phases : activities,
      benefits: content.benefits?.length ? content.benefits : benefits,
      eligibility: content.eligibility?.length ? content.eligibility : eligibility,
      howToApply: content.howToApply?.trim() || applicationInstructions,
    },
  };
  const archive = cohorts.length > 0 && (
    <section id="past-cohorts" aria-labelledby="past-cohorts-heading" className="mt-20 scroll-mt-28">
      <h2 id="past-cohorts-heading" className="mb-5 text-3xl font-extrabold uppercase tracking-tight text-brandGreen dark:text-emerald-400">Past Cohorts</h2>
      <ul className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-slate-700 dark:border-slate-700">
        {cohorts.map((cohort) => (
          <li key={cohort.slug} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-brandSlate dark:text-slate-100">{cohort.title}</h3>
              <p className="text-sm text-brandSlate dark:text-slate-300">{cohort.year}{!cohort.published && ' · Draft'}</p>
            </div>
            {preview ? (
              <p className="text-sm text-brandSlate dark:text-slate-300">Open the cohort preview in Admin.</p>
            ) : (
              <Link to={`/programs/${program.slug}/cohorts/${cohort.slug}`} className="inline-flex min-h-11 items-center self-start font-bold text-brandPink underline underline-offset-4 dark:text-pink-300">
                View {cohort.title.replace(/^HVI-STEM\s+/i, '')}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );

  return <StandardProgramPage program={overview} preview={preview} hviStem archive={archive} />;
}
