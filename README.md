# Adscendo site

Site of Adscendo, the custom AI agents company of Jean Menezes: the home page plus three case studies (Tom, Prospector, Sidemed). English at `/`, Portuguese at `/pt`. Static HTML, no framework.

Split from `adscendo-prospector` on 2026-10-29.

## Run locally

```bash
node src/serve.mjs
```

Open http://localhost:4173. Same URL rules as production (`vercel.json`): clean URLs, no trailing slash, so `/work/sidemed/` and `/work/sidemed/index.html` redirect to `/work/sidemed`.

## Edit copy or add a project

All text, in both languages, lives in `src/content.mjs`. The HTML is generated from it:

```bash
node src/build.mjs
```

Commit the generated HTML together with the content change. The deploy serves the files as they are, with no build step.

To add a project: add an entry to `projects` in `src/content.mjs`, put its screenshots in `assets/work/<slug>/` (`.webp`, 16:10 for desktop, 780×1688 for phone; a `.pt.webp` twin plus `coverPt`/`coverPhonePt` gives the Portuguese pages their own screenshots), and run the build.

## Structure

```
index.html, work/<slug>/index.html         English pages (generated)
pt/index.html, pt/work/<slug>/index.html   Portuguese pages (generated)
ai/, pt/ia/                                AI optimization page: new website + GEO, prices, free AI check (generated from `aiPage` in src/content.mjs; linked from the home SEO section)
websites/, apps/, pt/sites/, pt/apps/     Service pages: what's included, how we work, work, prices, questions (generated from `servicePages` in src/content.mjs; linked from the footer and the AI implementation page)
ai-agent-for-orders/, pt/agente-de-ia-para-pedidos/   The order agent, step by step with sample data (generated from `aiGuides.orders`; linked from the home, the AI guides and AI implementation)
partners/, pt/parceiros/                   AI partner program: 15% per closed contract (AI first; websites and apps count too), sign-up form to /api/lead (generated from `partnerPage` in src/content.mjs; linked in the footer only)
privacy/, pt/privacidade/                  Privacy policy (generated from `privacy` in src/content.mjs; linked in the footer and on Google's sign-in screen)
src/content.mjs                            All copy, EN and PT
src/build.mjs                              Page templates and generator
brand/                                     Visual identity v2: guide (html, pdf) and kit (logo, social, stationery), written by `node brand/build.mjs`; `v1/` is the previous one. Not deployed
src/serve.mjs                              Local server with the production URL rules
assets/site.css, assets/site.js            Shared styles and script
assets/home.css, assets/home.js            The home only: city hero layout, areas and their example screens, method, work tiles
assets/implementation.css, assets/implementation.js   The AI implementation page only: the map of one process (today and with AI) and the steps
assets/city.js                             The home hero: plays the city film, which follows light and dark, and blinks its windows at night (no library)
assets/city/                               The city film: day and night loops, dusk and dawn between them, and a still of day and night (-tall for phones)
assets/demo/                               Video of the Prospector demo (the old home hero; no page uses it now)
assets/demo.js                             The live Prospector demo the video is filmed from (sample data only; pages don't load it)
src/record-demo.mjs                        Films assets/demo.js into assets/demo/ (see below)
assets/book.js                             Booking form on the home, the AI implementation page and the cases page: day, time, name, email. Books on Jean's calendar (/api/meeting) and emails the summary (/api/lead)
api/lead.mjs                               Vercel function: emails the booking's summary to Jean through Resend
api/meeting.mjs                            Vercel function: free times on Jean's Google Calendar, and booking a call
assets/work/                               Project screenshots (.webp)
favicon.svg
vercel.json                                Clean URLs, section rewrites (written by the build), screenshot cache, basic headers
PRODUCT.md, DESIGN.md                      Audience and visual system
```

## The city film

São Paulo, from "Day to night cycle in city" by Matheus De Moraes Gugelmim ([Pexels video 14549980](https://www.pexels.com/video/14549980/)), under the Pexels licence: free for commercial use, credit not required. The camera never moves, so one shot gives four clips that join: `day` and `night` (loops), `dusk` (day to night) and `dawn` (`dusk` backwards), each as .webm and .mp4, wide and `-tall`. The colors were graded so the page's text reads over the sky. `assets/city.js` knows where the windows are in this shot; a new film needs a new list. With reduced motion or data saving, only the stills load.

The Prospector tile plays `assets/work/prospector/demo{,.pt}`, 8.6 seconds cut from `assets/demo/*-wide.mp4`. The share images are `assets/og/home.jpg` and `home.pt.jpg`.

## Configuration

- `CONFIG` at the top of `assets/site.js`: `formEndpoint` (`/api/lead`) is where the booking form posts its summary. `api/lead.mjs` emails it through [Resend](https://resend.com), with the visitor's email as Reply-To. It needs `RESEND_API_KEY` in the Vercel project's environment variables (Production and Preview), then a redeploy; optional `LEAD_TO` (inbox, default `jean@adscendo.pro`) and `LEAD_FROM` (default `site@adscendo.pro`; the sender must be on adscendo.pro, the domain verified in Resend, whose DNS records live in Vercel DNS). Locally, `node src/serve.mjs` runs the function with the variables in `.env.local` (`npx vercel env pull .env.local`); without a key the lead is only printed in the terminal. If sending fails, the form points to WhatsApp, and Vercel's function logs keep the lead's text. `whatsapp` (digits only; empty = hidden), `email`.
- `meetingEndpoint` (`/api/meeting`): the form offers a 15-minute video call, on free times from Jean's Google Calendar (Monday to Friday, 8:00 to 18:00 São Paulo time, at least 3 hours ahead, next 7 working days with a free time, without national holidays; constants at the top of `api/meeting.mjs`). The visitor picks a day, then a time, shown in their own time zone. Booking creates the event with a Google Meet link and the visitor as guest (Google emails the invite), and also sends the summary through `/api/lead`. One upcoming call per email, and at most 10 upcoming calls from the site. Setup: a Google Cloud project with the Calendar API enabled, an OAuth consent screen published as "In production" (in "Testing" the token expires after 7 days), and an OAuth client of type "Desktop app"; `node src/google-auth.mjs` with its `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` prints `GOOGLE_REFRESH_TOKEN`. Set the three on Vercel, for Production and Preview (bookings made on a preview are real). If the calendar can't be reached, the form still shows days and times and emails the one picked as a request. Optional `GOOGLE_CALENDARS` (comma-separated, default `primary`) lists the calendars checked for conflicts; the call goes on the first. Without the variables the chat doesn't offer a call.
- `sections` in `src/content.mjs`: the clean address of each home section (`/services`, `/portfolio`, `/how-we-work`, `/about`, `/contact`, and `/pt/servicos`… in Portuguese). Every link to a section uses it; the build writes the matching rewrites into `vercel.json`, so the home page is served there, and `site.js` scrolls to the section. Old `/#process`-style links still work and switch to the clean address.
- With `?site=1` (how the website, app and cost pages link to it) the same form tells Jean the person came from the website pages.
- `quote` in `src/content.mjs`: the websites' price tiers (regular price and discount %): `new`, `redo`, `complex`, with their names in `quoteText`. The booking form's wording is in `booking`, EN and PT.
- `founderPhoto` in `src/content.mjs`: path to Jean's photo (e.g. `/assets/jean.webp`). Empty = the cloud mark.
- `SITE` at the top of `src/build.mjs`: the public origin (e.g. `https://adscendo.pro`). Once set and rebuilt, every page gets canonical and `hreflang` links between the English and Portuguese versions, `og:url` and `og:image`, and the build writes `sitemap.xml` (and points `robots.txt` at it). `robots.txt` and `llms.txt` are generated either way.
- `seoTitle` on each project in `src/content.mjs`: the story page's `<title>` (keep it under 60 characters). Without it the title is name, tagline and "| Adscendo".
- Share images: `assets/og/<slug>/<cover>.jpg`, a 1200px JPEG twin of each cover, used for `og:image` (the `.webp` cover is the fallback). After changing a cover, remake it: `sips -s format jpeg -s formatOptions 82 -Z 1200 assets/work/<slug>/<cover>.webp --out assets/og/<slug>/<cover>.jpg`.

## Deploy (Vercel)

Static project, no build. On Vercel: Framework Preset "Other", Build Command empty, Output Directory `.`.

```bash
npx vercel --prod
```
