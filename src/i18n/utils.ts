export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/**
 * Absolute-from-root href for `path` in `locale`. `path` has no leading or
 * trailing slash and no locale prefix (e.g. "", "privacy", "404"). English is
 * unprefixed (default locale), French is prefixed with "/fr"; must match
 * the routing.prefixDefaultLocale: false setting in astro.config.mjs.
 *
 * Used for canonical URLs, hreflang alternates, and the EN/FR nav toggle, so
 * all three are always derived from the same one mapping and can't drift.
 */
export function localizedHref(path: string, locale: Locale): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return clean ? `${prefix}/${clean}` : `${prefix}/` || "/";
}

/** Replace `{token}` placeholders, e.g. fmt("{count} reviews", { count: 52 }). */
export function fmt(str: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, String(v)), str);
}

/** Format minutes-from-midnight as a locale-appropriate clock string. English
 * uses 12h AM/PM ("5:30 PM"); Quebec French uses 24h "h" notation ("17 h 30"). */
export function formatTime(minutes: number, locale: Locale): string {
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (locale === "fr") {
    return m === 0 ? `${h24} h` : `${h24} h ${m.toString().padStart(2, "0")}`;
  }
  const period = h24 >= 12 ? "PM" : "AM";
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h}:${m.toString().padStart(2, "0")} ${period}`;
}

/** Full open–close range for one day, or `closedLabel` if closed. Computed
 * from minutes rather than stored per-language, so it can never drift from
 * the actual hours and is always formatted correctly for the locale. */
export function formatHoursRange(
  open: number | null,
  close: number | null,
  locale: Locale,
  closedLabel: string,
): string {
  if (open === null || close === null) return closedLabel;
  const sep = locale === "fr" ? " à " : " – ";
  return `${formatTime(open, locale)}${sep}${formatTime(close, locale)}`;
}
