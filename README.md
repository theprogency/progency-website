# The Progency — website

Single-page site for The Progency, a creative and IT agency.
Everything is self-contained: one HTML file plus local image assets.
No build step, no dependencies, no framework.

## Run it

Open `public/index.html` in a browser, or serve the folder:

```bash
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
public/                    everything served to the web
  index.html               the entire site — markup, styles, scripts
  assets/                  project screenshots
  assets/v/                video posters
  assets/g/                graphics and thumbnails
wrangler.jsonc             Cloudflare Workers config
progency-form-backend.gs   Google Apps Script for the project-brief form
```

Only `public/` is uploaded when deploying. Everything outside it — this
README, the Apps Script backend — stays off the web.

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

- `STATS` — the counters on the home page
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

## Theming

Colours are CSS custom properties on `:root`, with a light-mode override
on `[data-theme="light"]`. The accent is `#3D5AFE`; dark mode sits on
true black for OLED screens.
