import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabaseClient } from './_lib/supabase.js';
import { toPublicReport, type PublicReport } from '../src/lib/reportUrls.js';
import { HVI_STEM_TEMPLATE, isSupportedTemplate } from '../src/lib/programTemplates.js';

interface LinkedCohort {
  slug: string;
  published: boolean;
  report_url: string | null;
}

interface LinkedProgram {
  slug: string;
  published: boolean;
  page_template: string;
  program_cohorts: LinkedCohort[];
}

interface ReportProgramLink {
  display_order: number;
  programs: LinkedProgram | LinkedProgram[] | null;
}

function getProgramUrl(links: ReportProgramLink[], reportUrl: string): string | undefined {
  const program = [...links]
    .sort((a, b) => a.display_order - b.display_order)
    .map(({ programs }) => Array.isArray(programs) ? programs[0] : programs)
    .find((candidate) => candidate?.published &&
      isSupportedTemplate(candidate.page_template));

  if (!program) return undefined;

  const programUrl = `/programs/${encodeURIComponent(program.slug)}`;
  const cohort = program.page_template === HVI_STEM_TEMPLATE
    ? program.program_cohorts.find((candidate) => candidate.published && candidate.report_url === reportUrl)
    : undefined;

  return cohort ? `${programUrl}/cohorts/${encodeURIComponent(cohort.slug)}` : programUrl;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('reports')
      .select('id, title, description, start_date, end_date, display_order, file_path, download_name, file_url, program_reports(display_order, programs(slug, published, page_template, program_cohorts(slug, published, report_url:content->>report)))')
      .order('display_order')
      .order('id');

    if (error) return res.status(500).json({ error: error.message });

    const supabaseUrl = process.env.SUPABASE_URL as string;
    const reports = (data ?? [])
      .map((row): PublicReport | null => {
        const report = toPublicReport(supabaseUrl, row);
        if (!report) return null;

        const programUrl = getProgramUrl(row.program_reports ?? [], report.view_url);
        return programUrl ? { ...report, program_url: programUrl } : report;
      })
      .filter((r): r is PublicReport => r !== null)
      // Use the last day of the activity, falling back to its start when needed.
      .sort((a, b) => {
        const aDate = a.end_date ?? a.start_date ?? '';
        const bDate = b.end_date ?? b.start_date ?? '';
        return bDate.localeCompare(aDate);
      });

    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    return res.status(200).json(reports);
  } catch (err) {
    return res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
  }
}
