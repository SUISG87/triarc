// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { RECRUITING_LIVE, isRecruitingPath } from './src/data/flags.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://triarc.ch',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['de', 'en'],
    defaultLocale: 'de',
    routing: {
      prefixDefaultLocale: false, // de at "/", en at "/en/"
    },
  },
  // while Recruiting is switched off its pages stay out of the sitemap
  // integrations: [sitemap({ filter: (page) => RECRUITING_LIVE || !isRecruitingPath(new URL(page).pathname) })],
  build: {
    inlineStylesheets: 'auto',
  },
});
