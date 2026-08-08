// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // `site` is required for the sitemap and for absolute canonical/OG URLs.
  // Keep this in sync with SITE_URL in src/data/site.ts.
  site: 'https://allancroft.ca',

  // English stays unprefixed at "/" (keeps existing URLs intact for SEO);
  // French lives under "/fr/". File-based: src/pages/fr/* mirrors src/pages/*.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    react(),
    // The root /404 is auto-excluded by the integration; /fr/404 is just a
    // normal nested route to it, so it needs filtering out explicitly.
    sitemap({ filter: (page) => !page.endsWith('/404/') }),
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});