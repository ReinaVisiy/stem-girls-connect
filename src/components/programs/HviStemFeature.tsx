import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HVI_STEM_DESCRIPTION } from '../../features/hviStem/content';
import { categoryLabel, safeWebUrl, type ProgramSummary } from '../../lib/programs';
import ProgramStatusBadge from './ProgramStatusBadge';

export default function HviStemFeature({ program, listing = false }: { program: ProgramSummary; listing?: boolean }) {
  const image = program.homepage_image;
  const imageUrl = safeWebUrl(image?.url) ?? (listing ? safeWebUrl(program.cover_image_url) : null);
  const headingId = listing ? 'hvi-stem-listing-title' : 'hvi-stem-feature-title';
  const details = <div className="flex flex-wrap items-center gap-2">
    <span className="rounded-full bg-brandPink/10 px-3 py-1 text-sm font-bold text-brandPink dark:bg-white/10 dark:text-pink-300">{categoryLabel(program.category)}</span>
    <ProgramStatusBadge status={program.status} />
    <span className="rounded-full bg-[#486e7c]/10 px-3 py-1 text-sm font-bold text-brandSlate dark:bg-white/10 dark:text-slate-200">{program.format || 'Virtual'}</span>
  </div>;
  return (
    <section id={listing ? 'hvi-stem-listing' : 'hvi-stem-feature'} aria-labelledby={headingId}
      className={listing ? 'mx-auto mb-8 max-w-6xl' : 'mx-auto max-w-6xl px-5 py-8 md:px-6 md:py-12'}>
      {!listing && <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 md:text-4xl">Current and upcoming programmes</h2>}
      <div className={`grid items-center gap-5 rounded-2xl border border-gray-100 bg-[#486e7c]/5 dark:bg-white/5 p-5 dark:border-slate-700 md:gap-9 md:p-8 ${imageUrl ? 'md:grid-cols-2' : 'md:grid-cols-[minmax(0,1fr)_minmax(0,.62fr)]'}`}>
        <div>
          <h3 id={headingId} className="text-2xl font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-slate-100 md:text-[2.4rem]">{program.title}</h3>
          <p className="my-4 max-w-2xl text-base leading-relaxed text-brandSlate dark:text-slate-200 md:text-lg">{program.short_description || HVI_STEM_DESCRIPTION}</p>
          <div className={`mb-4 ${imageUrl ? '' : 'md:hidden'}`}>{details}</div>
          <Link to={`/programs/${program.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brandPink px-5 py-2 text-sm font-bold text-white hover:bg-brandPink/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brandPink">
            Explore HVI-STEM <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {imageUrl
          ? <img src={imageUrl} alt={image?.alt ?? ''} width={1200} height={675} loading="lazy" className="aspect-video w-full rounded-xl object-cover" />
          : <div className="hidden rounded-xl border border-gray-100 bg-[#486e7c]/10 p-6 dark:border-slate-600 dark:bg-white/5 md:block">{details}</div>}
      </div>
    </section>
  );
}
