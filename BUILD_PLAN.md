# BUILD_PLAN.md — Allancroft website

Work through this in order. Feed Claude Code one numbered block at a time, in Plan mode for
anything that touches many files. Check each item off as it ships. The detailed reasoning
behind each item lives in the critique report; this is the execution list.

---

## Phase 0 — Confirm these facts FIRST (blocks honest trust signals)

You cannot build a trustworthy site on guesses. Get these from Jonathan before Phase 1.
Anything still unknown stays as a visible placeholder, never invented.

- [ ] Canonical business name (must match the Google Business Profile exactly)
- [x] Founding year ("since ____") -> 1976
- [ ] Owner name + short story (how long, family-owned?)
- [ ] Technician first names + years + specialties (optional but high-trust)
- [x] Real warranty terms, if any (numbers beat slogans) -> 1 year / 20,000 km on parts; labour warrantied only if the error was Allancroft's
- [ ] Certifications actually held (CAA-Québec, Clé verte, NAPA, SAAQ mandataire). None? Then show none.
- [ ] Real photos: storefront with signage, each bay, waiting area, owner/team, a before/after or two
- [ ] Payment methods accepted (Interac, credit, e-Transfer)
- [ ] Does he own a domain (e.g. allancroft.ca)? Where is DNS?
- [ ] Who writes the Quebec French copy, and by when?
- [ ] Where should form leads go (email + phone for instant notification)?
- [ ] Confirm the Google reviews link / Place ID for the rating pill and review embed

## Phase 1 — Foundations (highest ROI per hour)

1. [ ] Scaffold the static project (Astro recommended) with shared header/footer/NAP partials.
2. [ ] Build the homepage matching the approved demo layout, using the design system in CLAUDE.md, with the motion and conversion rules applied.
3. [ ] Sticky header + mobile floating "Call Now"; every phone number as a `tel:` link.
4. [ ] Wire the appointment form to a real backend (Netlify Forms is simplest) with honeypot, success state, and instant owner notification. Remove the black-hole disclaimer.
5. [ ] Hand-written `<title>` + meta description on every page; correct heading hierarchy; alt text everywhere.
6. [ ] AutoRepair JSON-LD on the homepage (rating must match 4.4 / 49). Validate in Rich Results Test.
7. [ ] Open Graph + Twitter Card tags + a 1200×630 OG image.
8. [ ] Replace the live map iframe with a static map image + "Open in Google Maps".
9. [ ] sitemap.xml + robots.txt; custom 404 page.
10. [ ] Run Lighthouse: target mobile performance ≥80, accessibility ≥95. Fix regressions before moving on.

## Phase 2 — Bilingual + trust depth

1. [ ] Real `/fr/` + `/en/` URL structure with hreflang and x-default. Not a toggle.
2. [ ] Translate every page into Quebec French (equivalent quality, Bill 96).
3. [ ] Trust badges row under the hero (only real ones).
4. [ ] Reviews section: embed 6+ reviews with names + dates, linked to the GBP. Rating pill links out too.
5. [ ] About / Team page with owner story and real photos.
6. [ ] Warranty page (only if a real warranty exists).
7. [ ] FAQ page with FAQPage schema (10–15 real questions: walk-ins, makes serviced, payment, warranty, French service, SAAQ, tire storage).
8. [ ] Privacy policy + accessibility statement (EN + FR), privacy officer named (Law 25).

## Phase 3 — Service + local pages (SEO reach)

1. [ ] One page per service (8), EN + FR, 400+ words each, unique content, Service schema, cross-links. Template: what it is, signs you need it, Allancroft's process, "free written estimate, no work without authorization", warranty line, 2 relevant review quotes, call/book CTA.
2. [ ] City pages for Kirkland, Pointe-Claire, Baie-d'Urfé, DDO, Pierrefonds (unique content, local landmarks).
3. [ ] Dedicated `/book/` page (also lets Google Ads point somewhere clean).

## Phase 4 — Off-site (this is where the trust actually compounds)

These are not website code. They move the needle more than anything above. Jonathan does these.

1. [ ] Optimize the Google Business Profile (primary category "Auto repair shop", secondary categories, 750-char description, 20–30 real photos, weekly posts).
2. [ ] Same-day SMS review request to every paying customer with the direct review link. Target 5–10/month, reply to all reviews.
3. [ ] Fix NAP across Yellowpages.ca, Yelp.ca, 411.ca, Apple/Bing Maps, Facebook, n49, Cylex, etc. One canonical name + address + phone everywhere.
4. [ ] If the shop qualifies: apply to CAA-Québec Approved + Clé verte (multi-week cycles, run in parallel).
5. [ ] Plausible (or GA4) + Google Search Console + Bing Webmaster; set conversion events for `tel:` clicks and form submits.

---

## Definition of done for launch (Phase 1+2)

- Loads fast on a phone, call button always visible, form actually delivers a lead and notifies Jonathan.
- French and English both real and equivalent.
- Every trust claim on the page is true and verifiable.
- Schema validates, no console errors, Lighthouse accessibility ≥95.
- NAP on the site matches the Google Business Profile exactly.
