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

import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync, readdirSync } from 'node:fs';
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
    title: 'Creative Work — Video and Motion Portfolio | The Progency',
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
    path: '/blog',
    title: 'Blog — Video, Design, Web and Automation | The Progency',
    desc: 'Practical writing on video editing, motion design, web development, AI automation and growth — from the people doing the work.',
    h: 'Blog'
  },
  {
    path: '/blog/creative',
    title: 'Creative Writing — Video, Motion and Graphics | The Progency',
    desc: 'Writing on video editing, motion design, short-form video, thumbnails and brand design systems — from the people cutting the work.',
    h: 'Creative writing',
    category: 'Creative'
  },
  {
    path: '/blog/it',
    title: 'IT Writing — Web, AI, Automation and Growth | The Progency',
    desc: 'Writing on web development, custom software, AI automation, data, SEO and lead generation — what to build, what to buy, what to skip.',
    h: 'IT writing',
    category: 'IT'
  },
  {
    path: '/about',
    title: 'About The Progency — How We Work',
    desc: 'One team covering creative and IT, so nothing falls through the handover gap. How we work, what we use and what we say no to.',
    h: 'About us'
  },
  {
    path: '/careers',
    title: 'Careers — Work With The Progency',
    desc: 'We are not hiring right now. Leave your details — field, experience and the kind of role you want — and we will get in touch when something suitable opens up.',
    h: 'Careers'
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

/* ---- posts ----------------------------------------------------------------
   One markdown file per post in src/posts/, with a frontmatter block.
   A trailing "## FAQ" section, written as h3 questions each followed by an
   answer, is lifted out into FAQPage structured data as well as rendered —
   that is what gets a page quoted by an answer engine rather than just
   ranked by a search engine.
   -------------------------------------------------------------------------- */

const POST_DIR = 'src/posts';

function frontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split('\n')) {
    const k = line.match(/^([a-zA-Z_][\w-]*):\s*(.*)$/);
    if (!k) continue;
    let v = k[2].trim();
    if (v === 'true') v = true;
    else if (v === 'false') v = false;
    else if (/^\d+$/.test(v)) v = Number(v);
    else v = v.replace(/^["']|["']$/g, '');
    data[k[1]] = v;
  }
  return { data, body: raw.slice(m[0].length) };
}

/* a small markdown subset — enough for an article, and no dependency */
function mdInline(t) {
  return esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) =>
      /^https?:/.test(href)
        ? `<a href="${href}" target="_blank" rel="noopener">${text}</a>`
        : `<a href="${href}" data-link>${text}</a>`);
}

function md(body) {
  const lines = body.split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) { i++; continue; }

    if (line.startsWith('```')) {                       /* fenced code */
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]);
      i++;
      out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>');
      continue;
    }

    const h = line.match(/^(#{2,4})\s+(.*)$/);          /* headings */
    if (h) {
      const lvl = h[1].length;
      out.push(`<h${lvl}>${mdInline(h[2])}</h${lvl}>`);
      i++;
      continue;
    }

    if (/^(---|\*\*\*)\s*$/.test(line)) { out.push('<hr>'); i++; continue; }

    if (/^>\s?/.test(line)) {                           /* blockquote */
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push('<blockquote><p>' + mdInline(buf.join(' ')) + '</p></blockquote>');
      continue;
    }

    if (/^\d+\.\s/.test(line) || /^[-*]\s/.test(line)) { /* lists, incl. wrapped items */
      const ordered = /^\d+\.\s/.test(line);
      const open = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      const items = [];
      while (i < lines.length && (open.test(lines[i]) || (items.length && /^\s{2,}\S/.test(lines[i])))) {
        if (open.test(lines[i])) items.push(lines[i].replace(open, ''));
        else items[items.length - 1] += ' ' + lines[i].trim();
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>` + items.map(t => `<li>${mdInline(t)}</li>`).join('') + `</${tag}>`);
      continue;
    }

    const buf = [];                                      /* paragraph */
    while (i < lines.length && lines[i].trim() &&
           !/^(#{2,4}\s|>|```|---\s*$|\d+\.\s|[-*]\s)/.test(lines[i])) buf.push(lines[i++]);
    out.push('<p>' + mdInline(buf.join(' ')) + '</p>');
  }
  return out.join('\n');
}

/* pull the trailing FAQ out of the body so it can also become schema */
function splitFaq(body) {
  const at = body.search(/^##\s+(FAQ|Frequently asked questions)\s*$/im);
  if (at < 0) return { body, faq: [] };
  const tail = body.slice(at).split('\n').slice(1).join('\n');
  const faq = [];
  const parts = tail.split(/^###\s+/m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf('\n');
    const q = (nl < 0 ? part : part.slice(0, nl)).trim();
    const a = (nl < 0 ? '' : part.slice(nl + 1)).trim();
    if (q && a) faq.push({ q, a });
  }
  return { body: body.slice(0, at), faq };
}

function loadPosts() {
  if (!existsSync(POST_DIR)) return [];
  return readdirSync(POST_DIR)
    .filter(f => f.endsWith('.md'))
    .map(file => {
      const slug = file.replace(/\.md$/, '');
      const { data, body: raw } = frontmatter(readFileSync(join(POST_DIR, file), 'utf8'));
      const { body, faq } = splitFaq(raw);
      const words = raw.split(/\s+/).filter(Boolean).length;
      return {
        slug,
        title: data.title || slug,
        desc: data.description || '',
        category: data.category || 'Writing',
        keyword: data.keyword || '',
        date: data.date || TODAY,
        updated: data.updated || data.date || TODAY,
        read: data.read || Math.max(2, Math.round(words / 220)),
        img: data.image || '',
        seotitle: data.seotitle || '',
        draft: data.draft === true,
        html: md(body),
        faq,
        faqHtml: faq.length
          ? '<h2>Frequently asked questions</h2>' +
            faq.map(f => `<h3>${esc(f.q)}</h3>\n${md(f.a)}`).join('\n')
          : ''
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

const POSTS = loadPosts();
for (const p of POSTS) {
  if (p.slug === 'creative' || p.slug === 'it') {
    throw new Error(`post slug "${p.slug}" collides with the category page /blog/${p.slug}/`);
  }
}
const LIVE_POSTS = POSTS.filter(p => !p.draft);

/* listing data only — bodies stay on their own pages so every page stays small */
const POST_LIST = POSTS.map(p => ({
  slug: p.slug, title: p.title, desc: p.desc, category: p.category,
  date: p.date, read: p.read, img: p.img, draft: p.draft
}));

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
        name: match ? match.h : (page.post && i === parts.length - 1
          ? page.post.title : seg.replace(/-/g, ' ')),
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

  if (page.path.indexOf('/blog') === 0 && !page.post) {
    const listed = page.category
      ? LIVE_POSTS.filter(p => p.category === page.category)
      : LIVE_POSTS;
    graph.push({
      '@type': 'Blog',
      '@id': url(page.path) + '#blog',
      url: url(page.path),
      name: page.category ? 'The Progency Blog — ' + page.category : 'The Progency Blog',
      description: page.desc,
      publisher: { '@id': SITE + '#org' },
      blogPost: listed.map(p => ({
        '@type': 'BlogPosting',
        '@id': url('/blog/' + p.slug) + '#article',
        headline: p.title,
        url: url('/blog/' + p.slug),
        datePublished: p.date,
        description: p.desc
      }))
    });
  }

  if (page.post) {
    const p = page.post;
    graph.push({
      '@type': 'BlogPosting',
      '@id': url(page.path) + '#article',
      headline: p.title,
      name: p.title,
      description: p.desc,
      url: url(page.path),
      datePublished: p.date,
      dateModified: p.updated,
      wordCount: p.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
      articleSection: p.category,
      inLanguage: 'en-IN',
      author: { '@id': SITE + '#org' },
      publisher: { '@id': SITE + '#org' },
      isPartOf: { '@id': url('/blog') + '#blog' },
      mainEntityOfPage: { '@id': url(page.path) + '#page' },
      ...(p.keyword ? { keywords: p.keyword } : {})
    });
    if (p.faq.length) {
      graph.push({
        '@type': 'FAQPage',
        '@id': url(page.path) + '#faq',
        mainEntity: p.faq.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/[*`[\]]|\(.*?\)/g, '').trim() }
        }))
      });
    }
  }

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
  const p = page.post;
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.desc)}">`,
    p && p.draft ? `<meta name="robots" content="noindex,nofollow">` : '',
    `<link rel="canonical" href="${u}">`,
    ...(p ? [
      `<meta property="article:published_time" content="${p.date}">`,
      `<meta property="article:modified_time" content="${p.updated}">`,
      `<meta property="article:section" content="${esc(p.category)}">`
    ] : []),
    `<meta property="og:type" content="${p ? 'article' : 'website'}">`,
    `<meta property="og:site_name" content="${esc(NAME)}">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.desc)}">`,
    `<meta property="og:url" content="${u}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(page.title)}">`,
    `<meta name="twitter:description" content="${esc(page.desc)}">`,
    `<script type="application/ld+json">${schema(page)}</script>`
  ].filter(Boolean).join('\n');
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
  out = out.replace(/var POSTS = \[\];/,
    'var POSTS = ' + JSON.stringify(POST_LIST) + ';');
  if (page.category) {
    const bodies = {};
    for (const p of POSTS) {
      if (p.category === page.category) bodies[p.slug] = p.html + p.faqHtml;
    }
    out = out.replace(/var POST_BODIES = \{\};/,
      'var POST_BODIES = ' + JSON.stringify(bodies) + ';');
  }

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

/* ---- one page per post ----------------------------------------------------
   Each is a complete document: the article is in the HTML, so it is readable
   without JavaScript and quotable by a crawler. Client-side navigation fetches
   this same file and lifts #post-shell out of it.
   -------------------------------------------------------------------------- */
const shellRe = /<!--POST_SHELL_START-->[\s\S]*?<!--POST_SHELL_END-->/;

function shell(p) {
  const when = new Date(p.date + 'T00:00:00')
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return `<!--POST_SHELL_START-->
    <div class="phero wrap">
      <a class="crumb" href="/blog/" data-link><svg><use href="#arr-l"/></svg> All writing</a>
      <div class="post-head">
        <span class="eyebrow" id="post-cat"><span class="dot"></span> ${esc(p.category)}</span>
        <h1 id="post-title">${esc(p.title)}</h1>
        <p class="lead" id="post-desc">${esc(p.desc)}</p>
        <div class="post-meta" id="post-meta"><span>${esc(when)}</span><span class="sep">/</span><span>${p.read} min read</span></div>
      </div>
    </div>
    <div class="sec-tight wrap" style="padding-top:clamp(10px,1.6vw,20px)">
      <article class="prose rv" id="post-body">
${p.html}
${p.faqHtml}
      </article>
    </div>
    <div class="sec-tight wrap">
      <div class="cta glass spot rv">
        <h2>Want this done for you?</h2>
        <p class="lead">We build the things we write about. Send over what you need.</p>
        <div class="btns"><a class="btn btn-primary" href="/contact/" data-link>Start a project <svg class="arr" width="16" height="16"><use href="#arr"/></svg></a></div>
      </div>
    </div>
    <div class="sec-tight wrap" id="post-more-wrap" hidden>
      <div class="sec-head rv"><div class="t"><span class="eyebrow">More</span><h2>Keep <em>reading</em></h2></div></div>
      <div class="work" id="post-more"></div>
    </div>
    <!--POST_SHELL_END-->`;
}

/* a post deleted from src/posts/ must stop being served, or it lingers in
   public/ and stays indexable long after it was removed */
if (existsSync('public/blog')) {
  const keep = new Set([
    ...POSTS.map(p => p.slug),
    /* the category pages live under /blog/ too and are not posts */
    ...PAGES.filter(p => p.path.startsWith('/blog/')).map(p => p.path.slice('/blog/'.length))
  ]);
  for (const name of readdirSync('public/blog', { withFileTypes: true })) {
    if (name.isDirectory() && !keep.has(name.name)) {
      rmSync(join('public/blog', name.name), { recursive: true, force: true });
      console.log('removed stale post: ' + name.name);
    }
  }
}

for (const post of POSTS) {
  const page = {
    path: '/blog/' + post.slug,
    /* search results cut the title around 60 characters, so the brand suffix
       is only worth the space on a title short enough to carry it */
    title: post.seotitle || (post.title.length <= 48 ? post.title + ' | ' + NAME : post.title),
    desc: post.desc,
    h: post.title,
    post
  };
  let out = src;
  out = out.replace(/<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/, head(page));
  out = out.replace(/var TITLES = \{[\s\S]*?\n\};/,
    'var TITLES = ' + JSON.stringify(Object.fromEntries(PAGES.map(p => [p.path, p.title])), null, 2) + ';\n' +
    'var DESCS = ' + JSON.stringify(Object.fromEntries(PAGES.map(p => [p.path, p.desc])), null, 2) + ';\n' +
    'var SITE_URL = ' + JSON.stringify(SITE) + ';');
  out = out.replace(/var POSTS = \[\];/, 'var POSTS = ' + JSON.stringify(POST_LIST) + ';');
  out = out.replace(/<section class="page active"/g, '<section class="page"');
  out = out.replace('<section class="page" id="p-post"', '<section class="page active" id="p-post"');
  out = out.replace('<div id="post-shell">', `<div id="post-shell" data-slug="${post.slug}">`);
  out = out.replace(shellRe, shell(post));

  const file = join('public', 'blog', post.slug, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, out);
  built++;
}

/* ---- preview copy --------------------------------------------------------
   A preview host that serves only the entry document — the artifact viewer is
   one — cannot load an article's own page, so articles would not open there.
   This copy of the home page carries every article inline, which costs ~140KB
   and is why the real public/index.html does not do it: the live host serves
   each category page properly and only needs that category's articles.
   Not committed, and not deployed; see .gitignore.
   -------------------------------------------------------------------------- */
{
  const all = {};
  for (const p of POSTS) all[p.slug] = p.html + p.faqHtml;
  const preview = readFileSync('public/index.html', 'utf8')
    .replace(/var POST_BODIES = \{\};/, 'var POST_BODIES = ' + JSON.stringify(all) + ';')
    // the artifact viewer serves from a sub-path, and client-side navigation changes the document URL,
    // so asset URLs are anchored to the address the page was first loaded from
    .replace(/img:'\/assets\//g, "img:PV+'assets/")
    .replace('<head>', '<head>\n<script>var PV=location.href.split(/[?#]/)[0].replace(/[^\\/]*$/,"");</script>');
  mkdirSync('preview', { recursive: true });
  writeFileSync('preview/index.html', preview);
}

/* ---- 404 ---- */
const notFound = readFileSync('public/index.html', 'utf8')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found — The Progency</title>')
  .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">');
writeFileSync('public/404.html', notFound);

/* Files that are not generated — images, and the Google Search Console
   verification file, which must stay served at the site root — live in
   public/ and are simply left alone by this script. */

/* ---- robots.txt ---- */
writeFileSync('public/robots.txt', `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

/* ---- sitemap.xml ---- */
const entries = [
  ...PAGES.map(p => ({
    loc: url(p.path),
    mod: TODAY,
    freq: p.path === '/blog' ? 'weekly' : 'monthly',
    pri: p.path === '/' ? '1.0' : p.path.split('/').length > 2 ? '0.6' : '0.8'
  })),
  ...LIVE_POSTS.map(p => ({
    loc: url('/blog/' + p.slug), mod: p.updated, freq: 'yearly', pri: '0.7'
  }))
];
const urls = entries.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.mod}</lastmod>
    <changefreq>${e.freq}</changefreq>
    <priority>${e.pri}</priority>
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

## Articles
${LIVE_POSTS.map(p => `- [${p.title}](${url('/blog/' + p.slug)}) — ${p.category}, ${p.date}: ${p.desc}`).join('\n') || '- (none published yet)'}
`);

console.log(`built ${built} pages + preview/index.html (${POSTS.length} posts, ${POSTS.length - LIVE_POSTS.length} draft) + 404, robots.txt, sitemap.xml, llms.txt`);
