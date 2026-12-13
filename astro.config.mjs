// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://jackiecalapristi.com',
  // Keep in sync with showSideQuests in src/data/site.ts
  integrations: [sitemap({ filter: (page) => !page.includes('/side-quests/') })],
});
