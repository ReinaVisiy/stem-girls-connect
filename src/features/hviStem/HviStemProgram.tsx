import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SpecialProgramPageProps } from '../../pages/programs/specialProgramTemplates';
import NotFound from '../../pages/NotFound';
import Seo from '../../components/Seo';
import { cohortSlugFromPath, secureWebUrl } from '../../../shared/hviStem';
import { activities, applicationInstructions, benefits, eligibility, programmeOverview } from './content';
import HviCohortPage from './HviCohortPage';
import { HviBand, HviHero, HviSectionTitle, hviBody, hviBorder, hviButton, hviSage, hviTitle, hviWarm } from './HviLayout';

function ProgrammeList({ items }: { items: string[] }) {
  return <ul className={`mt-5 max-w-[68ch] space-y-3 ${hviBody}`}>
    {items.map((item, i) => <li key={i} className="flex items-start gap-3">
      <Check size={18} className="mt-1 shrink-0 text-brandPink dark:text-pink-300" aria-hidden="true" />
      <span>{item}</span>
    </li>)}
  </ul>;
}

export default function HviStemProgram({ program, subPath, preview = false }: SpecialProgramPageProps & { preview?: boolean }) {
  const cohorts = (program.cohorts ?? []).filter(cohort => preview || cohort.published);
  if (subPath) {
    const cohort = cohorts.find(item => item.slug === cohortSlugFromPath(subPath));
    return cohort ? <HviCohortPage program={program} cohort={cohort} preview={preview} /> : <NotFound />;
  }

  const content = program.content ?? {};
  const summary = content.overview?.trim() || programmeOverview;
  const programmeActivities = content.phases?.filter(item => item.title?.trim()) ?? [];
  const requirements = content.eligibility?.filter(item => item?.trim()) ?? [];
  const programmeBenefits = content.benefits?.filter(item => item?.trim()) ?? [];
  const applyUrl = program.status === 'applications_open' ? secureWebUrl(program.application_url) : null;
  const subtitle = content.tagline?.trim() || 'A mentorship programme for girls and young women in Cameroon.';
  const cover = secureWebUrl(program.cover_image_url);

  return <article className="bg-white dark:bg-slate-900">
    {!preview && <Seo title={`${program.title} | STEM Girls Connect`} description={program.short_description || subtitle} path={`/programs/${program.slug}`} />}
    <HviHero title={program.title} subtitle={subtitle} kicker="HVI-STEM" />
    <HviBand id="how-it-works">
      <HviSectionTitle heading="How the programme works" />
      <p className={`mt-4 max-w-[68ch] whitespace-pre-line ${hviBody}`}>{summary}</p>
      {cover && <img src={cover} alt="" loading="lazy" className="mt-6 max-h-80 w-full rounded-xl object-cover" />}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {(programmeActivities.length ? programmeActivities : activities).map((activity,i) => <article key={i}
          className={`rounded-3xl border bg-[#486e7c]/5 dark:bg-white/5 p-5 md:p-6 ${hviBorder}`}>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">{activity.title}</h3>
          {activity.description && <p className={`mt-3 ${hviBody}`}>{activity.description}</p>}
        </article>)}
      </div>
    </HviBand>
    <HviBand id="eligibility" className={hviWarm}>
      <HviSectionTitle heading="Who can apply" />
      <ProgrammeList items={requirements.length ? requirements : eligibility} />
    </HviBand>
    <HviBand id="benefits">
      <HviSectionTitle heading="Benefits" />
      <ProgrammeList items={programmeBenefits.length ? programmeBenefits : benefits} />
    </HviBand>
    <HviBand id="how-to-apply" className={hviWarm}>
      <HviSectionTitle heading="How to apply" />
      <div className={`mt-5 max-w-3xl rounded-3xl border bg-[#486e7c]/5 dark:bg-white/5 p-5 md:p-6 ${hviBorder}`}>
        <p className={`whitespace-pre-line ${hviBody}`}>{content.howToApply?.trim() || applicationInstructions}</p>
        <div className="mt-4">
          {applyUrl
            ? <a href={applyUrl} className={hviButton}>{program.application_button_text || 'Apply'} <ArrowRight size={16} aria-hidden="true" /></a>
            : <p className={`text-base ${hviTitle}`}>Applications are not open</p>}
        </div>
      </div>
    </HviBand>
    {cohorts.length > 0 && <HviBand id="past-cohorts" className={hviSage}>
      <HviSectionTitle heading="Past Cohorts" />
      <div className="mt-5 flex flex-wrap gap-3">
        {cohorts.map(cohort => preview
          ? <span key={cohort.slug} className={`block font-bold ${hviTitle}`}>{cohort.title}{!cohort.published && ' · Draft'}</span>
          : <Link key={cohort.slug} to={`/programs/${program.slug}/cohorts/${cohort.slug}`} className={hviButton}>
              {cohort.title} <ArrowRight size={16} aria-hidden="true" />
            </Link>)}
      </div>
    </HviBand>}
  </article>;
}
