import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://marronnierparkkorea.com',
  output: 'static',
  // Force a single canonical URL form (/ko/) so Google does not index both
  // `/ko` and `/ko/`. The no-slash variants are 301-redirected via _redirects.
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'ko',
    locales: ['zh', 'en', 'ja', 'ko'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
