/* ---------------------------------------------------------------------------
   The Progency — static site build

   src/app.html is one document holding every page. This script emits one real
   HTML file per route into public/, each with its own title, description,
   canonical, social tags and structured data, and with its own section already
   marked active so the correct page is in the HTML before any JavaScript runs.

   That matters: with hash routing every page shared a single URL, a single
   title and ten <h1> elements, so search engines saw one page.

   Run:  node build.mjs
   The output is committed, so the host needs no build step.
   --------------------------------------------------------------------------- */

import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

/* The live origin. Canonicals, sitemap and social tags all derive from this. */
const SITE = 'https://theprogency.in';
const NAME = 'The Progency';
const TODAY = new Date().toISOString().slice(0, 10);

const PAGES = [
  {
    path: '/',
    title: 'The Progency — Creative and IT Agency in India',
    desc: 'A creative and IT agency in one team: video editing, motion design and graphics, plus websites, apps, AI and automation. Serving businesses across India.',
    h: 'Creative and IT, one team'
  },
  {
    path: '/services',
    title: 'Services — Video, Motion, Web, Apps and AI | The Progency',
    desc: 'Two sides of one studio. Creative: video editing, motion design, graphics and thumbnails. IT: web development, apps, AI solutions and automation.',
    h: 'What we do'
  },
  {
    path: '/services/creative',
    title: 'Creative Services — Video Editing and Motion Design | The Progency',
    desc: 'Video editing, motion design, short-form content, graphics and thumbnails for brands, founders and creators who need to look sharp everywhere.',
    h: 'Creative services'
  },
  {
    path: '/services/it',
    title: 'IT Services — Web, Apps, AI and Automation | The Progency',
    desc: 'Websites, web applications, AI solutions and business automation, built to be fast, maintainable and genuinely useful.',
    h: 'IT services'
  },
  {
    path: '/work',
    title: 'Our Work — Video, Motion and Software Projects | The Progency',
    desc: 'Selected work from both sides of the studio: edited video and motion design, alongside shipped web and software projects.',
    h: 'The work'
  },
  {
    path: '/work/creative',
    title: 'Creative Work — Video Editing and Motion Design Portfolio | The Progency',
    desc: 'Documentary edits, motion design, logo animation and short-form video. Watch the work rather than read about it.',
    h: 'Creative work'
  },
  {
    path: '/work/it',
    title: 'IT Work — Websites and Software Projects | The Progency',
    desc: 'Shipped software: websites, web applications and tools, with the stack and the problem each one solves.',
    h: 'IT work'
  },
  {
    path: '/graphics',
    title: 'Graphics and Thumbnails Portfolio | The Progency',
    desc: 'Thumbnails, social graphics and brand visuals designed to earn the click without misleading the viewer.',
    h: 'Graphics gallery'
  },
  {
    path: '/about',
    title: 'About The Progency — How We Work',
    desc: 'One team covering creative and IT, so nothing falls through the handover gap. How we work, what we use and what we say no to.',
    h: 'About us'
  },
  {
    path: '/contact',
    title: 'Start a Project — Contact The Progency',
    desc: 'Tell us what you need and we reply within one working day. WhatsApp, email or send a project brief.',
    h: 'Start a project'
  }
];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const url = p => SITE + (p === '/' ? '/' : p + '/');

/* ---- structured data ------------------------------------------------------
   Organization and WebSite go on every page so any single page can be
   understood on its own. Breadcrumbs reflect the real path.
   Deliberately absent: AggregateRating. The rating and review count shown on
   the site are placeholders and must not be published as structured data
   until they are real numbers from a real source.
   -------------------------------------------------------------------------- */
function schema(page) {
  const org = {
    '@type': 'ProfessionalService',
    '@id': SITE + '#org',
    name: NAME,
    url: SITE,
    email: 'helloprogency@gmail.com',
    telephone: '+91-80801-12336',
    description: 'A creative and IT agency: video editing, motion design and graphics, alongside web development, applications, AI and automation.',
    areaServed: { '@type': 'Country', name: 'India' },
    availableLanguage: ['en', 'hi'],
    sameAs: ['https://www.instagram.com/progency.in/'],
    knowsAbout: [
      'Video editing', 'Motion design', 'Graphic design',
      'Web development', 'Application development', 'AI automation'
    ]
  };

  const site = {
    '@type': 'WebSite',
    '@id': SITE + '#website',
    url: SITE,
    name: NAME,
    publisher: { '@id': SITE + '#org' }
  };

  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }];
  if (page.path !== '/') {
    const parts = page.path.split('/').filter(Boolean);
    let acc = '';
    parts.forEach((seg, i) => {
      acc += '/' + seg;
      const match = PAGES.find(p => p.path === acc);
      crumbs.push({
        '@type': 'ListItem',
        position: i + 2,
        name: match ? match.h : seg.replace(/-/g, ' '),
        item: SITE + acc + '/'
      });
    });
  }

  const graph = [org, site, {
    '@type': 'WebPage',
    '@id': url(page.path) + '#page',
    url: url(page.path),
    name: page.title,
    description: page.desc,
    isPartOf: { '@id': SITE + '#website' },
    about: { '@id': SITE + '#org' },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: crumbs }
  }];

  if (page.path.startsWith('/services')) {
    graph.push({
      '@type': 'Service',
      name: page.h,
      description: page.desc,
      provider: { '@id': SITE + '#org' },
      areaServed: { '@type': 'Country', name: 'India' },
      url: url(page.path)
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function head(page) {
  const u = url(page.path);
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.desc)}">`,
    `<link rel="canonical" href="${u}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(NAME)}">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.desc)}">`,
    `<meta property="og:url" content="${u}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(page.title)}">`,
    `<meta name="twitter:description" content="${esc(page.desc)}">`,
    `<script type="application/ld+json">${schema(page)}</script>`
  ].join('\n');
}

/* --------------------------------------------------------------------------- */

const src = readFileSync('src/app.html', 'utf8');

if (existsSync('public')) {
  for (const p of PAGES) {
    const dir = p.path === '/' ? 'public' : join('public', p.path);
    if (p.path !== '/' && existsSync(dir)) rmSync(join(dir, 'index.html'), { force: true });
  }
}
mkdirSync('public', { recursive: true });

let built = 0;
for (const page of PAGES) {
  let out = src;

  /* swap the single generic head block for this page's own */
  out = out.replace(
    /<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/,
    head(page)
  );

  /* the router reuses these when navigating client-side, so an in-page move
     updates the title, description and canonical exactly as a fresh load would */
  out = out.replace(/var TITLES = \{[\s\S]*?\n\};/,
    'var TITLES = ' + JSON.stringify(Object.fromEntries(PAGES.map(p => [p.path, p.title])), null, 2) + ';\n' +
    'var DESCS = ' + JSON.stringify(Object.fromEntries(PAGES.map(p => [p.path, p.desc])), null, 2) + ';\n' +
    'var SITE_URL = ' + JSON.stringify(SITE) + ';');

  /* mark this page active in the markup, so the right content is in the HTML
     before JavaScript runs and a crawler without JS still sees it */
  out = out.replace(/<section class="page active"/g, '<section class="page"');
  out = out.replace(
    new RegExp(`<section class="page"([^>]*data-page="${page.path.replace(/\//g, '\\/')}")`),
    '<section class="page active"$1'
  );

  const file = page.path === '/' ? 'public/index.html' : join('public', page.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, out);
  built++;
}

/* ---- 404 ---- */
const notFound = readFileSync('public/index.html', 'utf8')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found — The Progency</title>')
  .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">');
writeFileSync('public/404.html', notFound);

/* ---- robots.txt ---- */
writeFileSync('public/robots.txt', `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

/* ---- sitemap.xml ---- */
const urls = PAGES.map(p => `  <url>
    <loc>${url(p.path)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${p.path === '/' ? '1.0' : p.path.split('/').length > 2 ? '0.6' : '0.8'}</priority>
  </url>`).join('\n');
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);

/* ---- llms.txt: a plain summary for AI crawlers ---- */
writeFileSync('public/llms.txt', `# ${NAME}

> A creative and IT agency working as one team: video editing, motion design and
> graphics on one side; websites, applications, AI and automation on the other.

## What we do
- Creative: video editing, motion design, short-form video, graphics, thumbnails
- IT: web development, web applications, AI solutions, business automation

## Where
Remote, serving businesses across India.

## Contact
- Email: helloprogency@gmail.com
- WhatsApp: +91 80801 12336
- Instagram: https://www.instagram.com/progency.in/

## Pages
${PAGES.map(p => `- [${p.h}](${url(p.path)}): ${p.desc}`).join('\n')}
`);

console.log(`built ${built} pages + 404, robots.txt, sitemap.xml, llms.txt`);
