// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { rehypeTableWrapper } from './src/utils/rehype-table-wrapper.mjs';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://botanical-blog.jnarada.workers.dev',
  output: 'static',
  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    rehypePlugins: [rehypeTableWrapper],
    shikiConfig: {
      theme: 'github-light',
    },
  },

  adapter: cloudflare(),
});