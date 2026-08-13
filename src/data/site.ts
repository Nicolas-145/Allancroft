// Single source of truth for all business facts. Header, footer, contact
// section, and JSON-LD all read from here so the NAP can never drift.
// Anything marked CONFIRM/TODO must be verified with the owner before launch.

export const BUSINESS = {
  // Canonical name, owner-confirmed to match the Google Business Profile exactly.
  name: "Allancroft",
  // Legal/long form, if ever needed. Keep visible name as `name` above.
  tagline: "Auto Repair",

  // Owner-confirmed founding year.
  foundingYear: 1976,

  address: {
    street: "149 Elm Avenue",
    city: "Beaconsfield",
    region: "QC",
    postalCode: "H9W 2E1",
    country: "CA",
  },

  // Always link phone as tel:href. Display form is for humans.
  phone: {
    href: "tel:+15146974471",
    display: "(514) 697-4471",
  },

  // Real business coordinates, taken from the Google Business Profile.
  geo: {
    lat: 45.4332922,
    lng: -73.8560632,
  },

  // Must match the visible hero rating pill AND the JSON-LD aggregateRating.
  // Owner-confirmed 4.3 / 53, matched in CLAUDE.md and the JSON-LD.
  rating: {
    value: 4.3,
    count: 53,
  },

  // Real Google Business Profile place URL (opens the reviews tab).
  gbpReviewUrl:
    "https://www.google.com/maps/place/Allancroft/@45.4315945,-73.8544608,15z/data=!4m8!3m7!1s0x41aacc4c03505377:0x514178b19ba9a0fa!8m2!3d45.4332922!4d-73.8560632!9m1!1b1!16s%2Fg%2F1td2m30b?entry=ttu&g_ep=EgoyMDI2MDYxMC4wIKXMDSoASAFQAw%3D%3D",
  // Static map "Open in Google Maps" target (directions).
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=149+Elm+Avenue+Beaconsfield+QC+H9W+2E1",

  email: null as string | null, // none published yet
} as const;

export const AREA_SERVED = [
  "Beaconsfield",
  "Kirkland",
  "Pointe-Claire",
  "Baie-d'Urfé",
  "Dollard-des-Ormeaux",
  "Pierrefonds",
] as const;

// day: 0 = Sunday … 6 = Saturday. Times in 24h minutes from midnight. No
// label/display text here. Those are locale-dependent (12h AM/PM in English,
// 24h "h" notation in Quebec French) and are computed by
// src/i18n/utils.ts#formatHoursRange from these minutes, with day names
// coming from the active dictionary's `hours.days`. Single source of truth
// for the times, so the two languages can never show different hours.
type HoursRow = {
  day: number;
  // null = closed
  open: number | null;
  close: number | null;
};

const t = (h: number, m = 0) => h * 60 + m;

export const HOURS: HoursRow[] = [
  { day: 1, open: t(8, 30), close: t(17) },
  { day: 2, open: t(8, 30), close: t(17) },
  { day: 3, open: t(8, 30), close: t(17) },
  { day: 4, open: t(8, 30), close: t(17) },
  { day: 5, open: t(8, 30), close: t(17) },
  { day: 6, open: null, close: null },
  { day: 0, open: null, close: null },
];

// openingHoursSpecification rows for JSON-LD. Saturday is normally closed
// year-round, so it's simply omitted (schema.org has no "closed" value; not
// listing the day is the standard way to represent it). The tire-season
// exception below is triggered by temperature, not a fixed calendar date, so
// it doesn't fit schema.org's OpeningHoursSpecification model cleanly;
// encoding it here would risk the structured data drifting out of sync with
// what's actually visible on a given day. The visible hours table is the
// source of truth for the seasonal exception; this schema stays the
// year-round baseline.
export const OPENING_HOURS_SPEC = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "17:00" },
];

// Bi-annual tire-swap rush: Saturday opens 9:00-12:00 instead of its normal
// year-round closure. Owner says the real trigger is temperature (below/above
// 7°C), not the calendar, so these ranges are calendar approximations of that
// (fall swap ~late Oct-early Nov, spring swap ~mid-to-late April) and may need
// yearly adjustment.
const TIRE_SEASON_RANGES: { startMonth: number; startDay: number; endMonth: number; endDay: number }[] = [
  { startMonth: 10, startDay: 20, endMonth: 11, endDay: 10 }, // fall swap
  { startMonth: 4, startDay: 15, endMonth: 4, endDay: 30 }, // spring swap
];

export function isTireSeason(now: Date = new Date()): boolean {
  const month = now.getMonth() + 1;
  const day = now.getDate();
  return TIRE_SEASON_RANGES.some(({ startMonth, startDay, endMonth, endDay }) => {
    const afterStart = month > startMonth || (month === startMonth && day >= startDay);
    const beforeEnd = month < endMonth || (month === endMonth && day <= endDay);
    return afterStart && beforeEnd;
  });
}

const SATURDAY_STANDARD_HOURS = { open: null, close: null };
const SATURDAY_TIRE_SEASON_HOURS = { open: t(9), close: t(12) };

/** Effective Saturday hours for a given moment: closed year-round except
 * during tire season, when we open 9:00 AM to 12:00 PM. */
export function getSaturdayHours(now: Date = new Date()): { open: number | null; close: number | null } {
  return isTireSeason(now) ? SATURDAY_TIRE_SEASON_HOURS : SATURDAY_STANDARD_HOURS;
}

function hoursRowFor(day: number, now: Date): { open: number | null; close: number | null } | undefined {
  if (day === 6) return getSaturdayHours(now);
  return HOURS.find((r) => r.day === day);
}

/** True if the shop is open at the given moment (defaults to now, local time). */
export function isOpenNow(now: Date = new Date()): boolean {
  const row = hoursRowFor(now.getDay(), now);
  if (!row || row.open === null || row.close === null) return false;
  const minutes = now.getHours() * 60 + now.getMinutes();
  return minutes >= row.open && minutes < row.close;
}

/**
 * Open/closed status with today's closing time (in minutes) when open. The
 * minutes are language-agnostic; format them with formatTime() from
 * src/i18n/utils.ts for the active locale before displaying.
 * Used by the Contact section: "Open now · closes at 5:30 PM" / "Closed".
 */
export function openStatus(now: Date = new Date()): { open: boolean; closesAtMinutes: number | null } {
  const row = hoursRowFor(now.getDay(), now);
  if (!row || row.open === null || row.close === null) return { open: false, closesAtMinutes: null };
  const minutes = now.getHours() * 60 + now.getMinutes();
  const open = minutes >= row.open && minutes < row.close;
  return { open, closesAtMinutes: open ? row.close : null };
}

// Service name/blurb text lives per-locale in src/i18n/{en,fr}.ts
// (services.list), keyed by slug. This is just the anchor each nav/footer
// link points to, shared by both languages since section ids don't change.
export const NAV_ITEMS = [
  { key: "services", href: "#services" },
  { key: "reviews", href: "#reviews" },
  { key: "about", href: "#why" },
  { key: "faq", href: "#faq" },
  { key: "contact", href: "#contact" },
] as const;

export type Review = {
  author: string;
  stars: number;
  text: string;
};

// Real Google reviews. Keep wording verbatim (em-dashes swapped for commas
// per the project no-em-dash rule). Do not invent or edit review content.
// Shared as-is on the French page too: these are direct quotes from real
// people, so they are not translated (translating would mean putting words
// in their mouths they didn't say).
export const REVIEWS: Review[] = [
  {
    author: "Joe A.",
    stars: 5,
    text: "One of the few trustworthy shops in Montreal. The owner is very friendly and treats every car like his own!",
  },
  {
    author: "Filipa F.",
    stars: 5,
    text: "Love going to this garage! Absolutely adore the owner, very honest. A place you can go to ask for help and they will help. A family business that has been around for a long time!",
  },
  {
    author: "Emmanuelle HR",
    stars: 5,
    text: "Amazing experience at Allancroft! We had issues with our wheel on our way to Ottawa. The mechanic promptly consulted the car and fixed it quickly at a reasonable cost. Thanks again!",
  },
  {
    author: "Kalen Huxham",
    stars: 5,
    text: "Great garage! I've tried a few in the area but this one is my new go to. Fast service. Good prices and nice people!",
  },
  {
    author: "Hillary He",
    stars: 5,
    text: "Very nice young guy helped me to fix the pressure of my tires this morning. He told me the tires were worn out, and the low temperature caused the tire pressure changed.... and the lights of tire would go off after I drive over 70 km. He told me the thing I never know. He made my day, plus he didn't charge me.",
  },
  {
    author: "Dav id",
    stars: 5,
    text: "Realy nice pepol they care about their client they are fast and good workers. I recomend to all my frends and family. I brought my infinity my mazda my bmw my scion frs and my friend cars and always satisfy of the job they do.",
  },
  {
    author: "Given M'baya N.",
    stars: 5,
    text: "Best mechanic i had in a long time. The service is fast and the price is right. I highly recommend.",
  },
];

export const SITE_URL = "https://allancroft.ca"; // TODO: confirm production domain

// Appointment form POST target (Formspree). The owner-notification email
// (where new requests are sent) is configured in the Formspree dashboard,
// not in this file.
export const formEndpoint = "https://formspree.io/f/mjgdjeqq";
