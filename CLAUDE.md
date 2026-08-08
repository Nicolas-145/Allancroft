# CLAUDE.md: Allancroft Auto Repair website

This file is the standing context for this project. Read it before every task.
The goal of this website is **trust and conversion**: a driver who lands here should
believe Allancroft is a real, local, honest shop and should call or book within seconds.

## Writing rule (non-negotiable)

**Never use em-dashes (—) anywhere in this project**, not in page copy, headings, meta
text, comments, commit messages, or this file. Use periods, commas, or rephrase instead.
En-dashes in number/day ranges (e.g. "Mon–Fri 8:00–17:30") are fine.

## Stack decision

- Build as a **static site**: plain HTML, CSS, and a small amount of vanilla JS. No React, no Base44.
- Recommended generator: **Astro** (components for header/footer/NAP so they never drift, full control of `<head>`, schema and hreflang per page, ships near-zero JS by default, which keeps Core Web Vitals green). Hand-coded multi-page HTML is acceptable for v1 if simpler, but use one shared partial for the header, footer, and NAP block so they cannot fall out of sync.
- Deploy target: **Vercel** (project "allancroft", linked locally via `.vercel/project.json`). No connected git remote, so deploys are pushed straight from local files with `vercel --prod`, not triggered by `git push`. The appointment form posts to **Formspree** (`formEndpoint` in `src/data/site.ts`) rather than a platform-specific forms feature, so it isn't tied to the hosting choice.
- No browser storage APIs unless explicitly needed. Keep all state in memory.

## Canonical business facts

Use these exactly. Anything marked CONFIRM must be verified with the owner before publishing.
**Never invent a founding year, a certification, an award, or a technician name.** If a fact
is unknown, leave the placeholder visible in the build and flag it, do not fabricate.

- **Business name (canonical):** **Allancroft**, owner-confirmed to match the Google Business Profile exactly. Use this everywhere on the site: nav, hero, meta titles/descriptions, and the JSON-LD `name` field. (Some directories still list "Allancroft Service Station" / "Allancroft Auto Repair"; those are NAP inconsistencies to fix off-site, not names to use here.) **Exception:** the footer copyright line alone uses the full registered legal name instead, per owner voice-confirmation: "Allancroft Service Station Inc" (EN) / "Allancroft Station de Service Inc" (FR), stored as `dict.footer.legalName` in `src/i18n/{en,fr}.ts`. This is intentional, not a NAP inconsistency to "fix" back to plain "Allancroft".
- **Address:** 149 Elm Avenue, Beaconsfield, QC H9W 2E1
- **Phone:** (514) 697-4471 → always link as `tel:+15146974471`
- **Hours:** Mon–Fri 8:30–17:00, Sat 9:00–12:00 (extended to 8:30–17:30 during the bi-annual tire-swap rush, roughly late Oct-early Nov and mid-to-late Apr, computed by `isTireSeason()`/`getSaturdayHours()` in `src/data/site.ts`), Sun closed
- **Geo:** 45.4332922, -73.8560632 (from the Google Business Profile; matches the JSON-LD)
- **Google Business Profile URL:** the real place URL (reviews tab) is stored as `BUSINESS.gbpReviewUrl` in `src/data/site.ts`; the hero rating pill and the "Read all our reviews on Google" button both link to it (`target="_blank"`, `rel="noopener"`).
- **Area served:** Beaconsfield, Kirkland, Pointe-Claire, Baie-d'Urfé, Dollard-des-Ormeaux, Pierrefonds (West Island of Montreal)
- **Google rating:** 4.3 stars, 53 reviews. The JSON-LD schema uses the exact number (53); on-page copy (hero pill, reviews section, "Read Our Reviews" button) intentionally displays it as "53+" so it stays true without needing maintenance as new reviews come in. Do not "fix" these to match exactly, that's by design. If the real count is ever confirmed higher, update `BUSINESS.rating.count` in `src/data/site.ts` (which both the schema and the "+" display read from) to the new real number.
- **Founding year:** 1976 (owner-confirmed; stored as `BUSINESS.foundingYear` in `src/data/site.ts`)
- **Warranty:** Parts are covered for 1 year and/or 20,000 km against defects unless otherwise stated. Labour is not separately guaranteed, but if a repair was done incorrectly on Allancroft's end, the work itself is warrantied. Owner-confirmed; see the FAQ "Do you stand behind your repairs if something goes wrong later?" for full wording.
- **Certifications:** CONFIRM (CAA-Québec, Clé verte, NAPA AutoPro, SAAQ mandataire). Show a badge ONLY if real.
- **Services (8):** Oil Changes, Brake Repair, Tire Service, Engine Diagnostics, Battery Replacement, Suspension & Steering, General Maintenance, Seasonal Inspections.

## Design system (match the demo, then sharpen it)

Keep the look the owner already approved: deep navy + warm orange, clean and friendly.
Improve spacing, motion, and polish. Do not redesign from scratch.

**Color tokens (CSS variables):**
```css
--navy:        #1F2D4F;  /* headings, header bg */
--navy-deep:   #182238;  /* footer bg */
--orange:      #E97B36;  /* primary CTA, accents, stars, eyebrow labels */
--orange-dark: #D86A28;  /* CTA hover */
--peach:       #FCE9DC;  /* icon chip backgrounds */
--bg-light:    #F4F5F7;  /* alternating section background */
--card:        #FFFFFF;
--text:        #5B6472;  /* body */
--text-strong: #1F2D4F;  /* headings */
--green:       #2BA66A;  /* "Open now" status */
--line:        #E7E9EE;  /* hairlines, card borders */
```

**Typography:** rounded, confident display font for headings (Fredoka or Baloo 2 vibe), clean neutral sans for body (Inter). **Self-host both as woff2 with `font-display: swap`** (do not hotlink Google Fonts; it hurts LCP and adds a third party).

Exception: the homepage hero H1 uses Montserrat at weight 800 (`--font-hero` / `font-hero` utility in `src/styles/global.css`), self-hosted via Fontsource same as the rest, not a live Google Fonts link. Every other heading still uses Fredoka via `--font-display`; do not change that token to reuse Montserrat elsewhere without deciding it sitewide first.

**Layout pattern (repeat per section):** centered container (max ~1180px), generous vertical padding (~96px desktop / 56px mobile). Each section opens with a small orange uppercase letter-spaced **eyebrow** (e.g. "WHAT WE DO", "GOOGLE REVIEWS"), then a large navy H2, then a grey one-line subtitle.

**Components:**
- Cards: white, ~16px radius, soft shadow, thin `--line` border, orange icon chip (`--peach` bg).
- Buttons: pill-shaped. Primary = solid orange with white text and a phone icon. Secondary = outline.
- Hero: dark photo with a navy gradient overlay, a rating pill at top ("★ 4.3 stars, 53 reviews on Google", linked to the GBP), big white H1, short subtext, a single primary Call button, a trust line, and a live "Open now" status. Add a scroll-cue chevron. Two-column on desktop: a compact white callback-request card (Name, Phone, "What's the issue?") sits to the right of the hero copy, stacking below it on mobile.
- Header nav: links are exactly **Services, About, Reviews, Contact** (no "Book"; the orange Call button and the hero/service-card CTAs reach the form), **right-aligned** next to the orange Call button. The header is **transparent at the top of the page** (blending into the hero) and transitions to **solid navy with a subtle shadow once scrolled** (keep the condense behaviour). The language toggle is a simple **"FR" text link styled like the other nav items** (a disabled placeholder until Phase 2 wires real `/fr/` pages), not a pill. On desktop the links show and the hamburger is hidden; on mobile only the hamburger shows.

## Motion (tasteful, not flashy)

- Scroll-reveal: sections and cards fade and slide up ~16px on enter (IntersectionObserver, staggered for grids).
- Cards lift slightly on hover with a softer shadow.
- Header: sticky; condense (smaller padding, subtle shadow) after ~40px scroll.
- Smooth scroll for in-page nav anchors.
- **Always wrap motion in `@media (prefers-reduced-motion: reduce)`** and disable it there.

## Conversion rules (non-negotiable)

- **Sticky header with a visible `tel:` call button at all times.** On mobile, also a floating "Call Now" button bottom-right.
- Every phone number anywhere is a `tel:+15146974471` link.
- The hero rating pill links to the real Google reviews page.
- Appointment form: wire it to a real backend (Netlify Forms / Formspree / serverless) that emails or texts the owner instantly. Add a honeypot field, a real success confirmation message, and keep the fields lean (drop "preferred time" to a morning/afternoon choice, make email truly optional). Remove the "this does not confirm your appointment" black-hole disclaimer; the form subtext and success message read "We'll get back to you to confirm your appointment." Fields include an optional "Preferred date" (native date input) alongside the morning/afternoon time choice.
- Service cards use a "Book this service" CTA that scrolls to the appointment form and pre-selects that service in the "Service needed" dropdown (the per-service detail pages do not exist yet).
- Final CTA band before the footer stays punchy and call-first.

## SEO + compliance rules (apply to every page)

- Unique hand-written `<title>` (≤60 chars, keyword + city) and meta description (≤155 chars, with the phone number) per page.
- One H1 per page. Proper H2/H3 hierarchy.
- Descriptive `alt` text on every image; `title` on any map embed.
- **AutoRepair JSON-LD** schema in `<head>` on the homepage (name, address, geo, phone, hours, areaServed, aggregateRating that matches the visible 4.3/53). `Service` schema on each service page, `FAQPage` on the FAQ, `BreadcrumbList` on internal pages. Validate in Google Rich Results Test. Never mark up anything not visible on the page.
- Open Graph + Twitter Card tags with a 1200×630 image.
- **Bilingual under Bill 96:** real `/fr/` and `/en/` (or `/`) URL structure with `hreflang` (including `x-default`), not a JS toggle that swaps text on one URL. French must be equivalent in content and quality. Use Quebec French ("courriel", "pneus d'hiver").
- `sitemap.xml` (list FR + EN URLs) and `robots.txt` referencing it.
- Performance: hero image as WebP/AVIF ≤150KB, `width`/`height` on all images, `loading="lazy"` below the fold, preload the hero. Replace the live Google Map iframe with a static map image + "Open in Google Maps" link (load the live map only on click).
- Accessibility (WCAG 2.2 AA): visible focus indicators (never bare `outline:none`), real `<label>`s on inputs, ≥4.5:1 text contrast, ≥24px tap targets, language toggle as a real `<button>`.
- **Law 25 (Quebec):** privacy policy page (EN + FR) naming a privacy officer; cookie consent only if you add tracking. Prefer Plausible over GA4 to avoid the consent overhead.

## Page inventory

Homepage sections (single scroll, matching the demo order): Hero → Services grid ("Book this service" cards) → Reviews (auto-advancing carousel of the real Google reviews, linked to GBP; add more as they come in) → About / Why Choose Us → Appointment form → Contact & Hours (full week of hours with current-day highlight and live open/closed status, static map) → CTA band → Footer (full clickable NAP, hours, nav, privacy + accessibility links, current-year copyright rendered dynamically). The language switch lives in the top nav, not the footer.

Additional pages (Phase 2+, EN + FR each): individual service pages (8), About/Team, Warranty, FAQ, Reviews, Contact, Book, Privacy, Accessibility, custom 404.

## Hard rule

Do not fabricate trust claims, certifications, dates, names, or review content. When a fact
is missing, surface a clearly marked placeholder and stop, so the owner can fill it in.
