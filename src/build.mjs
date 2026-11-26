// Generates the static pages from src/content.mjs. No dependencies.
//   node src/build.mjs
// Output: index.html, work/<slug>/index.html, ai/index.html, privacy/index.html, and their twins under pt/
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { contact, ui, home, timeline, projects, founderPhoto, aiDemo, chat, quote, sections, privacy, aiPage, servicePages, consultoriaPage, workPage, costPage, partnerPage, aiGuides } from "./content.mjs";
// Public origin, e.g. "https://adscendo.pro". When set, pages get canonical, hreflang, og:url and
// og:image, and the build also writes sitemap.xml (robots.txt and llms.txt are written either way).
const SITE = "https://adscendo.pro";
// Google Analytics 4 measurement ID ("G-…"). Empty = no Google Analytics. Vercel Web Analytics and Speed
// Insights load either way (they need Analytics and Speed Insights turned on in the Vercel project).
const GA_ID = "G-9G2FPBFF2S";
// Google Analytics' cookies stay off in the EEA, UK and Switzerland (it sends cookieless pings there);
// ads storage is off everywhere, since the site runs no ads.
const NO_COOKIES = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH".split(" ");
// Meta Pixel ID, for the pages that receive Meta (Facebook, Instagram) ads traffic only: those whose copy
// says `pixel: true` (today the Portuguese AI consulting page). It counts PageView, and Contact when a
// WhatsApp link is tapped. Empty = no pixel.
const META_PIXEL = "906744972526359";
// Meta domain verification for adscendo.pro, on the home page only (Meta reads it at the root).
const META_DOMAIN = "wzz2ygucbtcraro5f6os35r0nj7oy2";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LANGS = ["en", "pt"];
const base = lang => (lang === "en" ? "" : "/pt");
const homePath = lang => base(lang) || "/";
const casePath = (lang, slug) => `${base(lang)}/work/${slug}`;
// The page with every project; each case page sits under it.
const workPath = lang => `${base(lang)}/work`;
const sectionPath = (lang, id) => `${base(lang)}/${sections[id][lang]}`;
// What links use: the section as an anchor on the home page (/#contact, /pt#contato), so crawlers see one
// home page instead of a copy of it at every section address. site.js scrolls there and shows sectionPath.
const sectionHref = (lang, id) => `${base(lang) || "/"}#${id}`;
const privacyPath = lang => `${base(lang)}/${privacy[lang].slug}`;
const aiPath = lang => `${base(lang)}/${aiPage[lang].slug}`;
const servicePath = (lang, key) => `${base(lang)}/${servicePages[key][lang].slug}`;
const consultoriaPath = lang => `${base(lang)}/${consultoriaPage[lang].slug}`;
const guidePath = (lang, key) => `${base(lang)}/${aiGuides[key][lang].slug}`;
// The cost guide's dates in its structured data: change COST_MODIFIED only when the guide's content changes.
const COST_PUBLISHED = "2026-11-10", COST_MODIFIED = "2026-11-10";
const costPath = lang => `${base(lang)}/${costPage[lang].slug}`;
const partnerPath = lang => `${base(lang)}/${partnerPage[lang].slug}`;
// Where a "Services" menu item or a home tile points: the AI page, the AI consulting page, a service page
// or a home section.
const toPath = (lang, to) => to === "ai" ? aiPath(lang) : to === "consultoria" ? consultoriaPath(lang) : aiGuides[to] ? guidePath(lang, to) : servicePages[to] ? servicePath(lang, to) : sectionHref(lang, to);
// A WhatsApp link to Jean with a message already typed.
const waHref = text => `https://wa.me/${contact.whatsappLabel.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
// The section's own address and its twin in the other language, for site.js.
const sectionAttrs = (lang, id) => `id="${id}" data-path="${sectionPath(lang, id)}" data-alt="${sectionPath(other(lang), id)}"`;
const other = lang => (lang === "en" ? "pt" : "en");
const esc = s => String(s).replace(/&(?!amp;|lt;|gt;|quot;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = s => s.replace(/<[^>]+>/g, "");
const abs = path => (SITE ? SITE + path : undefined);
const hreflang = lang => (lang === "en" ? "en" : "pt-BR");
// Share image for a cover: its JPEG twin in assets/og/ (made with sips, see README), else the cover itself.
const ogImage = im => {
  const jpg = im.src.replace("/assets/work/", "/assets/og/").replace(/\.webp$/, ".jpg");
  return existsSync(join(ROOT, jpg)) ? { src: jpg, w: 1200, h: Math.round(1200 * im.h / im.w) } : im;
};
// Prices in copy: {new}, {newRegular}, {newOff} and the same for redo and complex, from `quote`. Same format
// as the chat (assets/chat.js): US dollars in both languages. A no-break space keeps "US$" with its number.
const money = (lang, n) => (lang === "pt" ? "US$ " : "$") + n.toLocaleString(lang === "en" ? "en-US" : "pt-BR");
const price = q => Math.round(q.regular * (100 - q.off) / 100);
const fill = (lang, s) => s.replace(/\{(\w+?)(Regular|Off)?\}/g, (m, tier, kind) => {
  const q = quote[tier];
  if (!q) return m;
  return kind === "Off" ? String(q.off) : money(lang, kind ? q.regular : price(q));
});
// Inlined in <head>: it must run before the page first paints (see the file).
const transitions = readFileSync(join(ROOT, "assets/transitions.js"), "utf8").trim();

const icons = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="cloud" viewBox="0 0 48 32"><path d="M15 27H37a6.5 6.5 0 0 0 0-13a9.2 9.2 0 0 0-17.6 1.2A6.6 6.6 0 0 0 10 25" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="arrow" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="contrast" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 2a6 6 0 0 1 0 12z" fill="currentColor"/></symbol>
  <symbol id="plus" viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
  <symbol id="out" viewBox="0 0 16 16"><path d="M5 11l6-6M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="flag-en" viewBox="0 0 30 20"><rect width="30" height="20" fill="#b22234"/><path d="M0 2.3h30M0 5.4h30M0 8.5h30M0 11.6h30M0 14.7h30M0 17.8h30" stroke="#fff" stroke-width="1.54"/><rect width="12" height="10.8" fill="#3c3b6e"/><g fill="#fff">${Array.from({ length: 12 }, (_, i) => `<circle cx="${1.6 + (i % 4) * 2.9}" cy="${1.8 + Math.floor(i / 4) * 3.5}" r=".55"/>`).join("")}</g></symbol>
  <symbol id="flag-pt" viewBox="0 0 30 20"><rect width="30" height="20" fill="#009b3a"/><path d="M15 2.4 27.2 10 15 17.6 2.8 10z" fill="#fedf00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/><path d="M10.6 9.1c3-.9 6.2-.6 8.8.9" stroke="#fff" stroke-width=".7" fill="none"/></symbol>
  <symbol id="status" viewBox="0 0 68 12"><g fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="6" width="3" height="6" rx=".8"/><rect x="9" y="3.5" width="3" height="8.5" rx=".8"/><rect x="13.5" y="1" width="3" height="11" rx=".8"/><path d="M30 2.2a10.6 10.6 0 0 1 7.6 3.1l1.2-1.2A12.3 12.3 0 0 0 30 .5a12.3 12.3 0 0 0-8.8 3.6l1.2 1.2A10.6 10.6 0 0 1 30 2.2zm0 3.4a7.2 7.2 0 0 1 5.2 2.1l1.2-1.2A8.9 8.9 0 0 0 30 3.9a8.9 8.9 0 0 0-6.4 2.6l1.2 1.2A7.2 7.2 0 0 1 30 5.6zm0 3.4c1 0 1.9.4 2.6 1L30 12.6 27.4 10c.7-.6 1.6-1 2.6-1z"/><rect x="44" y=".75" width="21" height="10.5" rx="3" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="45.75" y="2.5" width="17.5" height="7" rx="1.8"/><path d="M66.3 4.3c.7.3 1.2.9 1.2 1.7s-.5 1.4-1.2 1.7z" fill-opacity=".4"/></g></symbol>
</svg>`;
// Over a project the pointer becomes a "View project" disc in the client's own color (assets/cursor.js).
const cursorTo = (p, kind = "view") => ` data-cursor="${kind}"${p.cursor ? ` data-cursor-color="${p.cursor[0]}" data-cursor-ink="${p.cursor[1]}"` : ""}`;
const icon = (id, cls = "") => `<svg${cls ? ` class="${cls}"` : ""} aria-hidden="true"><use href="#${id}"/></svg>`;

// `extra`: more markup at the end of <head> (the Meta Pixel).
const head = ({ lang, title, description, path, altPath, ld, image, imageAlt, extra = "", noindex = false }) => `<!doctype html>
<html lang="${hreflang(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${META_DOMAIN && path === "/" ? `<meta name="facebook-domain-verification" content="${META_DOMAIN}">
` : ""}<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? `<meta name="robots" content="noindex">
` : ""}<meta property="og:site_name" content="Adscendo">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang === "en" ? "en_US" : "pt_BR"}">
<meta property="og:locale:alternate" content="${lang === "en" ? "pt_BR" : "en_US"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
${SITE && !noindex ? `<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${image.src}">
<meta property="og:image:width" content="${image.w}">
<meta property="og:image:height" content="${image.h}">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="${hreflang(lang)}" href="${SITE}${path}">
<link rel="alternate" hreflang="${hreflang(other(lang))}" href="${SITE}${altPath}">
<link rel="alternate" hreflang="x-default" href="${SITE}${lang === "en" ? path : altPath}">
` : ""}<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<link rel="stylesheet" href="/assets/cursor.css">
<script>document.documentElement.classList.add("js");try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;if(localStorage.getItem("offer-spots")==="closed")document.documentElement.classList.add("offer-closed")}catch(e){}</script>
<script>${transitions}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.track=(n,p={})=>{window.gtag&&gtag("event",n,p);va("event",{name:n,data:p})}</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="/_vercel/speed-insights/script.js"></script>
${GA_ID ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});gtag("consent","default",{analytics_storage:"denied",region:${JSON.stringify(NO_COOKIES)}});gtag("js",new Date());gtag("config","${GA_ID}")</script>
` : ""}${extra}</head>
<body>
${icons}`;

// A nav item whose menu drops down on hover or keyboard focus (CSS only); the item itself still links to
// its section. Items are [href, title, line].
const chevron = `<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2.5 4l2.5 2.5L7.5 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const dropdown = (href, label, items) => `<li class="has-menu"><a href="${href}">${label}${chevron}</a><div class="menu"><div class="menu-panel">${items.map(([h, b, line]) => `<a href="${h}"><b>${b}</b>${line ? `<span>${line}</span>` : ""}</a>`).join("")}</div></div></li>`;
const bestOff = Math.max(...Object.values(quote).map(q => q.off));
// Phones and small tablets: the links fold into a sheet behind the menu button, with the language and
// dark mode at its foot (site.js opens it; without JavaScript the button stays hidden).
// `cta` ({ href, label, attrs }) replaces "Get in touch" in the nav, the sheet and the floating button.
const ctaLink = (lang, cta) => cta || { href: sectionHref(lang, "contact"), label: ui[lang].nav.cta, attrs: "" };
const sheet = (lang, altPath, cta) => {
  const t = ui[lang], c = ctaLink(lang, cta);
  const group = (label, items) => `<p class="sheet-label">${label}</p><ul>${items.map(([h, b]) => `<li><a href="${h}">${b}</a></li>`).join("")}</ul>`;
  return `<div class="sheet" id="nav-sheet" hidden>
    <nav class="sheet-body wrap" aria-label="Menu">
      ${group(t.nav.services, t.menu.services.map(x => [toPath(lang, x.to), x.h]))}
      ${group(t.nav.work, [...projects.filter(p => p.inWork !== false).map(p => [casePath(lang, p.slug), p[lang].name]), [workPath(lang), t.menu.allWork]])}
      <ul class="sheet-more"><li><a href="${sectionHref(lang, "process")}">${t.nav.process}</a></li><li><a href="${sectionHref(lang, "about")}">${t.nav.about}</a></li></ul>
      <a class="btn sheet-cta" href="${c.href}"${c.attrs}>${c.label}</a>
      <div class="sheet-prefs">
        <a class="lang" href="${altPath}" hreflang="${other(lang)}" lang="${other(lang)}"><svg aria-hidden="true"><use href="#flag-${other(lang)}"/></svg>${t.other}</a>
        <button class="theme theme--label" type="button" aria-pressed="false" hidden>${icon("contrast")}${t.darkMode}</button>
      </div>
    </nav>
  </div>`;
};

// `offer: false` leaves out the launch offer strip (it is about websites, so not on the AI consulting page).
const nav = (lang, altPath, { cta, offer = true } = {}) => {
  const t = ui[lang], c = ctaLink(lang, cta);
  return `<a class="btn btn--sm skip" href="#main">${t.skip}</a>
${offer ? `<div class="offer" role="region" aria-label="${t.offer.label}">
  <p><b>${t.offer.label}.</b> ${t.offer.text.replace("{p}", bestOff)} <a href="${sectionHref(lang, "contact")}">${t.offer.cta}${icon("arrow")}</a></p>
  <button class="offer-close" type="button" aria-label="${t.offer.close}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
</div>
` : ""}<header class="nav" id="top">
  <div class="wrap">
    <a class="brand" href="${homePath(lang)}" aria-label="Adscendo">${icon("cloud")}Adscendo.</a>
    <ul>
      ${dropdown(sectionHref(lang, "build"), t.nav.services, t.menu.services.map(x => [toPath(lang, x.to), x.h, x.p]))}
      ${dropdown(sectionHref(lang, "work"), t.nav.work, [
        ...projects.filter(p => p.inWork !== false).map(p => [casePath(lang, p.slug), p[lang].name, p[lang].kind]),
        [workPath(lang), t.menu.allWork],
      ])}
      <li><a href="${sectionHref(lang, "process")}">${t.nav.process}</a></li>
      <li><a href="${sectionHref(lang, "about")}">${t.nav.about}</a></li>
    </ul>
    <a class="lang" href="${altPath}" hreflang="${other(lang)}" lang="${other(lang)}" aria-label="${t.switchTo}" title="${t.switchTo}"><svg aria-hidden="true"><use href="#flag-${lang}"/></svg>${lang.toUpperCase()}</a>
    <button class="theme" type="button" aria-pressed="false" aria-label="${t.darkMode}" title="${t.darkMode}" hidden>${icon("contrast")}</button>
    <a class="btn btn--sm" href="${c.href}"${c.attrs}>${c.label}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav-sheet" aria-label="${t.menuOpen}" data-open="${t.menuOpen}" data-close="${t.menuClose}" hidden><i></i><i></i></button>
  </div>
</header>
${sheet(lang, altPath, cta)}`;
};

// The footer fills the screen: as it comes into view the wordmark grows on its own from small to the
// full width, and the tagline, contact buttons and "back to top" fade in underneath (site.js).
// A card beside the tagline is the partner program's only link on the site (kept out of the nav, which is
// for clients).
// With a `cta` of its own (the Portuguese AI consulting page's WhatsApp), the footer drops its separate WhatsApp button.
const footer = (lang, altPath, { cta } = {}) => {
  const t = ui[lang], c = ctaLink(lang, cta);
  return `<a class="btn float-cta" href="${c.href}"${c.attrs} hidden>${c.label}</a>
<footer class="outro">
  <div class="outro-pin">
    <p class="outro-sign" data-cursor="drag" role="img" aria-label="Adscendo">${icon("cloud")}<span>Adscendo.</span></p>
    <div class="outro-meta wrap">
      <div class="outro-top">
      <div class="outro-main">
      <p class="outro-line">${t.footer}</p>
      <nav class="outro-links">
        <a class="btn btn--sm" href="${c.href}"${c.attrs}>${c.label}</a>
        <a class="btn btn--sm btn--ghost" href="mailto:${contact.email}">Email</a>
        ${cta ? "" : `<a class="btn btn--sm btn--ghost" data-wa href="#" target="_blank" rel="noopener" hidden>WhatsApp</a>`}
        <a class="btn btn--sm btn--ghost" href="${contact.instagram}" target="_blank" rel="noopener">Instagram</a>
        <a class="btn btn--sm btn--ghost" href="${contact.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a class="btn btn--sm btn--ghost" href="${contact.google}" target="_blank" rel="noopener">Google</a>
      </nav>
      </div>
      <a class="outro-partner" href="${partnerPath(lang)}"><span>${partnerPage[lang].name}</span><b>${t.partners.replace("{rate}", partnerPage.rate)}${icon("arrow")}</b></a>
      </div>
      <div class="outro-row">
        <span>&copy; 2026 Adscendo</span>
        <a href="${privacyPath(lang)}">${t.privacy}</a>
        <a href="${altPath}" hreflang="${other(lang)}" lang="${other(lang)}">${t.other}</a>
        <a class="to-top" href="#top">${t.backTop}<svg aria-hidden="true"><use href="#arrow"/></svg></a>
      </div>
    </div>
  </div>
</footer>
<script src="/assets/site.js" defer></script>
<script src="/assets/cursor.js" defer></script>
</body>
</html>
`;
};

// eager: true loads it first (fetchpriority high, for the main picture), "eager" loads it at once without
// competing with the main picture, false loads it lazily.
const imgTag = (im, alt, eager) => `<img src="${im.src}" width="${im.w}" height="${im.h}" alt="${esc(alt)}"${eager === true ? ` fetchpriority="high"` : eager ? "" : ` loading="lazy"`} decoding="async">`;
const browser = (im, host, alt, eager) => `<div class="browser"><div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(host)}</span></div>${imgTag(im, alt, eager)}</div>`;
// An iPhone: titanium edge, side buttons, Dynamic Island and a status bar tinted to match the screen.
const phoneShell = (inner, bar = "#fff") => {
  const dark = /^#(0|1|2)/.test(bar);
  return `<div class="phone"><div class="frame"><div class="screen"><div class="status${dark ? " status--dark" : ""}" style="background:${bar}" aria-hidden="true"><span>9:41</span><i class="island"></i><svg><use href="#status"/></svg></div>${inner}</div></div></div>`;
};
const phone = (im, alt, eager, bar) => phoneShell(imgTag(im, alt, eager), bar);

// Prospector's "What the AI learned" screen, drawn in HTML so it stays sharp. It doesn't scroll: the phone
// shows its top, like a screenshot.
const aiScreen = lang => {
  const a = aiDemo[lang];
  const bars = (rows, unit) => rows.map(([k, v], i) => `<div class="ai-bar${i ? "" : " best"}"><span>${k}</span><i><b style="--w:${v / rows[0][1] * 100}%"></b></i><em>${v}${unit}</em></div>`).join("");
  return `<div class="ai-screen" aria-label="${a.title}">
    <div class="ai-top"><svg viewBox="0 0 48 32" aria-hidden="true"><path d="M19.4 26H35A7 7 0 1 0 31.37 13.02A8.5 8.5 0 0 0 14.53 15.22A5.5 5.5 0 0 0 8.55 23.73" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14.2" cy="26" r="2.2" fill="currentColor"/></svg><span class="ai-tabs">${a.tabs.map((t, i) => `<i${i === 2 ? ` class="on"` : ""}>${t}</i>`).join("")}</span></div>
    <p class="ai-title">${a.title}</p><p class="ai-sub">${a.sub}</p>
    <div class="ai-kpis">${a.kpis.map(([k, v, s]) => `<div><span>${k}</span><b>${v}</b><small>${s}</small></div>`).join("")}</div>
    <div class="ai-card"><p class="ai-h">${a.worksTitle}</p>${a.works.map(([k, v, s]) => `<div class="ai-row"><span>${k}</span><b>${v}</b><small>${s}</small></div>`).join("")}</div>
    <div class="ai-card"><p class="ai-h">${a.whenTitle}</p>${bars(a.when, "%")}</div>
    <div class="ai-card"><p class="ai-h">${a.whoTitle}</p>${bars(a.who, "%")}</div>
    <p class="ai-note">${a.note}</p>
  </div>`;
};
const heroDemo = (p, lang) => {
  const d = p[lang];
  // The demo is a video of the live app (src/record-demo.mjs): its first frame shows at once, as an image
  // (the narrow cut on phones), and site.js plays the video over it. A link laid over the whole browser
  // opens Prospector's story.
  const still = `/assets/demo/${lang}-`, alt = lang === "en" ? "Prospector's AI pilot finding businesses on a map" : "O piloto de IA do Prospector achando empresas no mapa";
  return `<div class="duo duo--demo"><div class="browser browser--link"${cursorTo(p)}><div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(d.name)}</span></div><div class="demo" data-demo="${lang}"><picture><source media="(max-width: 600px)" srcset="${still}narrow.webp" width="1040" height="650"><img src="${still}wide.webp" width="1600" height="1000" alt="${alt}" fetchpriority="high" decoding="async"></picture><video muted loop playsinline preload="none" aria-hidden="true"></video></div><a class="demo-hit" href="${casePath(lang, p.slug)}" aria-label="${esc(`${d.name}: ${d.tagline}`)}"></a></div>${phoneShell(aiScreen(lang), "#fff")}</div>`;
};
// Structured data shared by the inner pages. Google doesn't follow an @id to another page, so every page
// carries a short copy of the studio, the website and the founder it points to (the home has the full ones).
const orgStub = () => ({ "@type": "ProfessionalService", "@id": abs("/#org"), name: "Adscendo", url: abs("/"), logo: abs("/apple-touch-icon.png"), hasMap: contact.google, sameAs: [contact.google, contact.instagram, contact.linkedin] });
const siteStub = () => ({ "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: "Adscendo", publisher: { "@id": abs("/#org") } });
const founderStub = () => ({ "@type": "Person", "@id": abs("/#jean"), name: "Jean Menezes", alternateName: "Jean Menezes Magalhães", jobTitle: "Founder", url: abs("/"), worksFor: { "@id": abs("/#org") }, sameAs: [contact.linkedin, GITHUB] });
const GITHUB = "https://github.com/jeanmenezesmagalhaes";
// The website prices as offers: the launch price, with the regular price beside it.
const priceOffers = (lang, path) => Object.entries(quote).map(([k, q]) => ({
  "@type": "Offer", name: chat[lang].tiers[k], url: abs(path), price: price(q), priceCurrency: "USD", availability: "https://schema.org/InStock",
  priceSpecification: [
    { "@type": "UnitPriceSpecification", price: price(q), priceCurrency: "USD", priceType: "https://schema.org/SalePrice" },
    { "@type": "UnitPriceSpecification", price: q.regular, priceCurrency: "USD", priceType: "https://schema.org/ListPrice" },
  ],
}));
const smallBusiness = lang => ({ "@type": "BusinessAudience", name: lang === "en" ? "Small and mid-size businesses" : "Pequenas e médias empresas" });
const cover = (p, lang) => (lang === "pt" && p.coverPt) || p.cover;
const coverPhone = (p, lang) => (lang === "pt" && p.coverPhonePt) || p.coverPhone;
// Native Mac apps (p.window) show their own window, title bar included, instead of a browser and a phone.
const shot = (p, lang, alt, eager) => p.window ? `<div class="mac-window">${imgTag(cover(p, lang), alt, eager)}</div>` : browser(cover(p, lang), p.host, alt, eager);
// A project card: the whole card opens the story (the story link stretches over it); an optional CTA button sits above that layer.
const projCard = (p, lang, { cta = false } = {}) => {
  const d = p[lang], t = ui[lang];
  const btn = cta && p.cta ? `<a class="btn btn--sm cta" href="${p.ctaUrl || p.url}" target="_blank" rel="noopener">${t[p.cta]}${icon("out")}</a>` : "";
  return `<li class="proj"${p.tint ? ` style="--tint:${p.tint}"` : ""}${cursorTo(p)}>
        <div class="text"><p class="eyebrow">${d.kind}</p><h3>${d.name}</h3><p>${d.summary}</p><div class="proj-actions"><a class="link stretch" href="${casePath(lang, p.slug)}">${t.readStory}${icon("arrow")}</a>${btn}</div></div>
        <div class="media">${p.cardDuo ? `<div class="duo duo--card">${shot(p, lang, `${d.name}, site`)}${phone(coverPhone(p, lang), `${d.name}, app`, false, p.phoneBar)}</div>` : shot(p, lang, d.name)}</div>
      </li>`;
};
const duo = (p, lang, eager) => {
  const d = p[lang];
  if (p.window) return `<div class="duo duo--window">${shot(p, lang, `${d.name}, ${lang === "en" ? "Mac app" : "app para Mac"}`, eager)}</div>`;
  return `<div class="duo">${browser(cover(p, lang), p.host, `${d.name}, ${lang === "en" ? "desktop" : "computador"}`, eager)}${phone(coverPhone(p, lang), `${d.name}, ${lang === "en" ? "phone" : "celular"}`, eager && "eager", p.phoneBar)}</div>`;
};

// The Meta Pixel, for the pages that receive Meta ads traffic: the Portuguese AI consulting page and the
// Portuguese home (where /pt/contato lands, with the contact chat). It waits for consent (LGPD): nothing
// loads from Meta until the visitor taps "Aceitar" on the cookie banner, and the choice is remembered in
// localStorage. Without JavaScript nothing loads at all. Events: PageView; Contact on a tap on any wa.me
// link; Lead when the chat sends its summary or books a call (window.track's generate_lead and book_call,
// fired by assets/chat.js), plus Schedule for a booked call. Goes in <head> after window.track is defined.
const metaPixel = () => META_PIXEL ? `<script>(function(){var K="cookies",d=document.documentElement,c,t=window.track;function load(){if(window.fbq)return;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init","${META_PIXEL}");fbq("track","PageView")}window.track=function(n,p){t&&t(n,p);if(!window.fbq)return;if(n==="generate_lead"||n==="book_call"||n==="partner_signup")fbq("track","Lead");if(n==="book_call")fbq("track","Schedule")};try{c=localStorage.getItem(K)}catch(e){}if(c==="granted")load();else if(c!=="denied")d.classList.add("cc-ask");document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-consent]");if(a){var v=a.dataset.consent;try{localStorage.setItem(K,v)}catch(x){}d.classList.remove("cc-ask");if(v==="granted")load();return}if(window.fbq&&e.target.closest&&e.target.closest('a[href*="wa.me/"]'))fbq("track","Contact")},true)})()</script>
` : "";
// The cookie banner that goes with the pixel, right after the nav. Copy in content.mjs (consultoriaPage.pt.cookies).
const cookieBanner = k => META_PIXEL ? `<div class="cc" role="region" aria-label="${k.label}"><p>${k.text} <a href="${k.href}">${k.more}</a></p><div class="cc-actions"><button type="button" class="btn btn--sm btn--ghost" data-consent="denied">${k.deny}</button><button type="button" class="btn btn--sm" data-consent="granted">${k.accept}</button></div></div>
` : "";

const homePage = lang => {
  const t = ui[lang], c = home[lang], path = homePath(lang), altPath = homePath(other(lang));
  const lead = projects[0];
  const image = ogImage(cover(lead, lang));
  const description = fill(lang, c.description);
  const faq = c.faq.map(([q, a]) => [q, fill(lang, a)]);
  // Everything in the structured data is also said on the page: services and prices (tiles, SEO and GEO
  // cards, the questions), the founder (About) and the questions themselves.
  const org = { "@id": abs("/#org") }, founder = { "@id": abs("/#jean") };
  const prices = Object.values(quote);
  const service = (name, desc, q) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: strip(name), ...(desc ? { description: strip(desc) } : {}), provider: org },
    ...(q ? { price: price(q), priceCurrency: "USD" } : {}),
  });
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: "Adscendo", inLanguage: ["en", "pt-BR"], publisher: org },
      { "@type": "WebPage", "@id": abs(path), url: abs(path), name: c.title, description, inLanguage: hreflang(lang), isPartOf: { "@id": abs("/#website") }, about: org, primaryImageOfPage: abs(image.src) },
      {
        "@type": "ProfessionalService", ...org, name: "Adscendo", url: abs("/"), description, slogan: t.footer, address: { "@type": "PostalAddress", addressCountry: "BR" },
        logo: abs("/apple-touch-icon.png"), image: abs(image.src), hasMap: contact.google,
        email: contact.email, telephone: "+" + contact.whatsappLabel.replace(/\D/g, ""), foundingDate: "2026-10-27",
        priceRange: `${money(lang, Math.min(...prices.map(price)))}–${money(lang, Math.max(...prices.map(q => q.regular)))}`,
        areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Brazil" }],
        knowsLanguage: ["en", "pt-BR"],
        knowsAbout: ["Web design", "Web development", "App development", "Search engine optimization", "Generative engine optimization", "Local SEO"],
        contactPoint: { "@type": "ContactPoint", contactType: "sales", email: contact.email, telephone: "+" + contact.whatsappLabel.replace(/\D/g, ""), availableLanguage: ["English", "Portuguese"] },
        founder,
        hasOfferCatalog: { "@type": "OfferCatalog", name: c.doTitle.replace(/\.$/, ""), itemListElement: [
          ...Object.entries(quote).map(([k, q]) => service(chat[lang].tiers[k], null, q)),
          ...c.tiles.filter(x => !x.dark).map(x => service(x.h, x.p)),
          ...c.found.map(x => service(x.h, x.p)),
        ] },
        sameAs: [contact.google, contact.instagram, contact.linkedin],
      },
      { "@type": "Person", ...founder, name: "Jean Menezes", jobTitle: lang === "en" ? "Founder" : "Fundador", url: abs(homePath(lang)), alternateName: "Jean Menezes Magalhães", image: founderPhoto ? abs(founderPhoto) : undefined, worksFor: org, sameAs: [contact.linkedin, GITHUB] },
      { "@type": "FAQPage", "@id": abs(`${path}#faq`), inLanguage: hreflang(lang), mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
    ],
  };
  const projectsList = projects.filter(p => p.inWork !== false).map(p => projCard(p, lang, { cta: true })).join("\n      ");
  const steps = c.steps.map(([h, s], n) => `<li class="step"><p class="num">${String(n + 1).padStart(2, "0")}</p><h3>${h}</h3><p>${s}</p></li>`).join("\n        ");
  const story = timeline.map(m => {
    const [when, what] = m[lang];
    return `<li${m.now ? ` class="now"` : ""}><time>${when}</time><a href="${casePath(lang, m.slug)}">${what}</a></li>`;
  }).join("\n        ");
  const tiles = c.tiles.map(x => `<article class="tile${x.dark ? " tile--dark" : ""}"><h3>${x.h}</h3><p>${x.p}</p><ul>${x.chips.map(ch => `<li>${ch}</li>`).join("")}</ul>${x.to ? `<a class="link tile-more" href="${toPath(lang, x.to)}">${t.learnMore}${icon("arrow")}</a>` : ""}</article>`).join("\n        ");
  // SEO and GEO cards, each above a small mock-up: a search result and an AI answer naming the business.
  const search = c.foundSearch, ai = c.foundAi;
  const shots = [
    `<div class="find-shot" aria-hidden="true"><p class="find-label">${search.label}</p><p class="find-q">${search.query}</p><div class="find-hit"><small>${search.host}</small><b>${search.name}</b><span>${search.meta}</span></div><i class="find-ghost"></i><i class="find-ghost"></i></div>`,
    `<div class="find-shot" aria-hidden="true"><p class="find-label">${ai.label}</p><p class="find-ask">${ai.ask}</p><p class="find-answer">${ai.answer}</p><span class="find-src">${ai.source}</span></div>`,
  ];
  const found = c.found.map((x, n) => `<article class="find">${shots[n]}<div class="find-text"><p class="eyebrow">${x.eyebrow}</p><h3>${x.h}</h3><p>${x.p}</p><ul>${x.chips.map(ch => `<li>${ch}</li>`).join("")}</ul></div></article>`).join("\n        ");
  // The first answer starts open, so the list reads as questions with answers, not a wall of headings.
  const questions = faq.map(([q, a], n) => `<details name="faq"${n ? "" : " open"}><summary><h3>${q}</h3>${icon("plus")}</summary><p>${a}</p></details>`).join("\n        ");
  // Only the Portuguese home carries the pixel: /pt/contato (the contact chat) is the form our Meta ads send to.
  const ads = lang === "pt";
  return head({ lang, title: c.title, description, path, altPath, ld, image, imageAlt: `${lead[lang].name}: ${lead[lang].tagline}`, extra: ads ? metaPixel() : "" })
    + nav(lang, altPath) + (ads ? cookieBanner(consultoriaPage.pt.cookies) : "") + `
<main id="main">
  <section class="hero wrap">
    <h1>${c.h1[0]}<br><span>${c.h1[1]}</span></h1>
    <p class="sub">${c.sub}</p>
    <div class="actions-row"><a class="btn" href="${sectionHref(lang, "work")}">${c.ctaWork}</a><a class="btn btn--ghost" href="${sectionHref(lang, "contact")}">${c.ctaTalk}</a></div>
    <div class="demo-intro"><span class="demo-label"><i></i>${c.demoLabel}</span><p>${c.demoText}</p></div>
    ${heroDemo(lead, lang)}
  </section>
${c.consult ? `
  <section class="band band--black consult" id="consultoria">
    <div class="wrap" data-rise=".eyebrow, .h2, .lede, .tile">
      <p class="eyebrow">${c.consult.eyebrow}</p>
      <h2 class="h2">${c.consult.title.replace(". ", ".<br>")}</h2>
      <p class="lede">${c.consult.lede}</p>
      <div class="tiles tiles--plain">
        ${c.consult.points.map(([h, p]) => `<article class="tile tile--dark"><h3>${h}</h3><p>${p}</p></article>`).join("\n        ")}
      </div>
      <p class="section-cta actions-row"><a class="btn" href="${consultoriaPath(lang)}">${c.consult.cta}</a><a class="link" href="${consultoriaPath(lang)}#${consultoriaPage[lang].workId}">${c.consult.more}${icon("arrow")}</a></p>
    </div>
  </section>
` : ""}
  <section class="band band--gray process" ${sectionAttrs(lang, "process")}>
    <div class="process-pin">
      <div class="wrap" data-rise=".h2, .lede">
        <h2 class="h2">${c.processTitle}</h2>
        <p class="lede">${c.processLede}</p>
        <ol class="steps">
        ${steps}
        </ol>
        <p class="section-cta"><a class="btn" href="${sectionHref(lang, "contact")}">${c.processCta}</a></p>
      </div>
    </div>
  </section>

  <section class="band" ${sectionAttrs(lang, "work")}>
    <div class="wrap" data-rise=".h2, .lede, .proj">
      <h2 class="h2">${c.workTitle}</h2>
      <p class="lede">${c.workLede}</p>
      <ul class="projects">
      ${projectsList}
      </ul>
      <p class="section-cta"><a class="link" href="${workPath(lang)}">${t.menu.allWork}${icon("arrow")}</a></p>
      <div class="cta-line"><p>${c.workCta[0]}</p><a class="btn" href="${sectionHref(lang, "contact")}">${c.workCta[1]}</a></div>
    </div>
  </section>

  <section class="band band--black found" ${sectionAttrs(lang, "found")}>
    <div class="wrap" data-rise=".h2, .lede, .find">
      <h2 class="h2">${c.foundTitle.replace(". ", ".<br>")}</h2>
      <p class="lede">${c.foundLede}</p>
      <div class="finds">
        ${found}
      </div>
      <p class="find-note">${c.foundNote}</p>
      <p class="section-cta actions-row"><a class="btn" href="${sectionHref(lang, "contact")}">${c.foundCta}</a><a class="link" href="${aiPath(lang)}">${c.foundMore}${icon("arrow")}</a></p>
    </div>
  </section>

  <section class="band band--gray warmth">
    <div class="wrap center" data-rise=".h2, .lede">
      <h2 class="h2">${c.warmthTitle}</h2>
      <p class="lede">${c.warmthLede}</p>
    </div>
  </section>

  <section class="band band--black" id="story">
    <div class="wrap" data-rise=".h2, .lede, .timeline li">
      <h2 class="h2">${c.storyTitle}</h2>
      <p class="lede">${c.storyLede}</p>
      <ol class="timeline">
        ${story}
      </ol>
    </div>
  </section>

  <section class="band" ${sectionAttrs(lang, "about")}>
    <div class="wrap founder" data-rise=".portrait, .h2, .body">
      ${founderPhoto ? `<figure class="portrait"><img src="${founderPhoto}" alt="Jean Menezes" width="840" height="1050" loading="lazy"><figcaption><b>Jean Menezes</b><span>${c.sigRole}</span></figcaption></figure>` : ""}
      <h2 class="h2">${c.aboutTitle.replace(". ", ".<br>")}</h2>
      <div class="body">${c.about.map(p => `<p>${p}</p>`).join("")}<p class="actions-row"><a class="btn" href="${sectionHref(lang, "contact")}">${c.aboutCta}</a><a class="link" href="${casePath(lang, "adscendo")}">${t.studioStory}${icon("arrow")}</a></p></div>
    </div>
  </section>

  <section class="band band--gray" ${sectionAttrs(lang, "build")}>
    <div class="wrap" data-rise=".h2, .lede, .tile">
      <h2 class="h2">${c.doTitle}</h2>
      <p class="lede">${c.doLede}</p>
      <div class="tiles tiles--${c.tiles.length}">
        ${tiles}
      </div>
      <p class="section-cta"><a class="btn" href="${sectionHref(lang, "contact")}">${c.buildCta}</a></p>
    </div>
  </section>

  <section class="band faq" ${sectionAttrs(lang, "faq")}>
    <div class="wrap" data-rise=".h2, .lede, .faq-list details">
      <h2 class="h2">${c.faqTitle}</h2>
      <p class="lede">${c.faqLede}</p>
      <div class="faq-list">
        ${questions}
      </div>
    </div>
  </section>

  <section class="band contact-light" ${sectionAttrs(lang, "contact")}>
    <div class="wrap" data-rise=".h2, .lede, .channels, .form">
      <h2 class="h2">${c.contactTitle.replace(". ", ".<br>")}</h2>
      <p class="lede">${c.contactLede}</p>
      <div class="contact">
        <div class="channels">
          <a href="mailto:${contact.email}">Email<span>${contact.email}</span></a>
          <a id="wa" href="#" target="_blank" rel="noopener" hidden>WhatsApp<span>${contact.whatsappLabel}</span></a>
          <a href="${contact.linkedin}" target="_blank" rel="noopener">LinkedIn<span>Jean Menezes</span></a>
          <a href="${contact.instagram}" target="_blank" rel="noopener">Instagram<span>@adscendo.pro</span></a>
          <a href="${contact.google}" target="_blank" rel="noopener">Google<span>${t.googleProfile}</span></a>
        </div>
      <div class="chat" data-chat><noscript><p class="chat-noscript">${contact.email}</p></noscript></div>
      <script type="application/json" id="chat-data">${JSON.stringify({ copy: chat[lang], quote, locale: lang === "en" ? "en-US" : "pt-BR" }).replace(/</g, "\\u003c")}</script>
      </div>
    </div>
  </section>
</main>
<script src="/assets/chat.js" defer></script>
` + footer(lang, altPath);
};

const figure = (fig, p, lang) => {
  const cap = fig.cap ? `<figcaption>${fig.cap}</figcaption>` : "";
  const alt = strip(fig.cap || p[lang].name);
  if (fig.kind === "browser") return `<figure class="shot">${browser(fig.img, p.host, alt)}${cap}</figure>`;
  if (fig.kind === "canvas") return `<figure class="shot"><div class="canvas-band">${imgTag(fig.img, alt).replace("<img", `<img style="width:100%;height:auto;border-radius:12px"`)}</div>${cap}</figure>`;
  if (fig.kind === "phones") return `<figure class="shot"><div class="canvas-band phones">${fig.imgs.map(im => phone(im, alt, false, p.phoneBar)).join("")}</div>${cap}</figure>`;
  if (fig.kind === "pair") return `<figure class="shot"><div class="pair pair--bp">${fig.items.map(it => it.kind === "phone" ? phone(it.img, alt, false, it.bar || p.phoneBar) : browser(it.img, it.host || p.host, alt)).join("")}</div>${cap}</figure>`;
  return "";
};

const casePage = (lang, i) => {
  const p = projects[i], d = p[lang], t = ui[lang];
  const path = casePath(lang, p.slug), altPath = casePath(other(lang), p.slug);
  const next = projects[(i + 1) % projects.length];
  const image = ogImage(cover(p, lang));
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", "@id": abs(`${path}#work`), name: d.name, headline: d.tagline, description: d.description, inLanguage: hreflang(lang), url: abs(path), mainEntityOfPage: abs(path), image: abs(image.src), creator: { "@id": abs("/#org") }, isPartOf: { "@id": abs(workPath(lang)) }, ...(p.url ? { sameAs: p.url } : {}) },
      orgStub(),
      ...(SITE ? [{ "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Adscendo", item: abs(homePath(lang)) },
        { "@type": "ListItem", position: 2, name: workPage[lang].name || (lang === "en" ? "Work" : "Projetos"), item: abs(workPath(lang)) },
        { "@type": "ListItem", position: 3, name: d.name, item: abs(path) },
      ] }] : []),
    ],
  };
  const actions = [
    p.url ? `<a class="btn" href="${p.url}" target="_blank" rel="noopener">${p.cta === "trial" ? t.trial : t.visit}${icon("out")}</a>` : "",
    ...(p.links || []).map(l => `<a class="btn btn--ghost" href="${l.href}" target="_blank" rel="noopener">${l[lang]}${icon("out")}</a>`),
  ].filter(Boolean).join("");
  // Title and text share a row of their own; the figure sits below it, so the sticky title can only
  // travel alongside its own text and never across the image.
  const chapters = d.chapters.map((ch, n) => `<article class="chapter">
        <div class="chapter-row">
          <header><p class="num">${String(n + 1).padStart(2, "0")}</p><h2>${ch.h}</h2></header>
          <div class="text">${ch.p.map(x => `<p>${x}</p>`).join("")}${ch.list ? `<ul>${ch.list.map(([b, s]) => `<li><b>${b}</b>${s}</li>`).join("")}</ul>` : ""}</div>
        </div>
        ${ch.fig ? figure(ch.fig, p, lang) : ""}
      </article>`).join("\n      ");
  return head({ lang, title: d.seoTitle || `${d.name}. ${d.tagline} | Adscendo`, description: d.description, path, altPath, ld, image, imageAlt: `${d.name}: ${d.tagline}` }) + nav(lang, altPath) + `
<main id="main">
  <section class="case-head wrap">
    <a class="back" href="${workPath(lang)}">${icon("arrow")}${t.back}</a>
    <h1>${d.name}</h1>
    <p class="lede">${d.tagline}</p>
    ${actions ? `<div class="actions-row">${actions}</div>` : ""}
    <dl class="facts">${d.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    ${duo(p, lang, true)}
  </section>

  <section class="band">
    <div class="wrap chapters" data-rise=".chapter header, .chapter .text, .chapter figure">
      ${chapters}
    </div>
  </section>

  <section class="band band--black">
    <div class="wrap cta-strip" data-rise>
      <a class="next" href="${casePath(lang, next.slug)}"${cursorTo(next, "next")}>
        <p class="eyebrow">${t.next}</p>
        <h2>${next[lang].name}${icon("arrow")}</h2>
        <p>${next[lang].summary}</p>
      </a>
      <a class="btn btn--light" href="${sectionHref(lang, "contact")}">${t.nav.cta}</a>
    </div>
  </section>
</main>
` + footer(lang, altPath);
};

// The AI optimization page: a new website sold together with GEO. Before/after AI answers, how AI picks a
// business, why it takes a new site, what's included, prices (from `quote`), questions and a free AI check.
const aiPageHtml = lang => {
  const d = aiPage[lang], c = home[lang], t = ui[lang], path = aiPath(lang), altPath = aiPath(other(lang));
  const description = fill(lang, d.description);
  const image = ogImage(cover(projects[0], lang));
  const org = { "@id": abs("/#org") };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      orgStub(), siteStub(),
      { "@type": "WebPage", "@id": abs(path), url: abs(path), name: d.title, description, inLanguage: hreflang(lang), isPartOf: { "@id": abs("/#website") }, about: { "@id": abs(`${path}#service`) } },
      {
        "@type": "Service", "@id": abs(`${path}#service`), name: d.name, url: abs(path), serviceType: "Generative engine optimization", description, provider: org, audience: smallBusiness(lang),
        areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Brazil" }],
        offers: priceOffers(lang, path),
      },
      { "@type": "FAQPage", "@id": abs(`${path}#faq`), inLanguage: hreflang(lang), mainEntity: d.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Adscendo", item: abs(homePath(lang)) },
        { "@type": "ListItem", position: 2, name: d.name, item: abs(path) },
      ] },
    ],
  };
  // Same question, two answers: today a few other businesses, after the work yours (the home's mock-up).
  const ai = c.foundAi;
  const answer = (label, text, source, now) => `<div class="find-shot${now ? " find-shot--now" : ""}"><p class="find-label">${label}</p><p class="find-ask">${ai.ask}</p><p class="find-answer">${text}</p><span class="find-src">${source}</span></div>`;
  // Without JavaScript the free-check buttons fall back to email; site.js points them at WhatsApp.
  const check = cls => `<a class="${cls}" data-wa data-wa-text="${esc(d.waText)}" href="mailto:${contact.email}?subject=${encodeURIComponent(d.ctaCheck)}">${d.ctaCheck}</a>`;
  const card = (x, cls = "") => `<article class="tile${cls}">${x.eyebrow ? `<p class="eyebrow">${x.eyebrow}</p>` : ""}<h3>${x.h}</h3><p>${x.p}</p>${x.chips ? `<ul>${x.chips.map(ch => `<li>${ch}</li>`).join("")}</ul>` : ""}</article>`;
  const prices = Object.entries(quote).map(([k, q]) => card({
    eyebrow: chat[lang].tiers[k], h: money(lang, price(q)),
    p: d.regular.replace("{price}", money(lang, q.regular)).replace("{off}", q.off), chips: [d.included],
  }, " tile--price")).join("\n        ");
  const questions = d.faq.map(([q, a], n) => `<details name="faq"${n ? "" : " open"}><summary><h3>${q}</h3>${icon("plus")}</summary><p>${a}</p></details>`).join("\n        ");
  return head({ lang, title: d.title, description, path, altPath, ld, image, imageAlt: d.h1 }) + nav(lang, altPath) + `
<main id="main">
  <section class="case-head ai-head wrap">
    <p class="eyebrow">${d.eyebrow}</p>
    <h1>${d.h1}</h1>
    <p class="lede">${d.lede}</p>
    <div class="actions-row">${check("btn")}<a class="btn btn--ghost" href="#prices">${d.ctaPrices}</a></div>
    <div class="ai-compare" aria-hidden="true">
      ${answer(d.before.label, d.before.answer, d.before.source)}
      ${answer(d.after, ai.answer, ai.source, true)}
    </div>
  </section>

  <section class="band band--gray">
    <div class="wrap" data-rise=".h2, .lede, .flow">
      <h2 class="h2">${d.howTitle}</h2>
      <p class="lede">${d.howLede}</p>
      <div class="flow" data-flow>
        <div class="flow-track" aria-hidden="true"><i class="flow-fill"></i>${d.how.map((x, n) => `<i class="flow-node" style="left:${n / (d.how.length - 1) * 100}%"></i>`).join("")}<b class="flow-dot"></b></div>
        <ol class="steps">
          ${d.how.map(([h, s], n) => `<li class="step"><span class="flow-bar" aria-hidden="true"><i></i></span><p class="num">${String(n + 1).padStart(2, "0")}</p><h3>${h}</h3><p>${s}</p></li>`).join("\n          ")}
        </ol>
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap" data-rise=".h2, .lede, .tile, .partner-note">
      <h2 class="h2">${d.whyTitle}</h2>
      <p class="lede">${d.whyLede}</p>
      <div class="tiles tiles--plain">
        ${d.why.map(([h, p]) => card({ h, p })).join("\n        ")}
      </div>
      <p class="find-note">${d.whyNote}</p>
    </div>
  </section>

  <section class="band band--black">
    <div class="wrap" data-rise=".h2, .lede, .tile">
      <h2 class="h2">${d.incTitle}</h2>
      <p class="lede">${d.incLede}</p>
      <div class="tiles tiles--2">
        ${d.inc.map(x => card(x)).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="band band--gray" id="prices">
    <div class="wrap" data-rise=".h2, .lede, .tile, .partner-note">
      <h2 class="h2">${d.pricesTitle}</h2>
      <p class="lede">${d.pricesLede}</p>
      <div class="tiles">
        ${prices}
      </div>
      <p class="find-note">${chat[lang].fine} ${d.honest}</p>
      <p class="section-cta"><a class="btn" href="${sectionHref(lang, "contact")}">${d.ctaProject}</a></p>
    </div>
  </section>

  <section class="band faq">
    <div class="wrap" data-rise=".h2, .faq-list details">
      <h2 class="h2">${d.faqTitle}</h2>
      <div class="faq-list">
        ${questions}
      </div>
    </div>
  </section>

  <section class="band band--black">
    <div class="wrap cta-strip" data-rise>
      <div><h2 class="h2">${d.ctaTitle}</h2><p class="lede">${d.ctaText}</p></div>
      <div class="actions-row">${check("btn")}<a class="btn btn--ghost" href="${sectionHref(lang, "contact")}">${t.nav.cta}</a></div>
    </div>
  </section>
</main>
` + footer(lang, altPath);
};

// A service page (Websites, Apps): the hero project on a computer and a phone, what's included, how we
// work (the home's steps), the projects that show it, prices (websites) or how pricing works (apps),
// questions and a closing call to action. Copy in `servicePages`.
const servicePageHtml = (lang, key) => {
  const sp = servicePages[key], d = sp[lang], c = home[lang], t = ui[lang];
  const path = servicePath(lang, key), altPath = servicePath(other(lang), key);
  const description = fill(lang, d.description);
  const hero = projects.find(p => p.slug === sp.hero);
  const image = ogImage(cover(hero, lang));
  const faq = d.faq.map(([q, a]) => [q, fill(lang, a)]);
  const org = { "@id": abs("/#org") };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      orgStub(), siteStub(),
      { "@type": "WebPage", "@id": abs(path), url: abs(path), name: d.title, description, inLanguage: hreflang(lang), isPartOf: { "@id": abs("/#website") }, about: { "@id": abs(`${path}#service`) }, primaryImageOfPage: abs(image.src) },
      {
        "@type": "Service", "@id": abs(`${path}#service`), name: d.name, url: abs(path), serviceType: sp.serviceType, description, provider: org, audience: smallBusiness(lang),
        areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Brazil" }],
        ...(sp.prices ? { offers: priceOffers(lang, path) } : {}),
      },
      { "@type": "FAQPage", "@id": abs(`${path}#faq`), inLanguage: hreflang(lang), mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Adscendo", item: abs(homePath(lang)) },
        { "@type": "ListItem", position: 2, name: d.name, item: abs(path) },
      ] },
    ],
  };
  const card = (x, cls = "") => `<article class="tile${cls}">${x.eyebrow ? `<p class="eyebrow">${x.eyebrow}</p>` : ""}<h3>${x.h}</h3><p>${x.p}</p>${x.chips ? `<ul>${x.chips.map(ch => `<li>${ch}</li>`).join("")}</ul>` : ""}${x.to ? `<a class="link tile-more" href="${toPath(lang, x.to)}">${t.learnMore}${icon("arrow")}</a>` : ""}</article>`;
  const work = sp.work.map(slug => projects.find(p => p.slug === slug)).map(p => projCard(p, lang)).join("\n      ");
  const steps = c.steps.map(([h, s], n) => `<li class="step"><p class="num">${String(n + 1).padStart(2, "0")}</p><h3>${h}</h3><p>${s}</p></li>`).join("\n          ");
  const prices = sp.prices ? `<div class="tiles">
        ${Object.entries(quote).map(([k, q]) => card({
          eyebrow: chat[lang].tiers[k], h: money(lang, price(q)),
          p: d.regular.replace("{price}", money(lang, q.regular)).replace("{off}", q.off), chips: d.priceChips,
        }, " tile--price")).join("\n        ")}
      </div>
      <p class="find-note">${chat[lang].fine}</p>` : "";
  const questions = faq.map(([q, a], n) => `<details name="faq"${n ? "" : " open"}><summary><h3>${q}</h3>${icon("plus")}</summary><p>${a}</p></details>`).join("\n        ");
  const contactHref = sectionHref(lang, "contact");
  return head({ lang, title: d.title, description, path, altPath, ld, image, imageAlt: d.h1 }) + nav(lang, altPath) + `
<main id="main">
  <section class="case-head wrap">
    <p class="eyebrow">${d.eyebrow}</p>
    <h1>${d.h1}</h1>
    <p class="lede">${d.lede}</p>
    <div class="actions-row"><a class="btn" href="${contactHref}">${d.ctaMain}</a><a class="btn btn--ghost" href="#${sp.prices ? "prices" : "work"}">${d.ctaSecond}</a></div>
    ${duo(hero, lang, true)}
  </section>

  <section class="band band--black">
    <div class="wrap" data-rise=".h2, .lede, .tile">
      <h2 class="h2">${d.incTitle}</h2>
      <p class="lede">${d.incLede}</p>
      <div class="tiles tiles--plain">
        ${d.inc.map(([h, p, to]) => card({ h, p, to })).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="band band--gray">
    <div class="wrap" data-rise=".h2, .lede, .step">
      <h2 class="h2">${c.processTitle}</h2>
      <p class="lede">${c.processLede}</p>
      <ol class="steps">
          ${steps}
      </ol>
    </div>
  </section>

  <section class="band" id="work">
    <div class="wrap" data-rise=".h2, .lede, .proj">
      <h2 class="h2">${d.workTitle}</h2>
      <p class="lede">${d.workLede}</p>
      <ul class="projects">
      ${work}
      </ul>
    </div>
  </section>

  <section class="band band--gray" id="prices">
    <div class="wrap" data-rise=".h2, .lede, .tile, .find-note, .section-cta">
      <h2 class="h2">${d.pricesTitle}</h2>
      <p class="lede">${d.pricesLede}</p>
      ${prices}
      <p class="section-cta"><a class="btn" href="${contactHref}">${d.ctaMain}</a></p>
    </div>
  </section>

${d.about ? `  <section class="band band--gray">
    <div class="wrap founder" data-rise=".portrait, .h2, .body">
      ${founderPhoto ? `<figure class="portrait"><img src="${founderPhoto}" alt="Jean Menezes" width="840" height="1050" loading="lazy"><figcaption><b>Jean Menezes</b><span>${home[lang].sigRole}</span></figcaption></figure>` : ""}
      <h2 class="h2">${d.aboutTitle}</h2>
      <div class="body">${d.about.map(p => `<p>${p}</p>`).join("")}<p class="actions-row"><a class="btn" href="${contactHref}">${d.ctaMain}</a><a class="link" href="${casePath(lang, "adscendo")}">${ui[lang].studioStory}${icon("arrow")}</a></p></div>
    </div>
  </section>

` : ""}  <section class="band faq">
    <div class="wrap" data-rise=".h2, .faq-list details">
      <h2 class="h2">${d.faqTitle}</h2>
      <div class="faq-list">
        ${questions}
      </div>
    </div>
  </section>

  <section class="band band--black">
    <div class="wrap cta-strip" data-rise>
      <div><h2 class="h2">${d.ctaTitle}</h2><p class="lede">${d.ctaText}</p></div>
      <div class="actions-row"><a class="btn" href="${contactHref}">${d.ctaMain}</a></div>
    </div>
  </section>
</main>
` + footer(lang, altPath);
};

// The website cost guide: a direct answer, the sections as headed text with bullet lists, our price tiles
// (same as the websites page), questions and a closing call to action.
const costPageHtml = lang => {
  const d = costPage[lang], sp = servicePages.websites, w = sp[lang];
  const path = costPath(lang), altPath = costPath(other(lang));
  const description = fill(lang, d.description);
  const image = ogImage(cover(projects.find(p => p.slug === sp.hero), lang));
  const faq = d.faq.map(([q, a]) => [q, fill(lang, a)]);
  const org = { "@id": abs("/#org") };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      orgStub(), siteStub(),
      { "@type": "Article", "@id": abs(`${path}#article`), headline: d.h1, description, inLanguage: hreflang(lang), url: abs(path), mainEntityOfPage: abs(path), image: { "@type": "ImageObject", url: abs(image.src), width: image.w, height: image.h }, datePublished: COST_PUBLISHED, dateModified: COST_MODIFIED, author: { "@id": abs("/#jean") }, publisher: org, isPartOf: { "@id": abs("/#website") }, about: { "@type": "Service", "@id": abs(`${servicePath(lang, "websites")}#service`), name: w.name, url: abs(servicePath(lang, "websites")) } },
      founderStub(),
      { "@type": "FAQPage", "@id": abs(`${path}#faq`), inLanguage: hreflang(lang), mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Adscendo", item: abs(homePath(lang)) },
        { "@type": "ListItem", position: 2, name: w.name, item: abs(servicePath(lang, "websites")) },
        { "@type": "ListItem", position: 3, name: d.name, item: abs(path) },
      ] },
    ],
  };
  const body = x => Array.isArray(x) ? `<ul>${x.map(li => `<li>${fill(lang, li)}</li>`).join("")}</ul>` : `<p>${fill(lang, x)}</p>`;
  const tiles = Object.entries(quote).map(([k, q]) => `<article class="tile tile--price"><p class="eyebrow">${chat[lang].tiers[k]}</p><h3>${money(lang, price(q))}</h3><p>${w.regular.replace("{price}", money(lang, q.regular)).replace("{off}", q.off)}</p><ul>${w.priceChips.map(ch => `<li>${ch}</li>`).join("")}</ul></article>`).join("\n        ");
  const questions = faq.map(([q, a], n) => `<details name="faq"${n ? "" : " open"}><summary><h3>${q}</h3>${icon("plus")}</summary><p>${a}</p></details>`).join("\n        ");
  const contactHref = sectionHref(lang, "contact");
  return head({ lang, title: d.title, description, path, altPath, ld, image, imageAlt: d.h1 }) + nav(lang, altPath) + `
<main id="main">
  <section class="case-head wrap">
    <p class="eyebrow"><a href="${servicePath(lang, "websites")}">${w.name}</a> / ${d.eyebrow}</p>
    <h1>${d.h1}</h1>
    <p class="lede">${d.lede}</p>
    <p class="legal-date">${d.updated}</p>
    <div class="actions-row"><a class="btn" href="${contactHref}">${d.ctaMain}</a><a class="btn btn--ghost" href="#prices">${d.ctaSecond}</a></div>
  </section>

  <section class="band">
    <div class="wrap legal guide">
      ${d.sections.map(x => `<article><h2>${x.h}</h2><div>${x.p.map(body).join("")}</div></article>`).join("\n      ")}
    </div>
  </section>

  <section class="band band--gray" id="prices">
    <div class="wrap" data-rise=".h2, .lede, .tile, .find-note, .section-cta">
      <h2 class="h2">${d.pricesTitle}</h2>
      <p class="lede">${w.pricesLede}</p>
      <div class="tiles">
        ${tiles}
      </div>
      <p class="find-note">${chat[lang].fine}</p>
      <p class="section-cta"><a class="btn" href="${contactHref}">${d.ctaMain}</a></p>
    </div>
  </section>

  <section class="band faq">
    <div class="wrap" data-rise=".h2, .faq-list details">
      <h2 class="h2">${d.faqTitle}</h2>
      <div class="faq-list">
        ${questions}
      </div>
    </div>
  </section>

  <section class="band band--black">
    <div class="wrap cta-strip" data-rise>
      <div><h2 class="h2">${d.ctaTitle}</h2><p class="lede">${d.ctaText}</p></div>
      <div class="actions-row"><a class="btn" href="${contactHref}">${d.ctaMain}</a></div>
    </div>
  </section>
</main>
` + footer(lang, altPath);
};

// The AI guides (aiGuides): AI automation and AI agents. An article by Jean in the cost guide's layout:
// sections, questions and a closing call to action, under AI consulting in the breadcrumb. A page with
// `service` also describes that service in its structured data.
const guidePageHtml = (lang, key) => {
  const g = aiGuides[key], d = g[lang], path = guidePath(lang, key), altPath = guidePath(other(lang), key);
  const c = consultoriaPage[lang], cPath = consultoriaPath(lang);
  const image = ogImage(cover(projects.find(p => p.slug === "prospector"), lang));
  const org = { "@id": abs("/#org") };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      orgStub(), siteStub(),
      { "@type": "Article", "@id": abs(`${path}#article`), headline: d.h1, description: d.description, inLanguage: hreflang(lang), url: abs(path), mainEntityOfPage: abs(path), image: { "@type": "ImageObject", url: abs(image.src), width: image.w, height: image.h }, datePublished: g.published, dateModified: g.modified, author: { "@id": abs("/#jean") }, publisher: org, isPartOf: { "@id": abs("/#website") } },
      ...(g.service ? [{ "@type": "Service", "@id": abs(`${path}#service`), name: d.name, serviceType: g.service, url: abs(path), description: d.description, provider: org, audience: smallBusiness(lang), areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Brazil" }] }] : []),
      founderStub(),
      { "@type": "FAQPage", "@id": abs(`${path}#faq`), inLanguage: hreflang(lang), mainEntity: d.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Adscendo", item: abs(homePath(lang)) },
        { "@type": "ListItem", position: 2, name: c.name, item: abs(cPath) },
        { "@type": "ListItem", position: 3, name: d.name, item: abs(path) },
      ] },
    ],
  };
  const body = x => Array.isArray(x) ? `<ul>${x.map(li => `<li>${li}</li>`).join("")}</ul>` : `<p>${x}</p>`;
  const questions = d.faq.map(([q, a], n) => `<details name="faq"${n ? "" : " open"}><summary><h3>${q}</h3>${icon("plus")}</summary><p>${a}</p></details>`).join("\n        ");
  const contactHref = sectionHref(lang, "contact");
  return head({ lang, title: d.title, description: d.description, path, altPath, ld, image, imageAlt: d.h1 }) + nav(lang, altPath) + `
<main id="main">
  <section class="case-head wrap">
    <p class="eyebrow"><a href="${cPath}">${c.name}</a> / ${d.eyebrow}</p>
    <h1>${d.h1}</h1>
    <p class="lede">${d.lede}</p>
    <p class="legal-date">${d.updated}</p>
    <div class="actions-row"><a class="btn" href="${contactHref}">${d.ctaMain}</a><a class="btn btn--ghost" href="#${d.sectionsId}">${d.ctaSecond}</a></div>
  </section>

  <section class="band" id="${d.sectionsId}">
    <div class="wrap legal guide">
      ${d.sections.map(x => `<article><h2>${x.h}</h2><div>${x.p.map(body).join("")}</div></article>`).join("\n      ")}
    </div>
  </section>

  <section class="band faq">
    <div class="wrap" data-rise=".h2, .faq-list details">
      <h2 class="h2">${d.faqTitle}</h2>
      <div class="faq-list">
        ${questions}
      </div>
    </div>
  </section>

  <section class="band band--black">
    <div class="wrap cta-strip" data-rise>
      <div><h2 class="h2">${d.ctaTitle}</h2><p class="lede">${d.ctaText}</p></div>
      <div class="actions-row"><a class="btn" href="${contactHref}">${d.ctaMain}</a></div>
    </div>
  </section>
</main>
` + footer(lang, altPath);
};

// The AI consulting landing page: problem, what the consulting does, how it works, real projects, who runs
// it, questions and a closing call to action. With `waText` (Portuguese, for Meta ads) every main button
// opens WhatsApp; without it (English) they go to the contact chat, plus email. Only `pixel: true` loads
// the Meta Pixel and its cookie banner.
const consultoriaPageHtml = lang => {
  const d = consultoriaPage[lang], t = ui[lang], path = consultoriaPath(lang), altPath = consultoriaPath(other(lang));
  const lead = projects.find(p => p.slug === "prospector");
  const image = ogImage(cover(lead, lang));
  const org = { "@id": abs("/#org") };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      orgStub(), siteStub(),
      { "@type": "WebPage", "@id": abs(path), url: abs(path), name: d.title, description: d.description, inLanguage: hreflang(lang), isPartOf: { "@id": abs("/#website") }, about: { "@id": abs(`${path}#service`) } },
      {
        "@type": "Service", "@id": abs(`${path}#service`), name: d.name, serviceType: "AI implementation consulting", url: abs(path), description: d.description, provider: org, audience: smallBusiness(lang),
        areaServed: { "@type": "Country", name: d.areaServed },
      },
      { "@type": "FAQPage", "@id": abs(`${path}#faq`), inLanguage: hreflang(lang), mainEntity: d.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Adscendo", item: abs(homePath(lang)) },
        { "@type": "ListItem", position: 2, name: d.name, item: abs(path) },
      ] },
    ],
  };
  // Every WhatsApp button carries the same message, so the chat shows where the visitor came from. The
  // href works without JavaScript; the Meta Pixel counts a tap on any wa.me link as Contact. Without
  // `waText` the main button is the site's contact chat, and the nav and footer keep their usual buttons.
  const wa = d.waText && waHref(d.waText), out = ` target="_blank" rel="noopener"`;
  const main = wa ? { href: wa, label: d.ctaWa, attrs: out } : { href: sectionHref(lang, "contact"), label: d.ctaMain, attrs: "" };
  const mainBtn = (label = main.label, cls = "btn") => `<a class="${cls}" href="${main.href}"${main.attrs}>${label}</a>`;
  const pixelOn = d.pixel && META_PIXEL;
  const pixel = pixelOn ? metaPixel() : "", banner = pixelOn ? cookieBanner(d.cookies) : "";
  const card = ([h, p]) => `<article class="tile"><h3>${h}</h3><p>${p}</p></article>`;
  const work = consultoriaPage.work.map(slug => projects.find(p => p.slug === slug)).map(p => projCard(p, lang)).join("\n      ");
  const steps = d.how.map(([h, s], n) => `<li class="step"><p class="num">${String(n + 1).padStart(2, "0")}</p><h3>${h}</h3><p>${s}</p></li>`).join("\n          ");
  const questions = d.faq.map(([q, a], n) => `<details name="faq"${n ? "" : " open"}><summary><h3>${q}</h3>${icon("plus")}</summary><p>${a}</p></details>`).join("\n        ");
  const navCta = wa ? { href: wa, label: d.ctaNav, attrs: out } : undefined;
  return head({ lang, title: d.title, description: d.description, path, altPath, ld, image, imageAlt: d.h1, extra: pixel })
    + nav(lang, altPath, { cta: navCta, offer: false }) + banner + `
<main id="main">
  <section class="case-head wrap">
    <p class="eyebrow">${d.eyebrow}</p>
    <h1>${d.h1}</h1>
    <p class="lede">${d.lede}</p>
    <div class="actions-row">${mainBtn()}<a class="btn btn--ghost" href="#${d.howId}">${d.ctaHow}</a></div>
    ${duo(lead, lang, true)}
    <p class="find-note">${d.heroNote}</p>
  </section>

  <section class="band band--gray">
    <div class="wrap" data-rise=".h2, .lede, .tile">
      <h2 class="h2">${d.problemTitle.replace(". ", ".<br>")}</h2>
      <p class="lede">${d.problemLede}</p>
      <div class="tiles tiles--plain">
        ${d.problems.map(card).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap" data-rise=".h2, .lede, .tile">
      <h2 class="h2">${d.doTitle}</h2>
      <p class="lede">${d.doLede}</p>
      <div class="tiles tiles--plain">
        ${d.do.map(card).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="band band--gray" id="${d.howId}">
    <div class="wrap" data-rise=".h2, .lede, .step, .section-cta">
      <h2 class="h2">${d.howTitle}</h2>
      <p class="lede">${d.howLede}</p>
      <ol class="steps steps--2">
          ${steps}
      </ol>
      <p class="section-cta">${mainBtn(d.howCta)}</p>
    </div>
  </section>

  <section class="band" id="${d.workId}">
    <div class="wrap" data-rise=".h2, .lede, .proj">
      <h2 class="h2">${d.workTitle}</h2>
      <p class="lede">${d.workLede}</p>
      <ul class="projects">
      ${work}
      </ul>
    </div>
  </section>

  <section class="band band--gray">
    <div class="wrap founder" data-rise=".portrait, .h2, .body">
      ${founderPhoto ? `<figure class="portrait"><img src="${founderPhoto}" alt="Jean Menezes" width="840" height="1050" loading="lazy"><figcaption><b>Jean Menezes</b><span>${home[lang].sigRole}</span></figcaption></figure>` : ""}
      <h2 class="h2">${d.aboutTitle}</h2>
      <div class="body">${d.about.map(p => `<p>${p}</p>`).join("")}<p class="actions-row">${mainBtn()}<a class="link" href="${casePath(lang, "adscendo")}">${t.studioStory}${icon("arrow")}</a></p></div>
    </div>
  </section>

  <section class="band faq">
    <div class="wrap" data-rise=".h2, .faq-list details">
      <h2 class="h2">${d.faqTitle}</h2>
      <div class="faq-list">
        ${questions}
      </div>
    </div>
  </section>

  <section class="band band--black">
    <div class="wrap cta-strip" data-rise>
      <div><h2 class="h2">${d.ctaTitle}</h2><p class="lede">${d.ctaText}</p></div>
      <div class="actions-row">${mainBtn()}<a class="btn btn--ghost" href="mailto:${contact.email}?subject=${encodeURIComponent(d.name)}">${d.ctaEmail}</a></div>
    </div>
  </section>
</main>
` + footer(lang, altPath, { cta: wa ? main : undefined });
};

// Every project in one place, the "See all work" page: an asymmetric wall of tiles and no other text.
// Each tile carries the project's name, a few words (`workPage.tiles`) and a screenshot bleeding off its
// corner; its size and picture come from the same entry (site.css lays the sizes out on a 6-column grid).
const workPageHtml = lang => {
  const d = workPage[lang], path = workPath(lang), altPath = workPath(other(lang));
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": abs(path), name: d.h1, description: d.description, inLanguage: hreflang(lang), url: abs(path), isPartOf: { "@id": abs("/#website") }, publisher: { "@id": abs("/#org") },
        mainEntity: { "@type": "ItemList", numberOfItems: projects.length, itemListElement: projects.map((p, n) => ({ "@type": "ListItem", position: n + 1, name: p[lang].name, item: abs(casePath(lang, p.slug)) })) } },
      orgStub(), siteStub(),
    ],
  };
  const tiles = projects.map((p, n) => {
    const x = workPage.tiles[p.slug] || { size: "sq", pic: "wide" };
    const phonePic = x.pic === "phone" && coverPhone(p, lang);
    const im = phonePic || cover(p, lang);
    // Small tiles get a smaller copy of the screenshot (src/thumbs.mjs writes them), big ones the full size.
    const w = phonePic ? 480 : 800, small = im.src.replace(/\.webp$/, `.${w}.webp`);
    const big = x.size === "xl" || x.size === "full";
    const sizes = phonePic ? "(max-width: 720px) 30vw, 16vw" : big ? "(max-width: 720px) 90vw, 66vw" : "(max-width: 720px) 45vw, 28vw";
    const srcset = existsSync(join(ROOT, small)) ? ` srcset="${small} ${w}w, ${im.src} ${im.w}w" sizes="${sizes}"` : "";
    const pic = `<img src="${im.src}"${srcset} width="${im.w}" height="${im.h}" alt=""${n === 0 ? ` fetchpriority="high"` : ` loading="lazy"`} decoding="async">`;
    return `<li class="wt wt--${x.size}${phonePic ? " wt--phone" : ""}${p.window ? " wt--window" : ""}"${p.tint ? ` style="--tint:${p.tint}"` : ""}${cursorTo(p)}>
        <a href="${casePath(lang, p.slug)}"><h2>${p[lang].name}</h2><p>${x[lang]}</p><span class="wt-pic">${pic}</span></a>
      </li>`;
  }).join("\n      ");
  return head({ lang, title: d.title, description: d.description, path, altPath, ld, image: ogImage(cover(projects[0], lang)), imageAlt: d.h1 }) + nav(lang, altPath) + `
<main id="main">
  <section class="wall wrap">
    <h1 class="sr-only">${d.h1}</h1>
    <ul class="wall-grid">
      ${tiles}
    </ul>
  </section>
</main>
` + footer(lang, altPath);
};

// The partner program, led by AI consulting: the rate, what the client gains, who we work for, who can be a partner, how it works, questions and a sign-up form that emails Jean
// through /api/lead (he replies with the partner materials). Reached from the footer only, so the nav's
// launch-offer strip is off and the nav and footer buttons point to the form.
const partnerPageHtml = lang => {
  const d = partnerPage[lang], f = d.form, path = partnerPath(lang), altPath = partnerPath(other(lang));
  const rate = partnerPage.rate;
  // The earnings example in the questions: the integrated website at its launch price, and the rate of it.
  const site = price(quote.complex);
  const faq = d.faq.map(([q, a]) => [q, a.replace("{site}", money(lang, site)).replace("{cut}", money(lang, Math.round(site * rate / 100)))]);
  const org = { "@id": abs("/#org") };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      orgStub(), siteStub(),
      { "@type": "WebPage", "@id": abs(path), url: abs(path), name: d.title, description: d.description, inLanguage: hreflang(lang), isPartOf: { "@id": abs("/#website") }, publisher: org },
      { "@type": "FAQPage", "@id": abs(`${path}#faq`), inLanguage: hreflang(lang), mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Adscendo", item: abs(homePath(lang)) },
        { "@type": "ListItem", position: 2, name: d.name, item: abs(path) },
      ] },
    ],
  };
  const cta = { href: "#form", label: d.ctaMain, attrs: "" };
  const steps = d.how.map(([h, s], n) => `<li class="step"><p class="num">${String(n + 1).padStart(2, "0")}</p><h3>${h}</h3><p>${s}</p></li>`).join("\n          ");
  const questions = faq.map(([q, a], n) => `<details name="faq"${n ? "" : " open"}><summary><h3>${q}</h3>${icon("plus")}</summary><p>${a}</p></details>`).join("\n        ");
  const card = ([h, p]) => `<article class="tile"><h3>${h}</h3><p>${p}</p></article>`;
  const opt = `<small>${f.optional}</small>`;
  const fail = f.fail.replace("{email}", `<a href="mailto:${contact.email}">${contact.email}</a>`).replace("WhatsApp", `<a href="${waHref(d.name)}" target="_blank" rel="noopener">WhatsApp</a>`);
  // Copy for the script below: the email's labels and subject, and the button and status texts.
  const js = { labels: [f.name, f.email, f.phone, f.work, f.note], subject: f.subject, sending: f.sending, ok: f.ok, fail, page: abs(path) };
  // Its own share image (src/og-partners.mjs): the rate in big type over the H1, on black.
  const image = { src: `/assets/og/partners${lang === "en" ? "" : ".pt"}.jpg`, w: 1200, h: 630 };
  const imageAlt = lang === "en"
    ? `Adscendo. AI referral partner program: ${rate}% in large white type, above the line "${d.h1}"`
    : `Adscendo. Programa de parceiros de IA: ${rate}% em letras grandes e brancas, acima da frase "${d.h1}"`;
  // `pixel: true` (the Portuguese page, where the partner ads on Meta send people): Meta Pixel behind the
  // consulting page's cookie banner; a sent form counts as Lead.
  const pixelOn = d.pixel && META_PIXEL;
  return head({ lang, title: d.title, description: d.description, path, altPath, ld, image, imageAlt, extra: pixelOn ? metaPixel() : "" })
    + nav(lang, altPath, { cta, offer: false }) + (pixelOn ? cookieBanner(consultoriaPage.pt.cookies) : "") + `
<main id="main">
  <section class="case-head wrap">
    <p class="eyebrow">${d.eyebrow}</p>
    <h1>${d.h1}</h1>
    <p class="lede">${d.lede}</p>
    <div class="actions-row"><a class="btn" href="#form">${d.ctaMain}</a><a class="btn btn--ghost" href="#how">${d.ctaSecond}</a></div>
  </section>

  <section class="band">
    <div class="wrap" data-rise=".tile">
      <h2 class="sr-only">${d.rateHeading}</h2>
      <div class="tiles tiles--2 partner-rate">
        <article class="tile"><p class="eyebrow">${d.rateLabel}</p><h3>${rate}%</h3><p>${d.rateText}</p><ul>${d.services.map(x => `<li>${x}</li>`).join("")}</ul></article>
        <article class="tile"><p class="eyebrow">${d.gainsLabel}</p><h3>${d.gainsTitle}</h3><ul>${d.gains.map(x => `<li>${x}</li>`).join("")}</ul></article>
      </div>
    </div>
  </section>

  <section class="band band--gray">
    <div class="wrap" data-rise=".h2, .lede, .tile">
      <h2 class="h2">${d.audienceTitle}</h2>
      <p class="lede">${d.audienceLede}</p>
      <div class="tiles tiles--plain">
        ${d.audience.map(card).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap" data-rise=".h2, .lede, .tile, .partner-note">
      <h2 class="h2">${d.partnersTitle}</h2>
      <p class="lede">${d.partnersLede}</p>
      <div class="tiles tiles--plain tiles--asym">
        ${d.partners.map(card).join("\n        ")}
      </div>
      <p class="partner-note">${d.partnersNote}</p>
    </div>
  </section>

  <section class="band band--gray" id="how">
    <div class="wrap" data-rise=".h2, .step">
      <h2 class="h2">${d.howTitle}</h2>
      <ol class="steps">
          ${steps}
      </ol>
    </div>
  </section>

  <section class="band faq">
    <div class="wrap" data-rise=".h2, .faq-list details">
      <h2 class="h2">${d.faqTitle}</h2>
      <div class="faq-list">
        ${questions}
      </div>
    </div>
  </section>

  <section class="band band--gray" id="form">
    <div class="wrap pform-wrap">
      <div><h2 class="h2">${d.formTitle}</h2><p class="lede">${d.formLede}</p></div>
      <form class="pform" data-pform novalidate>
        <label><span>${f.name}</span><input name="name" autocomplete="name" maxlength="100" required></label>
        <label><span>${f.email}</span><input name="email" type="email" autocomplete="email" maxlength="200" required></label>
        <label><span>${f.phone} ${opt}</span><input name="phone" type="tel" autocomplete="tel" maxlength="40"></label>
        <label><span>${f.work} ${opt}</span><input name="work" maxlength="200" placeholder="${f.workHint}"></label>
        <label><span>${f.note} ${opt}</span><textarea name="note" rows="3" maxlength="2000"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p><button class="btn" type="submit">${f.send}</button></p>
        <p class="pform-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>
</main>
<script>(function(){var C=${JSON.stringify(js).replace(/</g, "\\u003c")},F=document.querySelector("[data-pform]"),S=F.querySelector(".pform-status"),B=F.querySelector("button");F.addEventListener("submit",function(e){e.preventDefault();if(B.disabled)return;var v=function(n){return F.elements[n].value.trim()};if(!F.checkValidity()||!v("name")){F.reportValidity();return}if(v("website")){F.classList.add("is-sent");S.textContent=C.ok;return}var t=B.textContent;B.disabled=true;B.textContent=C.sending;S.textContent="";S.classList.remove("is-error");var fields=["name","email","phone","work","note"].map(function(n,i){return[C.labels[i],v(n)]}).concat([["Page",C.page]]).filter(function(x){return x[1]});fetch("/api/lead",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({subject:C.subject.replace("{name}",v("name")),replyTo:v("email"),fields:fields})}).then(function(r){if(!r.ok)throw r;F.classList.add("is-sent");S.textContent=C.ok;window.track&&track("partner_signup")}).catch(function(){S.innerHTML=C.fail;S.classList.add("is-error");B.disabled=false;B.textContent=t})})})()</script>
` + footer(lang, altPath, { cta });
};

// The page Vercel serves at any address that doesn't exist (404.html at the root): kept out of search, with
// the way back in both languages.
const notFoundPage = () => {
  const lang = "en", ld = { "@context": "https://schema.org", "@type": "WebPage", name: "Page not found", inLanguage: "en" };
  return head({ lang, title: "Page not found | Adscendo", description: "This page doesn't exist. Go to the Adscendo home page, see our work or start a project.", path: "/404", altPath: "/pt", ld, image: ogImage(cover(projects[0], lang)), imageAlt: "Adscendo", noindex: true }) + nav(lang, "/pt") + `
<main id="main">
  <section class="case-head wrap">
    <p class="eyebrow">404</p>
    <h1>This page doesn't exist.</h1>
    <p class="lede">The address may have changed, or it has a typo. <span lang="pt-BR">Esta página não existe: <a href="/pt">ir para o site em português</a>.</span></p>
    <div class="actions-row"><a class="btn" href="/">Go to the home page</a><a class="btn btn--ghost" href="${workPath("en")}">See our work</a></div>
  </section>
</main>
` + footer(lang, "/pt");
};
const privacyPage = lang => {
  const d = privacy[lang], path = privacyPath(lang), altPath = privacyPath(other(lang));
  const ld = { "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", "@id": abs(path), name: d.title, inLanguage: hreflang(lang), url: abs(path), isPartOf: { "@id": abs("/#website") }, publisher: { "@id": abs("/#org") } }, orgStub(), siteStub()] };
  return head({ lang, title: `${d.title} | Adscendo`, description: d.lede, path, altPath, ld, image: ogImage(cover(projects[0], lang)), imageAlt: "Adscendo" }) + nav(lang, altPath) + `
<main id="main">
  <section class="case-head wrap">
    <h1>${d.title}</h1>
    <p class="lede">${d.lede}</p>
    <p class="legal-date">${d.updated}</p>
  </section>
  <section class="band">
    <div class="wrap legal">
      ${d.sections.map(x => `<article><h2>${x.h}</h2><div>${x.p.map(t => `<p>${t}</p>`).join("")}</div></article>`).join("\n      ")}
    </div>
  </section>
</main>
` + footer(lang, altPath);
};

// Files whose content this build changed: their pages get today's date as <lastmod> in the sitemap.
const changed = new Set();
const write = (rel, html) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  if (!existsSync(file) || readFileSync(file, "utf8") !== html) changed.add(rel);
  writeFileSync(file, html);
  console.log("wrote", rel);
};

for (const lang of LANGS) {
  const prefix = lang === "en" ? "" : "pt/";
  write(`${prefix}index.html`, homePage(lang));
  write(`${prefix}work/index.html`, workPageHtml(lang));
  projects.forEach((p, i) => write(`${prefix}work/${p.slug}/index.html`, casePage(lang, i)));
  write(`${prefix}${aiPage[lang].slug}/index.html`, aiPageHtml(lang));
  write(`${prefix}${consultoriaPage[lang].slug}/index.html`, consultoriaPageHtml(lang));
  for (const key in servicePages) write(`${prefix}${servicePages[key][lang].slug}/index.html`, servicePageHtml(lang, key));
  write(`${prefix}${costPage[lang].slug}/index.html`, costPageHtml(lang));
  for (const key of Object.keys(aiGuides)) write(`${prefix}${aiGuides[key][lang].slug}/index.html`, guidePageHtml(lang, key));
  write(`${prefix}${partnerPage[lang].slug}/index.html`, partnerPageHtml(lang));
  write(`${prefix}${privacy[lang].slug}/index.html`, privacyPage(lang));
}

// vercel.json: serve the home page at each section's clean address (serve.mjs does the same locally).
const vercelFile = join(ROOT, "vercel.json");
const vercel = JSON.parse(readFileSync(vercelFile, "utf8"));
vercel.rewrites = LANGS.map(lang => ({
  source: `${base(lang)}/(${[...new Set(Object.values(sections).map(s => s[lang]))].join("|")})`,
  destination: homePath(lang),
}));
write("vercel.json", JSON.stringify(vercel, null, 2) + "\n");

// Every page with its English name and description, for the sitemap and llms.txt.
const pages = [
  { paths: ["/", "/pt"], name: "Home", desc: fill("en", home.en.description) },
  ...Object.keys(servicePages).map(key => ({ paths: [servicePath("en", key), servicePath("pt", key)], name: servicePages[key].en.name, desc: fill("en", servicePages[key].en.description) })),
  { paths: [costPath("en"), costPath("pt")], name: costPage.en.name, desc: fill("en", costPage.en.description) },
  { paths: [consultoriaPath("en"), consultoriaPath("pt")], name: consultoriaPage.en.name, desc: consultoriaPage.en.description },
  ...Object.keys(aiGuides).map(key => ({ paths: [guidePath("en", key), guidePath("pt", key)], name: aiGuides[key].en.name, desc: aiGuides[key].en.description })),
  { paths: [aiPath("en"), aiPath("pt")], name: aiPage.en.name, desc: fill("en", aiPage.en.description) },
  { paths: [workPath("en"), workPath("pt")], name: workPage.en.h1.replace(/\.$/, ""), desc: workPage.en.description },
  { paths: [partnerPath("en"), partnerPath("pt")], name: partnerPage.en.name, desc: partnerPage.en.description },
  ...projects.map(p => ({ paths: [casePath("en", p.slug), casePath("pt", p.slug)], name: p.en.name, desc: p.en.description })),
];
const pairs = pages.map(p => p.paths);

// Search engines and AI assistants (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot,
// Claude-SearchBot…) may read every page: being quoted by them is the point. Only the form endpoint is off.
write("404.html", notFoundPage());
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n${SITE ? `\nSitemap: ${SITE}/sitemap.xml\n` : ""}`);

if (SITE) {
  // <lastmod> moves only when the page itself changed; otherwise it keeps the date already in the sitemap.
  const sitemapFile = join(ROOT, "sitemap.xml");
  const before = existsSync(sitemapFile) ? Object.fromEntries([...readFileSync(sitemapFile, "utf8").matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(m => [m[1], m[2]])) : {};
  const today = new Date().toISOString().slice(0, 10);
  const fileOf = loc => `${loc === "/" ? "" : loc.slice(1) + "/"}index.html`;
  const lastmod = loc => (!changed.has(fileOf(loc)) && before[SITE + loc]) || today;
  const alts = ([en, pt]) => `<xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/><xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE}${pt}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${en}"/>`;
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pairs, [privacyPath("en"), privacyPath("pt")]].flatMap(pair => pair.map(loc => `  <url><loc>${SITE}${loc}</loc><lastmod>${lastmod(loc)}</lastmod>${alts(pair)}</url>`)).join("\n")}
</urlset>
`);
}

// A plain summary for AI assistants and search agents (llmstxt.org): what Adscendo is, prices, the
// questions from the home page and every page in both languages.
const en = home.en;
write("llms.txt", `# Adscendo

> ${fill("en", en.description)}

Adscendo is the web design and development studio of Jean Menezes, founded in October 2026. It builds websites and apps for small and mid-size businesses in the United States, Brazil and elsewhere, in English and Portuguese. English site at ${SITE}/, Portuguese at ${SITE}/pt.

## Services

${[...Object.keys(servicePages).map(k => ({ h: servicePages[k].en.name, url: servicePath("en", k), p: fill("en", servicePages[k].en.description) })), { h: consultoriaPage.en.name, url: consultoriaPath("en"), p: consultoriaPage.en.description }, { h: aiPage.en.name, url: aiPath("en"), p: fill("en", aiPage.en.description) }].map(x => `- [${x.h}](${SITE}${x.url}): ${strip(x.p)}`).join("\n")}

## Website cost in the US (2026)

From our guide at ${SITE}${costPath("en")}:

${costPage.en.sections[0].p[1].map(x => `- ${strip(fill("en", x))}`).join("\n")}

## Prices (USD)

${Object.entries(quote).map(([k, q]) => `- ${chat.en.tiers[k]}: ${money("en", q.regular)}, or ${money("en", price(q))} with the ${q.off}% launch discount`).join("\n")}
- ${chat.en.fine}

## Questions

${en.faq.map(([q, a]) => `### ${q}\n\n${strip(fill("en", a))}`).join("\n\n")}

## Pages

${pages.map(({ paths: [enPath, ptPath], name, desc }) => `- [${name}](${SITE}${enPath}): ${strip(desc)} Portuguese: ${SITE}${ptPath}`).join("\n")}

## Em português

${fill("pt", home.pt.description)} Site em português: ${SITE}/pt. Nossos preços são em dólar: usamos a mesma tabela para clientes no Brasil e nos Estados Unidos.

${home.pt.faq.map(([q, a]) => `### ${q}\n\n${strip(fill("pt", a))}`).join("\n\n")}

## Contact

- Start a project (chat with a first estimate): ${SITE}${sectionHref("en", "contact")}
- Email: ${contact.email}
- WhatsApp: ${contact.whatsappLabel}
- LinkedIn: ${contact.linkedin}
- Instagram: ${contact.instagram}
- Google Business Profile: ${contact.google}
`);
