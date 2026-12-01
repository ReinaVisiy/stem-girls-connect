import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabaseClient } from './_lib/supabase.js';
import { organization } from '../src/config/organization.js';
import { HVI_STEM_TEMPLATE, SUPPORTED_PAGE_TEMPLATES } from '../src/lib/programTemplates.js';
import { GIRLHOOD_SUBPATHS } from '../shared/girlhoodRoutes.js';

const STATIC_PAGES = ['/', '/about', '/programs', '/impact', '/blog', '/join', '/contact', '/donate'];
const BATCH_SIZE = 500;

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function urlEntry(loc: string, lastmod?: string) {
  const date = lastmod?.slice(0, 10);
  const lastmodTag = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? `\n    <lastmod>${date}</lastmod>` : '';
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmodTag}\n  </url>`;
}

async function fetchAll<T>(fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>): Promise<T[]> {
  const rows: T[] = [];
  for (let offset = 0; ; offset += BATCH_SIZE) {
    const { data, error } = await fetchPage(offset, offset + BATCH_SIZE - 1);
    if (error || !data) throw new Error('Sitemap data is unavailable');
    rows.push(...data);
    if (data.length < BATCH_SIZE) return rows;
  }
}

/**
 * Serves /sitemap.xml (see the rewrite in vercel.json). Static pages are
 * listed here directly. Published content is fetched from Supabase, so
 * posts, programs and cohorts are added without a redeploy.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).end('Method not allowed');
  }

  const siteUrl = organization.website.replace(/\/$/, '');

  const entries = STATIC_PAGES.map((path) => urlEntry(`${siteUrl}${path}`));

  try {
    const supabase = getSupabaseClient();
    const [posts, programs] = await Promise.all([
      fetchAll((from, to) => supabase.from('posts').select('slug, published_at')
        .eq('published', true).order('id').range(from, to)),
      fetchAll((from, to) => supabase.from('programs').select('id, slug, page_template, updated_at')
        .eq('published', true).in('page_template', [...SUPPORTED_PAGE_TEMPLATES]).order('id').range(from, to)),
    ]);
    for (const post of posts) {
      entries.push(urlEntry(`${siteUrl}/blog/${encodeURIComponent(post.slug)}`, post.published_at));
    }
    for (const program of programs) {
      const base = `${siteUrl}/programs/${encodeURIComponent(program.slug)}`;
      entries.push(urlEntry(base, program.updated_at));
      if (program.page_template === 'girlhood') {
        for (const subpath of GIRLHOOD_SUBPATHS) {
          if (subpath) entries.push(urlEntry(`${base}/${subpath}`));
        }
      }
      if (program.page_template === HVI_STEM_TEMPLATE) {
        const cohorts = await fetchAll((from, to) => supabase.from('program_cohorts').select('slug')
          .eq('program_id', program.id).eq('published', true).order('slug').range(from, to));
        for (const cohort of cohorts) {
          entries.push(urlEntry(`${base}/cohorts/${encodeURIComponent(cohort.slug)}`));
        }
      }
    }
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Retry-After', '300');
    return res.status(503).send('Sitemap temporarily unavailable');
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=300');
  return res.status(200).send(xml);
}
