export const HVI_STEM_SLUG = 'hvi-stem';
export const HVI_STEM_PATH = '/programs/hvi-stem';

export const HVI_STEM_LINK_LABEL = 'HVI-STEM Mentorship Program';

export function isHviStemPost(title: string, slug: string): boolean {
  return /\bhvi[-\s–‑]+stem\b/i.test(title) || /(?:^|-)hvi-stem(?:-|$)/i.test(slug);
}

export interface HviImage {
  url: string;
  alt: string;
  caption?: string;
  credit?: string;
  width?: number;
  height?: number;
}

export interface HviPoint { title: string; text: string }
export interface HviPerson { name: string; role?: string; portrait?: HviImage }
export interface HviProject { title: string; problem: string; response: string }
export interface HviAward { title: string; recipient: string; reason: string; image?: HviImage; video?: string }
export interface HviQuote { text: string; attribution: string; permission: 'named' | 'anonymous'; excerpt?: string }

export interface HviCohortContent {
  subtitle: string;
  introTitle: string;
  phaseOneTitle: string;
  phaseOneIntro: string;
  academyTitle: string;
  academyIntro: string;
  academyScheduleTitle: string;
  academySchedule: string;
  firstTitle: string;
  firstSummary: string;
  firstLinkLabel: string;
  firstLink: string;
  laterTitle: string;
  laterSummary: string;
  laterLinkLabel: string;
  laterLink: string;
  projectBriefTitle: string;
  projectBrief: string;
  projectRequirements: HviPoint[];
  projectsTitle: string;
  projectTeamIntro: string;
  projects: HviProject[];
  facilitatorsTitle: string;
  facilitatorsThanks: string;
  facilitators: HviPerson[];
  facilitatorArt?: HviImage;
  phaseTwoTitle: string;
  phaseTwo: string;
  mentorTasksIntro: string;
  mentorTasks: HviPoint[];
  mentorStory: string;
  mentorStoryItem: string;
  mentorLink: string;
  mentorsTitle: string;
  mentorsThanks: string;
  mentors: HviPerson[];
  mentorArt?: HviImage;
  awardsTitle: string;
  awardsIntro: string;
  awards: HviAward[];
  graduation: HviImage[];
  awardArt?: HviImage;
  awardLink: string;
  voicesTitle: string;
  quotes: HviQuote[];
  videoTitle: string;
  video: string;
  captions: boolean;
  transcript: string;
  videoPoster?: HviImage;
  report: string;
  reportLabel: string;
  links: { label: string; url: string }[];
}

export interface HviCohort {
  slug: string;
  title: string;
  year: number;
  summary: string;
  published: boolean;
  display_order: number;
  content: HviCohortContent;
}

type RecordValue = Record<string, unknown>;
const record = (value: unknown): RecordValue =>
  value && typeof value === 'object' && !Array.isArray(value) ? value as RecordValue : {};
const text = (value: unknown) => typeof value === 'string' ? value.trim() : '';
const list = (value: unknown): unknown[] => Array.isArray(value) ? value : [];

export function secureWebUrl(value: unknown): string | null {
  try {
    const url = new URL(text(value));
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

export function hviLink(value: unknown): string | null {
  const raw = text(value);
  if (/^\/(?:blog\/[a-z0-9-]+\/?|impact(?:#[a-z0-9-]+)?)$/i.test(raw)) return raw;
  return secureWebUrl(raw);
}

function image(value: unknown): HviImage | undefined {
  const row = record(value);
  const url = secureWebUrl(row.url);
  return url ? { url, alt: text(row.alt), caption: text(row.caption), credit: text(row.credit) } : undefined;
}

function people(value: unknown): HviPerson[] {
  return list(value).flatMap(item => {
    const row = record(item);
    const name = text(typeof item === 'string' ? item : row.name);
    return name ? [{ name, role: text(row.role), portrait: image(row.portrait) }] : [];
  });
}

function points(value: unknown): HviPoint[] {
  return list(value).map(record).flatMap(item => text(item.title)
    ? [{ title: text(item.title), text: text(item.text) }] : []);
}

/** Accept the original draft shape, and return only fields safe to expose publicly. */
export function normalizeHviContent(value: unknown): HviCohortContent {
  const row = record(value);
  const get = (key: string, fallback = '') => typeof row[key] === 'string' ? text(row[key]) : fallback;
  const voicesTitle = get('voicesTitle');
  return {
    subtitle: get('subtitle'),
    introTitle: get('introTitle', 'Cohort overview'),
    phaseOneTitle: get('phaseOneTitle', 'Online learning and community projects'),
    phaseOneIntro: get('phaseOneIntro', text(row.phaseOne)),
    academyTitle: get('academyTitle', 'Online Learning Academy'),
    academyIntro: get('academyIntro'),
    academyScheduleTitle: get('academyScheduleTitle'),
    academySchedule: get('academySchedule'),
    firstTitle: get('firstTitle'), firstSummary: get('firstSummary'), firstLinkLabel: get('firstLinkLabel'),
    firstLink: hviLink(row.firstLink ?? row.recapUrl) ?? '',
    laterTitle: get('laterTitle'), laterSummary: get('laterSummary'), laterLinkLabel: get('laterLinkLabel'),
    laterLink: hviLink(row.laterLink ?? row.phaseOneUrl) ?? '',
    projectBriefTitle: get('projectBriefTitle', 'Community Impact Project'),
    projectBrief: get('projectBrief'),
    projectRequirements: points(row.projectRequirements),
    projectsTitle: get('projectsTitle', 'What the groups worked on'),
    projectTeamIntro: get('projectTeamIntro'),
    projects: list(row.projects).map(record).flatMap(item => text(item.title)
      ? [{ title: text(item.title), problem: text(item.problem), response: text(item.response ?? item.description) }] : []),
    facilitatorsTitle: get('facilitatorsTitle', 'Our facilitators'),
    facilitatorsThanks: get('facilitatorsThanks'),
    facilitators: people(row.facilitators),
    facilitatorArt: image(row.facilitatorArt ?? row.facilitatorsImage),
    phaseTwoTitle: get('phaseTwoTitle', 'One-to-one mentorship'),
    phaseTwo: get('phaseTwo'),
    mentorTasksIntro: get('mentorTasksIntro'),
    mentorTasks: points(row.mentorTasks),
    mentorStory: get('mentorStory'), mentorStoryItem: get('mentorStoryItem'),
    mentorLink: hviLink(row.mentorLink ?? row.mentorshipStoryUrl) ?? '',
    mentorsTitle: get('mentorsTitle', 'Our mentors'),
    mentorsThanks: get('mentorsThanks'),
    mentors: people(row.mentors),
    mentorArt: image(row.mentorArt),
    awardsTitle: get('awardsTitle', 'Cohort awards'),
    awardsIntro: get('awardsIntro'),
    awards: list(row.awards).map(record).flatMap(item => text(item.title) && text(item.recipient)
      ? [{ title: text(item.title), recipient: text(item.recipient), reason: text(item.reason ?? item.description),
        image: image(item.image), video: secureWebUrl(item.video) ?? '' }] : []),
    graduation: list(row.graduation ?? [row.cover]).flatMap(item => { const clean = image(item); return clean ? [clean] : []; }),
    awardArt: image(row.awardArt), awardLink: hviLink(row.awardLink ?? row.awardsStoryUrl) ?? '',
    voicesTitle: !voicesTitle || /^in their own words$/i.test(voicesTitle) ? 'Participant Voices' : voicesTitle,
    quotes: list(row.quotes).map(record).flatMap((item): HviQuote[] => {
      const quote = text(item.text);
      const attribution = text(item.attribution);
      if (!quote) return [];
      const excerpt = text(item.excerpt);
      const optionalExcerpt = excerpt && quote.includes(excerpt) ? { excerpt } : {};
      if (item.permission === 'anonymous') return [{ text: quote, attribution: '', permission: 'anonymous', ...optionalExcerpt }];
      return item.permission === 'named' && attribution ? [{ text: quote, attribution, permission: 'named', ...optionalExcerpt }] : [];
    }),
    videoTitle: get('videoTitle', 'Watch cohort reflections'),
    video: secureWebUrl(row.video ?? row.videoUrl) ?? '', captions: row.captions === true,
    transcript: get('transcript', text(row.videoTranscript)), videoPoster: image(row.videoPoster),
    report: hviLink(row.report ?? row.dashboardUrl) ?? '', reportLabel: get('reportLabel', 'Read the cohort report'),
    links: list(row.links).map(record).flatMap(item => {
      const url = hviLink(item.url);
      return url && text(item.label) ? [{ label: text(item.label), url }] : [];
    }),
  };
}

export function cohortSlugFromPath(path: string) {
  return /^cohorts\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/.exec(path)?.[1] ?? null;
}
