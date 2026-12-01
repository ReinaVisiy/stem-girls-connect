import { useApiData } from '../hooks/useApiData';
import { secureWebUrl } from '../../shared/hviStem';

interface PartnerEntry {
  id: number;
  name: string;
  logo_url: string | null;
  website_url: string | null;
}

interface PartnerLogo {
  id?: number;
  name: string;
  logo: string;
  website?: string | null;
  fallbackLogo?: string;
}

export function usePartners() {
  return useApiData<PartnerEntry[]>('/api/partners').data ?? [];
}

function logoUrl(value: string): string | null {
  const url = value.trim();
  if (url.startsWith('/') && !url.startsWith('//') && !/[\\\u0000-\u001f\u007f]/.test(url)) return url;
  return secureWebUrl(url);
}

export function PartnerLogos({ partners }: { partners: PartnerLogo[] }) {
  if (!partners.length) return null;
  return (
    <ul className="flex w-fit max-w-full flex-nowrap gap-2 overflow-x-auto pb-1 sm:gap-4">
      {partners.map(partner => {
        const src = logoUrl(partner.logo) ?? partner.fallbackLogo;
        const href = secureWebUrl(partner.website);
        const content = <>
          {src && <span className="mb-2 grid h-14 w-full place-items-center rounded-lg border border-slate-200 bg-white p-1.5 sm:h-16 sm:p-2">
            <img src={src} alt="" loading="lazy" className="block h-full max-h-10 w-full object-contain sm:max-h-12" onError={event => {
              if (partner.fallbackLogo && event.currentTarget.getAttribute('src') !== partner.fallbackLogo) {
                event.currentTarget.src = partner.fallbackLogo;
              }
            }} />
          </span>}
          <span>{partner.name}</span>
        </>;
        return <li key={partner.id ?? partner.name} className="w-20 shrink-0 text-center text-xs leading-snug font-semibold text-brandSlate sm:w-28 sm:text-sm">
          {href ? <a href={href} target="_blank" rel="noopener noreferrer" className="block rounded-lg underline decoration-brandPink/40 underline-offset-2 hover:text-brandPink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brandPink">{content}</a> : content}
        </li>;
      })}
    </ul>
  );
}

export default function Partners() {
  const partners = usePartners().flatMap(({ id, name, logo_url, website_url }) =>
    logo_url ? [{ id, name, logo: logo_url, website: website_url }] : []);
  return partners.length ? <div className="grid justify-items-center"><PartnerLogos partners={partners} /></div> : null;
}
