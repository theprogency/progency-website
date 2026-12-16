# The Progency — website

Single-page site for The Progency, a creative and IT agency.
Everything is self-contained: one HTML file plus local image assets.
No build step, no dependencies, no framework.

## Run it

The site uses real paths, so it needs a server — opening the file directly
will not route correctly.

```bash
node build.mjs
cd public && python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Hosted on Cloudflare Workers as static assets. There is no build step —
the site is one HTML file plus images.

```bash
npm install -g wrangler   # once
wrangler login            # once
wrangler deploy
```

Useful afterwards:

```bash
wrangler dev          # local preview
wrangler tail         # live logs
wrangler versions list
wrangler rollback     # revert to the previous version
```

Config lives in `wrangler.jsonc`. To serve a styled 404 for unmatched
URLs, add `public/404.html` and uncomment `not_found_handling` there.

## Layout

```
src/app.html               THE SOURCE. One document holding every page.
build.mjs                  generates public/ from it
public/                    GENERATED — do not edit by hand
  index.html               /
  services/index.html      /services/
  services/creative/...    /services/creative/
  work/ graphics/ about/ contact/ ...
  404.html  robots.txt  sitemap.xml  llms.txt
  assets/                  images (not generated)
wrangler.jsonc             Cloudflare Workers config
progency-form-backend.gs   Google Apps Script for the project-brief form
```

Edit `src/app.html`, then run `node build.mjs`. Everything in `public/` is
overwritten except `assets/`.

Only `public/` is uploaded when deploying. Everything outside it — the source,
this README, the Apps Script backend — stays off the web.

## Why there is a build step

The site used to be one file with hash routing (`#/work`). Hash fragments are
never sent to a server, so all ten pages shared one URL, one `<title>`, one
meta description and ten `<h1>` elements. Search engines saw a single page.

`build.mjs` emits a real HTML file per route, each with its own title,
description, canonical URL, Open Graph and Twitter tags and JSON-LD, and with
its own section already marked active so the right content is in the HTML
before any JavaScript runs. Navigation between pages still happens client-side
via the History API, so it stays as fast as it was.

Page metadata lives in the `PAGES` array at the top of `build.mjs`. The live
origin is the `SITE` constant in the same file — change it there and
canonicals, the sitemap and social tags all follow.

## Pages

Routing is hash-based and handled in `index.html`:

| Route | Page |
|---|---|
| `/` | Home |
| `/services` | Services overview |
| `/services/creative` | Creative services |
| `/services/it` | IT services |
| `/work` | Work overview |
| `/work/creative` | Video and motion work |
| `/work/it` | Software projects |
| `/graphics` | Graphics gallery |
| `/about` | About |
| `/contact` | Contact and project brief |

## Editing content

The data lives in arrays near the top of the `<script>` block in
`public/index.html`:

- `STATS` — the counters on the home page (**placeholder figures — see below**)
- `VIDEOS` — video work, grouped by `edit`, `motion` and `short`
- `IT_PROJECTS` — software projects
- `GRAPHICS` — gallery images
- `MAIL` — the contact address

Each entry is a plain object, so adding work means adding one line.

## Project-brief form

The form posts to a Google Apps Script web app, which writes a row to a
Google Sheet and sends a Discord notification and an email.

1. Create a Google Sheet and copy its ID from the URL.
2. Open `progency-form-backend.gs` in the Apps Script editor and fill in
   `SHEET_ID` and `DISCORD_WEBHOOK`.
3. Deploy it as a Web App, with access set to "Anyone".
4. Copy the `/exec` URL into `FORM_ENDPOINT` in `public/index.html`.

Keep real webhook URLs and keys out of this repo — they belong in the
Apps Script project only. The placeholders here are intentional.

## Unverified figures

The home page shows "50+ clients", "120+ projects" and a 4.8/5 rating from 634
reviews. These are placeholders, not measured numbers. They are deliberately
**excluded from the structured data** in `build.mjs` — publishing an invented
`AggregateRating` misleads visitors and breaches search-engine guidelines.
Replace them with real figures or remove them.

## Theming

Colours are CSS custom properties on `:root`, with a light-mode override
on `[data-theme="light"]`. The accent is `#3D5AFE`; dark mode sits on
true black for OLED screens.
