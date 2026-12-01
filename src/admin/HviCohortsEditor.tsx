import { useEffect, useId, useState, type ReactNode } from 'react';
import { HVI_STEM_PATH, normalizeHviContent, secureWebUrl, type HviAward, type HviCohort, type HviCohortContent, type HviImage, type HviPerson, type HviQuote } from '../../shared/hviStem';
import { supabase } from '../lib/supabaseClient';
import type { ProgramDetail } from '../lib/programs';
import HviCohortPage, { hviYouTubeId } from '../features/hviStem/HviCohortPage';
import { AdminBanner, AdminButton, AdminCard, AdminInput, AdminLabel, AdminSelect, AdminTextarea } from './AdminUI';
import { describeUploadError, uploadToBucket } from './uploadFile';

function TextField({ label, value, onChange, multiline }: { label: string; value: string | number; onChange: (value: string) => void; multiline?: boolean }) {
  const id = useId();
  return <div><AdminLabel htmlFor={id}>{label}</AdminLabel>
    {multiline ? <AdminTextarea id={id} rows={3} value={value} onChange={e => onChange(e.target.value)} /> : <AdminInput id={id} value={value} onChange={e => onChange(e.target.value)} />}
  </div>;
}

export function HviImageField({ label, value, onChange, saving, onUploadState }: {
  label: string; value?: HviImage; onChange: (image?: HviImage) => void; saving?: boolean; onUploadState?: (busy: boolean) => void;
}) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const url = secureWebUrl(value?.url);
  return <div className="space-y-2 rounded-xl border border-slate-200 p-4">
    <AdminLabel htmlFor={id}>{label}</AdminLabel>
    {url && <img src={url} alt={value?.alt || ''} className="max-h-32 max-w-full rounded-lg object-contain" />}
    <input id={id} type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy || saving} className="block max-w-full text-sm" onChange={async event => {
      const file = event.currentTarget.files?.[0];
      event.currentTarget.value = '';
      if (!file) return;
      if (!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)) {
        setMessage('Choose a JPEG, PNG, WebP or AVIF image.');
        return;
      }
      setBusy(true);
      onUploadState?.(true);
      setMessage('Uploading image…');
      try {
        const bitmap = await createImageBitmap(file);
        const {width,height} = bitmap;
        bitmap.close();
        const uploaded = await uploadToBucket('site-assets',file,'programs/hvi-stem');
        onChange({url:uploaded,alt:value?.alt ?? '',caption:value?.caption,credit:value?.credit,width,height});
        setMessage('Image uploaded. Save to update the page.');
      } catch (error) { setMessage(describeUploadError(error)); }
      finally { setBusy(false); onUploadState?.(false); }
    }} />
    {value?.url && <>
      <TextField label="Alternative text" value={value.alt} onChange={alt => onChange({...value,alt})} />
      <TextField label="Caption" value={value.caption ?? ''} onChange={caption => onChange({...value,caption})} />
      <TextField label="Photo credit" value={value.credit ?? ''} onChange={credit => onChange({...value,credit})} />
      <AdminButton type="button" variant="danger" disabled={busy || saving} onClick={() => onChange(undefined)}>Remove image</AdminButton>
    </>}
    {message && <p role="status" className="text-sm text-brandSlate">{message}</p>}
  </div>;
}

function ListEditor<T>({ label, items, change, make, render }: {
  label: string; items: T[]; change: (items: T[]) => void; make: () => T;
  render: (item: T, update: (patch: Partial<T>) => void, i: number) => ReactNode;
}) {
  const move = (from: number, to: number) => {
    const next = [...items];
    [next[from],next[to]] = [next[to],next[from]];
    change(next);
  };
  return <section className="space-y-3">
    <h4 className="font-bold">{label}</h4>
    {items.map((item,i) => <div key={i} className="space-y-3 rounded-xl border border-slate-200 p-3">
      {render(item,patch => change(items.map((old,j) => i === j ? {...old,...patch} : old)),i)}
      <div className="flex flex-wrap gap-2">
        <AdminButton type="button" variant="ghost" disabled={i === 0} onClick={() => move(i,i-1)}>Move up</AdminButton>
        <AdminButton type="button" variant="ghost" disabled={i === items.length-1} onClick={() => move(i,i+1)}>Move down</AdminButton>
        <AdminButton type="button" variant="ghost" onClick={() => change(items.filter((_,j) => i !== j))}>Remove</AdminButton>
      </div>
    </div>)}
    <AdminButton type="button" onClick={() => change([...items,make()])}>Add item</AdminButton>
  </section>;
}

const slugRule = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const columns = 'slug,title,year,summary,published,display_order,content';
const newCohort = (): HviCohort => ({slug:'',title:'',year:new Date().getFullYear(),summary:'',published:false,display_order:0,content:normalizeHviContent({})});
const blankImage = (): HviImage => ({url:'',alt:''});

type TextKey = { [K in keyof HviCohortContent]-?: HviCohortContent[K] extends string ? K : never }[keyof HviCohortContent];
const field = (key: TextKey,label: string,multiline = false) => ({key,label,multiline});
const introFields = [
  field('subtitle','Header subtitle'),field('introTitle','Overview heading'),field('phaseOneTitle','Phase 1 heading'),
  field('phaseOneIntro','Phase 1 introduction',true),field('academyTitle','Academy heading'),field('academyIntro','Academy purpose',true),
  field('academyScheduleTitle','Schedule heading'),field('academySchedule','Schedule introduction',true),
  field('firstTitle','Early weeks heading'),field('firstSummary','Early weeks summary',true),field('firstLinkLabel','Early weeks link text'),
  field('firstLink','Early weeks blog link'),field('laterTitle','Later weeks heading'),field('laterSummary','Later weeks summary',true),
  field('laterLinkLabel','Later weeks link text'),field('laterLink','Later weeks blog link'),
];
const projectFields = [field('projectBriefTitle','Project brief title'),field('projectBrief','Instructions and video brief',true),
  field('projectsTitle','Project list heading'),field('projectTeamIntro','Project list introduction',true)];
const mentorFields = [field('phaseTwoTitle','Phase 2 heading'),field('phaseTwo','Phase 2 overview',true),
  field('mentorTasksIntro','Mentorship checklist introduction',true),field('mentorStory','Story summary',true),
  field('mentorStoryItem','Checklist item number for the story'),field('mentorLink','Story URL')];
const voiceFields = [field('voicesTitle','Reflections heading'),field('videoTitle','Reflections video heading'),
  field('video','YouTube video URL'),field('transcript','Transcript',true)];

function fromFile(value: unknown): HviCohort {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Choose a version 1 cohort JSON file.');
  const row = value as Record<string,unknown>;
  if (row.version !== 1 || !row.content || typeof row.content !== 'object' || Array.isArray(row.content)) throw new Error('Choose a version 1 cohort JSON file.');
  const input = row.content as Record<string,unknown>;
  const title = row.title ?? input.title;
  const year = Number(row.year ?? input.year);
  const summary = row.summary ?? input.intro;
  if (typeof row.slug !== 'string' || !slugRule.test(row.slug) || typeof title !== 'string' || !title.trim() || !Number.isInteger(year) || year < 2000 || year > 2100) {
    throw new Error('Add a URL slug, title and four-digit year.');
  }
  return {...newCohort(),slug:row.slug,title,year,summary:typeof summary === 'string' ? summary : '',content:normalizeHviContent(input)};
}

export default function HviCohortsEditor({ program }: { program: ProgramDetail }) {
  const [entries,setEntries] = useState<HviCohort[]>([]);
  const [draft,setDraft] = useState<HviCohort>(newCohort);
  const [savedSlug,setSavedSlug] = useState('');
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [uploading,setUploading] = useState(false);
  const [preview,setPreview] = useState(false);
  const [error,setError] = useState('');
  const [message,setMessage] = useState('');

  function pick(row: HviCohort, existing: boolean) {
    setDraft({...row,content:normalizeHviContent(row.content)});
    setSavedSlug(existing ? row.slug : '');
    setPreview(false);
    setError('');
    setMessage('');
  }

  useEffect(() => {
    let current = true;
    void supabase.from('program_cohorts').select(columns).eq('program_id',program.id).order('display_order').then(({data,error:failure}) => {
      if (!current) return;
      const rows = (data ?? []) as HviCohort[];
      setEntries(rows);
      if (rows[0]) pick(rows[0],true);
      if (failure) setError(failure.message);
      setLoading(false);
    });
    return () => { current = false; };
  }, [program.id]);

  const data = draft.content;
  const setRow = <K extends keyof HviCohort>(key: K,value: HviCohort[K]) => setDraft(row => ({...row,[key]:value}));
  const setContent = <K extends keyof HviCohortContent>(key: K,value: HviCohortContent[K]) =>
    setDraft(row => ({...row,content:{...row.content,[key]:value}}));
  const textFields = (fields: ReturnType<typeof field>[]) => <div className="grid gap-3 md:grid-cols-2">
    {fields.map(({key,label,multiline}) => <TextField key={key} label={label} value={data[key]} multiline={multiline} onChange={value => setContent(key,value)} />)}
  </div>;
  const imageField = (label: string,value: HviImage | undefined,change: (image?: HviImage) => void) =>
    <HviImageField label={label} value={value} onChange={change} onUploadState={setUploading} />;
  const points = (label: string,key: 'mentorTasks' | 'projectRequirements') =>
    <ListEditor label={label} items={data[key]} change={items => setContent(key,items)} make={() => ({title:'',text:''})} render={(item,update) => <>
      <TextField label="Heading" value={item.title} onChange={title => update({title})} />
      <TextField label="Explanation" value={item.text} onChange={text => update({text})} multiline />
    </>} />;
  const people = (label: string,key: 'facilitators' | 'mentors') =>
    <ListEditor<HviPerson> label={label} items={data[key]} change={items => setContent(key,items)} make={() => ({name:''})} render={(item,update) => <>
      <TextField label="Name" value={item.name} onChange={name => update({name})} />
      <TextField label="Role" value={item.role ?? ''} onChange={role => update({role})} />
      {imageField('Portrait',item.portrait,portrait => update({portrait}))}
    </>} />;

  async function save() {
    setError('');
    setMessage('');
    const row = {...draft,title:draft.title.trim(),summary:draft.summary.trim(),slug:draft.slug.trim(),content:normalizeHviContent(data)};
    if (!slugRule.test(row.slug) || !row.title || !Number.isInteger(row.year) || row.year < 2000 || row.year > 2100 || !Number.isInteger(row.display_order)) {
      setError('Enter a valid slug, title, year and display order.'); return;
    }
    if (row.published && (!row.summary || !row.content.phaseOneIntro || !row.content.phaseTwo)) {
      setError('Add the overview and both phases before publishing.'); return;
    }
    if ((data.video && !hviYouTubeId(data.video)) || data.awards.some(award => award.video && !hviYouTubeId(award.video))) {
      setError('Check the YouTube link for the reflections or an award.'); return;
    }
    setSaving(true);
    try {
      const previous = entries.find(item => item.slug === savedSlug);
      const revision = (previous?.content as (HviCohortContent & { _revision?: string }) | undefined)?._revision;
      const payload = {...row,content:{...row.content,_revision:crypto.randomUUID()}};
      const query = savedSlug && previous
        ? supabase.from('program_cohorts').update(payload).eq('program_id',program.id).eq('slug',savedSlug)
          .eq('published',previous.published).eq('title',previous.title).eq('summary',previous.summary)
          .eq('year',previous.year).eq('display_order',previous.display_order)
        : supabase.from('program_cohorts').insert({...payload,program_id:program.id});
      if (savedSlug && previous) {
        if (revision) query.eq('content->>_revision',revision);
        else query.is('content->>_revision',null);
      }
      const {data:result,error:failure} = await query.select(columns).maybeSingle();
      if (failure || !result) throw new Error(failure?.message || 'The cohort changed elsewhere. Reload Admin before saving again.');
      const saved = result as HviCohort;
      setEntries(prev => [...prev.filter(item => item.slug !== savedSlug),saved]);
      pick(saved,true);
      setMessage(saved.published ? 'Cohort saved as published.' : 'Cohort draft saved.');
    } catch (failure) { setError(describeUploadError(failure)); }
    finally { setSaving(false); }
  }

  async function importFile(file: File) {
    setError('');
    try {
      if (file.size > 2_000_000) throw new Error('Choose a JSON file under 2 MB. Upload images separately.');
      const row = fromFile(JSON.parse(await file.text()));
      if (entries.some(item => item.slug === row.slug)) throw new Error('A cohort already uses that slug. Edit the existing cohort or choose a different slug.');
      pick(row,false);
      setMessage('Cohort loaded as a draft. Review it and save to keep it.');
    } catch (failure) { setError(describeUploadError(failure)); }
  }

  function downloadTemplate() {
    const example = newCohort();
    const file = new Blob([JSON.stringify({version:1,slug:String(example.year + 1),title:'HVI-STEM Cohort',year:example.year + 1,summary:'',content:example.content},null,2)],{type:'application/json'});
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'HVI-STEM-cohort-template.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  }

  return <AdminCard>
    <h2 className="mb-4 text-xl font-extrabold">HVI-STEM cohorts</h2>
    {loading ? <p>Loading cohorts…</p> : <fieldset disabled={saving || uploading} className="min-w-0 space-y-4">
      <div className="flex flex-wrap gap-2">
        {entries.map(item => <AdminButton type="button" key={item.slug} onClick={() => pick(item,true)}>{item.title}</AdminButton>)}
        <AdminButton type="button" onClick={() => pick(newCohort(),false)}>Add cohort</AdminButton>
        <AdminButton type="button" variant="ghost" onClick={() => setPreview(!preview)}>{preview ? 'Back to cohort editing' : 'Preview cohort'}</AdminButton>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="grid gap-1 font-bold">Import future cohort JSON<input type="file" accept=".json,application/json" onChange={event => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = '';
          if (file) void importFile(file);
        }} /></label>
        <AdminButton type="button" variant="ghost" onClick={downloadTemplate}>Download JSON template</AdminButton>
      </div>
      {error && <AdminBanner type="error">{error}</AdminBanner>}
      {message && <p role="status">{message}</p>}
      {preview ? <HviCohortPage cohort={draft} program={program} preview /> : <>
        <details open><summary className="cursor-pointer font-bold">Cohort details and Phase 1</summary>
          <div className="mt-3 space-y-3">
            <div className="grid gap-3 md:grid-cols-2">
              <TextField label="Cohort title" value={draft.title} onChange={title => setRow('title',title)} />
              <TextField label="Cohort year" value={draft.year} onChange={year => setRow('year',Number(year))} />
              {savedSlug ? <p>Public address {HVI_STEM_PATH}/cohorts/{savedSlug}</p> : <TextField label="URL slug" value={draft.slug} onChange={slug => setRow('slug',slug)} />}
              <TextField label="Display order" value={draft.display_order} onChange={order => setRow('display_order',Number(order))} />
              <TextField label="Cohort overview" value={draft.summary} onChange={summary => setRow('summary',summary)} multiline />
            </div>{textFields(introFields)}
          </div>
        </details>
        <details><summary className="cursor-pointer font-bold">Community Impact Projects</summary><div className="mt-3 space-y-3">
          {textFields(projectFields)}{points('Video requirements','projectRequirements')}
          <ListEditor label="Project teams" items={data.projects} change={items => setContent('projects',items)} make={() => ({title:'',problem:'',response:''})} render={(item,update) => <>
            <TextField label="Project" value={item.title} onChange={title => update({title})} />
            <TextField label="Problem" value={item.problem} onChange={problem => update({problem})} multiline />
            <TextField label="Proposal" value={item.response} onChange={response => update({response})} multiline />
          </>} />
        </div></details>
        <details><summary className="cursor-pointer font-bold">Facilitators</summary><div className="mt-3 space-y-3">
          {textFields([field('facilitatorsTitle','Heading'),field('facilitatorsThanks','Facilitator introduction',true)])}{people('Facilitator roster','facilitators')}
          {imageField('Facilitator artwork',data.facilitatorArt,image => setContent('facilitatorArt',image))}
        </div></details>
        <details><summary className="cursor-pointer font-bold">Phase 2 and mentors</summary><div className="mt-3 space-y-3">
          {textFields(mentorFields)}{points('Mentorship checklist','mentorTasks')}
          {textFields([field('mentorsTitle','Mentors heading'),field('mentorsThanks','Mentor introduction',true)])}{people('Mentor roster','mentors')}
          {imageField('Mentor artwork',data.mentorArt,image => setContent('mentorArt',image))}
        </div></details>
        <details><summary className="cursor-pointer font-bold">Graduation and awards</summary><div className="mt-3 space-y-3">
          {textFields([field('awardsTitle','Heading'),field('awardsIntro','Awards introduction',true),field('awardLink','Awards blog link')])}
          <ListEditor<HviAward> label="Awards" items={data.awards} change={items => setContent('awards',items)} make={() => ({title:'',recipient:'',reason:''})} render={(item,update) => <>
            <TextField label="Award title" value={item.title} onChange={title => update({title})} />
            <TextField label="Award description" value={item.reason} onChange={reason => update({reason})} multiline />
            <TextField label="Recipient" value={item.recipient} onChange={recipient => update({recipient})} />
            <TextField label="Project video on YouTube" value={item.video ?? ''} onChange={video => update({video})} />
            {imageField('Recipient photo',item.image,image => update({image}))}
          </>} />
          {imageField('Awards artwork',data.awardArt,image => setContent('awardArt',image))}
          <ListEditor label="Graduation photos" items={data.graduation} change={items => setContent('graduation',items)} make={blankImage}
            render={(item,_,i) => imageField('Graduation photo',item,image => setContent('graduation',data.graduation.map((old,j) => i === j ? image ?? blankImage() : old)))} />
        </div></details>
        <details><summary className="cursor-pointer font-bold">Participant voices and video</summary><div className="mt-3 space-y-3">
          <p className="text-sm text-brandSlate">Add only reflections approved for public sharing. The slideshow can use a short sentence from the response or an exact excerpt of up to 165 characters.</p>
          <ListEditor<HviQuote> label="Approved reflections" items={data.quotes} change={items => setContent('quotes',items)}
            make={() => ({text:'',attribution:'',permission:'anonymous'})} render={(item,update) => <>
              <TextField label="Approved reflection" value={item.text} onChange={text => update({text})} multiline />
              <TextField label="Optional exact slideshow excerpt" value={item.excerpt ?? ''} onChange={excerpt => update({excerpt})} />
              {item.excerpt?.trim() && !item.text.includes(item.excerpt.trim()) && <p className="text-sm text-brandSlate">Paste the excerpt exactly as it appears in the approved reflection.</p>}
              {(item.excerpt?.trim().length ?? 0) > 165 && <p className="text-sm text-brandSlate">Use up to 165 characters for the slideshow excerpt.</p>}
              <label className="grid gap-1 font-bold">Approved attribution<AdminSelect value={item.permission} onChange={event => {
                const permission = event.target.value === 'named' ? 'named' : 'anonymous';
                update({permission,attribution:permission === 'named' ? item.attribution : ''});
              }}><option value="anonymous">Anonymous participant</option><option value="named">With name</option></AdminSelect></label>
              {item.permission === 'named' && <TextField label="Approved display name" value={item.attribution} onChange={attribution => update({attribution})} />}
            </>} />
          {textFields(voiceFields)}
          <label className="flex items-center gap-2"><input type="checkbox" checked={data.captions} onChange={event => setContent('captions',event.target.checked)} /> Captions reviewed and video approved</label>
          {imageField('Optional video cover',data.videoPoster,image => setContent('videoPoster',image))}
        </div></details>
        <details><summary className="cursor-pointer font-bold">Report and other links</summary><div className="mt-3 space-y-3">
          {textFields([field('report','Published report link'),field('reportLabel','Report link text')])}
          <ListEditor label="Other links" items={data.links} change={items => setContent('links',items)} make={() => ({label:'',url:''})} render={(item,update) => <>
            <TextField label="Link text" value={item.label} onChange={label => update({label})} />
            <TextField label="URL" value={item.url} onChange={url => update({url})} />
          </>} />
        </div></details>
        <label className="flex w-fit items-center gap-2"><input type="checkbox" checked={draft.published} onChange={event => setRow('published',event.target.checked)} /> Publish this cohort when the programme is public</label>
        <AdminButton type="button" onClick={() => void save()}>Save cohort</AdminButton>
      </>}
    </fieldset>}
  </AdminCard>;
}
