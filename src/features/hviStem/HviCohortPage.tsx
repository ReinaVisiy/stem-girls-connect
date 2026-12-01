import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Check, ChevronDown, Image as ImageIcon, Network, Play, Trophy } from 'lucide-react';
import Seo from '../../components/Seo';
import { hviLink, normalizeHviContent, secureWebUrl, type HviCohort, type HviImage, type HviPerson, type HviPoint } from '../../../shared/hviStem';
import type { ProgramDetail } from '../../lib/programs';
import { HviBand as Band, HviHero, HviSectionTitle as SectionTitle, hviAccent as accent, hviBody, hviBorder as border, hviBrandTitle, hviCard as card, hviTint, hviTitle as title, hviWarm } from './HviLayout';
import HviVoices from './HviVoices';

const ink = 'text-brandSlate dark:text-slate-300';
const storyClass = `inline-flex min-h-11 items-center gap-1 font-bold underline underline-offset-4 ${accent}`;

export function hviYouTubeId(value?: string): string | null {
  const url = secureWebUrl(value);
  if (!url) return null;
  const { hostname, pathname, searchParams } = new URL(url);
  const host = hostname.replace(/^www\./, '');
  const id = host === 'youtu.be' ? pathname.split('/')[1] :
    ['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)
      ? searchParams.get('v') || pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]
      : undefined;
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

function StoryLink({ href, children }: { href?: string; children: ReactNode }) {
  const url = hviLink(href);
  if (!url) return null;
  const label = <>{children}<ArrowUpRight size={16} aria-hidden="true" /></>;
  return url.startsWith('/') ? <Link className={storyClass} to={url}>{label}</Link> : <a className={storyClass} href={url}>{label}</a>;
}

function Picture({ image, label, preview, crop = false }: { image?: HviImage; label?: string; preview?: boolean; crop?: boolean }) {
  if (!image) return preview && label ? <div className={`grid min-h-20 place-content-center gap-1 rounded-xl border border-dashed ${border} text-center text-sm ${ink}`}><ImageIcon className="mx-auto" size={20} aria-hidden="true" />{label}</div> : null;
  const caption = [image.caption, image.credit].filter(Boolean).join(' · ');
  return <figure className="min-w-0">
    <img src={image.url} alt={image.alt} loading="lazy" className={`block max-h-[28rem] w-full rounded-xl ${crop ? 'aspect-video object-cover' : 'object-contain object-left'}`} />
    {caption && <figcaption className={`mt-2 text-sm ${ink}`}>{caption}</figcaption>}
  </figure>;
}

function Checklist({ items }: { items: HviPoint[] }) {
  return <ul className="mt-4 space-y-3">
    {items.map((item, i) => <li key={i} className="flex gap-2">
      <Check size={16} className={`mt-1 shrink-0 ${accent}`} aria-hidden="true" />
      <div><strong className={title}>{item.title}</strong><p className={`mt-1 ${hviBody}`}>{item.text}</p></div>
    </li>)}
  </ul>;
}

function Roster({ id, heading, description, people, children }: { id: string; heading: string; description: string; people: HviPerson[]; children?: ReactNode }) {
  if (!people.length && !description && !children) return null;
  return <Band id={id} className={hviTint}>
    <SectionTitle heading={heading} description={description} />
    {children}
    {people.length > 0 && <details className="group mt-5">
      <summary className={`flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 font-bold underline underline-offset-4 ${accent}`}>
        <span className="group-open:hidden">See full list<span className="sr-only"> of {id}</span></span>
        <span className="hidden group-open:inline">Hide full list<span className="sr-only"> of {id}</span></span>
        <ChevronDown size={17} aria-hidden="true" className="group-open:rotate-180" />
      </summary>
      <ul className="mt-4 grid gap-x-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
      {people.map((person, i) => <li key={i} className={`flex min-h-12 min-w-0 items-center gap-3 border-t py-3 text-base ${border}`}>
        {person.portrait && <img src={person.portrait.url} alt={person.portrait.alt} loading="lazy" className="size-10 shrink-0 rounded-full object-cover" />}
        <div className="min-w-0 break-words"><strong className={ink}>{person.name}</strong>{person.role && <p className={ink}>{person.role}</p>}</div>
      </li>)}
      </ul>
    </details>}
  </Band>;
}

function ReflectionVideo({ id, heading, poster, transcript }: { id: string; heading: string; poster?: HviImage; transcript: string }) {
  const [started, setStarted] = useState(false);
  return <div id="reflections-video" className={`mx-auto mt-10 max-w-3xl scroll-mt-24 border-t pt-6 ${border}`}>
    <h3 className={`mb-3 text-xl ${title}`}>{heading}</h3>
    {poster && !started ? <button type="button" onClick={() => setStarted(true)} className="relative block aspect-video w-full overflow-hidden rounded-xl text-white">
      <img src={poster.url} alt={poster.alt} loading="lazy" className="size-full object-cover" />
      <span className="absolute top-1/2 left-1/2 flex -translate-1/2 items-center gap-2 rounded-full bg-brandPink px-4 py-2 font-bold"><Play size={17} aria-hidden="true" /> Play video</span>
    </button> : <iframe
      className="block aspect-video w-full rounded-xl border-0"
      title={heading}
      src={`https://www.youtube-nocookie.com/embed/${id}?cc_load_policy=1${started ? '&autoplay=1' : ''}`}
      loading="lazy"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
    />}
    {transcript && <details className={`mt-3 ${ink}`}><summary className="cursor-pointer font-bold">Read the transcript</summary><p className="mt-2 whitespace-pre-line">{transcript}</p></details>}
  </div>;
}

export default function HviCohortPage({ program, cohort, preview = false }: { program: ProgramDetail; cohort: HviCohort; preview?: boolean }) {
  const c = normalizeHviContent(cohort.content);
  const video = c.captions ? hviYouTubeId(c.video) : null;
  const media = [c.awardArt, ...c.graduation].filter((item): item is HviImage => !!item);
  const story = (c.mentorStory || c.mentorLink) && <aside className={`rounded-lg border-l-2 border-brandPink/30 p-4 ${hviTint}`}>
    <p className={hviBody}>{c.mentorStory}</p><StoryLink href={c.mentorLink}>Read Audrey’s story</StoryLink>
  </aside>;
  const storyIndex = Number(c.mentorStoryItem) - 1;
  const hasVoices = c.quotes.length > 0 || !!video;
  const hasAwards = c.awards.length > 0 || media.length > 0 || preview;

  return <article className="bg-white dark:bg-slate-900">
    {!preview && <Seo title={`${cohort.title} | STEM Girls Connect`} description={c.subtitle || cohort.summary} path={`/programs/${program.slug}/cohorts/${cohort.slug}`} />}
    <HviHero title={cohort.title} subtitle={c.subtitle} kicker={`Her Vision to Impact STEM · ${cohort.year}`}
      back={preview ? undefined : {path:`/programs/${program.slug}`,label:'HVI-STEM programme'}} />
    <Band id="cohort-overview"><SectionTitle heading={c.introTitle} description={cohort.summary} /></Band>
    {hasVoices && <Band id="voices" className={hviWarm}>
      <div className="text-center"><SectionTitle tone="slate" heading={c.voicesTitle} /></div>
      <HviVoices key={cohort.slug} quotes={c.quotes} />
      {video && <ReflectionVideo key={video} id={video} heading={c.videoTitle || 'Watch cohort reflections'} poster={c.videoPoster} transcript={c.transcript} />}
    </Band>}
    <Band id="learning" className={hviWarm}>
      <SectionTitle label="Phase 1" heading={c.phaseOneTitle} description={c.phaseOneIntro} />
      {(c.academyIntro || c.projectBrief || c.projectRequirements.length > 0) && <div className="mt-8 grid items-start gap-6 md:grid-cols-2 md:gap-8">
        <div className={card}><BookOpen size={24} className={`mb-4 ${accent}`} aria-hidden="true" /><h3 className={`mb-3 text-xl ${title}`}>{c.academyTitle}</h3><p className={hviBody}>{c.academyIntro}</p></div>
        <div className={card}><Network size={24} className={`mb-4 ${accent}`} aria-hidden="true" /><h3 className={`mb-3 text-xl ${title}`}>{c.projectBriefTitle}</h3><p className={hviBody}>{c.projectBrief}</p><Checklist items={c.projectRequirements} /></div>
      </div>}
      {c.academyScheduleTitle && <div id="online-learning" className="mt-10 scroll-mt-24 md:mt-12">
        <h3 className={`text-2xl ${hviBrandTitle}`}>{c.academyScheduleTitle}</h3>
        <p className={`mt-3 ${hviBody}`}>{c.academySchedule}</p>
      </div>}
      {(c.firstSummary || c.laterSummary || c.firstLink || c.laterLink) && <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-8">
        {[[c.firstTitle,c.firstSummary,c.firstLink,c.firstLinkLabel],[c.laterTitle,c.laterSummary,c.laterLink,c.laterLinkLabel]].map(([heading, summary, url, label], i) => (
          <div key={i} className="border-t-2 border-slate-200 dark:border-slate-700 pt-4">
            <h4 className={`mb-2 text-xl ${title}`}>{heading}</h4><p className={hviBody}>{summary}</p>
            <StoryLink href={url}>{label || 'Read about these sessions'}</StoryLink>
          </div>
        ))}
      </div>}
      {c.projects.length > 0 && <div id="community-impact-projects" className="mt-10 scroll-mt-24 md:mt-12">
        <h3 className={`text-2xl ${title}`}>{c.projectsTitle}</h3>
        {c.projectTeamIntro && <p className={`mt-3 max-w-[68ch] ${hviBody}`}>{c.projectTeamIntro}</p>}
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {c.projects.map((project, i) => <div key={i} className={card}>
            <h4 className={`mb-3 text-lg font-bold tracking-tight ${accent}`}>{project.title}</h4>
            {project.problem && <p className={`mb-2 ${hviBody}`}><strong>Problem.</strong> {project.problem}</p>}
            <p className={hviBody}><strong>Proposal.</strong> {project.response}</p>
          </div>)}
        </div>
      </div>}
    </Band>
    <Roster id="facilitators" heading={c.facilitatorsTitle} description={c.facilitatorsThanks} people={c.facilitators}>
      {(c.facilitatorArt || preview) && <div className="mt-4 max-w-3xl"><Picture image={c.facilitatorArt} label="Facilitator artwork" preview={preview} /></div>}
    </Roster>
    <Band id="mentorship">
      <SectionTitle label="Phase 2" heading={c.phaseTwoTitle} description={c.phaseTwo} />
      {c.mentorTasksIntro && <p className={`mt-5 font-semibold ${hviBody}`}>{c.mentorTasksIntro}</p>}
      <ul className="mt-5 grid gap-x-9 md:grid-cols-2">
        {c.mentorTasks.map((task, i) => <li key={i} className={`flex min-w-0 gap-3 border-t py-5 ${border} ${i === storyIndex && story ? 'md:col-span-2' : ''}`}>
          <Check size={17} className={`mt-1 shrink-0 ${accent}`} aria-hidden="true" />
          <div className={`min-w-0 flex-1 ${i === storyIndex && story ? 'grid items-start gap-3 md:grid-cols-2 md:gap-6' : ''}`}>
            <div><strong className={`text-lg ${title}`}>{task.title}</strong><p className={`mt-2 ${hviBody}`}>{task.text}</p></div>{i === storyIndex && story}
          </div>
        </li>)}
      </ul>
      {(storyIndex < 0 || storyIndex >= c.mentorTasks.length) && story}
    </Band>
    <Roster id="mentors" heading={c.mentorsTitle} description={c.mentorsThanks} people={c.mentors}>
      {(c.mentorArt || preview) && <div className="mt-4 max-w-3xl"><Picture image={c.mentorArt} label="Mentor artwork" preview={preview} /></div>}
    </Roster>
    {hasAwards && <Band id="awards">
      <SectionTitle heading={c.awardsTitle} description={c.awardsIntro} />
      <ul className="mt-6 grid gap-4">
        {c.awards.map((award, i) => <li key={i} className={`grid items-center gap-4 ${card} ${award.image || preview ? 'sm:grid-cols-[minmax(0,1fr)_minmax(120px,220px)]' : ''}`}>
          <div><Trophy size={22} className={`mb-3 ${accent}`} aria-hidden="true" /><h3 className={`text-xl ${title}`}>{award.title}</h3><p className={`mt-2 max-w-[68ch] ${hviBody}`}>{award.reason}</p>
            <p className={`mt-3 text-base ${ink}`}>Recipient <strong>{award.recipient}</strong></p>
            {hviYouTubeId(award.video) && <StoryLink href={award.video}>Watch the project video on YouTube</StoryLink>}
          </div><Picture image={award.image} label="Recipient photo" preview={preview} crop />
        </li>)}
      </ul>
      <StoryLink href={c.awardLink}>Read the awards story</StoryLink>
      {(media.length > 0 || preview) && <div id="graduation" className="mt-5 grid scroll-mt-24 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {media.map((image, i) => <Picture key={i} image={image} crop />)}
        {preview && !c.awardArt && <Picture label="Awards artwork" preview />}
        {preview && !c.graduation.length && <Picture label="Graduation photos" preview />}
      </div>}
    </Band>}
    {(c.report || c.links.length > 0) && <Band id="cohort-resources" className="bg-slate-50 dark:bg-slate-800">
      <div className="flex flex-wrap gap-x-6"><StoryLink href={c.report}>{c.reportLabel}</StoryLink>{c.links.map((item, i) => <StoryLink key={i} href={item.url}>{item.label}</StoryLink>)}</div>
    </Band>}
  </article>;
}
