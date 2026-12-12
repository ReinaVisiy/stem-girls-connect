import { GIRLHOOD_SUBPATHS, isGirlhoodSubPath } from './shared/girlhoodRoutes.js';
import { cohortSlugFromPath, HVI_STEM_LINK_LABEL, HVI_STEM_PATH, HVI_STEM_SLUG, isHviStemPost, normalizeHviContent } from './shared/hviStem.js';
import { isOptimizable, srcSetFor } from './shared/imageSrcSet.js';
import { HOME_DESCRIPTION, HOME_INTRO, HOME_TITLE } from './shared/homeMeta.js';
import { formatPageTitle } from './shared/pageTitle.js';
import { GIRLHOOD_DESCRIPTION } from './shared/girlhoodMeta.js';
import { programmeOverview } from './src/features/hviStem/content.js';
import { copy as girlhoodCopy } from './src/features/girlhood/config/copy.js';
import { ui as girlhoodUi } from './src/features/girlhood/config/ui.js';
import { HVI_STEM_TEMPLATE, SUPPORTED_PAGE_TEMPLATES } from './src/lib/programTemplates.js';

export const config = {
  // Only intercept actual page routes. Excludes /api/*, /admin/*, and
  // anything that looks like a static asset (has a file extension), so
  // JS/CSS/images/fonts and the admin SPA are untouched and fast.
  matcher: ['/((?!api/|admin(?:/|$)|assets/|_vercel/|[^/]+\\.[^/]+$).*)'],
};

interface RouteMeta {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  /**
   * Real, readable HTML injected into #root alongside the meta tags.
   * This is what a non-JS crawler, an AI tool fetching the raw page, or
   * a visitor on a slow connection actually sees before React mounts
   * and replaces it with the live app. Static per route; dynamic routes
   * (/, /about, /impact, /blog, /blog/:slug) append live Supabase data
   * to this after it's picked.
   */
  body: string;
  /** Extra tags for <head>, e.g. an image preload. */
  head?: string;
}

const SITE_URL = 'https://stemgirlsconnect.org';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;
const GIRLHOOD_SHARE_IMAGE = `${SITE_URL}/girlhood-share.png`;
const DEFAULT_IMAGE_ALT = 'STEM Girls Connect volunteers leading a STEM outreach session with students';
const GIRLHOOD_PAGE_COPY = {
  'share-your-voice': [girlhoodCopy.en.addVoice, girlhoodCopy.en.intro],
  wall: [girlhoodUi.en.wallTitle, girlhoodUi.en.wallIntro],
  withdraw: [girlhoodUi.en.withdraw, girlhoodUi.en.withdrawalHelp],
  privacy: [girlhoodUi.en.privacy, girlhoodUi.en.privacyIntro],
} as const;

const CONTACT_EMAIL = 'info@stemgirlsconnect.org';
const CONTACT_PHONE = '+237 681 05 70 47';
const CONTACT_PHONE_HREF = 'tel:+237681057047';
const CONTACT_WHATSAPP = 'https://wa.me/237681057047';
const CONTACT_LOCATION = 'Foumban, West Region, Cameroon';

/** decodeURIComponent that returns null instead of throwing on malformed %-escapes (-> 404, not a 500). */
function safeDecode(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

const SUPPORTED_TEMPLATES_FILTER = `page_template=in.(${SUPPORTED_PAGE_TEMPLATES.map(encodeURIComponent).join(',')})`;

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Shared wrapper + typographic classes so this reads like the rest of the
// site (the compiled stylesheet is already loaded via index.html, so
// these Tailwind classes render styled, not as a plain unstyled fallback).
function page(inner: string): string {
  return `<div class="container mx-auto px-6 py-16 max-w-3xl">${inner}</div>`;
}
function h1(text: string): string {
  return `<h1 class="text-3xl font-extrabold text-brandGreen mb-6 uppercase tracking-tight">${escapeHtml(text)}</h1>`;
}
function h2(text: string): string {
  return `<h2 class="text-xl font-extrabold text-brandGreen mt-10 mb-4 uppercase tracking-widest">${escapeHtml(text)}</h2>`;
}
function p(text: string): string {
  return `<p class="text-brandSlate text-lg leading-relaxed mb-4">${escapeHtml(text)}</p>`;
}
function link(href: string, label: string): string {
  return `<a class="text-brandPink font-extrabold" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
}
function ul(items: string[]): string {
  return `<ul class="list-disc pl-6 space-y-3 mb-4">${items
    .map((item) => `<li class="text-brandSlate text-base leading-relaxed">${item}</li>`)
    .join('')}</ul>`;
}

// Kept in sync with each page's <Seo title=... description=... /> call
// and its actual copy. This is what search crawlers and social-media
// link previews see in the initial HTML response — the client-side
// <Seo> component and the React app itself take over once JS runs.
const STATIC_ROUTES: Record<string, RouteMeta> = {
  '/': {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    body: page(
      h1('Find Your Place in STEM') +
        p(HOME_INTRO) +
        `<p class="mb-4">${link('/programs', 'Explore Our Programs')} &nbsp;&middot;&nbsp; ${link('/join', 'Join STEM Girls Connect')} &nbsp;&middot;&nbsp; ${link('/blog', 'Blog & News')}</p>`
    ),
  },
  '/about': {
    title: 'About Us | STEM Girls Connect',
    description:
      "Learn about STEM Girls Connect's mission, vision, and the bureau leading efforts to empower girls and young women in STEM.",
    body: page(
      h1('Who We Are') +
        p(
          'STEM Girls Connect is a nonprofit association in Cameroon helping girls and young women explore STEM, build practical skills, access opportunities, and grow through mentorship and community.'
        ) +
        h2('Our Story') +
        p(
          'STEM Girls Connect was established in Cameroon in 2024 with the goal of helping more girls and young women see STEM as a future they can belong in. Through learning, mentorship, opportunities, and community, we support young women as they build confidence, develop skills, and grow in STEM.'
        ) +
        h2('Mission') +
        p('To bring together and empower girls and young women in STEM related fields.') +
        h2('Vision') +
        p(
          'To close the gender gap in STEM fields by empowering and supporting girls and young women to explore, learn and succeed in STEM.'
        )
      // Bureau list appended dynamically below.
    ),
  },
  '/programs': {
    title: 'Our Programs | STEM Girls Connect',
    description:
      "Explore STEM Girls Connect's programs, mentorship, and outreach activities supporting girls and young women in STEM.",
    body: page(
      h1('Our Programs') +
        p(
          'We create opportunities for girls and young women to learn, grow, connect, and build their futures in STEM through training, mentorship, career support, outreach, and access to opportunities.'
        ) +
        ul([
          '<strong>Skills &amp; Training</strong> &mdash; Practical STEM, digital, leadership, and professional skills training designed to help girls and young women build confidence and prepare for future opportunities.',
          '<strong>Mentorship</strong> &mdash; Connecting girls and young women with STEM professionals and experienced peers who can provide guidance, encouragement, and career support.',
          '<strong>Opportunities</strong> &mdash; Helping members discover scholarships, fellowships, training programs, grants, competitions, and other educational or professional opportunities in STEM.',
          '<strong>Career Development</strong> &mdash; Supporting girls and young women with school applications, scholarship applications, grant writing, career preparation, and professional development.',
          '<strong>Leadership &amp; Networking</strong> &mdash; Creating spaces for girls and young women to connect with peers and professionals, strengthen their leadership skills, and build valuable personal and professional networks.',
          '<strong>Outreach &amp; Advocacy</strong> &mdash; Reaching schools and communities to encourage girls to explore STEM, while raising awareness around issues that affect the participation and advancement of girls and women in STEM.',
        ])
    ),
  },
  '/impact': {
    title: 'Impact & Evidence | STEM Girls Connect',
    description: "See the numbers behind STEM Girls Connect's work, and read our published reports and records.",
    body: page(h1('Our work in numbers, stories, and reports.'))
    // Stats list appended dynamically below.
  },
  '/blog': {
    title: 'Blog & News | STEM Girls Connect',
    description: "Updates, stories, and news from STEM Girls Connect's programs.",
    body: page(h1('Blog & News'))
    // Recent posts list appended dynamically below.
  },
  '/join': {
    title: 'Join Us | STEM Girls Connect',
    description: 'Join STEM Girls Connect and become part of a community empowering girls and young women pursuing STEM.',
    body: page(
      h1('Join Us') +
        p('Be part of a community committed to advancing the participation, growth and leadership of girls and young women in STEM. Whether you wish to become a member, contribute your skills as a volunteer or collaborate with us as a partner, there are different ways to be part of our mission.') +
        h2('Become a Member') +
        p('Join a growing community of STEM students, professionals and enthusiasts dedicated to supporting, inspiring and empowering girls and young women in STEM. Through membership, you can connect with like-minded people, share experiences, access opportunities for personal and professional development, and help advance our mission.') +
        ul([
          '<strong>Peer Mentors</strong> &mdash; For students and individuals in the early stages of their STEM journey who wish to learn, grow, exchange knowledge and support their peers.',
          '<strong>Professional Mentors</strong> &mdash; For professionals, researchers and experienced individuals who wish to share their knowledge, guide others and support the next generation of STEM leaders.',
        ]) +
        h2("What's in it for you?") +
        ul([
          '<strong>Mentorship</strong> &mdash; Direct connection with STEM professionals and peers for academic and career growth.',
          '<strong>Skills</strong> &mdash; Practical STEM and leadership training to help you compete for scholarships, grants, and career opportunities.',
          '<strong>Opportunities</strong> &mdash; Access to scholarship, grant, and funding opportunities in STEM fields.',
          '<strong>Networking</strong> &mdash; Connections with peers and professionals across engineering, medical sciences, ICT, agriculture, mathematics, and more.',
        ]) +
        `<p class="mb-4 text-lg">${link('https://forms.gle/vw5ruqbunzcHWRXD8', 'Apply for Membership')}</p>` +
        h2('Volunteer With Us') +
        p('Make a meaningful contribution to advancing opportunities for girls and young women in STEM by sharing your time, skills and expertise. Whether your interests lie in mentorship, program delivery, research, technology, communications or community outreach, we welcome individuals who share our vision.') +
        ul([
          'Program and event coordination',
          'Training, facilitation and mentorship',
          'Communications and content creation',
          'Research and community outreach',
          'Technical and administrative support',
        ]) +
        `<p class="mb-4 text-lg">To express your interest, send your CV and a brief description of how you would like to contribute to <a class="text-brandPink font-extrabold" href="mailto:volunteer@stemgirlsconnect.org">volunteer@stemgirlsconnect.org</a>.</p>` +
        h2('Partner With Us') +
        p('We believe that meaningful and sustainable change is achieved through collaboration. STEM Girls Connect welcomes partnerships with educational institutions, research organizations, companies, nonprofits and development partners committed to advancing gender equity, education and opportunities for girls and young women in STEM.') +
        ul([
          'Program development and implementation',
          'Program and event sponsorship',
          'Mentorship and professional development',
          'Educational and community outreach',
          'Research and knowledge sharing',
        ]) +
        p('Explore our programs and reports to learn more about our work and the impact of our initiatives.') +
        `<p class="mb-4 text-lg">${link('/programs', 'Explore Our Programs')} &nbsp;&middot;&nbsp; ${link('/impact', 'View Our Reports')}</p>` +
        `<p class="mb-4 text-lg">For partnership enquiries, contact us at <a class="text-brandPink font-extrabold" href="mailto:partnerships@stemgirlsconnect.org">partnerships@stemgirlsconnect.org</a>, call us at <a href="${CONTACT_PHONE_HREF}">${CONTACT_PHONE}</a> or message us on <a href="${CONTACT_WHATSAPP}">WhatsApp</a>.</p>`
    ),
  },
  '/contact': {
    title: 'Contact Us | STEM Girls Connect',
    description:
      'Get in touch with STEM Girls Connect to learn more, collaborate, or support our mission to empower girls and young women in STEM.',
    body: page(
      h1('Contact Us') +
        p(`Headquarters: ${CONTACT_LOCATION}`) +
        `<p class="mb-4 text-brandSlate text-lg"><a class="text-brandPink font-extrabold" href="mailto:${CONTACT_EMAIL}">${escapeHtml(
          CONTACT_EMAIL
        )}</a></p>` +
        `<p class="mb-4 text-lg">Phone: <a href="${CONTACT_PHONE_HREF}">${CONTACT_PHONE}</a> · <a href="${CONTACT_WHATSAPP}">WhatsApp</a></p>`
    ),
  },
  '/donate': {
    title: 'Donate | STEM Girls Connect',
    description: "Support STEM Girls Connect's mission to empower girls and young women in STEM with a donation.",
    body: page(
      h1('Support Us') +
        h2('Help a Girl Go Further in STEM') +
        p(
          'Your support helps STEM Girls Connect provide training, mentorship, outreach, and access to opportunities for girls and young women building their futures in STEM. Your donation helps fund our training workshops, mentorship programs, and outreach to schools.'
        ) +
        p('Donate via Mobile Money or Orange Money. Your donation is processed securely through Fapshi. Pay by MTN Mobile Money or Orange Money.') +
        `<p class="mb-4 text-lg">${link('https://donate.fapshi.com/13722678', 'Donate Now')}</p>` +
        `<p class="mb-4 text-lg">For international donations, reach out to us at ${link('mailto:info@stemgirlsconnect.org', 'info@stemgirlsconnect.org')}.</p>` +
        `<p class="text-brandSlate text-lg leading-relaxed mb-4">See our ${link('/impact', 'Reports & Records')} for details on how funds are used.</p>` +
        h2('Why your support matters') +
        p('STEM Girls Connect is a nonprofit association in Cameroon helping girls and young women explore STEM, build practical skills, access opportunities, and grow through mentorship and community. Your donation helps us reach more girls and young women with training, mentorship and opportunities that can shape their futures.') +
        h2('Where your support goes') +
        ul([
          '<strong>Education and training</strong> &mdash; Workshops, learning opportunities and skills development for girls and young women.',
          '<strong>Mentorship programs</strong> &mdash; Guidance and professional development from mentors in STEM.',
          '<strong>Community outreach</strong> &mdash; Visits to schools and activities that promote STEM awareness and participation.',
          '<strong>STEM initiatives</strong> &mdash; Projects and programs that address barriers to participation in STEM.',
        ]) +
        h2('How giving works') +
        ul([
          'Tap Donate Now to go to our secure Fapshi donation page.',
          'Choose your amount. You decide how much to give.',
          'Pay with MTN Mobile Money or Orange Money.',
        ]) +
        h2('Other ways to support') +
        `<p class="mb-4 text-lg">${link('/join#volunteer', 'Volunteer')} &nbsp;&middot;&nbsp; ${link('/join#partnerships', 'Partner or sponsor')} &nbsp;&middot;&nbsp; ${link('/blog', 'Follow our updates')}</p>` +
        h2('Questions') +
        ul([
          '<strong>How much can I give?</strong> Any amount you choose. Every contribution helps.',
          '<strong>Can I give another way, or support a specific program?</strong> Yes. Write to us at info@stemgirlsconnect.org and we will be glad to talk it through.',
          '<strong>How can I see how funds are used?</strong> Our Reports &amp; Records page shares details about our work and activities.',
        ]) +
        h2('Interested in sponsoring our work?') +
        p('If your organization is interested in supporting a specific program, sponsoring an initiative or establishing a long-term partnership with STEM Girls Connect, we would be pleased to hear from you.') +
        `<p class="mb-4 text-lg">${link('/join#partnerships', 'Explore Partnership Opportunities')}</p>`
    ),
  },
};

const NOT_FOUND_META: RouteMeta = {
  title: 'Page Not Found | STEM Girls Connect',
  description: 'The page you were looking for could not be found.',
  body: page(h1('Page Not Found') + p('The page you were looking for could not be found.')),
};

// Mirrors src/components/PostCard.tsx's excerpt() so a shared link's
// preview text matches what the page itself shows.
function stripMarkdown(text: string): string {
  return text.replace(/[#*_>`-]/g, '').trim();
}
function excerpt(body: string, maxLen = 155): string {
  const plain = stripMarkdown(body);
  return plain.length > maxLen ? plain.slice(0, maxLen).trim() + '…' : plain;
}

function injectMeta(html: string, meta: RouteMeta, canonicalUrl: string): string {
  const title = escapeHtml(formatPageTitle(meta.title));
  const description = escapeHtml(meta.description);
  const image = meta.image ?? DEFAULT_IMAGE;
  const imageAlt = escapeHtml(meta.imageAlt ?? DEFAULT_IMAGE_ALT);

  return html
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace(/<meta name="description" content=".*?"\s*\/>/, () => `<meta name="description" content="${description}" />`)
    .replace(/<link rel="canonical" href=".*?"\s*\/>/, () => `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta property="og:url" content=".*?"\s*\/>/, () => `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<meta property="og:title" content=".*?"\s*\/>/, () => `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content=".*?"\s*\/>/, () => `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:image" content=".*?"\s*\/>/, () => `<meta property="og:image" content="${image}" />`)
    .replace(/<meta property="og:image:alt" content=".*?"\s*\/>/, () => `<meta property="og:image:alt" content="${imageAlt}" />`)
    .replace(/<meta name="twitter:title" content=".*?"\s*\/>/, () => `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content=".*?"\s*\/>/, () => `<meta name="twitter:description" content="${description}" />`)
    .replace(/<meta name="twitter:image" content=".*?"\s*\/>/, () => `<meta name="twitter:image" content="${image}" />`)
    .replace(/<meta name="twitter:image:alt" content=".*?"\s*\/>/, () => `<meta name="twitter:image:alt" content="${imageAlt}" />`)
    .replace(/<\/head>/, () => `${meta.head ?? ''}</head>`)
    .replace(/<div id="root"><\/div>/, () => `<div id="root"><div style="visibility:hidden" data-prerender>${meta.body}</div></div>`);
}

interface SupabaseRow {
  [key: string]: unknown;
}

async function fetchSupabase(path: string, supabaseUrl: string, anonKey: string): Promise<SupabaseRow[] | null> {
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    });
    if (!res.ok) return null;
    return (await res.json()) as SupabaseRow[];
  } catch {
    return null;
  }
}

function temporarilyUnavailable(): Response {
  return new Response('This page is temporarily unavailable. Please try again shortly.', {
    status: 503,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'retry-after': '120' },
  });
}

export default async function middleware(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, '') || '/';
  const canonicalUrl = `${SITE_URL}${path}`;

  // The already-built SPA shell (has real bundled asset hashes) — same
  // file the plain catch-all rewrite in vercel.json would otherwise serve.
  const originHtmlRes = await fetch(new URL('/index.html', url.origin));
  const html = await originHtmlRes.text();

  let meta: RouteMeta | undefined = STATIC_ROUTES[path];
  let status = 200;

  const supabaseUrl = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if ((!supabaseUrl || !anonKey) && /^\/(blog|programs)\//.test(path)) return temporarilyUnavailable();

  if (supabaseUrl && anonKey) {
    // Append live data to the static shell for routes backed by Supabase,
    // so crawlers/AI tools see real current content, not just page copy.
    if (meta && path === '/') {
      const [stats, posts, flagship, heroRows] = await Promise.all([
        fetchSupabase('site_stats?select=value,label&order=display_order&limit=4', supabaseUrl, anonKey),
        fetchSupabase('posts?published=eq.true&select=title,slug&order=published_at.desc&limit=1', supabaseUrl, anonKey),
        fetchSupabase(`programs?slug=eq.${HVI_STEM_SLUG}&published=eq.true&${SUPPORTED_TEMPLATES_FILTER}&select=id&limit=1`, supabaseUrl, anonKey),
        fetchSupabase('site_images?placement_key=eq.home_hero&select=image_url&limit=1', supabaseUrl, anonKey),
      ]);
      // Same photo and same srcset the homepage <img> will ask for, so the
      // browser can start downloading it before the app's JavaScript runs.
      const heroSrc = typeof heroRows?.[0]?.image_url === 'string' ? heroRows[0].image_url : '/SGC Hero Team.jpg';
      const preload = isOptimizable(heroSrc)
        ? `<link rel="preload" as="image" imagesrcset="${escapeHtml(srcSetFor(heroSrc))}" imagesizes="100vw" fetchpriority="high" />`
        : '';
      let extra = flagship?.length
        ? `<p class="mb-4">${link(HVI_STEM_PATH, HVI_STEM_LINK_LABEL)}</p>`
        : '';
      if (stats && stats.length > 0) {
        extra += h2('Our Impact So Far') + ul(stats.map((s) => `<strong>${escapeHtml(String(s.value))}</strong> ${escapeHtml(String(s.label))}`));
      }
      if (posts && posts.length > 0) {
        const latest = posts[0];
        extra += h2('Latest From The Blog') + `<p class="mb-4"><a class="text-brandPink font-extrabold" href="/blog/${escapeHtml(
          String(latest.slug)
        )}">${escapeHtml(String(latest.title))}</a></p>`;
      }
      meta = { ...meta, head: preload, body: extra ? meta.body + page(extra) : meta.body };
    } else if (meta && path === '/about') {
      const bureau = await fetchSupabase('bureau?select=name,position&order=display_order', supabaseUrl, anonKey);
      if (bureau && bureau.length > 0) {
        meta = {
          ...meta,
          body:
            meta.body +
            page(
              h2('Our Bureau') +
                ul(bureau.map((m) => `<strong>${escapeHtml(String(m.name))}</strong> &mdash; ${escapeHtml(String(m.position))}`))
            ),
        };
      }
    } else if (meta && path === '/impact') {
      const stats = await fetchSupabase('site_stats?select=value,label,sub_stat&order=display_order', supabaseUrl, anonKey);
      if (stats && stats.length > 0) {
        meta = {
          ...meta,
          body:
            meta.body +
            page(
              h2('By the Numbers') +
                ul(
                  stats.map(
                    (s) =>
                      `<strong>${escapeHtml(String(s.value))}</strong> ${escapeHtml(String(s.label))}${
                        s.sub_stat ? ` (${escapeHtml(String(s.sub_stat))})` : ''
                      }`
                  )
                )
            ),
        };
      }
    } else if (meta && path === '/blog') {
      const posts = await fetchSupabase(
        'posts?published=eq.true&select=title,slug,body,published_at&order=published_at.desc&limit=20',
        supabaseUrl,
        anonKey
      );
      if (posts && posts.length > 0) {
        meta = {
          ...meta,
          body:
            meta.body +
            page(
              ul(
                posts.map(
                  (post) =>
                    `<a class="text-brandPink font-extrabold" href="/blog/${escapeHtml(String(post.slug))}">${escapeHtml(
                      String(post.title)
                    )}</a><br/><span class="text-brandSlate text-sm">${escapeHtml(excerpt(String(post.body)))}</span>`
                )
              )
            ),
        };
      }
    } else if (meta && path === '/programs') {
      const programs = await fetchSupabase(
        `programs?published=eq.true&${SUPPORTED_TEMPLATES_FILTER}&select=title,slug,short_description&order=display_order`,
        supabaseUrl,
        anonKey
      );
      if (programs && programs.length > 0) {
        meta = {
          ...meta,
          body:
            meta.body +
            page(
              h2('Our Programs') +
                ul(
                  programs.map(
                    (pr) =>
                      `<a class="text-brandPink font-extrabold" href="/programs/${escapeHtml(String(pr.slug))}">${escapeHtml(
                        String(pr.title)
                      )}</a>${pr.short_description ? `<br/><span class="text-brandSlate text-sm">${escapeHtml(String(pr.short_description))}</span>` : ''}`
                  )
                )
            ),
        };
      }
    } else if (path.startsWith('/programs/')) {
      // /programs/<slug> is a real page. Anything deeper only exists for
      // programs with a custom page template, which own their sub-routes;
      // for standard programs a deeper path stays a real 404.
      const decodedPath = safeDecode(path.slice('/programs/'.length));
      const [slug, ...rest] = (decodedPath ?? '').split('/').filter(Boolean);
      if (slug) {
        // Only published programs whose template has a working public page.
        const rows = await fetchSupabase(
          `programs?slug=eq.${encodeURIComponent(slug)}&published=eq.true&${SUPPORTED_TEMPLATES_FILTER}&select=id,title,short_description,cover_image_url,page_template,overview:content->>overview&limit=1`,
          supabaseUrl,
          anonKey
        );
        if (!rows) return temporarilyUnavailable();
        const program = rows?.[0];

        const isHviProgram = program?.page_template === HVI_STEM_TEMPLATE;
        const programPath = `/programs/${encodeURIComponent(slug)}`;
        const cohortSlug = isHviProgram
          ? cohortSlugFromPath(rest.join('/'))
          : null;
        if (cohortSlug) {
          const cohorts = await fetchSupabase(
            `program_cohorts?program_id=eq.${Number(program.id)}&slug=eq.${encodeURIComponent(cohortSlug)}&published=eq.true&select=title,summary,content&limit=1`,
            supabaseUrl,
            anonKey
          );
          if (!cohorts) return temporarilyUnavailable();
          const cohort = cohorts?.[0];
          if (cohort) {
            const title = String(cohort.title);
            const description = String(cohort.summary);
            const content = normalizeHviContent(cohort.content);
            const recaps = [
              [content.firstLink, content.firstLinkLabel || content.firstTitle || 'Read the first recap'],
              [content.laterLink, content.laterLinkLabel || content.laterTitle || 'Read the second recap'],
            ].filter(([href]) => href);
            meta = {
              title: `${title} | STEM Girls Connect`,
              description: content.subtitle || description,
              body: page(
                h1(title) + p(description) +
                `<p class="mb-4">${link(programPath, HVI_STEM_LINK_LABEL)}</p>` +
                (recaps.length ? h2('Cohort recaps') + ul(recaps.map(([href, label]) => link(href, label))) : '')
              ),
            };
          }
        } else if (program && program.page_template === 'girlhood' && isGirlhoodSubPath(rest.join('/'))) {
          const subpath = rest.join('/') as typeof GIRLHOOD_SUBPATHS[number];
          const [title, description] = subpath
            ? GIRLHOOD_PAGE_COPY[subpath]
            : [String(program.title), GIRLHOOD_DESCRIPTION.en];
          const navigation = GIRLHOOD_SUBPATHS.filter((item) => item !== subpath).map((item) =>
            item ? link(`${programPath}/${item}`, GIRLHOOD_PAGE_COPY[item][0]) : link(programPath, 'Campaign home')
          );
          meta = {
            title: `${title} | ${subpath ? girlhoodCopy.en.title : 'STEM Girls Connect'}`,
            description,
            image: GIRLHOOD_SHARE_IMAGE,
            imageAlt: `${girlhoodCopy.en.title}, 11 October, International Day of the Girl`,
            body: page(h1(title) + p(description) + ul(navigation)),
          };
        } else if (program && rest.length === 0) {
          const title = String(program.title);
          const description = program.short_description
            ? String(program.short_description)
            : `Learn about ${title}, a STEM Girls Connect program.`;
          const overview = typeof program.overview === 'string' ? program.overview.trim() : '';
          let body = h1(title) + p(description);
          if (isHviProgram) {
            const cohorts = await fetchSupabase(
              `program_cohorts?program_id=eq.${Number(program.id)}&published=eq.true&select=slug,title&order=display_order.asc`,
              supabaseUrl,
              anonKey
            );
            body += h2('How the program works') + p(overview || programmeOverview);
            if (cohorts?.length) {
              body += h2('Past Cohorts') + ul(cohorts.map((cohort) =>
                link(`${programPath}/cohorts/${encodeURIComponent(String(cohort.slug))}`, String(cohort.title))
              ));
            }
          } else if (overview) body += overview.split(/\n{2,}/).map(p).join('');
          meta = {
            title: `${title} | STEM Girls Connect`,
            description,
            image: program.cover_image_url ? String(program.cover_image_url) : undefined,
            imageAlt: title,
            body: page(body),
          };
        }
      }
    } else if (path.startsWith('/blog/')) {
      const slug = safeDecode(path.slice('/blog/'.length));
      if (slug) {
        const rows = await fetchSupabase(
          `posts?slug=eq.${encodeURIComponent(slug)}&published=eq.true&select=title,body,image_url&limit=1`,
          supabaseUrl,
          anonKey
        );
        if (!rows) return temporarilyUnavailable();
        const post = rows?.[0];

        if (post) {
          const title = String(post.title);
          const body = String(post.body);
          meta = {
            title: `${title} | STEM Girls Connect`,
            description: excerpt(body),
            image: post.image_url ? String(post.image_url) : undefined,
            imageAlt: title,
            body: page(
              h1(title) +
                body
                  .split(/\n{2,}/)
                  .map((para) => p(stripMarkdown(para)))
                  .filter((para) => para !== p(''))
                  .join('') +
                (isHviStemPost(title, slug)
                  ? `<p class="mb-4">Learn more about the ${link(HVI_STEM_PATH, HVI_STEM_LINK_LABEL)}.</p>`
                  : '')
            ),
          };
        }
      }
    }
  }

  if (!meta) {
    meta = NOT_FOUND_META;
    // Only genuinely unknown routes 404. A recognized static route always
    // has an entry above, so this only fires for bad paths and missing
    // blog slugs — real soft-404 protection for crawlers.
    status = 404;
  }

  const finalHtml = injectMeta(html, meta, canonicalUrl);

  return new Response(finalHtml, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
