import { ArrowRight, BookOpen, Check, ClipboardList, Network, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SpecialProgramPageProps } from '../../pages/programs/specialProgramTemplates';
import NotFound from '../../pages/NotFound';
import Seo from '../../components/Seo';
import { useApiData } from '../../hooks/useApiData';
import { cohortSlugFromPath, secureWebUrl } from '../../../shared/hviStem';
import { activities, applicationInstructions, benefits, eligibility, programmeOverview } from './content';
import HviCohortPage from './HviCohortPage';
import { HviBand, HviHero, HviSectionTitle, hviAccent, hviBody, hviButton, hviCard, hviTint, hviTitle, hviWarm } from './HviLayout';

function ProgrammeList({ items }: { items: string[] }) {
  return <ul className={`mt-5 max-w-[68ch] space-y-3 ${hviBody}`}>
    {items.map((item, i) => <li key={i} className="flex items-start gap-3">
      <Check size={18} className={`mt-1 shrink-0 ${hviAccent}`} aria-hidden="true" />
      <span>{item}</span>
    </li>)}
  </ul>;
}

const programmePartners = [
  {name:'STEM Girls Connect',logo:'/logo.png'},
  {name:'STEM Women Powerhouse',logo:'/stem-women-powerhouse-logo.jpg'},
  {name:'Meet the Girl Cameroon',logo:'/meet-the-girl-cameroon-logo.jpg'},
];

const activityIcons = [BookOpen, Network, UsersRound];

function ProgrammePartners() {
  const { data } = useApiData<{name:string;logo_url:string|null;website_url:string|null}[]>('/api/partners');
  return <HviBand id="programme-partners">
    <HviSectionTitle heading="Programme partners" />
    <ul className="mt-6 grid gap-4 sm:grid-cols-3">
      {programmePartners.map(partner => {
        const entry = data?.find(item => item.name.trim().toLowerCase() === partner.name.toLowerCase());
        const href = secureWebUrl(entry?.website_url);
        const logo = secureWebUrl(entry?.logo_url) ?? partner.logo;
        return <li key={partner.name} className={`text-center ${hviCard}`}>
          <div className="flex h-24 items-center justify-center rounded-lg bg-white p-2">
            <img src={logo} alt="" width={160} height={80} loading="lazy" className="max-h-full max-w-full object-contain" />
          </div>
          {href
            ? <a href={href} className="mt-3 inline-flex min-h-11 items-center font-bold text-brandPink underline underline-offset-4 dark:text-pink-300">{partner.name}</a>
            : <p className={`mt-3 ${hviTitle}`}>{partner.name}</p>}
        </li>;
      })}
    </ul>
  </HviBand>;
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
    <HviHero title={program.title} subtitle={subtitle} kicker="HVI-STEM" cover={cover} />
    <HviBand id="how-it-works">
      <HviSectionTitle heading="How the programme works" />
      <p className={`mt-4 max-w-[68ch] whitespace-pre-line ${hviBody}`}>{summary}</p>
      <ul className="mt-7 grid gap-4 md:grid-cols-3">
        {(programmeActivities.length ? programmeActivities : activities).map((activity, i) => {
          const Icon = activityIcons[activities.findIndex(item => item.title.toLowerCase() === activity.title.trim().toLowerCase())] ?? ClipboardList;
          return <li key={i} className={hviCard}>
            <Icon size={24} className={`mb-4 ${hviAccent}`} aria-hidden="true" />
            <h3 className={`text-xl ${hviTitle}`}>{activity.title}</h3>
            {activity.description && <p className={`mt-3 ${hviBody}`}>{activity.description}</p>}
          </li>;
        })}</ul>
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
      <div className={`mt-5 max-w-3xl ${hviCard}`}>
        <p className={`whitespace-pre-line ${hviBody}`}>{content.howToApply?.trim() || applicationInstructions}</p>
        <div className="mt-4">
          {applyUrl
            ? <a href={applyUrl} className={hviButton}>{program.application_button_text || 'Apply'} <ArrowRight size={16} aria-hidden="true" /></a>
            : <p className={`text-base ${hviTitle}`}>Applications are not open</p>}
        </div>
      </div>
    </HviBand>
    <ProgrammePartners />
    {cohorts.length > 0 && <HviBand id="past-cohorts" className={hviTint}>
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
