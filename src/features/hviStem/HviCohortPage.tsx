import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Image as ImageIcon, Play } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import { hviLink, normalizeHviContent, secureWebUrl, type HviCohort, type HviImage, type HviPerson, type HviPoint, type HviQuote } from '../../../shared/hviStem';
import type { ProgramDetail } from '../../lib/programs';

const ink = 'text-brandSlate dark:text-slate-300';
const title = 'font-extrabold tracking-tight text-slate-900 dark:text-slate-100';
const accent = 'text-brandPink dark:text-pink-300';
const border = 'border-slate-200 dark:border-slate-700';
const storyClass = `inline-flex min-h-11 items-center gap-1 font-bold underline underline-offset-4 ${accent}`;
const card = `rounded-2xl border ${border} bg-white p-4 dark:bg-slate-800 md:p-6`;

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

function Band({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return <section id={id} className={`scroll-mt-24 border-b ${border} py-8 md:py-12 ${className}`}><div className="mx-auto max-w-6xl px-6">{children}</div></section>;
}

function SectionTitle({ label, heading, description }: { label?: string; heading: string; description?: string }) {
  return <>
    {label && <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-brandGreen dark:text-emerald-400">{label}</p>}
    <h2 className={`text-2xl md:text-4xl ${title}`}>{heading}</h2>
    {description && <p className={`mt-3 max-w-3xl leading-relaxed ${ink}`}>{description}</p>}
  </>;
}

function Checklist({ items }: { items: HviPoint[] }) {
  return <ul className="mt-3 space-y-2">
    {items.map((item, i) => <li key={i} className="flex gap-2">
      <Check size={16} className="mt-1 shrink-0 text-brandGreen dark:text-emerald-400" aria-hidden="true" />
      <div><strong className={title}>{item.title}</strong><p className={`mt-1 text-sm ${ink}`}>{item.text}</p></div>
    </li>)}
  </ul>;
}

function Roster({ heading, description, people, children }: { heading: string; description: string; people: HviPerson[]; children?: ReactNode }) {
  if (!people.length && !description && !children) return null;
  return <Band className="bg-brandGreen/5 dark:bg-slate-800/60">
    <SectionTitle heading={heading} description={description} />
    <ul className="mt-4 grid grid-cols-2 gap-x-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {people.map((person, i) => <li key={i} className={`flex min-h-12 min-w-0 items-center gap-2 border-t py-2 text-sm ${border}`}>
        {person.portrait && <img src={person.portrait.url} alt={person.portrait.alt} loading="lazy" className="size-10 shrink-0 rounded-full object-cover" />}
        <div className="min-w-0 break-words"><strong className={title}>{person.name}</strong>{person.role && <p className={ink}>{person.role}</p>}</div>
      </li>)}
    </ul>
    {children}
  </Band>;
}

function Voices({ quotes }: { quotes: HviQuote[] }) {
  const [index, setIndex] = useState(0);
  if (!quotes.length) return null;
  const current = index % quotes.length;
  const quote = quotes[current];
  const move = (step: number) => setIndex((current + step + quotes.length) % quotes.length);
  const button = `min-h-11 rounded-lg border ${border} bg-white px-3 text-sm font-bold ${accent} dark:bg-slate-800`;
  return <div className="mt-4 max-w-3xl">
    <figure aria-live="polite" className="rounded-r-xl border-l-4 border-brandPink bg-white px-5 py-4 dark:bg-slate-800">
      <blockquote className="whitespace-pre-line break-words text-lg font-semibold leading-relaxed text-slate-900 dark:text-slate-100">“{quote.text}”</blockquote>
      <figcaption className={`mt-3 font-bold ${accent}`}>{quote.permission === 'anonymous' ? 'Anonymous participant' : quote.attribution}</figcaption>
    </figure>
    {quotes.length > 1 && <div className="mt-3 flex items-center gap-3">
      <button type="button" className={button} onClick={() => move(-1)}>← Previous</button>
      <span className={`text-sm ${ink}`}>{current + 1} of {quotes.length}</span>
      <button type="button" className={button} onClick={() => move(1)}>Next →</button>
    </div>}
  </div>;
}

function ReflectionVideo({ id, heading, poster, transcript }: { id: string; heading: string; poster?: HviImage; transcript: string }) {
  const [started, setStarted] = useState(false);
  return <div className={`mt-6 max-w-3xl border-t pt-4 ${border}`}>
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
  const story = (c.mentorStory || c.mentorLink) && <aside className="rounded-lg border-l-2 border-brandGreen/40 bg-brandGreen/5 p-3 dark:bg-slate-800">
    <p className={ink}>{c.mentorStory}</p><StoryLink href={c.mentorLink}>Read Audrey’s story</StoryLink>
  </aside>;
  const storyIndex = Number(c.mentorStoryItem) - 1;
  const sections = [
    ['learning', 'Learning and projects', true],
    ['mentorship', 'Mentorship', true],
    ['awards', 'Awards', c.awards.length > 0 || media.length > 0 || preview],
    ['voices', 'Participant voices', c.quotes.length > 0 || !!video],
  ] as const;

  return <article className="bg-white dark:bg-slate-900">
    {!preview && <Seo title={`${cohort.title} | STEM Girls Connect`} description={c.subtitle || cohort.summary} path={`/programs/${program.slug}/cohorts/${cohort.slug}`} />}
    {!preview && <div className="mx-auto max-w-6xl px-6"><Link to={`/programs/${program.slug}`} className={storyClass}><ArrowLeft size={16} aria-hidden="true" /> HVI-STEM programme</Link></div>}
    <PageHeader title={cohort.title} subtitle={c.subtitle} />
    <nav aria-label="Cohort sections" className={`border-b ${border} bg-slate-50 dark:bg-slate-800`}>
      <div className="mx-auto flex max-w-6xl flex-wrap gap-x-5 px-6">
        {sections.filter(([, , show]) => show).map(([id, label]) => <Link key={id} to={`#${id}`} className={`inline-flex min-h-10 items-center text-sm font-semibold hover:underline ${accent}`}>{label}</Link>)}
      </div>
    </nav>
    <Band><SectionTitle heading={c.introTitle} description={cohort.summary} /></Band>
    <Band id="learning" className="bg-slate-50 dark:bg-slate-900">
      <SectionTitle label="Phase 1" heading={c.phaseOneTitle} description={c.phaseOneIntro} />
      {(c.academyIntro || c.projectBrief || c.projectRequirements.length > 0) && <div className="mt-5 grid items-start gap-4 md:grid-cols-2">
        <div className={card}><h3 className={`mb-2 text-xl ${title}`}>{c.academyTitle}</h3><p className={ink}>{c.academyIntro}</p></div>
        <div className={card}><h3 className={`mb-2 text-xl ${title}`}>{c.projectBriefTitle}</h3><p className={ink}>{c.projectBrief}</p><Checklist items={c.projectRequirements} /></div>
      </div>}
      {c.academyScheduleTitle && <div className="mt-6">
        <h3 className={`text-xl ${title}`}>{c.academyScheduleTitle}</h3>
        <p className={`mt-2 ${ink}`}>{c.academySchedule}</p>
      </div>}
      {(c.firstSummary || c.laterSummary || c.firstLink || c.laterLink) && <div className="mt-4 grid gap-4 md:grid-cols-2">
        {[[c.firstTitle,c.firstSummary,c.firstLink,c.firstLinkLabel],[c.laterTitle,c.laterSummary,c.laterLink,c.laterLinkLabel]].map(([heading, summary, url, label], i) => (
          <div key={i} className={`border-t pt-3 ${border}`}>
            <h4 className={`mb-2 text-lg ${title}`}>{heading}</h4><p className={ink}>{summary}</p>
            <StoryLink href={url}>{label || 'Read about these sessions'}</StoryLink>
          </div>
        ))}
      </div>}
      {c.projects.length > 0 && <div className="mt-5">
        <h3 className={`text-xl ${title}`}>{c.projectsTitle}</h3>
        {c.projectTeamIntro && <p className={`mt-2 max-w-3xl ${ink}`}>{c.projectTeamIntro}</p>}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.projects.map((project, i) => <div key={i} className={card}>
            <h4 className={`mb-2 ${title}`}>{project.title}</h4>
            {project.problem && <p className={`mb-2 text-sm ${ink}`}><strong>Problem.</strong> {project.problem}</p>}
            <p className={`text-sm ${ink}`}><strong>Proposal.</strong> {project.response}</p>
          </div>)}
        </div>
      </div>}
    </Band>
    <Roster heading={c.facilitatorsTitle} description={c.facilitatorsThanks} people={c.facilitators}>
      {(c.facilitatorArt || preview) && <div className="mt-4 max-w-3xl"><Picture image={c.facilitatorArt} label="Facilitator artwork" preview={preview} /></div>}
    </Roster>
    <Band id="mentorship">
      <SectionTitle label="Phase 2" heading={c.phaseTwoTitle} description={c.phaseTwo} />
      {c.mentorTasksIntro && <p className={`mt-4 font-semibold ${ink}`}>{c.mentorTasksIntro}</p>}
      <ul className="mt-4 grid gap-x-6 md:grid-cols-2">
        {c.mentorTasks.map((task, i) => <li key={i} className={`flex min-w-0 gap-2 border-t py-3 ${border} ${i === storyIndex && story ? 'md:col-span-2' : ''}`}>
          <Check size={17} className="mt-1 shrink-0 text-brandGreen dark:text-emerald-400" aria-hidden="true" />
          <div className={`min-w-0 flex-1 ${i === storyIndex && story ? 'grid items-start gap-3 md:grid-cols-2 md:gap-6' : ''}`}>
            <div><strong className={title}>{task.title}</strong><p className={`mt-1 ${ink}`}>{task.text}</p></div>{i === storyIndex && story}
          </div>
        </li>)}
      </ul>
      {(storyIndex < 0 || storyIndex >= c.mentorTasks.length) && story}
    </Band>
    <Roster heading={c.mentorsTitle} description={c.mentorsThanks} people={c.mentors} />
    {sections[2][2] && <Band id="awards">
      <SectionTitle heading={c.awardsTitle} description={c.awardsIntro} />
      <ul className="mt-4">
        {c.awards.map((award, i) => <li key={i} className={`grid items-center gap-3 border-t py-3 ${border} ${award.image || preview ? 'sm:grid-cols-[minmax(0,1fr)_minmax(120px,220px)]' : ''}`}>
          <div><h3 className={`text-lg ${title}`}>{award.title}</h3><p className={`mt-1 ${ink}`}>{award.reason}</p>
            <p className={`mt-2 text-sm ${ink}`}>Recipient <strong className={accent}>{award.recipient}</strong></p>
            {hviYouTubeId(award.video) && <StoryLink href={award.video}>Watch the project video on YouTube</StoryLink>}
          </div><Picture image={award.image} label="Recipient photo" preview={preview} crop />
        </li>)}
      </ul>
      <StoryLink href={c.awardLink}>Read the awards story</StoryLink>
      {(media.length > 0 || preview) && <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {media.map((image, i) => <Picture key={i} image={image} crop />)}
        {preview && !c.awardArt && <Picture label="Awards artwork" preview />}
        {preview && !c.graduation.length && <Picture label="Graduation photos" preview />}
      </div>}
    </Band>}
    {sections[3][2] && <Band id="voices" className="bg-brandPink/5 dark:bg-slate-800/60">
      <SectionTitle heading={c.voicesTitle} />
      <Voices key={cohort.slug} quotes={c.quotes} />
      {video && <ReflectionVideo key={video} id={video} heading={c.videoTitle || 'Watch cohort reflections'} poster={c.videoPoster} transcript={c.transcript} />}
    </Band>}
    {(c.report || c.links.length > 0) && <Band className="bg-slate-50 dark:bg-slate-800">
      <div className="flex flex-wrap gap-x-6"><StoryLink href={c.report}>{c.reportLabel}</StoryLink>{c.links.map((item, i) => <StoryLink key={i} href={item.url}>{item.label}</StoryLink>)}</div>
    </Band>}
  </article>;
}
