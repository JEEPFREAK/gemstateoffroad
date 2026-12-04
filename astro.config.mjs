import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gemstateoffroad.com',
  integrations: [sitemap()],
  image: {
    // Every photo (including ones in Markdown posts) gets resized versions for phones/laptops.
    layout: 'constrained',
    responsiveStyles: true,
  },
});
