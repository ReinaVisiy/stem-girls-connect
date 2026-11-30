import { Link } from 'react-router-dom';
import { HVI_STEM_DESCRIPTION } from '../../features/hviStem/content';
import type { ProgramSummary } from '../../lib/programs';
import { safeWebUrl } from '../../lib/programs';

export default function HviStemFeature({ program }: { program: ProgramSummary }) {
  const image = program.homepage_image;
  const imageUrl = safeWebUrl(image?.url);

  return (
    <section aria-labelledby="hvi-stem-feature" className="border-y border-gray-100 bg-[#486e7c]/5 py-14 dark:border-slate-700 dark:bg-slate-800/50 md:py-20">
      <div className={`container mx-auto grid max-w-6xl items-center gap-8 px-6 ${imageUrl ? 'md:grid-cols-2 md:gap-14' : 'md:max-w-4xl'}`}>
        <div>
          <h2 id="hvi-stem-feature" className="mb-4 text-3xl font-extrabold tracking-tight text-brandGreen dark:text-emerald-400 md:text-4xl">{program.title}</h2>
          <p className="mb-6 max-w-xl text-base leading-relaxed text-brandSlate dark:text-slate-200 md:text-lg">{program.short_description || HVI_STEM_DESCRIPTION}</p>
          <Link to={`/programs/${program.slug}`} className="inline-flex min-h-11 items-center rounded-2xl bg-brandPink px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white hover:bg-brandPink/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brandPink">
            Explore HVI-STEM
          </Link>
        </div>
        {imageUrl && <img src={imageUrl} alt={image?.alt || ''} width={1200} height={675} loading="lazy" className="aspect-video w-full rounded-[32px] object-cover" />}
      </div>
    </section>
  );
}
