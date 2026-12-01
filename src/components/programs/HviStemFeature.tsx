import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HVI_STEM_DESCRIPTION } from '../../features/hviStem/content';
import { categoryLabel, safeWebUrl, type ProgramSummary } from '../../lib/programs';
import ProgramStatusBadge from './ProgramStatusBadge';

export default function HviStemFeature({ program }: { program: ProgramSummary }) {
  const image = program.homepage_image;
  const imageUrl = safeWebUrl(image?.url);
  const details = <div className="flex flex-wrap items-center gap-2">
    <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-brandGreen dark:bg-slate-900 dark:text-emerald-400">{categoryLabel(program.category)}</span>
    <ProgramStatusBadge status={program.status} />
    <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-brandSlate dark:bg-slate-900 dark:text-slate-200">{program.format || 'Virtual'}</span>
  </div>;
  return (
    <section id="hvi-stem-feature" aria-labelledby="hvi-stem-feature-title"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-12 pb-8 md:px-6 md:pt-16 md:pb-12">
      <div className={`grid items-center gap-5 rounded-2xl border border-[#dce5e1] bg-[#f0f6f1] p-5 dark:border-slate-700 dark:bg-slate-800 md:gap-9 md:p-8 ${imageUrl ? 'md:grid-cols-2' : 'md:grid-cols-[minmax(0,1fr)_minmax(0,.62fr)]'}`}>
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-brandGreen dark:text-emerald-400">Our flagship programme</p>
          <h2 id="hvi-stem-feature-title" className="text-2xl font-extrabold leading-[1.12] tracking-tight text-brandGreen dark:text-emerald-400 md:text-[2.4rem]">{program.title}</h2>
          <p className="my-4 max-w-2xl text-base leading-relaxed text-brandSlate dark:text-slate-200 md:text-lg">{program.short_description || HVI_STEM_DESCRIPTION}</p>
          <div className={`mb-4 ${imageUrl ? '' : 'md:hidden'}`}>{details}</div>
          <Link to={`/programs/${program.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brandPink px-5 py-2 text-sm font-bold text-white hover:bg-brandPink/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brandPink">
            Explore HVI-STEM <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {imageUrl
          ? <img src={imageUrl} alt={image?.alt ?? ''} width={1200} height={675} loading="lazy" className="aspect-video w-full rounded-xl object-cover" />
          : <div className="hidden rounded-xl border border-[#cbded1] bg-[#e3efe6] p-6 dark:border-slate-600 dark:bg-slate-900/50 md:block">{details}</div>}
      </div>
    </section>
  );
}
