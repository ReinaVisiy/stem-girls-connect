import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { responsiveImage } from '../../lib/images';

export const hviBody = 'text-[1.0625rem] leading-relaxed text-brandSlate dark:text-slate-200 md:text-lg';
export const hviTitle = 'font-bold tracking-tight text-slate-800 dark:text-slate-100';
export const hviBrandTitle = 'font-bold tracking-tight text-brandGreen';
export const hviBorder = 'border-slate-200 dark:border-slate-700';
export const hviWarm = 'bg-[#fbfaf7] dark:bg-slate-900';
export const hviTint = 'bg-[#486e7c]/[0.07] dark:bg-slate-800';
export const hviCard = `rounded-[1.75rem] border p-5 sm:p-7 ${hviBorder} ${hviTint}`;
export const hviAccent = 'text-brandPink dark:text-pink-300';
export const hviButton = 'inline-flex min-h-11 items-center gap-2 rounded-full bg-brandPink px-5 py-2 text-sm font-bold text-white hover:bg-brandPink/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brandPink';

export function HviHero({ title, subtitle, kicker, cover, back }: { title: string; subtitle?: string; kicker: string; cover?: string | null; back?: {path:string;label:string} }) {
  return (
    <header className={`relative overflow-hidden bg-brandPink text-white ${cover ? 'py-20 md:py-28' : 'py-10 md:py-16'}`}>
      {cover && <>
        <img {...responsiveImage(cover, '100vw')} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#82246d]/90 to-[#486e7c]/85" aria-hidden="true" />
      </>}
      <div className="relative mx-auto max-w-[1192px] px-5 md:px-9">
        {back && <Link to={back.path} className="mb-5 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-white underline underline-offset-4 focus-visible:outline-white md:mb-6">
          <ArrowLeft size={16} aria-hidden="true" /> {back.label}
        </Link>}
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[.09em] text-pink-100 md:text-sm">{kicker}</p>
        <h1 className="max-w-5xl text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.12] font-extrabold tracking-tight text-white">{title}</h1>
        {subtitle && <p className="mt-3 max-w-[56ch] text-[1.0625rem] leading-relaxed text-[#fff3fa] md:mt-4 md:text-xl">{subtitle}</p>}
      </div>
    </header>
  );
}

export function HviBand({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return <section id={id} className={`scroll-mt-24 border-b py-12 md:py-20 ${hviBorder} ${className}`}>
    <div className="mx-auto max-w-[1192px] px-5 md:px-9">{children}</div>
  </section>;
}

export function HviSectionTitle({ label, heading, description, tone = 'green' }: { label?: string; heading: string; description?: string; tone?: 'green' | 'slate' }) {
  return <>
    {label && <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-brandSlate">{label}</p>}
    <h2 className={`text-[1.75rem] leading-tight md:text-[2.125rem] ${tone === 'green' ? hviBrandTitle : hviTitle}`}>{heading}</h2>
    {description && <p className={`mt-3 max-w-[68ch] ${hviBody}`}>{description}</p>}
  </>;
}
