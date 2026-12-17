---
title: SEO, AEO and GEO: what changed and what to do about it
description: Search is now three audiences — search engines, answer boxes and AI assistants. What each one rewards, where they overlap, and a practical order to work in.
date: 2026-11-29
category: IT
keyword: SEO AEO GEO
read: 9
---

**Short answer:** SEO gets you ranked, AEO gets you quoted in an answer box, GEO gets you cited by an AI assistant. They overlap more than they differ — clear structure, direct answers, real expertise and clean technical markup serve all three. The main change is that being the tenth-best page on a topic is now worth much less than it used to be.

## What the three actually mean

**SEO — Search Engine Optimisation.** Being ranked in a list of links. Driven by
relevance, authority, technical health and user behaviour.

**AEO — Answer Engine Optimisation.** Being the source a direct answer is drawn
from: featured snippets, "People also ask", voice assistants. Driven by
answering a specific question cleanly and early.

**GEO — Generative Engine Optimisation.** Being cited or summarised by an AI
assistant answering a question. Driven by being clearly written, factually
checkable, well-structured and reasonably well-known.

They are not three strategies. They are three audiences for mostly the same
work.

## What all three reward

### Answer the question in the first paragraph

The single highest-leverage change. Open with a direct, self-contained answer,
then expand.

This is uncomfortable for people trained to build up to a conclusion, and it is
the difference between being quoted and being skipped. An answer engine will not
read three paragraphs of context to find your point, and neither will most
readers.

### Structure that can be parsed

- One `h1` per page, describing the page
- `h2` headings written as the questions people actually ask
- Short paragraphs, lists where the content is a list, tables where it is tabular
- No key information trapped only in images

A page where the structure matches the meaning is easier for every consumer —
human, crawler, model.

### Specificity

Vague content is unciteable. "Improves efficiency significantly" gives an
assistant nothing to quote. "Reduced the first-cut time from two days to six
hours" does.

Numbers, named constraints, specific trade-offs and concrete examples are what
make a page worth referencing. This is also, not coincidentally, what makes it
worth reading.

### Genuine expertise, visibly

Who wrote this, and why should anyone believe them? Author attribution,
demonstrated first-hand experience, specific detail that could only come from
doing the work. Content that reads as assembled from other pages ranks poorly
and gets cited less, because it adds nothing to the pool.

## Technical foundations that still matter

| Item | Why |
|---|---|
| One indexable URL per topic | Client-side routing that puts ten pages on one URL means nine invisible pages |
| Unique title and meta description | The title is the strongest on-page signal you control |
| Canonical tags | Stops duplicates competing with each other |
| Structured data | Lets a machine read what the page is, rather than guess |
| XML sitemap | Tells crawlers what exists |
| `robots.txt` | Tells them what to skip |
| `llms.txt` | An emerging convention: a plain summary of your site for AI crawlers |
| Core Web Vitals | A real if modest ranking factor, and a real conversion factor |

Structured data deserves a specific note. `Organization`, `WebSite`,
`BreadcrumbList` and `Article` are the baseline. `FAQPage` markup on genuine
question-and-answer content is the most direct way to be eligible for answer
features.

One rule, absolutely: **never mark up ratings, reviews or counts you cannot
substantiate.** Fabricated `AggregateRating` is both a guidelines violation and
a lie to customers. If the numbers are not real, leave the markup out.

## What is specific to each

**AEO specifically wants:** question-shaped headings, a 40–60 word direct answer
immediately beneath each, FAQ sections marked up as such, and definitions
written as definitions.

**GEO specifically wants:** content that stands alone when excerpted. Assume a
single section may be lifted out of context. Avoid pronouns referring back
several paragraphs; restate the subject. Make each section a complete thought.

**SEO specifically wants:** internal linking that shows which pages are
important, topical depth across a cluster rather than one thin page per keyword,
and external signals you mostly earn rather than build.

## A sensible order of work

1. **Fix the technical foundation.** Indexable URLs, titles, canonicals,
   sitemap, structured data. Without this, content work is wasted.
2. **Rewrite your most important existing pages** to answer their question in
   the first paragraph.
3. **Build depth on one topic** rather than breadth across ten. A cluster of
   genuinely useful pages on one subject beats scattered coverage.
4. **Add FAQ sections** where real questions exist, and mark them up.
5. **Then measure**, and keep going on whatever moved.

## What not to do

- **Keyword stuffing.** It has not worked for a decade and now reads as spam to
  both readers and models.
- **Publishing volume for its own sake.** Fifty thin AI-written pages are worse
  than five good ones — they dilute your site and invite a quality judgement
  across the whole domain.
- **Writing a location page for every city you can name.** Local pages work when
  you have something genuinely local to say. Otherwise they are doorway pages,
  which is an explicit violation.
- **Inventing credentials, clients or statistics.** Beyond being dishonest, it
  is now unusually easy to check.

## FAQ

### Is SEO still worth doing if AI assistants answer questions directly?

Yes, and the two reinforce each other. Assistants draw heavily on pages that already rank well and are clearly structured, so the work that earns rankings also earns citations. What has genuinely changed is the value of mediocre content — a page that was tenth-best and picked up residual traffic now gets far less, because an assistant summarises the top few sources instead.

### What is llms.txt?

A plain-text file at your site root giving a concise, structured summary of what your site is and what its key pages cover, intended for AI crawlers. It is a convention rather than a standard and no major provider guarantees to use it. It costs almost nothing to publish, which is the argument for it.

### How long does SEO take to show results?

For a new site, typically three to six months before meaningful movement, longer in competitive areas. Technical fixes can show within weeks because they remove barriers rather than build authority. Anyone promising rankings in thirty days is selling something else.

### Does AI-written content get penalised?

Not for being AI-written as such — search guidelines target low-quality, unhelpful content regardless of how it was produced. In practice most purely AI-generated content is generic and unsourced, which is penalised. AI used as a drafting aid, with real expertise, specific detail and human editing, is not the same thing.

### How do I get cited by AI assistants?

Be clearly written, specific, well-structured and verifiable. Make each section stand alone when excerpted. Publish structured data. Be the kind of source that states things plainly enough to quote — vague, hedged, keyword-padded writing is unusable to an assistant even when it ranks.

---

We do this work on our own site before we do it on anyone else's. [Ask us what your site is missing](/contact/).
