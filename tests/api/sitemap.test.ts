import { beforeEach, describe, expect, it, vi } from 'vitest';

const queries: { table: string; filters: [string, ...unknown[]][] }[] = [];
let data: Record<string, unknown[]>;
let failedTable: string | undefined;

beforeEach(() => {
  queries.length = 0;
  failedTable = undefined;
  data = {
    posts: [{ slug: 'p1', published_at: '2026-01-02T00:00:00Z' }],
    programs: [
      { slug: 'girls-in-code', updated_at: '2026-02-09T00:00:00Z' },
      { slug: 'girlhood', page_template: 'girlhood' },
      { id: 42, slug: 'hvi-stem', page_template: 'hvi_stem' },
    ],
    program_cohorts: [{ slug: '2026' }],
  };
});

vi.mock('../../api/_lib/supabase.js', () => ({
  getSupabaseClient: () => ({
    from: (table: string) => {
      const q = { table, filters: [] as [string, ...unknown[]][] };
      queries.push(q);
      const chain: any = {
        select: () => chain,
        eq: (...a: unknown[]) => { q.filters.push(['eq', ...a]); return chain; },
        in: (...a: unknown[]) => { q.filters.push(['in', ...a]); return chain; },
        order: () => chain,
        range: (from: number, to: number) => table === failedTable
          ? Promise.resolve({ data: null, error: { message: 'Unavailable' } })
          : Promise.resolve({ data: data[table].slice(from, to + 1), error: null }),
      };
      return chain;
    },
  }),
}));

import handler from '../../api/sitemap.xml';

async function getSitemap() {
  const res: any = { headers: {} };
  res.status = (c: number) => { res.code = c; return res; };
  res.send = (b: string) => { res.body = b; return res; };
  res.end = res.send;
  res.setHeader = (k: string, v: string) => { res.headers[k] = v; };
  await handler({ method: 'GET' } as any, res);
  return res;
}

describe('sitemap', () => {
  it('lists published programs only, restricted to supported templates, plus static pages and posts', async () => {
    const res = await getSitemap();

    expect(res.code).toBe(200);
    expect(res.body).toContain('/programs/girls-in-code');
    expect(res.body).toContain('/blog/p1');
    expect(res.body).toContain('/programs/hvi-stem/cohorts/2026</loc>');
    expect(res.body).toContain('/programs/girlhood/wall</loc>');
    expect(res.body).toContain('<lastmod>2026-02-09</lastmod>');
    expect(res.body).toMatch(/<loc>[^<]*\/programs<\/loc>/);
    const pq = queries.find((q) => q.table === 'programs')!;
    expect(pq.filters).toContainEqual(['eq', 'published', true]);
    expect(pq.filters).toContainEqual(['in', 'page_template', ['standard', 'girlhood', 'hvi_stem']]);
    expect(queries.find((q) => q.table === 'program_cohorts')?.filters).toEqual([
      ['eq', 'program_id', 42], ['eq', 'published', true],
    ]);
  });

  it('includes new posts and pages beyond the first database batch', async () => {
    data.posts = Array.from({ length: 501 }, (_, i) => ({ slug: `post-${i}` }));
    const res = await getSitemap();
    expect(res.body).toContain('/blog/post-500</loc>');
    expect(queries.filter((q) => q.table === 'posts')).toHaveLength(2);
  });

  it('returns a retryable error instead of caching an incomplete sitemap', async () => {
    failedTable = 'program_cohorts';
    const res = await getSitemap();
    expect(res.code).toBe(503);
    expect(res.headers['Cache-Control']).toBe('no-store');
  });
});
